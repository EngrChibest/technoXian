<?php
declare(strict_types=1);

/**
 * Shared bootstrap, schema initializer, and cookie-session helpers
 * for the TechnoXian Nigeria Student & Staff Course Portal API.
 * Direct web access is blocked by api/.htaccess.
 */

require_once __DIR__ . '/db.php';

const TX_SESSION_COOKIE = 'tx_portal_session';
const TX_SESSION_TTL_SECONDS = 604800; // 7 days

function tx_ensure_portal_schema(PDO $pdo): void
{
    static $initialized = false;
    if ($initialized) {
        return;
    }

    $statements = [
        "CREATE TABLE IF NOT EXISTS `portal_users` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `full_name` VARCHAR(150) NOT NULL,
          `email` VARCHAR(191) NOT NULL,
          `phone` VARCHAR(40) NULL,
          `password_hash` VARCHAR(255) NOT NULL,
          `role` ENUM('student', 'staff', 'admin') NOT NULL DEFAULT 'student',
          `is_active` TINYINT(1) NOT NULL DEFAULT 1,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_users_email` (`email`),
          INDEX `idx_portal_users_role` (`role`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_sessions` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `user_id` INT UNSIGNED NOT NULL,
          `token_hash` CHAR(64) NOT NULL,
          `expires_at` DATETIME NOT NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_sessions_token` (`token_hash`),
          INDEX `idx_portal_sessions_user` (`user_id`),
          INDEX `idx_portal_sessions_expires` (`expires_at`),
          CONSTRAINT `fk_portal_sessions_user` FOREIGN KEY (`user_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_courses` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `code` VARCHAR(32) NOT NULL,
          `title` VARCHAR(200) NOT NULL,
          `category` VARCHAR(100) NOT NULL DEFAULT 'Robotics',
          `description` TEXT NOT NULL,
          `learning_model` ENUM('Virtual', 'Hybrid', 'In-Person') NOT NULL DEFAULT 'Virtual',
          `duration` VARCHAR(80) NOT NULL DEFAULT '8 Weeks',
          `fee_ngn` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
          `payment_instructions` TEXT NULL,
          `schedule` VARCHAR(150) NULL,
          `capacity` INT UNSIGNED NOT NULL DEFAULT 30,
          `status` ENUM('published', 'draft', 'archived') NOT NULL DEFAULT 'published',
          `instructor_id` INT UNSIGNED NULL,
          `instructor_name` VARCHAR(150) NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_courses_code` (`code`),
          INDEX `idx_portal_courses_status` (`status`),
          CONSTRAINT `fk_portal_courses_instructor` FOREIGN KEY (`instructor_id`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_enrollments` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `student_id` INT UNSIGNED NOT NULL,
          `course_id` INT UNSIGNED NOT NULL,
          `status` ENUM('pending_payment', 'payment_submitted', 'approved', 'rejected') NOT NULL DEFAULT 'pending_payment',
          `payment_amount` DECIMAL(12, 2) NULL,
          `payment_method` VARCHAR(80) NULL,
          `payment_reference` VARCHAR(150) NULL,
          `payment_note` TEXT NULL,
          `payment_submitted_at` DATETIME NULL,
          `verified_by` INT UNSIGNED NULL,
          `verified_at` DATETIME NULL,
          `admin_remarks` TEXT NULL,
          `applied_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_enrollment_student_course` (`student_id`, `course_id`),
          INDEX `idx_portal_enrollments_status` (`status`),
          INDEX `idx_portal_enrollments_course` (`course_id`),
          CONSTRAINT `fk_portal_enrollments_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_enrollments_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_enrollments_verifier` FOREIGN KEY (`verified_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_lessons` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `module_order` INT UNSIGNED NOT NULL DEFAULT 1,
          `title` VARCHAR(200) NOT NULL,
          `summary` TEXT NULL,
          `content` LONGTEXT NOT NULL,
          `resource_url` VARCHAR(500) NULL,
          `duration_minutes` INT UNSIGNED NULL,
          `created_by` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_lessons_course_order` (`course_id`, `module_order`),
          CONSTRAINT `fk_portal_lessons_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_lessons_creator` FOREIGN KEY (`created_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_lesson_progress` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `student_id` INT UNSIGNED NOT NULL,
          `lesson_id` INT UNSIGNED NOT NULL,
          `completed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_progress_student_lesson` (`student_id`, `lesson_id`),
          CONSTRAINT `fk_portal_progress_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_progress_lesson` FOREIGN KEY (`lesson_id`) REFERENCES `portal_lessons`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_announcements` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `title` VARCHAR(200) NOT NULL,
          `body` TEXT NOT NULL,
          `author_id` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_announcements_course` (`course_id`),
          CONSTRAINT `fk_portal_announcements_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_announcements_author` FOREIGN KEY (`author_id`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
    ];

    foreach ($statements as $sql) {
        $pdo->exec($sql);
    }

    $initialized = true;
}

function tx_read_json_body(): array
{
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function tx_clean_str($value, int $maxLen = 255): string
{
    $str = trim((string)($value ?? ''));
    if (function_exists('mb_substr')) {
        return mb_substr($str, 0, $maxLen, 'UTF-8');
    }
    return substr($str, 0, $maxLen);
}

function tx_is_https_request(): bool
{
    if (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off') {
        return true;
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_PROTO']) && strtolower((string)$_SERVER['HTTP_X_FORWARDED_PROTO']) === 'https') {
        return true;
    }
    return false;
}

function tx_set_session_cookie(string $token, int $expiresAt): void
{
    setcookie(TX_SESSION_COOKIE, $token, [
        'expires'  => $expiresAt,
        'path'     => '/',
        'secure'   => tx_is_https_request(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function tx_clear_session_cookie(): void
{
    setcookie(TX_SESSION_COOKIE, '', [
        'expires'  => time() - 3600,
        'path'     => '/',
        'secure'   => tx_is_https_request(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function tx_create_session(PDO $pdo, int $userId): void
{
    // Prune expired sessions opportunistically
    $pdo->exec('DELETE FROM `portal_sessions` WHERE `expires_at` < UTC_TIMESTAMP()');

    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);
    $expiresTs = time() + TX_SESSION_TTL_SECONDS;
    $expiresAt = gmdate('Y-m-d H:i:s', $expiresTs);

    $stmt = $pdo->prepare(
        'INSERT INTO `portal_sessions` (`user_id`, `token_hash`, `expires_at`) VALUES (?, ?, ?)'
    );
    $stmt->execute([$userId, $tokenHash, $expiresAt]);

    tx_set_session_cookie($token, $expiresTs);
}

function tx_destroy_current_session(PDO $pdo): void
{
    $token = $_COOKIE[TX_SESSION_COOKIE] ?? '';
    if (is_string($token) && $token !== '') {
        $tokenHash = hash('sha256', $token);
        $stmt = $pdo->prepare('DELETE FROM `portal_sessions` WHERE `token_hash` = ?');
        $stmt->execute([$tokenHash]);
    }
    tx_clear_session_cookie();
}

function tx_format_user(array $row): array
{
    return [
        'id'        => (int)$row['id'],
        'fullName'  => (string)$row['full_name'],
        'email'     => (string)$row['email'],
        'phone'     => $row['phone'] !== null ? (string)$row['phone'] : '',
        'role'      => (string)$row['role'],
        'isActive'  => (bool)$row['is_active'],
        'createdAt' => (string)$row['created_at'],
    ];
}

function tx_current_user(PDO $pdo): ?array
{
    $token = $_COOKIE[TX_SESSION_COOKIE] ?? '';
    if (!is_string($token) || $token === '') {
        return null;
    }

    $tokenHash = hash('sha256', $token);
    $stmt = $pdo->prepare(
        'SELECT u.`id`, u.`full_name`, u.`email`, u.`phone`, u.`role`, u.`is_active`, u.`created_at`
         FROM `portal_sessions` s
         INNER JOIN `portal_users` u ON u.`id` = s.`user_id`
         WHERE s.`token_hash` = ? AND s.`expires_at` > UTC_TIMESTAMP()
         LIMIT 1'
    );
    $stmt->execute([$tokenHash]);
    $row = $stmt->fetch();

    if (!$row || !(bool)$row['is_active']) {
        return null;
    }

    return tx_format_user($row);
}

function tx_require_auth(PDO $pdo): array
{
    $user = tx_current_user($pdo);
    if ($user === null) {
        tx_json_response(401, [
            'success' => false,
            'message' => 'Please sign in to continue.',
        ]);
    }
    return $user;
}

function tx_is_staff_role(string $role): bool
{
    return $role === 'admin' || $role === 'staff';
}

function tx_require_staff(PDO $pdo): array
{
    $user = tx_require_auth($pdo);
    if (!tx_is_staff_role($user['role'])) {
        tx_json_response(403, [
            'success' => false,
            'message' => 'Staff or administrator access is required for this action.',
        ]);
    }
    return $user;
}

function tx_needs_admin_setup(PDO $pdo): bool
{
    $stmt = $pdo->query("SELECT COUNT(*) FROM `portal_users` WHERE `role` IN ('admin', 'staff')");
    return ((int)$stmt->fetchColumn()) === 0;
}
