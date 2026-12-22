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
