<?php
declare(strict_types=1);

/**
 * Authentication, Profile & Access Control endpoints for the TechnoXian Learning Portal.
 *
 * GET  /api/auth.php?action=status
 * POST /api/auth.php?action=setup_admin        (one-time only when 0 staff/admin exist)
 * POST /api/auth.php?action=register_student   (public student self-registration)
 * POST /api/auth.php?action=login
 * POST /api/auth.php?action=logout
 * POST /api/auth.php?action=create_staff       (staff/admin only)
 * POST /api/auth.php?action=toggle_user        (admin only)
 * POST /api/auth.php?action=update_user_access (admin only — role switch & restrictions)
 * POST /api/auth.php?action=update_profile     (authenticated user)
 * POST /api/auth.php?action=change_password    (authenticated user)
 * POST /api/auth.php?action=accept_terms         (authenticated user)
 * POST /api/auth.php?action=admin_reset_password (admin only)
 */

require_once __DIR__ . '/portal_bootstrap.php';

const TX_USER_SELECT_COLS = '`id`, `portal_code`, `full_name`, `email`, `phone`, `title`, `role`, `is_active`, `access_restricted`, `read_only_restricted`, `admin_dashboard_restricted`, `restriction_reason`, `last_login_at`, `terms_accepted_at`, `terms_version`, `created_at`';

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
        $actor = tx_current_user($pdo);
        tx_destroy_current_session($pdo);
        if ($actor) {
            tx_log_activity($pdo, $actor, 'Authentication', 'User Signed Out', "{$actor['fullName']} signed out of the portal.", 'info');
        }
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
            'SELECT ' . TX_USER_SELECT_COLS . ', `password_hash`
             FROM `portal_users`
             WHERE `email` = ?
             LIMIT 1'
        );
        $stmt->execute([$email]);
        $row = $stmt->fetch();

        if (!$row || !password_verify($password, (string)$row['password_hash'])) {
            tx_log_activity($pdo, null, 'Authentication', 'Failed Login Attempt', "Invalid credentials for email: {$email}", 'warning');
            tx_json_response(401, [
                'success' => false,
                'message' => 'Invalid email address or password.',
            ]);
        }

        if (!(bool)$row['is_active'] || !empty($row['access_restricted'])) {
            $reason = trim((string)($row['restriction_reason'] ?? ''));
            $msg = $reason !== ''
                ? "Account access restricted: {$reason}"
                : 'This account has been restricted or deactivated. Please contact TechnoXian Nigeria administration.';
            tx_log_activity($pdo, tx_format_user($row), 'Authentication', 'Blocked Restricted Login', $msg, 'warning', 'user', $row['id'], $row['full_name']);
            tx_json_response(403, [
                'success' => false,
                'message' => $msg,
            ]);
        }

        tx_create_session($pdo, (int)$row['id']);
        $formatted = tx_format_user($row);
        tx_log_activity($pdo, $formatted, 'Authentication', 'User Signed In', "{$formatted['fullName']} ({$formatted['role']}) signed in.", 'info');

        tx_json_response(200, [
            'success' => true,
            'message' => 'Welcome back!',
            'user'    => $formatted,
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
                "INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `title`, `password_hash`, `role`, `is_active`)
                 VALUES (?, ?, ?, 'Portal Administrator', ?, 'admin', 1)"
            );
            $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $hash]);
            $newId = (int)$pdo->lastInsertId();
            $code = tx_generate_portal_code('admin', $newId);
            $pdo->prepare('UPDATE `portal_users` SET `portal_code` = ? WHERE `id` = ?')->execute([$code, $newId]);
            $pdo->commit();
        } catch (Throwable $txErr) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $txErr;
        }

        tx_create_session($pdo, $newId);
        $userStmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ?');
        $userStmt->execute([$newId]);
        $formatted = tx_format_user($userStmt->fetch());
        tx_log_activity($pdo, $formatted, 'Authentication', 'Primary Admin Initialized', "Created initial admin account {$email}", 'critical', 'user', $newId, $fullName);

        tx_json_response(201, [
            'success' => true,
            'message' => 'Primary administrator account created. You are now signed in.',
            'user'    => $formatted,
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
            "INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `title`, `password_hash`, `role`, `is_active`)
             VALUES (?, ?, ?, 'Student', ?, 'student', 1)"
        );
        $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $hash]);
        $newId = (int)$pdo->lastInsertId();
        $code = tx_generate_portal_code('student', $newId);
        $pdo->prepare('UPDATE `portal_users` SET `portal_code` = ? WHERE `id` = ?')->execute([$code, $newId]);

        tx_create_session($pdo, $newId);
        $userStmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ?');
        $userStmt->execute([$newId]);
        $formatted = tx_format_user($userStmt->fetch());
        tx_log_activity($pdo, $formatted, 'Users', 'Student Self-Registered', "New student registered: {$fullName} ({$email})", 'info', 'user', $newId, $fullName);

        tx_json_response(201, [
            'success' => true,
            'message' => 'Student account created! You can now browse courses, apply, and submit payment details.',
            'user'    => $formatted,
        ]);
    }

    if ($action === 'create_staff') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $fullName = tx_clean_str($payload['fullName'] ?? '', 150);
        $email = strtolower(tx_clean_str($payload['email'] ?? '', 191));
        $phone = tx_clean_str($payload['phone'] ?? '', 40);
        $title = tx_clean_str($payload['title'] ?? '', 120);
        $password = (string)($payload['password'] ?? '');
        $role = tx_clean_str($payload['role'] ?? 'staff', 20);

        if (!in_array($role, ['student', 'staff', 'admin'], true)) {
            $role = 'staff';
        }
        if ($role === 'admin' && $actor['effectiveRole'] !== 'admin') {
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

        $defaultTitle = $title !== '' ? $title : ($role === 'admin' ? 'Administrator' : ($role === 'staff' ? 'Instructor / Staff' : 'Student'));
        $hash = password_hash($password, PASSWORD_DEFAULT);
        $ins = $pdo->prepare(
            'INSERT INTO `portal_users` (`full_name`, `email`, `phone`, `title`, `password_hash`, `role`, `is_active`)
             VALUES (?, ?, ?, ?, ?, ?, 1)'
        );
        $ins->execute([$fullName, $email, $phone !== '' ? $phone : null, $defaultTitle, $hash, $role]);
        $newId = (int)$pdo->lastInsertId();
        $code = tx_generate_portal_code($role, $newId);
        $pdo->prepare('UPDATE `portal_users` SET `portal_code` = ? WHERE `id` = ?')->execute([$code, $newId]);

        $userStmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ?');
        $userStmt->execute([$newId]);
        $createdUser = tx_format_user($userStmt->fetch());

        tx_log_activity($pdo, $actor, 'Users', 'Account Created', "Created {$role} account for {$fullName} ({$email})", 'warning', 'user', $newId, $fullName);

        tx_json_response(201, [
            'success' => true,
            'message' => ucfirst($role) . ' account created successfully.',
            'user'    => $createdUser,
        ]);
    }

    if ($action === 'toggle_user') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        $targetId = (int)($payload['userId'] ?? 0);
        if ($targetId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid user ID.']);
        }
        if ($targetId === $actor['id']) {
            tx_json_response(422, ['success' => false, 'message' => 'You cannot deactivate your own account.']);
        }

        $stmt = $pdo->prepare('SELECT `id`, `full_name`, `is_active` FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$targetId]);
        $target = $stmt->fetch();
        if (!$target) {
            tx_json_response(404, ['success' => false, 'message' => 'User not found.']);
        }

        $nextActive = ((bool)$target['is_active']) ? 0 : 1;
        $upd = $pdo->prepare('UPDATE `portal_users` SET `is_active` = ?, `access_restricted` = ? WHERE `id` = ?');
        $upd->execute([$nextActive, $nextActive === 0 ? 1 : 0, $targetId]);

        if ($nextActive === 0) {
            $pdo->prepare('DELETE FROM `portal_sessions` WHERE `user_id` = ?')->execute([$targetId]);
        }

        tx_log_activity(
            $pdo,
            $actor,
            'Access Control',
            $nextActive ? 'User Reactivated' : 'User Deactivated',
            ($nextActive ? 'Reactivated' : 'Deactivated') . " account: {$target['full_name']}",
            $nextActive ? 'info' : 'critical',
            'user',
            $targetId,
            $target['full_name']
        );

        tx_json_response(200, [
            'success'  => true,
            'isActive' => (bool)$nextActive,
            'message'  => $nextActive ? 'User account reactivated.' : 'User account deactivated.',
        ]);
    }

    if ($action === 'update_user_access') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        $targetId = (int)($payload['userId'] ?? 0);
        if ($targetId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid user ID.']);
        }
        if ($targetId === $actor['id']) {
            tx_json_response(422, ['success' => false, 'message' => 'You cannot restrict or demote your own administrator account.']);
        }

        $stmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$targetId]);
        $before = $stmt->fetch();
        if (!$before) {
            tx_json_response(404, ['success' => false, 'message' => 'User not found.']);
        }

        $nextRole = tx_clean_str($payload['role'] ?? $before['role'], 20);
        if (!in_array($nextRole, ['student', 'staff', 'admin'], true)) {
            $nextRole = (string)$before['role'];
        }
        $nextTitle = tx_clean_str($payload['title'] ?? ($before['title'] ?? ''), 120);
        $accessRestricted = !empty($payload['accessRestricted']) ? 1 : 0;
        $readOnlyRestricted = !empty($payload['readOnlyRestricted']) ? 1 : 0;
        $adminDashRestricted = !empty($payload['adminDashboardRestricted']) ? 1 : 0;
        $isActive = $accessRestricted === 1 ? 0 : (isset($payload['isActive']) ? (!empty($payload['isActive']) ? 1 : 0) : 1);
        $reason = tx_clean_str($payload['restrictionReason'] ?? '', 255);

        $upd = $pdo->prepare(
            'UPDATE `portal_users`
             SET `role` = ?,
                 `title` = ?,
                 `is_active` = ?,
                 `access_restricted` = ?,
                 `read_only_restricted` = ?,
                 `admin_dashboard_restricted` = ?,
                 `restriction_reason` = ?
             WHERE `id` = ?'
        );
        $upd->execute([
            $nextRole,
            $nextTitle !== '' ? $nextTitle : null,
            $isActive,
            $accessRestricted,
            $readOnlyRestricted,
            $adminDashRestricted,
            $reason !== '' ? $reason : null,
            $targetId,
        ]);

        if ($accessRestricted === 1 || $isActive === 0) {
            $pdo->prepare('DELETE FROM `portal_sessions` WHERE `user_id` = ?')->execute([$targetId]);
        }

        $afterStmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $afterStmt->execute([$targetId]);
        $updatedUser = tx_format_user($afterStmt->fetch());

        $summary = sprintf(
            'Role: %s -> %s | Active: %s | Lockout: %s | Read-Only: %s | Admin Paused: %s%s',
            $before['role'],
            $nextRole,
            $isActive ? 'Yes' : 'No',
            $accessRestricted ? 'Yes' : 'No',
            $readOnlyRestricted ? 'Yes' : 'No',
            $adminDashRestricted ? 'Yes' : 'No',
            $reason !== '' ? " | Reason: {$reason}" : ''
        );
        tx_log_activity(
            $pdo,
            $actor,
            'Access Control',
            'User Access & Role Updated',
            $summary,
            ($accessRestricted || $readOnlyRestricted || $adminDashRestricted) ? 'critical' : 'warning',
            'user',
            $targetId,
            $updatedUser['fullName']
        );

        tx_json_response(200, [
            'success' => true,
            'message' => 'User access & role settings updated.',
            'user'    => $updatedUser,
        ]);
    }

    if ($action === 'update_profile') {
        $actor = tx_require_auth($pdo);
        tx_require_write_access($actor);

        $fullName = tx_clean_str($payload['fullName'] ?? '', 150);
        $phone = tx_clean_str($payload['phone'] ?? '', 40);
        $title = tx_clean_str($payload['title'] ?? $actor['title'], 120);

        if ($fullName === '') {
            tx_json_response(422, ['success' => false, 'message' => 'Full Name cannot be empty.']);
        }

        $upd = $pdo->prepare('UPDATE `portal_users` SET `full_name` = ?, `phone` = ?, `title` = ? WHERE `id` = ?');
        $upd->execute([$fullName, $phone !== '' ? $phone : null, $title !== '' ? $title : null, $actor['id']]);

        $stmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ?');
        $stmt->execute([$actor['id']]);
        $updated = tx_format_user($stmt->fetch());

        tx_log_activity($pdo, $updated, 'Profile', 'Profile Updated', "Updated profile details for {$updated['fullName']}", 'info', 'user', $actor['id'], $updated['fullName']);

        tx_json_response(200, [
            'success' => true,
            'message' => 'Profile updated successfully.',
            'user'    => $updated,
        ]);
    }

    if ($action === 'change_password') {
        $actor = tx_require_auth($pdo);
        tx_require_write_access($actor);

        $currentPassword = (string)($payload['currentPassword'] ?? '');
        $newPassword = (string)($payload['newPassword'] ?? '');

        if ($currentPassword === '' || strlen($newPassword) < 8) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Enter your current password and a new password of at least 8 characters.',
            ]);
        }

        $stmt = $pdo->prepare('SELECT `password_hash` FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$actor['id']]);
        $row = $stmt->fetch();
        if (!$row || !password_verify($currentPassword, (string)$row['password_hash'])) {
            tx_json_response(401, ['success' => false, 'message' => 'Current password is incorrect.']);
        }

        $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
        $pdo->prepare('UPDATE `portal_users` SET `password_hash` = ? WHERE `id` = ?')->execute([$newHash, $actor['id']]);

        tx_log_activity($pdo, $actor, 'Authentication', 'Password Changed', "{$actor['fullName']} updated their account password.", 'warning', 'user', $actor['id'], $actor['fullName']);

        tx_json_response(200, [
            'success' => true,
            'message' => 'Password changed successfully.',
        ]);
    }

    if ($action === 'accept_terms') {
        $actor = tx_require_auth($pdo);
        $version = tx_clean_str($payload['version'] ?? TX_CURRENT_TERMS_VERSION, 32);
        if ($version === '') {
            $version = TX_CURRENT_TERMS_VERSION;
        }

        $upd = $pdo->prepare(
            'UPDATE `portal_users` SET `terms_accepted_at` = UTC_TIMESTAMP(), `terms_version` = ? WHERE `id` = ?'
        );
        $upd->execute([$version, $actor['id']]);

        $stmt = $pdo->prepare('SELECT ' . TX_USER_SELECT_COLS . ' FROM `portal_users` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$actor['id']]);
        $updated = tx_format_user($stmt->fetch());

        tx_log_activity(
            $pdo,
            $updated,
            'Legal & Compliance',
            'Terms & Policies Accepted',
            "{$updated['fullName']} accepted TechnoXian Nigeria Terms & Policies ({$version}).",
            'info',
            'user',
            $actor['id'],
            $updated['fullName']
        );

        tx_json_response(200, [
            'success' => true,
            'message' => 'Terms and Policies accepted.',
            'user'    => $updated,
        ]);
    }

    if ($action === 'admin_reset_password') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        $targetId = (int)($payload['userId'] ?? 0);
        $newPassword = (string)($payload['newPassword'] ?? '');
        $forceLogout = array_key_exists('forceLogout', $payload) ? (bool)$payload['forceLogout'] : true;

        if ($targetId <= 0) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please select a valid user account.',
            ]);
        }

        if (strlen($newPassword) < 8) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'New password must be at least 8 characters long.',
            ]);
        }

        $targetStmt = $pdo->prepare(
            'SELECT `id`, `full_name`, `email`, `role` FROM `portal_users` WHERE `id` = ? LIMIT 1'
        );
        $targetStmt->execute([$targetId]);
        $target = $targetStmt->fetch();
        if (!$target) {
            tx_json_response(404, [
                'success' => false,
                'message' => 'User account not found.',
            ]);
        }

        $newHash = password_hash($newPassword, PASSWORD_DEFAULT);
        $pdo->prepare('UPDATE `portal_users` SET `password_hash` = ? WHERE `id` = ?')
            ->execute([$newHash, $targetId]);

        $sessionsCleared = false;
        if ($forceLogout && $targetId !== $actor['id']) {
            $pdo->prepare('DELETE FROM `portal_sessions` WHERE `user_id` = ?')->execute([$targetId]);
            $sessionsCleared = true;
        }

        $logDetails = sprintf(
            '%s reset the password for %s (%s, %s).%s',
            $actor['fullName'],
            $target['full_name'],
            $target['email'],
            $target['role'],
            $sessionsCleared ? ' Active sessions invalidated.' : ''
        );

        tx_log_activity(
            $pdo,
            $actor,
            'Access Control',
            'Admin Password Reset',
            $logDetails,
            'critical',
            'user',
            $targetId,
            $target['full_name']
        );

        tx_json_response(200, [
            'success' => true,
            'message' => "Password reset successfully for {$target['full_name']}.",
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
