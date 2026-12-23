-- TechnoXian Nigeria Website Database Schema (MySQL 5.7+ / 8.0+ / MariaDB 10.3+)
-- Import this file via cPanel -> phpMyAdmin into your technoxiannigeria.com database.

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
  -- Section 1: Organization Details
  `entity_name` VARCHAR(200) NOT NULL,
  `address` VARCHAR(255) NOT NULL,
  `city_state_country` VARCHAR(200) NOT NULL,
  `rep_name` VARCHAR(150) NOT NULL,
  `rep_email` VARCHAR(191) NOT NULL,
  `rep_phone` VARCHAR(40) NOT NULL,
  -- Section 2: Liaison Details
  `liaison_full_name` VARCHAR(150) NOT NULL,
  `liaison_mobile` VARCHAR(40) NOT NULL,
  `liaison_email` VARCHAR(191) NOT NULL,
  `liaison_designation` VARCHAR(150) NOT NULL,
  -- Section 3: Team Coordinator / Captain Details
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

-- =====================================================================
-- TechnoXian Learning Portal (Students, Staff/Admin & Course Management)
-- =====================================================================

-- 8. Portal Users (Students, Staff, Admin)
CREATE TABLE IF NOT EXISTS `portal_users` (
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

-- 14. Course Announcements
CREATE TABLE IF NOT EXISTS `portal_announcements` (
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

