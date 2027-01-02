<?php
declare(strict_types=1);

/**
 * Shared bootstrap, schema initializer, safe auto-migrator, cookie-session helpers,
 * access-control enforcement, and persistent audit logging for the
 * TechnoXian Nigeria Learning Portal API (PHP + MySQL / phpMyAdmin).
 * Direct web access is blocked by api/.htaccess.
 */

require_once __DIR__ . '/db.php';

const TX_SESSION_COOKIE = 'tx_portal_session';
const TX_SESSION_TTL_SECONDS = 604800; // 7 days
const TX_CURRENT_TERMS_VERSION = '2026-v1';

function tx_column_exists(PDO $pdo, string $table, string $column): bool
{
    $stmt = $pdo->prepare(
        'SELECT COUNT(*) FROM information_schema.COLUMNS
         WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?'
    );
    $stmt->execute([$table, $column]);
    return ((int)$stmt->fetchColumn()) > 0;
}

function tx_ensure_portal_schema(PDO $pdo): void
{
    static $initialized = false;
    if ($initialized) {
        return;
    }

    $statements = [
        "CREATE TABLE IF NOT EXISTS `portal_users` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `portal_code` VARCHAR(40) NULL,
          `full_name` VARCHAR(150) NOT NULL,
          `email` VARCHAR(191) NOT NULL,
          `phone` VARCHAR(40) NULL,
          `title` VARCHAR(120) NULL,
          `password_hash` VARCHAR(255) NOT NULL,
          `role` ENUM('student', 'staff', 'admin') NOT NULL DEFAULT 'student',
          `is_active` TINYINT(1) NOT NULL DEFAULT 1,
          `access_restricted` TINYINT(1) NOT NULL DEFAULT 0,
          `read_only_restricted` TINYINT(1) NOT NULL DEFAULT 0,
          `admin_dashboard_restricted` TINYINT(1) NOT NULL DEFAULT 0,
          `restriction_reason` VARCHAR(255) NULL,
          `last_login_at` DATETIME NULL,
          `terms_accepted_at` DATETIME NULL,
          `terms_version` VARCHAR(32) NULL,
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
          `course_id` INT UNSIGNED NULL,
          `audience` ENUM('all', 'students', 'staff', 'course') NOT NULL DEFAULT 'course',
          `title` VARCHAR(200) NOT NULL,
          `body` TEXT NOT NULL,
          `author_id` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_announcements_course` (`course_id`),
          CONSTRAINT `fk_portal_announcements_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_announcements_author` FOREIGN KEY (`author_id`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_attendance` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `student_id` INT UNSIGNED NOT NULL,
          `session_date` DATE NOT NULL,
          `status` ENUM('present', 'absent', 'late', 'excused') NOT NULL DEFAULT 'present',
          `remarks` VARCHAR(255) NULL,
          `marked_by` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_attendance_entry` (`course_id`, `student_id`, `session_date`),
          INDEX `idx_portal_attendance_date` (`session_date`),
          INDEX `idx_portal_attendance_student` (`student_id`),
          CONSTRAINT `fk_portal_attendance_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_attendance_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_attendance_marker` FOREIGN KEY (`marked_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_timetable` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `day_of_week` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday') NOT NULL,
          `start_time` VARCHAR(20) NOT NULL,
          `end_time` VARCHAR(20) NOT NULL,
          `room_or_link` VARCHAR(255) NULL,
          `instructor_name` VARCHAR(150) NULL,
          `topic` VARCHAR(200) NULL,
          `created_by` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_timetable_course` (`course_id`),
          INDEX `idx_portal_timetable_day` (`day_of_week`),
          CONSTRAINT `fk_portal_timetable_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_timetable_creator` FOREIGN KEY (`created_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_quizzes` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `title` VARCHAR(200) NOT NULL,
          `description` TEXT NULL,
          `duration_minutes` INT UNSIGNED NOT NULL DEFAULT 30,
          `pass_mark` DECIMAL(5, 2) NOT NULL DEFAULT 50.00,
          `questions_json` LONGTEXT NOT NULL,
          `status` ENUM('published', 'draft', 'closed') NOT NULL DEFAULT 'published',
          `allow_retake` TINYINT(1) NOT NULL DEFAULT 0,
          `created_by` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_quizzes_course` (`course_id`),
          CONSTRAINT `fk_portal_quizzes_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_quizzes_creator` FOREIGN KEY (`created_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_quiz_attempts` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `quiz_id` INT UNSIGNED NOT NULL,
          `student_id` INT UNSIGNED NOT NULL,
          `answers_json` LONGTEXT NULL,
          `score` DECIMAL(6, 2) NOT NULL DEFAULT 0.00,
          `total_points` DECIMAL(6, 2) NOT NULL DEFAULT 0.00,
          `percentage` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
          `passed` TINYINT(1) NOT NULL DEFAULT 0,
          `status` ENUM('in_progress', 'submitted') NOT NULL DEFAULT 'in_progress',
          `started_at` DATETIME NOT NULL,
          `submitted_at` DATETIME NULL,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_quiz_attempts_quiz` (`quiz_id`),
          INDEX `idx_portal_quiz_attempts_student` (`student_id`),
          CONSTRAINT `fk_portal_quiz_attempts_quiz` FOREIGN KEY (`quiz_id`) REFERENCES `portal_quizzes`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_quiz_attempts_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_grades` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `course_id` INT UNSIGNED NOT NULL,
          `student_id` INT UNSIGNED NOT NULL,
          `ca_score` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
          `project_score` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
          `exam_score` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
          `total_score` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
          `grade` VARCHAR(8) NOT NULL DEFAULT 'F',
          `remark` VARCHAR(255) NULL,
          `graded_by` INT UNSIGNED NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_grades_course_student` (`course_id`, `student_id`),
          INDEX `idx_portal_grades_student` (`student_id`),
          CONSTRAINT `fk_portal_grades_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_grades_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_grades_grader` FOREIGN KEY (`graded_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_certificates` (
          `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
          `certificate_code` VARCHAR(64) NOT NULL,
          `student_id` INT UNSIGNED NOT NULL,
          `course_id` INT UNSIGNED NOT NULL,
          `grade` VARCHAR(10) NULL,
          `score` DECIMAL(5, 2) NULL,
          `remarks` VARCHAR(255) NULL,
          `status` ENUM('active', 'revoked') NOT NULL DEFAULT 'active',
          `issued_by` INT UNSIGNED NULL,
          `issued_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          UNIQUE KEY `uniq_portal_certificates_code` (`certificate_code`),
          UNIQUE KEY `uniq_portal_certificates_student_course` (`student_id`, `course_id`),
          CONSTRAINT `fk_portal_certificates_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_certificates_course` FOREIGN KEY (`course_id`) REFERENCES `portal_courses`(`id`) ON DELETE CASCADE,
          CONSTRAINT `fk_portal_certificates_issuer` FOREIGN KEY (`issued_by`) REFERENCES `portal_users`(`id`) ON DELETE SET NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_activity_logs` (
          `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
          `actor_id` INT UNSIGNED NULL,
          `actor_name` VARCHAR(150) NOT NULL DEFAULT 'System',
          `actor_email` VARCHAR(191) NULL,
          `actor_role` VARCHAR(40) NULL,
          `module` VARCHAR(80) NOT NULL DEFAULT 'Portal',
          `action` VARCHAR(160) NOT NULL,
          `details` TEXT NULL,
          `severity` ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'info',
          `target_type` VARCHAR(60) NULL,
          `target_id` VARCHAR(80) NULL,
          `target_name` VARCHAR(180) NULL,
          `ip_address` VARCHAR(45) NULL,
          `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`id`),
          INDEX `idx_portal_logs_created` (`created_at`),
          INDEX `idx_portal_logs_module` (`module`),
          INDEX `idx_portal_logs_severity` (`severity`),
          INDEX `idx_portal_logs_actor` (`actor_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `portal_notification_reads` (
          `user_id` INT UNSIGNED NOT NULL,
          `notif_key` VARCHAR(120) NOT NULL,
          `read_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (`user_id`, `notif_key`),
          INDEX `idx_portal_notif_reads_at` (`read_at`),
          CONSTRAINT `fk_portal_notif_reads_user` FOREIGN KEY (`user_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
    ];

    foreach ($statements as $sql) {
        $pdo->exec($sql);
    }

    // Safe additive migrations for existing TechnoXian databases
    $userMigrations = [
        'portal_code'                => "ALTER TABLE `portal_users` ADD COLUMN `portal_code` VARCHAR(40) NULL AFTER `id`",
        'title'                      => "ALTER TABLE `portal_users` ADD COLUMN `title` VARCHAR(120) NULL AFTER `phone`",
        'access_restricted'          => "ALTER TABLE `portal_users` ADD COLUMN `access_restricted` TINYINT(1) NOT NULL DEFAULT 0 AFTER `is_active`",
        'read_only_restricted'       => "ALTER TABLE `portal_users` ADD COLUMN `read_only_restricted` TINYINT(1) NOT NULL DEFAULT 0 AFTER `access_restricted`",
        'admin_dashboard_restricted' => "ALTER TABLE `portal_users` ADD COLUMN `admin_dashboard_restricted` TINYINT(1) NOT NULL DEFAULT 0 AFTER `read_only_restricted`",
        'restriction_reason'         => "ALTER TABLE `portal_users` ADD COLUMN `restriction_reason` VARCHAR(255) NULL AFTER `admin_dashboard_restricted`",
        'last_login_at'              => "ALTER TABLE `portal_users` ADD COLUMN `last_login_at` DATETIME NULL AFTER `restriction_reason`",
        'terms_accepted_at'          => "ALTER TABLE `portal_users` ADD COLUMN `terms_accepted_at` DATETIME NULL AFTER `last_login_at`",
        'terms_version'              => "ALTER TABLE `portal_users` ADD COLUMN `terms_version` VARCHAR(32) NULL AFTER `terms_accepted_at`",
    ];
    foreach ($userMigrations as $col => $alterSql) {
        if (!tx_column_exists($pdo, 'portal_users', $col)) {
            try {
                $pdo->exec($alterSql);
            } catch (Throwable $ignored) {
                // Non-fatal on restricted privileges
            }
        }
    }

    // Allow global announcements (course_id NULL + audience column) on existing databases
    if (!tx_column_exists($pdo, 'portal_announcements', 'audience')) {
        try {
            $pdo->exec("ALTER TABLE `portal_announcements` MODIFY COLUMN `course_id` INT UNSIGNED NULL");
            $pdo->exec("ALTER TABLE `portal_announcements` ADD COLUMN `audience` ENUM('all', 'students', 'staff', 'course') NOT NULL DEFAULT 'course' AFTER `course_id`");
        } catch (Throwable $ignored) {
            // Non-fatal
        }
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

function tx_generate_portal_code(string $role, int $id): string
{
    $prefix = $role === 'admin' ? 'TX-ADM' : ($role === 'staff' ? 'TX-STF' : 'TX-STU');
    return sprintf('%s-%04d', $prefix, $id);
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
    $pdo->exec('DELETE FROM `portal_sessions` WHERE `expires_at` < UTC_TIMESTAMP()');

    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);
    $expiresTs = time() + TX_SESSION_TTL_SECONDS;
    $expiresAt = gmdate('Y-m-d H:i:s', $expiresTs);

    $stmt = $pdo->prepare(
        'INSERT INTO `portal_sessions` (`user_id`, `token_hash`, `expires_at`) VALUES (?, ?, ?)'
    );
    $stmt->execute([$userId, $tokenHash, $expiresAt]);

    try {
        $upd = $pdo->prepare('UPDATE `portal_users` SET `last_login_at` = UTC_TIMESTAMP() WHERE `id` = ?');
        $upd->execute([$userId]);
    } catch (Throwable $ignored) {
        // Non-fatal
    }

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
    $role = (string)$row['role'];
    $id = (int)$row['id'];
    $adminRestricted = !empty($row['admin_dashboard_restricted']);
    $effectiveRole = ($role === 'admin' && $adminRestricted) ? 'staff' : $role;

    return [
        'id'                       => $id,
        'portalCode'               => !empty($row['portal_code']) ? (string)$row['portal_code'] : tx_generate_portal_code($role, $id),
        'fullName'                 => (string)$row['full_name'],
        'email'                    => (string)$row['email'],
        'phone'                    => isset($row['phone']) && $row['phone'] !== null ? (string)$row['phone'] : '',
        'title'                    => isset($row['title']) && $row['title'] !== null ? (string)$row['title'] : '',
        'role'                     => $role,
        'effectiveRole'            => $effectiveRole,
        'isActive'                 => (bool)($row['is_active'] ?? 1),
        'accessRestricted'         => !empty($row['access_restricted']),
        'readOnlyRestricted'       => !empty($row['read_only_restricted']),
        'adminDashboardRestricted' => $adminRestricted,
        'restrictionReason'        => isset($row['restriction_reason']) && $row['restriction_reason'] !== null ? (string)$row['restriction_reason'] : '',
        'lastLoginAt'              => isset($row['last_login_at']) && $row['last_login_at'] !== null ? (string)$row['last_login_at'] : null,
        'termsAcceptedAt'          => isset($row['terms_accepted_at']) && $row['terms_accepted_at'] !== null ? (string)$row['terms_accepted_at'] : null,
        'termsVersion'             => isset($row['terms_version']) && $row['terms_version'] !== null ? (string)$row['terms_version'] : null,
        'createdAt'                => (string)($row['created_at'] ?? ''),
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
        'SELECT u.`id`, u.`portal_code`, u.`full_name`, u.`email`, u.`phone`, u.`title`,
                u.`role`, u.`is_active`, u.`access_restricted`, u.`read_only_restricted`,
                u.`admin_dashboard_restricted`, u.`restriction_reason`, u.`last_login_at`,
                u.`terms_accepted_at`, u.`terms_version`, u.`created_at`
         FROM `portal_sessions` s
         INNER JOIN `portal_users` u ON u.`id` = s.`user_id`
         WHERE s.`token_hash` = ? AND s.`expires_at` > UTC_TIMESTAMP()
         LIMIT 1'
    );
    $stmt->execute([$tokenHash]);
    $row = $stmt->fetch();

    if (!$row || !(bool)$row['is_active'] || !empty($row['access_restricted'])) {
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

function tx_require_write_access(array $user): void
{
    if (!empty($user['readOnlyRestricted']) || !empty($user['accessRestricted']) || empty($user['isActive'])) {
        tx_json_response(403, [
            'success' => false,
            'message' => 'Action blocked: Your account is currently restricted to read-only access.',
        ]);
    }
}

function tx_is_staff_role(string $role): bool
{
    return $role === 'admin' || $role === 'staff';
}

function tx_require_staff(PDO $pdo): array
{
    $user = tx_require_auth($pdo);
    if (!tx_is_staff_role($user['effectiveRole'])) {
        tx_json_response(403, [
            'success' => false,
            'message' => 'Staff or administrator access is required for this action.',
        ]);
    }
    return $user;
}

function tx_require_admin(PDO $pdo): array
{
    $user = tx_require_auth($pdo);
    if ($user['effectiveRole'] !== 'admin') {
        tx_json_response(403, [
            'success' => false,
            'message' => 'Administrator privileges are required for this action.',
        ]);
    }
    return $user;
}

function tx_needs_admin_setup(PDO $pdo): bool
{
    $stmt = $pdo->query("SELECT COUNT(*) FROM `portal_users` WHERE `role` IN ('admin', 'staff')");
    return ((int)$stmt->fetchColumn()) === 0;
}

function tx_log_activity(
    PDO $pdo,
    ?array $actor,
    string $module,
    string $action,
    string $details = '',
    string $severity = 'info',
    ?string $targetType = null,
    $targetId = null,
    ?string $targetName = null
): void {
    try {
        if (!in_array($severity, ['info', 'warning', 'critical'], true)) {
            $severity = 'info';
        }
        $stmt = $pdo->prepare(
            'INSERT INTO `portal_activity_logs`
             (`actor_id`, `actor_name`, `actor_email`, `actor_role`, `module`, `action`, `details`, `severity`, `target_type`, `target_id`, `target_name`, `ip_address`)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $stmt->execute([
            $actor['id'] ?? null,
            tx_clean_str($actor['fullName'] ?? 'System', 150),
            isset($actor['email']) ? tx_clean_str($actor['email'], 191) : null,
            isset($actor['role']) ? tx_clean_str($actor['role'], 40) : null,
            tx_clean_str($module, 80),
            tx_clean_str($action, 160),
            tx_clean_str($details, 4000),
            $severity,
            $targetType !== null ? tx_clean_str($targetType, 60) : null,
            $targetId !== null ? tx_clean_str((string)$targetId, 80) : null,
            $targetName !== null ? tx_clean_str($targetName, 180) : null,
            tx_client_ip(),
        ]);
    } catch (Throwable $e) {
        error_log('[TechnoXian Audit Log] ' . $e->getMessage());
    }
}
