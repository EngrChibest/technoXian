-- TechnoXian Nigeria Website & Learning Portal Database Schema (MySQL 5.7+ / 8.0+ / MariaDB 10.3+)
-- Import this file via cPanel -> phpMyAdmin into your technoxiannigeria.com database.
-- All portal tables are also auto-created and safely migrated by public/api/portal_bootstrap.php.

SET NAMES utf8mb4;
SET time_zone = '+00:00';

-- 1. RoboClub Interest Form (/register)
CREATE TABLE IF NOT EXISTS `roboclub_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `first_name` VARCHAR(100) NOT NULL,
  `last_name` VARCHAR(100) NOT NULL,
  `mobile_number` VARCHAR(40) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `city_of_residence` VARCHAR(150) NOT NULL,
  `educational_level` VARCHAR(150) NOT NULL,
  `learning_model` VARCHAR(50) NOT NULL,
  `institution_or_parent` VARCHAR(150) NOT NULL,
  `learning_focus` VARCHAR(150) NOT NULL,
  `extra_enquiries` TEXT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_roboclub_email` (`email`),
  INDEX `idx_roboclub_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. NXR LAB Inquiry Form (/nxr-lab-form)
CREATE TABLE IF NOT EXISTS `nxr_lab_inquiries` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `entity_name` VARCHAR(200) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city_state_country` VARCHAR(200) NOT NULL,
  `rep_name` VARCHAR(150) NOT NULL,
  `job_designation` VARCHAR(150) NOT NULL,
  `rep_email` VARCHAR(191) NOT NULL,
  `rep_phone` VARCHAR(40) NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_nxr_email` (`rep_email`),
  INDEX `idx_nxr_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Corporate Club / Organization Details Form (/corporate-form)
CREATE TABLE IF NOT EXISTS `corporate_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `entity_name` VARCHAR(200) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city_state_country` VARCHAR(200) NOT NULL,
  `rep_name` VARCHAR(150) NOT NULL,
  `rep_email` VARCHAR(191) NOT NULL,
  `rep_phone` VARCHAR(40) NOT NULL,
  `liaison_full_name` VARCHAR(150) NOT NULL,
  `liaison_mobile` VARCHAR(40) NOT NULL,
  `liaison_email` VARCHAR(191) NOT NULL,
  `liaison_designation` VARCHAR(150) NOT NULL,
  `captain_full_name` VARCHAR(150) NOT NULL,
  `captain_mobile` VARCHAR(40) NOT NULL,
  `captain_email` VARCHAR(191) NOT NULL,
  `club_name` VARCHAR(150) NOT NULL,
  `membership_plan` VARCHAR(100) NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_corporate_rep_email` (`rep_email`),
  INDEX `idx_corporate_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Volunteer Registration Form (/volunteer-form)
CREATE TABLE IF NOT EXISTS `volunteer_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(150) NOT NULL,
  `mobile_number` VARCHAR(40) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `city_of_residence` VARCHAR(150) NOT NULL,
  `educational_level` VARCHAR(150) NOT NULL,
  `institution_name` VARCHAR(200) NOT NULL,
  `job_designation` VARCHAR(150) NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_volunteer_email` (`email`),
  INDEX `idx_volunteer_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. World Robotics Championship (WRC / PopUp) Registration Form (/popup)
CREATE TABLE IF NOT EXISTS `wrc_registrations` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(150) NOT NULL,
  `mobile_number` VARCHAR(40) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `city_of_residence` VARCHAR(150) NOT NULL,
  `job_designation` VARCHAR(150) NOT NULL,
  `interest_category` VARCHAR(150) NOT NULL,
  `interest_other` VARCHAR(255) NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_wrc_email` (`email`),
  INDEX `idx_wrc_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Contact Us Form (/contact)
CREATE TABLE IF NOT EXISTS `contact_messages` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `subject` VARCHAR(200) NOT NULL,
  `message` TEXT NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_contact_email` (`email`),
  INDEX `idx_contact_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Newsletter Subscriptions (Home page)
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(191) NOT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_newsletter_email` (`email`),
  INDEX `idx_newsletter_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7b. School Tech Centre Partnership & Walkthrough Requests (/tech-centre-form)
CREATE TABLE IF NOT EXISTS `tech_centre_partnerships` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `school_name` VARCHAR(200) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city_state` VARCHAR(200) NOT NULL,
  `rep_name` VARCHAR(150) NOT NULL,
  `job_designation` VARCHAR(150) NOT NULL,
  `rep_email` VARCHAR(191) NOT NULL,
  `rep_phone` VARCHAR(40) NOT NULL,
  `partnership_model` VARCHAR(150) NOT NULL,
  `student_capacity` VARCHAR(120) NOT NULL,
  `preferred_walkthrough` VARCHAR(200) NULL,
  `notes` TEXT NULL,
  `ip_address` VARCHAR(45) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_tech_centre_email` (`rep_email`),
  INDEX `idx_tech_centre_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================================
-- TechnoXian Learning Portal (Students, Staff/Admin & Full LMS Suite)
-- =====================================================================

-- 8. Portal Users (Students, Staff, Admin + Access Controls)
CREATE TABLE IF NOT EXISTS `portal_users` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Portal Auth Sessions (HttpOnly Cookie Token Store)
CREATE TABLE IF NOT EXISTS `portal_sessions` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Courses Managed by Staff/Admin
CREATE TABLE IF NOT EXISTS `portal_courses` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Student Course Applications, Payment Proof & Admin Verification
CREATE TABLE IF NOT EXISTS `portal_enrollments` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Course Lessons / Study Materials (Unlocked for Approved Students)
CREATE TABLE IF NOT EXISTS `portal_lessons` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Student Lesson Completion Progress
CREATE TABLE IF NOT EXISTS `portal_lesson_progress` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `student_id` INT UNSIGNED NOT NULL,
  `lesson_id` INT UNSIGNED NOT NULL,
  `completed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uniq_portal_progress_student_lesson` (`student_id`, `lesson_id`),
  CONSTRAINT `fk_portal_progress_student` FOREIGN KEY (`student_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_portal_progress_lesson` FOREIGN KEY (`lesson_id`) REFERENCES `portal_lessons`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Course & Global Announcements (course_id NULL = Portal-wide broadcast)
CREATE TABLE IF NOT EXISTS `portal_announcements` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Course Attendance Register
CREATE TABLE IF NOT EXISTS `portal_attendance` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. Weekly Timetable / Class Schedule
CREATE TABLE IF NOT EXISTS `portal_timetable` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. CBT Quizzes & Assessments
CREATE TABLE IF NOT EXISTS `portal_quizzes` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. CBT Quiz Attempts (Supports Auto-Save, Resume & Early Submission)
CREATE TABLE IF NOT EXISTS `portal_quiz_attempts` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. Course Grades & Evaluations
CREATE TABLE IF NOT EXISTS `portal_grades` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. Issued Course Completion Certificates
CREATE TABLE IF NOT EXISTS `portal_certificates` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. Forensic System Activity Logs (Persistent Audit Trail)
CREATE TABLE IF NOT EXISTS `portal_activity_logs` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 22. Portal Notification Read Tracking (Per-User Unread Bell State)
CREATE TABLE IF NOT EXISTS `portal_notification_reads` (
  `user_id` INT UNSIGNED NOT NULL,
  `notif_key` VARCHAR(120) NOT NULL,
  `read_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`, `notif_key`),
  INDEX `idx_portal_notif_reads_at` (`read_at`),
  CONSTRAINT `fk_portal_notif_reads_user` FOREIGN KEY (`user_id`) REFERENCES `portal_users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 23. Website Content Manager (CMS) Tables
CREATE TABLE IF NOT EXISTS `site_partners` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(160) NOT NULL,
  `logo_url` VARCHAR(500) NOT NULL,
  `website_url` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_by` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_site_partners_active_order` (`is_active`, `sort_order`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_events` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `title` VARCHAR(200) NOT NULL,
  `event_date` VARCHAR(120) NOT NULL,
  `location` VARCHAR(160) NOT NULL,
  `description` TEXT NOT NULL,
  `image_url` VARCHAR(500) NOT NULL,
  `link_url` VARCHAR(500) NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_by` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_site_events_active_order` (`is_active`, `sort_order`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_stories` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `author` VARCHAR(140) NOT NULL,
  `role` VARCHAR(160) NOT NULL,
  `category` VARCHAR(80) NOT NULL DEFAULT 'Community Story',
  `quote` TEXT NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_by` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_site_stories_active_order` (`is_active`, `sort_order`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_gallery` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `image_url` VARCHAR(500) NOT NULL,
  `caption` VARCHAR(255) NOT NULL,
  `placement` ENUM('both', 'home', 'about') NOT NULL DEFAULT 'both',
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_by` INT UNSIGNED NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_site_gallery_active_order` (`is_active`, `placement`, `sort_order`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `site_cms_settings` (
  `setting_key` VARCHAR(80) NOT NULL,
  `setting_value` VARCHAR(255) NOT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
