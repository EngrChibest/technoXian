<?php
declare(strict_types=1);

/**
 * Authentication & user account endpoints for the TechnoXian Learning Portal.
 *
 * GET  /api/auth.php?action=status
 * POST /api/auth.php?action=setup_admin      (one-time only when 0 staff/admin exist)
 * POST /api/auth.php?action=register_student (public student self-registration)
 * POST /api/auth.php?action=login
 * POST /api/auth.php?action=logout
 * POST /api/auth.php?action=create_staff     (staff/admin only)
 * POST /api/auth.php?action=toggle_user      (admin only)
 */

require_once __DIR__ . '/portal_bootstrap.php';

try {
    $config = tx_load_config();
    tx_apply_cors($config);

    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
        http_response_code(204);
        exit;
    }

    $pdo = tx_get_pdo($config);
    tx_ensure_portal_schema($pdo);

    $method = strtoupper((string)($_SERVER['REQUEST_METHOD'] ?? 'GET'));
    $action = trim((string)($_GET['action'] ?? 'status'));

    if ($method === 'GET' && $action === 'status') {
        $user = tx_current_user($pdo);
        tx_json_response(200, [
            'success'         => true,
            'authenticated'   => $user !== null,
            'user'            => $user,
            'needsAdminSetup' => tx_needs_admin_setup($pdo),
        ]);
    }

    if ($method !== 'POST') {
        tx_json_response(405, [
            'success' => false,
            'message' => 'Method not allowed.',
        ]);
    }

    $payload = tx_read_json_body();

    if ($action === 'logout') {
        tx_destroy_current_session($pdo);
        tx_json_response(200, [
            'success' => true,
            'message' => 'Signed out successfully.',
        ]);
    }

    if ($action === 'login') {
        $email = strtolower(tx_clean_str($payload['email'] ?? '', 191));
        $password = (string)($payload['password'] ?? '');

        if ($email === '' || $password === '') {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please enter both your email address and password.',
            ]);
        }

        $stmt = $pdo->prepare(
            'SELECT `id`, `full_name`, `email`, `phone`, `password_hash`, `role`, `is_active`, `created_at`
             FROM `portal_users`
             WHERE `email` = ?
             LIMIT 1'
        );
        $stmt->execute([$email]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($password, (string)$row['password_hash'])) {
            tx_json_response(401, [
                'success' => false,
                'message' => 'Invalid email address or password.',
            ]);
        }

        if (!(bool)$row['is_active']) {
            tx_json_response(403, [
                'success' => false,
                'message' => 'This account has been deactivated. Please contact TechnoXian Nigeria staff.',
            ]);
        }

        tx_create_session($pdo, (int)$row['id']);

        tx_json_response(200, [
            'success' => true,
            'message' => 'Welcome back!',
            'user'    => tx_format_user($row),
        ]);
    }

    if ($action === 'setup_admin') {
        $fullName = tx_clean_str($payload['fullName'] ?? '', 150);
        $email = strtolower(tx_clean_str($payload['email'] ?? '', 191));
        $phone = tx_clean_str($payload['phone'] ?? '', 40);
        $password = (string)($payload['password'] ?? '');

        $errors = [];
        if ($fullName === '') {
            $errors['fullName'] = 'Full Name is required.';
        }
        if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Please enter a valid email address.';
        }
        if (strlen($password) < 8) {
            $errors['password'] = 'Password must be at least 8 characters.';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please correct the highlighted fields.',
                'errors'  => $errors,
            ]);
        }

        $pdo->beginTransaction();
        try {
            $countStmt = $pdo->query(
                "SELECT COUNT(*) FROM `portal_users` WHERE `role` IN ('admin', 'staff') FOR UPDATE"
            );
            if (((int)$countStmt->fetchColumn()) > 0) {
                $pdo->rollBack();
                tx_json_response(403, [
                    'success' => false,
                    'message' => 'Initial admin setup has already been completed. Please sign in instead.',
                ]);
            }

            $dupStmt = $pdo->prepare('SELECT `id` FROM `portal_users` WHERE `email` = ? LIMIT 1');
            $dupStmt->execute([$email]);
            if ($dupStmt->fetch()) {
                $pdo->rollBack();
                tx_json_response(409, [
                    'success' => false,
                    'message' => 'An account with this email already exists.',
                    'errors'  => ['email' => 'This email is already registered.'],
                ]);
            }

            $hash = password_hash($password, PASSWORD_DEFAULT);
            $ins = $pdo->prepare(
                "INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `password_hash`, `role`, `is_active`)
                 VALUES (?, ?, ?, ?, 'admin', 1)"
            );
            $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $hash]);
            $newId = (int)$pdo->lastInsertId();
            $pdo->commit();
        } catch (Throwable $txErr) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $txErr;
        }

        tx_create_session($pdo, $newId);
        $userStmt = $pdo->prepare(
            'SELECT `id`, `full_name`, `email`, `phone`, `role`, `is_active`, `created_at` FROM `portal_users` WHERE `id` = ?'
        );
        $userStmt->execute([$newId]);

        tx_json_response(201, [
            'success' => true,
            'message' => 'Primary administrator account created. You are now signed in.',
            'user'    => tx_format_user($userStmt->fetch()),
        ]);
    }

    if ($action === 'register_student') {
        $fullName = tx_clean_str($payload['fullName'] ?? '', 150);
        $email = strtolower(tx_clean_str($payload['email'] ?? '', 191));
        $phone = tx_clean_str($payload['phone'] ?? '', 40);
        $password = (string)($payload['password'] ?? '');

        $errors = [];
        if ($fullName === '') {
            $errors['fullName'] = 'Full Name is required.';
        }
        if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Please enter a valid email address.';
        }
        if (strlen($password) < 8) {
            $errors['password'] = 'Password must be at least 8 characters.';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please correct the highlighted fields.',
                'errors'  => $errors,
            ]);
        }

        $dupStmt = $pdo->prepare('SELECT `id` FROM `portal_users` WHERE `email` = ? LIMIT 1');
        $dupStmt->execute([$email]);
        if ($dupStmt->fetch()) {
            tx_json_response(409, [
                'success' => false,
                'message' => 'An account with this email already exists. Please sign in instead.',
                'errors'  => ['email' => 'This email is already registered.'],
            ]);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $ins = $pdo->prepare(
            "INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `password_hash`, `role`, `is_active`)
             VALUES (?, ?, ?, ?, 'student', 1)"
        );
        $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $hash]);
        $newId = (int)$pdo->lastInsertId();

        tx_create_session($pdo, $newId);
        $userStmt = $pdo->prepare(
            'SELECT `id`, `full_name`, `email`, `phone`, `role`, `is_active`, `created_at` FROM `portal_users` WHERE `id` = ?'
        );
        $userStmt->execute([$newId]);

        tx_json_response(201, [
            'success' => true,
            'message' => 'Student account created! You can now browse courses, apply, and submit payment details.',
            'user'    => tx_format_user($userStmt->fetch()),
        ]);
    }

    if ($action === 'create_staff') {
        $actor = tx_require_staff($pdo);

        $fullName = tx_clean_str($payload['fullName'] ?? '', 150);
        $email = strtolower(tx_clean_str($payload['email'] ?? '', 191));
        $phone = tx_clean_str($payload['phone'] ?? '', 40);
        $password = (string)($payload['password'] ?? '');
        $role = tx_clean_str($payload['role'] ?? 'staff', 20);

        if (!in_array($role, ['staff', 'admin'], true)) {
            $role = 'staff';
        }
        if ($role === 'admin' && $actor['role'] !== 'admin') {
            tx_json_response(403, [
                'success' => false,
                'message' => 'Only administrators can create another administrator account.',
            ]);
        }

        $errors = [];
        if ($fullName === '') {
            $errors['fullName'] = 'Full Name is required.';
        }
        if ($email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'Please enter a valid email address.';
        }
        if (strlen($password) < 8) {
            $errors['password'] = 'Password must be at least 8 characters.';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please correct the highlighted fields.',
                'errors'  => $errors,
            ]);
        }

        $dupStmt = $pdo->prepare('SELECT `id` FROM `portal_users` WHERE `email` = ? LIMIT 1');
        $dupStmt->execute([$email]);
        if ($dupStmt->fetch()) {
            tx_json_response(409, [
                'success' => false,
                'message' => 'An account with this email already exists.',
                'errors'  => ['email' => 'This email is already registered.'],
            ]);
        }

        $hash = password_hash($password, PASSWORD_DEFAULT);
        $ins = $pdo->prepare(
            'INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `password_hash`, `role`, `is_active`)
             VALUES (?, ?, ?, ?, ?, 1)'
        );
        $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $hash, $role]);
        $newId = (int)$pdo->lastInsertId();

        $userStmt = $pdo->prepare(
            'SELECT `id`, `full_name`, `email`, `phone`, `role`, `is_active`, `created_at` FROM `portal_users` WHERE `id` = ?'
        );
        $userStmt->execute([$newId]);

        tx_json_response(201, [
            'success' => true,
            'message' => ucfirst($role) . ' account created successfully.',
            'user'    => tx_format_user($userStmt->fetch()),
        ]);
    }

    if ($action === 'toggle_user') {
        $actor = tx_require_staff($pdo);
        if ($actor['role'] !== 'admin') {
            tx_json_response(403, [
                'success' => false,
                'message' => 'Only administrators can activate or deactivate accounts.',
            ]);
        }

        $targetId = (int)($payload['userId'] ?? 0);
        if ($targetId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid user ID.']);
        }
        if ($targetId === $actor['id']) {
            tx_json_response(422, ['success' => false, 'message' => 'You cannot deactivate your own account.']);
        }

        $stmt = $pdo->prepare('SELECT `id`, `is_active` FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$targetId]);
        $target = $stmt->fetch();
        if (!$target) {
            tx_json_response(404, ['success' => false, 'message' => 'User not found.']);
        }

        $nextActive = ((bool)$target['is_active']) ? 0 : 1;
        $upd = $pdo->prepare('UPDATE `portal_users` SET `is_active` = ? WHERE `id` = ?');
        $upd->execute([$nextActive, $targetId]);

        if ($nextActive === 0) {
            $delSess = $pdo->prepare('DELETE FROM `portal_sessions` WHERE `user_id` = ?');
            $delSess->execute([$targetId]);
        }

        tx_json_response(200, [
            'success'  => true,
            'isActive' => (bool)$nextActive,
            'message'  => $nextActive ? 'User account reactivated.' : 'User account deactivated.',
        ]);
    }

    tx_json_response(400, [
        'success' => false,
        'message' => 'Unsupported auth action.',
    ]);
} catch (Throwable $e) {
    error_log('[TechnoXian Auth API] ' . $e->getMessage());
    tx_json_response(500, [
        'success' => false,
        'message' => 'Server error while processing authentication. Please try again later.',
    ]);
}
