<?php
declare(strict_types=1);

/**
 * Unified form submission endpoint for all 8 TechnoXian Nigeria forms.
 *
 * Accepts POST JSON:
 *   { "formType": "tech_centre|roboclub|nxr_lab|corporate|volunteer|wrc|contact|newsletter", "data": { ... }, "website": "" }
 */

require_once __DIR__ . '/db.php';

try {
    $config = tx_load_config();
} catch (Throwable $e) {
    header('Content-Type: application/json; charset=utf-8');
    tx_json_response(500, [
        'success' => false,
        'message' => 'Server database configuration is not set up yet.',
    ]);
}

tx_apply_cors($config);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    tx_json_response(405, [
        'success' => false,
        'message' => 'Method not allowed. Use POST.',
    ]);
}

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '', true);

if (!is_array($payload)) {
    tx_json_response(400, [
        'success' => false,
        'message' => 'Invalid JSON request body.',
    ]);
}

// Honeypot field: silently accept bot submissions without writing to DB
if (!empty($payload['website'])) {
    tx_json_response(200, [
        'success' => true,
        'message' => 'Submission received.',
    ]);
}

$formType = isset($payload['formType']) ? trim((string)$payload['formType']) : '';
$data = isset($payload['data']) && is_array($payload['data']) ? $payload['data'] : [];

function tx_str(array $data, string $key, int $maxLen = 255): string
{
    $val = isset($data[$key]) ? trim((string)$data[$key]) : '';
    if (function_exists('mb_substr')) {
        return mb_substr($val, 0, $maxLen, 'UTF-8');
    }
    return substr($val, 0, $maxLen);
}

function tx_require(array &$errors, string $key, string $val, string $label): void
{
    if ($val === '') {
        $errors[$key] = $label . ' is required.';
    }
}

function tx_require_email(array &$errors, string $key, string $val, string $label): void
{
    if ($val === '') {
        $errors[$key] = $label . ' is required.';
    } elseif (!filter_var($val, FILTER_VALIDATE_EMAIL)) {
        $errors[$key] = 'Please enter a valid email address for ' . $label . '.';
    }
}

$errors = [];
$ip = tx_client_ip();

try {
    $pdo = tx_get_pdo($config);

    switch ($formType) {
        case 'roboclub': {
            $firstName = tx_str($data, 'firstName', 100);
            $lastName = tx_str($data, 'lastName', 100);
            $mobileNumber = tx_str($data, 'mobileNumber', 40);
            $email = tx_str($data, 'email', 191);
            $cityOfResidence = tx_str($data, 'cityOfResidence', 150);
            $educationalLevel = tx_str($data, 'educationalLevel', 150);
            $learningModel = tx_str($data, 'learningModel', 50);
            $institutionOrParent = tx_str($data, 'institutionOrParent', 150);
            $learningFocus = tx_str($data, 'learningFocus', 150);
            $extraEnquiries = tx_str($data, 'extraEnquiries', 5000);

            tx_require($errors, 'firstName', $firstName, 'First Name');
            tx_require($errors, 'lastName', $lastName, 'Last Name');
            tx_require($errors, 'mobileNumber', $mobileNumber, 'Mobile Number');
            tx_require_email($errors, 'email', $email, 'Email Address');
            tx_require($errors, 'cityOfResidence', $cityOfResidence, 'Current City of Residence');
            tx_require($errors, 'educationalLevel', $educationalLevel, 'Educational Level');
            tx_require($errors, 'learningModel', $learningModel, 'Learning Model');
            tx_require($errors, 'institutionOrParent', $institutionOrParent, 'Institution or Parent');
            tx_require($errors, 'learningFocus', $learningFocus, 'Learning Focus');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO roboclub_registrations
                 (first_name, last_name, mobile_number, email, city_of_residence, educational_level, learning_model, institution_or_parent, learning_focus, extra_enquiries, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $firstName, $lastName, $mobileNumber, $email, $cityOfResidence,
                $educationalLevel, $learningModel, $institutionOrParent, $learningFocus,
                $extraEnquiries !== '' ? $extraEnquiries : null, $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your RoboClub interest registration has been submitted.',
            ]);
            break;
        }

        case 'nxr_lab': {
            $entityName = tx_str($data, 'entityName', 200);
            $address = tx_str($data, 'address', 255);
            $cityStateCountry = tx_str($data, 'cityStateCountry', 200);
            $repName = tx_str($data, 'repName', 150);
            $jobDesignation = tx_str($data, 'jobDesignation', 150);
            $repEmail = tx_str($data, 'repEmail', 191);
            $repPhone = tx_str($data, 'repPhone', 40);

            tx_require($errors, 'entityName', $entityName, 'Institute/Corporate/Entity Name');
            tx_require($errors, 'address', $address, 'Address');
            tx_require($errors, 'cityStateCountry', $cityStateCountry, 'City, State, Country');
            tx_require($errors, 'repName', $repName, "Name of Organization's Rep");
            tx_require($errors, 'jobDesignation', $jobDesignation, 'Job Designation');
            tx_require_email($errors, 'repEmail', $repEmail, "Email Address of Organization's Rep");
            tx_require($errors, 'repPhone', $repPhone, "Contact Number of Organization's Rep");

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO nxr_lab_inquiries
                 (entity_name, address, city_state_country, rep_name, job_designation, rep_email, rep_phone, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $entityName, $address, $cityStateCountry, $repName,
                $jobDesignation, $repEmail, $repPhone, $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your NXR LAB inquiry has been submitted.',
            ]);
            break;
        }

        case 'corporate': {
            $entityName = tx_str($data, 'entityName', 200);
            $address = tx_str($data, 'address', 255);
            $cityStateCountry = tx_str($data, 'cityStateCountry', 200);
            $repName = tx_str($data, 'repName', 150);
            $repEmail = tx_str($data, 'repEmail', 191);
            $repPhone = tx_str($data, 'repPhone', 40);

            $liaisonFullName = tx_str($data, 'liaisonFullName', 150);
            $liaisonMobile = tx_str($data, 'liaisonMobile', 40);
            $liaisonEmail = tx_str($data, 'liaisonEmail', 191);
            $liaisonDesignation = tx_str($data, 'liaisonDesignation', 150);

            $captainFullName = tx_str($data, 'captainFullName', 150);
            $captainMobile = tx_str($data, 'captainMobile', 40);
            $captainEmail = tx_str($data, 'captainEmail', 191);
            $clubName = tx_str($data, 'clubName', 150);
            $membershipPlan = tx_str($data, 'membershipPlan', 100);

            tx_require($errors, 'entityName', $entityName, 'Institute/Corporate/Entity Name');
            tx_require($errors, 'address', $address, 'Address');
            tx_require($errors, 'cityStateCountry', $cityStateCountry, 'City, State, Country');
            tx_require($errors, 'repName', $repName, "Name of Organization's Rep");
            tx_require_email($errors, 'repEmail', $repEmail, "Email Address of Organization's Rep");
            tx_require($errors, 'repPhone', $repPhone, "Contact Number of Organization's Rep");

            tx_require($errors, 'liaisonFullName', $liaisonFullName, 'Liaison Full Name');
            tx_require($errors, 'liaisonMobile', $liaisonMobile, 'Liaison Mobile Number');
            tx_require_email($errors, 'liaisonEmail', $liaisonEmail, 'Liaison Email Address');
            tx_require($errors, 'liaisonDesignation', $liaisonDesignation, 'Liaison Job Designation');

            tx_require($errors, 'captainFullName', $captainFullName, 'Team Coordinator/Captain Full Name');
            tx_require($errors, 'captainMobile', $captainMobile, 'Team Coordinator/Captain Mobile Number');
            tx_require_email($errors, 'captainEmail', $captainEmail, 'Team Coordinator/Captain Email Address');
            tx_require($errors, 'clubName', $clubName, 'Club Name');
            tx_require($errors, 'membershipPlan', $membershipPlan, 'Membership Plan');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please complete all required fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO corporate_registrations
                 (entity_name, address, city_state_country, rep_name, rep_email, rep_phone,
                  liaison_full_name, liaison_mobile, liaison_email, liaison_designation,
                  captain_full_name, captain_mobile, captain_email, club_name, membership_plan, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $entityName, $address, $cityStateCountry, $repName, $repEmail, $repPhone,
                $liaisonFullName, $liaisonMobile, $liaisonEmail, $liaisonDesignation,
                $captainFullName, $captainMobile, $captainEmail, $clubName, $membershipPlan, $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your Corporate Club registration has been submitted.',
            ]);
            break;
        }

        case 'volunteer': {
            $fullName = tx_str($data, 'fullName', 150);
            $mobileNumber = tx_str($data, 'mobileNumber', 40);
            $email = tx_str($data, 'email', 191);
            $cityOfResidence = tx_str($data, 'cityOfResidence', 150);
            $educationalLevel = tx_str($data, 'educationalLevel', 150);
            $institutionName = tx_str($data, 'institutionName', 200);
            $jobDesignation = tx_str($data, 'jobDesignation', 150);

            tx_require($errors, 'fullName', $fullName, 'Full Name');
            tx_require($errors, 'mobileNumber', $mobileNumber, 'Mobile Number');
            tx_require_email($errors, 'email', $email, 'Email Address');
            tx_require($errors, 'cityOfResidence', $cityOfResidence, 'Current City of Residence');
            tx_require($errors, 'educationalLevel', $educationalLevel, 'Educational Level');
            tx_require($errors, 'institutionName', $institutionName, 'Name of Institution');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO volunteer_registrations
                 (full_name, mobile_number, email, city_of_residence, educational_level, institution_name, job_designation, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $fullName, $mobileNumber, $email, $cityOfResidence,
                $educationalLevel, $institutionName,
                $jobDesignation !== '' ? $jobDesignation : null, $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your volunteer registration has been submitted.',
            ]);
            break;
        }

        case 'wrc': {
            $fullName = tx_str($data, 'fullName', 150);
            $mobileNumber = tx_str($data, 'mobileNumber', 40);
            $email = tx_str($data, 'email', 191);
            $cityOfResidence = tx_str($data, 'cityOfResidence', 150);
            $jobDesignation = tx_str($data, 'jobDesignation', 150);
            $interestCategory = tx_str($data, 'interestCategory', 150);
            $interestOther = tx_str($data, 'interestOther', 255);

            tx_require($errors, 'fullName', $fullName, 'Full Name');
            tx_require($errors, 'mobileNumber', $mobileNumber, 'Mobile Number');
            tx_require_email($errors, 'email', $email, 'Email Address');
            tx_require($errors, 'cityOfResidence', $cityOfResidence, 'Current City of Residence');
            tx_require($errors, 'jobDesignation', $jobDesignation, 'Job Designation');
            tx_require($errors, 'interestCategory', $interestCategory, 'Interested In');
            if ($interestCategory === 'Other' && $interestOther === '') {
                $errors['interestOther'] = 'Please specify your area of interest.';
            }

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO wrc_registrations
                 (full_name, mobile_number, email, city_of_residence, job_designation, interest_category, interest_other, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $fullName, $mobileNumber, $email, $cityOfResidence, $jobDesignation,
                $interestCategory, $interestCategory === 'Other' ? $interestOther : null, $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your World Robotics Championship registration has been submitted.',
            ]);
            break;
        }

        case 'contact': {
            $fullName = tx_str($data, 'fullName', 150);
            $email = tx_str($data, 'email', 191);
            $subject = tx_str($data, 'subject', 200);
            $message = tx_str($data, 'message', 5000);

            tx_require($errors, 'fullName', $fullName, 'Full Name');
            tx_require_email($errors, 'email', $email, 'Email Address');
            tx_require($errors, 'subject', $subject, 'Subject');
            tx_require($errors, 'message', $message, 'Message');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO contact_messages (full_name, email, subject, message, ip_address)
                 VALUES (?, ?, ?, ?, ?)'
            );
            $stmt->execute([$fullName, $email, $subject, $message, $ip]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thanks for your submission! We will get back to you shortly.',
            ]);
            break;
        }

        case 'newsletter': {
            $fullName = tx_str($data, 'fullName', 150);
            $email = strtolower(tx_str($data, 'email', 191));

            tx_require($errors, 'fullName', $fullName, 'Name');
            tx_require_email($errors, 'email', $email, 'Email Address');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please enter a valid name and email address.', 'errors' => $errors]);
            }

            $stmt = $pdo->prepare(
                'INSERT INTO newsletter_subscribers (full_name, email, ip_address)
                 VALUES (?, ?, ?)
                 ON DUPLICATE KEY UPDATE full_name = VALUES(full_name)'
            );
            $stmt->execute([$fullName, $email, $ip]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you for subscribing to our newsletter!',
            ]);
            break;
        }

        case 'tech_centre': {
            $schoolName = tx_str($data, 'schoolName', 200);
            $address = tx_str($data, 'address', 255);
            $cityState = tx_str($data, 'cityState', 200);
            $repName = tx_str($data, 'repName', 150);
            $jobDesignation = tx_str($data, 'jobDesignation', 150);
            $repEmail = tx_str($data, 'repEmail', 191);
            $repPhone = tx_str($data, 'repPhone', 40);
            $partnershipModel = tx_str($data, 'partnershipModel', 150);
            $studentCapacity = tx_str($data, 'studentCapacity', 120);
            $preferredWalkthrough = tx_str($data, 'preferredWalkthrough', 200);
            $notes = tx_str($data, 'notes', 5000);

            tx_require($errors, 'schoolName', $schoolName, 'School / Institution Name');
            tx_require($errors, 'address', $address, 'Campus Address');
            tx_require($errors, 'cityState', $cityState, 'Area, City & State');
            tx_require($errors, 'repName', $repName, 'School Representative Full Name');
            tx_require($errors, 'jobDesignation', $jobDesignation, 'Role / Job Designation');
            tx_require_email($errors, 'repEmail', $repEmail, 'Representative Email Address');
            tx_require($errors, 'repPhone', $repPhone, 'Representative Phone Number');
            tx_require($errors, 'partnershipModel', $partnershipModel, 'Preferred Partnership Model');
            tx_require($errors, 'studentCapacity', $studentCapacity, 'Estimated Cohort Capacity');

            if ($errors) {
                tx_json_response(422, ['success' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
            }

            // Ensure table exists even if schema.sql has not been manually re-imported yet
            $pdo->exec(
                "CREATE TABLE IF NOT EXISTS `tech_centre_partnerships` (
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
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
            );

            $stmt = $pdo->prepare(
                'INSERT INTO tech_centre_partnerships
                 (school_name, address, city_state, rep_name, job_designation, rep_email, rep_phone,
                  partnership_model, student_capacity, preferred_walkthrough, notes, ip_address)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $stmt->execute([
                $schoolName,
                $address,
                $cityState,
                $repName,
                $jobDesignation,
                $repEmail,
                $repPhone,
                $partnershipModel,
                $studentCapacity,
                $preferredWalkthrough !== '' ? $preferredWalkthrough : null,
                $notes !== '' ? $notes : null,
                $ip,
            ]);

            tx_json_response(201, [
                'success' => true,
                'id' => (int)$pdo->lastInsertId(),
                'message' => 'Thank you! Your School Tech Centre partnership & walkthrough request has been received. Our team will reach out within 24 hours.',
            ]);
            break;
        }

        default:
            tx_json_response(400, [
                'success' => false,
                'message' => 'Unsupported form type.',
            ]);
    }
} catch (PDOException $e) {
    error_log('TechnoXian DB error [' . $formType . ']: ' . $e->getMessage());
    tx_json_response(500, [
        'success' => false,
        'message' => 'Unable to save your submission right now. Please try again later.',
    ]);
} catch (Throwable $e) {
    error_log('TechnoXian API error [' . $formType . ']: ' . $e->getMessage());
    tx_json_response(500, [
        'success' => false,
        'message' => 'An unexpected error occurred while submitting the form.',
    ]);
}
