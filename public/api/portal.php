<?php
declare(strict_types=1);

/**
 * TechnoXian Learning Portal API — Courses, Applications, Payment Verification,
 * Lessons, Progress & Announcements.
 *
 * Student enrollment workflow:
 *   1. Student applies for a published course (`apply_course`) -> pending_payment or payment_submitted
 *   2. Student submits/resubmits payment details (`submit_payment`) -> payment_submitted
 *   3. Admin/Staff verifies payment (`review_enrollment`) -> approved or rejected
 *   4. Only `approved` students can view course lessons/materials/announcements and track progress
 */

require_once __DIR__ . '/portal_bootstrap.php';
require_once __DIR__ . '/portal_extra_routes.php';

function tx_format_course(array $row): array
{
    return [
        'id'                       => (int)$row['id'],
        'code'                     => (string)$row['code'],
        'title'                    => (string)$row['title'],
        'category'                 => (string)$row['category'],
        'description'              => (string)$row['description'],
        'learningModel'            => (string)$row['learning_model'],
        'duration'                 => (string)$row['duration'],
        'feeNgn'                   => (float)$row['fee_ngn'],
        'paymentInstructions'      => $row['payment_instructions'] !== null ? (string)$row['payment_instructions'] : '',
        'schedule'                 => $row['schedule'] !== null ? (string)$row['schedule'] : '',
        'capacity'                 => (int)$row['capacity'],
        'status'                   => (string)$row['status'],
        'instructorName'           => $row['instructor_name'] !== null ? (string)$row['instructor_name'] : '',
        'lessonCount'              => isset($row['lesson_count']) ? (int)$row['lesson_count'] : 0,
        'approvedCount'            => isset($row['approved_count']) ? (int)$row['approved_count'] : 0,
        'pendingVerificationCount' => isset($row['pending_verification_count']) ? (int)$row['pending_verification_count'] : 0,
        'createdAt'                => (string)$row['created_at'],
    ];
}

function tx_format_enrollment(array $row): array
{
    return [
        'id'                 => (int)$row['id'],
        'studentId'          => (int)$row['student_id'],
        'courseId'           => (int)$row['course_id'],
        'status'             => (string)$row['status'],
        'paymentAmount'      => $row['payment_amount'] !== null ? (float)$row['payment_amount'] : null,
        'paymentMethod'      => $row['payment_method'] !== null ? (string)$row['payment_method'] : '',
        'paymentReference'   => $row['payment_reference'] !== null ? (string)$row['payment_reference'] : '',
        'paymentNote'        => $row['payment_note'] !== null ? (string)$row['payment_note'] : '',
        'paymentSubmittedAt' => $row['payment_submitted_at'] !== null ? (string)$row['payment_submitted_at'] : null,
        'verifiedByName'     => isset($row['verified_by_name']) && $row['verified_by_name'] !== null ? (string)$row['verified_by_name'] : '',
        'verifiedAt'         => $row['verified_at'] !== null ? (string)$row['verified_at'] : null,
        'adminRemarks'       => $row['admin_remarks'] !== null ? (string)$row['admin_remarks'] : '',
        'appliedAt'          => (string)$row['applied_at'],
        'studentName'        => isset($row['student_name']) ? (string)$row['student_name'] : '',
        'studentEmail'       => isset($row['student_email']) ? (string)$row['student_email'] : '',
        'studentPhone'       => isset($row['student_phone']) && $row['student_phone'] !== null ? (string)$row['student_phone'] : '',
        'courseCode'         => isset($row['course_code']) ? (string)$row['course_code'] : '',
        'courseTitle'        => isset($row['course_title']) ? (string)$row['course_title'] : '',
        'courseCategory'     => isset($row['course_category']) ? (string)$row['course_category'] : '',
        'courseFeeNgn'       => isset($row['course_fee_ngn']) ? (float)$row['course_fee_ngn'] : 0.0,
        'courseModel'        => isset($row['course_model']) ? (string)$row['course_model'] : '',
        'courseSchedule'     => isset($row['course_schedule']) && $row['course_schedule'] !== null ? (string)$row['course_schedule'] : '',
        'paymentInstructions'=> isset($row['payment_instructions']) && $row['payment_instructions'] !== null ? (string)$row['payment_instructions'] : '',
        'lessonCount'        => isset($row['lesson_count']) ? (int)$row['lesson_count'] : 0,
        'completedLessons'   => isset($row['completed_lessons']) ? (int)$row['completed_lessons'] : 0,
    ];
}

function tx_format_lesson(array $row): array
{
    return [
        'id'              => (int)$row['id'],
        'courseId'        => (int)$row['course_id'],
        'moduleOrder'     => (int)$row['module_order'],
        'title'           => (string)$row['title'],
        'summary'         => $row['summary'] !== null ? (string)$row['summary'] : '',
        'content'         => (string)$row['content'],
        'resourceUrl'     => $row['resource_url'] !== null ? (string)$row['resource_url'] : '',
        'durationMinutes' => $row['duration_minutes'] !== null ? (int)$row['duration_minutes'] : null,
        'createdAt'       => (string)$row['created_at'],
    ];
}

function tx_format_announcement(array $row): array
{
    return [
        'id'         => (int)$row['id'],
        'courseId'   => (int)$row['course_id'],
        'title'      => (string)$row['title'],
        'body'       => (string)$row['body'],
        'authorName' => isset($row['author_name']) && $row['author_name'] !== null ? (string)$row['author_name'] : 'TechnoXian Staff',
        'createdAt'  => (string)$row['created_at'],
    ];
}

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
    $action = trim((string)($_GET['action'] ?? ''));

    // =====================================================================
    // GET ROUTES
    // =====================================================================
    if ($method === 'GET') {
        if ($action === 'student_overview') {
            $user = tx_require_auth($pdo);

            $coursesStmt = $pdo->query(
                "SELECT c.*,
                        (SELECT COUNT(*) FROM `portal_lessons` l WHERE l.`course_id` = c.`id`) AS `lesson_count`,
                        (SELECT COUNT(*) FROM `portal_enrollments` e WHERE e.`course_id` = c.`id` AND e.`status` = 'approved') AS `approved_count`
                 FROM `portal_courses` c
                 WHERE c.`status` = 'published'
                 ORDER BY c.`created_at` DESC, c.`id` DESC"
            );
            $courses = array_map('tx_format_course', $coursesStmt->fetchAll());

            $enrollStmt = $pdo->prepare(
                "SELECT e.*,
                        c.`code` AS `course_code`,
                        c.`title` AS `course_title`,
                        c.`category` AS `course_category`,
                        c.`fee_ngn` AS `course_fee_ngn`,
                        c.`learning_model` AS `course_model`,
                        c.`schedule` AS `course_schedule`,
                        c.`payment_instructions`,
                        v.`full_name` AS `verified_by_name`,
                        (SELECT COUNT(*) FROM `portal_lessons` l WHERE l.`course_id` = e.`course_id`) AS `lesson_count`,
                        (SELECT COUNT(*)
                           FROM `portal_lesson_progress` p
                           INNER JOIN `portal_lessons` l2 ON l2.`id` = p.`lesson_id`
                           WHERE p.`student_id` = e.`student_id` AND l2.`course_id` = e.`course_id`
                        ) AS `completed_lessons`
                 FROM `portal_enrollments` e
                 INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                 LEFT JOIN `portal_users` v ON v.`id` = e.`verified_by`
                 WHERE e.`student_id` = ?
                 ORDER BY e.`updated_at` DESC, e.`id` DESC"
            );
            $enrollStmt->execute([$user['id']]);
            $enrollments = array_map('tx_format_enrollment', $enrollStmt->fetchAll());

            tx_json_response(200, [
                'success'     => true,
                'courses'     => $courses,
                'enrollments' => $enrollments,
            ]);
        }

        if ($action === 'staff_overview') {
            tx_require_staff($pdo);

            $coursesStmt = $pdo->query(
                "SELECT c.*,
                        (SELECT COUNT(*) FROM `portal_lessons` l WHERE l.`course_id` = c.`id`) AS `lesson_count`,
                        (SELECT COUNT(*) FROM `portal_enrollments` e WHERE e.`course_id` = c.`id` AND e.`status` = 'approved') AS `approved_count`,
                        (SELECT COUNT(*) FROM `portal_enrollments` e2 WHERE e2.`course_id` = c.`id` AND e2.`status` = 'payment_submitted') AS `pending_verification_count`
                 FROM `portal_courses` c
                 ORDER BY c.`created_at` DESC, c.`id` DESC"
            );
            $courses = array_map('tx_format_course', $coursesStmt->fetchAll());

            $enrollStmt = $pdo->query(
                "SELECT e.*,
                        u.`full_name` AS `student_name`,
                        u.`email` AS `student_email`,
                        u.`phone` AS `student_phone`,
                        c.`code` AS `course_code`,
                        c.`title` AS `course_title`,
                        c.`category` AS `course_category`,
                        c.`fee_ngn` AS `course_fee_ngn`,
                        c.`learning_model` AS `course_model`,
                        v.`full_name` AS `verified_by_name`,
                        (SELECT COUNT(*) FROM `portal_lessons` l WHERE l.`course_id` = e.`course_id`) AS `lesson_count`,
                        (SELECT COUNT(*)
                           FROM `portal_lesson_progress` p
                           INNER JOIN `portal_lessons` l2 ON l2.`id` = p.`lesson_id`
                           WHERE p.`student_id` = e.`student_id` AND l2.`course_id` = e.`course_id`
                        ) AS `completed_lessons`
                 FROM `portal_enrollments` e
                 INNER JOIN `portal_users` u ON u.`id` = e.`student_id`
                 INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                 LEFT JOIN `portal_users` v ON v.`id` = e.`verified_by`
                 ORDER BY FIELD(e.`status`, 'payment_submitted', 'pending_payment', 'rejected', 'approved'), e.`updated_at` DESC"
            );
            $enrollments = array_map('tx_format_enrollment', $enrollStmt->fetchAll());

            $usersStmt = $pdo->query(
                'SELECT `id`, `portal_code`, `full_name`, `email`, `phone`, `title`, `role`, `is_active`,
                        `access_restricted`, `read_only_restricted`, `admin_dashboard_restricted`,
                        `restriction_reason`, `last_login_at`, `created_at`
                 FROM `portal_users`
                 ORDER BY FIELD(`role`, \'admin\', \'staff\', \'student\'), `created_at` DESC'
            );
            $users = array_map('tx_format_user', $usersStmt->fetchAll());

            $verifiedRevenue = 0.0;
            foreach ($enrollments as $enr) {
                if ($enr['status'] === 'approved') {
                    $verifiedRevenue += (float)($enr['paymentAmount'] !== null ? $enr['paymentAmount'] : $enr['courseFeeNgn']);
                }
            }

            $totalLeads = 0;
            foreach (['tech_centre_partnerships', 'roboclub_registrations', 'nxr_lab_inquiries', 'corporate_registrations', 'volunteer_registrations', 'wrc_registrations', 'contact_messages', 'newsletter_subscribers'] as $tbl) {
                try {
                    $totalLeads += (int)$pdo->query("SELECT COUNT(*) FROM `{$tbl}`")->fetchColumn();
                } catch (Throwable $ignored) {}
            }

            $stats = [
                'totalCourses'             => count($courses),
                'publishedCourses'         => count(array_filter($courses, function ($c) { return $c['status'] === 'published'; })),
                'pendingVerifications'     => count(array_filter($enrollments, function ($e) { return $e['status'] === 'payment_submitted'; })),
                'approvedEnrollments'      => count(array_filter($enrollments, function ($e) { return $e['status'] === 'approved'; })),
                'totalStudents'            => count(array_filter($users, function ($u) { return $u['role'] === 'student'; })),
                'totalStaff'               => count(array_filter($users, function ($u) { return $u['role'] === 'staff' || $u['role'] === 'admin'; })),
                'verifiedRevenueNgn'       => $verifiedRevenue,
                'totalWebsiteLeads'        => $totalLeads,
            ];

            tx_json_response(200, [
                'success'     => true,
                'stats'       => $stats,
                'courses'     => $courses,
                'enrollments' => $enrollments,
                'users'       => $users,
            ]);
        }

        if ($action === 'course_detail') {
            $user = tx_require_auth($pdo);
            $courseId = (int)($_GET['courseId'] ?? 0);
            if ($courseId <= 0) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid course ID.']);
            }

            $courseStmt = $pdo->prepare(
                "SELECT c.*,
                        (SELECT COUNT(*) FROM `portal_lessons` l WHERE l.`course_id` = c.`id`) AS `lesson_count`,
                        (SELECT COUNT(*) FROM `portal_enrollments` e WHERE e.`course_id` = c.`id` AND e.`status` = 'approved') AS `approved_count`
                 FROM `portal_courses` c
                 WHERE c.`id` = ?
                 LIMIT 1"
            );
            $courseStmt->execute([$courseId]);
            $courseRow = $courseStmt->fetch();
            if (!$courseRow) {
                tx_json_response(404, ['success' => false, 'message' => 'Course not found.']);
            }

            $isStaff = tx_is_staff_role($user['role']);
            $enrollment = null;
            $hasCourseAccess = $isStaff;

            if (!$isStaff) {
                $eStmt = $pdo->prepare(
                    "SELECT e.*,
                            c.`code` AS `course_code`,
                            c.`title` AS `course_title`,
                            c.`fee_ngn` AS `course_fee_ngn`,
                            c.`payment_instructions`,
                            v.`full_name` AS `verified_by_name`
                     FROM `portal_enrollments` e
                     INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                     LEFT JOIN `portal_users` v ON v.`id` = e.`verified_by`
                     WHERE e.`student_id` = ? AND e.`course_id` = ?
                     LIMIT 1"
                );
                $eStmt->execute([$user['id'], $courseId]);
                $eRow = $eStmt->fetch();
                if ($eRow) {
                    $enrollment = tx_format_enrollment($eRow);
                    $hasCourseAccess = ($eRow['status'] === 'approved');
                }
                if ($courseRow['status'] !== 'published' && !$enrollment) {
                    tx_json_response(404, ['success' => false, 'message' => 'Course not found.']);
                }
            }

            $lessons = [];
            $announcements = [];
            $completedLessonIds = [];

            if ($hasCourseAccess) {
                $lStmt = $pdo->prepare(
                    'SELECT * FROM `portal_lessons` WHERE `course_id` = ? ORDER BY `module_order` ASC, `id` ASC'
                );
                $lStmt->execute([$courseId]);
                $lessons = array_map('tx_format_lesson', $lStmt->fetchAll());

                $aStmt = $pdo->prepare(
                    'SELECT a.*, u.`full_name` AS `author_name`
                     FROM `portal_announcements` a
                     LEFT JOIN `portal_users` u ON u.`id` = a.`author_id`
                     WHERE a.`course_id` = ?
                     ORDER BY a.`created_at` DESC, a.`id` DESC'
                );
                $aStmt->execute([$courseId]);
                $announcements = array_map('tx_format_announcement', $aStmt->fetchAll());

                if (!$isStaff) {
                    $pStmt = $pdo->prepare(
                        'SELECT p.`lesson_id`
                         FROM `portal_lesson_progress` p
                         INNER JOIN `portal_lessons` l ON l.`id` = p.`lesson_id`
                         WHERE p.`student_id` = ? AND l.`course_id` = ?'
                    );
                    $pStmt->execute([$user['id'], $courseId]);
                    $completedLessonIds = array_map('intval', $pStmt->fetchAll(PDO::FETCH_COLUMN));
                }
            }

            tx_json_response(200, [
                'success'            => true,
                'course'             => tx_format_course($courseRow),
                'enrollment'         => $enrollment,
                'accessLocked'       => !$hasCourseAccess,
                'lessons'            => $lessons,
                'announcements'      => $announcements,
                'completedLessonIds' => $completedLessonIds,
            ]);
        }

        if (tx_handle_extra_get_routes($pdo, $action)) {
            exit;
        }

        tx_json_response(400, ['success' => false, 'message' => 'Unsupported GET action.']);
    }

    // =====================================================================
    // POST ROUTES
    // =====================================================================
    if ($method !== 'POST') {
        tx_json_response(405, ['success' => false, 'message' => 'Method not allowed.']);
    }

    $payload = tx_read_json_body();

    // --- Student: Apply for a course (with optional immediate payment submission) ---
    if ($action === 'apply_course') {
        $user = tx_require_auth($pdo);
        tx_require_write_access($user);
        if ($user['role'] !== 'student') {
            tx_json_response(403, ['success' => false, 'message' => 'Only student accounts can apply for courses.']);
        }

        $courseId = (int)($payload['courseId'] ?? 0);
        if ($courseId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Please select a valid course.']);
        }

        $cStmt = $pdo->prepare('SELECT * FROM `portal_courses` WHERE `id` = ? AND `status` = \'published\' LIMIT 1');
        $cStmt->execute([$courseId]);
        $course = $cStmt->fetch();
        if (!$course) {
            tx_json_response(404, ['success' => false, 'message' => 'This course is not currently open for registration.']);
        }

        $dupStmt = $pdo->prepare('SELECT `id`, `status` FROM `portal_enrollments` WHERE `student_id` = ? AND `course_id` = ? LIMIT 1');
        $dupStmt->execute([$user['id'], $courseId]);
        $existing = $dupStmt->fetch();
        if ($existing) {
            tx_json_response(409, [
                'success' => false,
                'message' => 'You have already applied for this course. Check "Applications & Payments" to manage your payment status.',
            ]);
        }

        $capStmt = $pdo->prepare("SELECT COUNT(*) FROM `portal_enrollments` WHERE `course_id` = ? AND `status` = 'approved'");
        $capStmt->execute([$courseId]);
        if ((int)$capStmt->fetchColumn() >= (int)$course['capacity']) {
            tx_json_response(409, [
                'success' => false,
                'message' => 'This course has reached its maximum student capacity.',
            ]);
        }

        $paymentMethod = tx_clean_str($payload['paymentMethod'] ?? '', 80);
        $paymentReference = tx_clean_str($payload['paymentReference'] ?? '', 150);
        $paymentNote = tx_clean_str($payload['paymentNote'] ?? '', 1000);
        $hasPaymentDetails = ($paymentReference !== '');
        $paymentAmount = null;

        if ($hasPaymentDetails) {
            if ($paymentMethod === '') {
                tx_json_response(422, [
                    'success' => false,
                    'message' => 'Please select a payment method when submitting a payment reference.',
                    'errors'  => ['paymentMethod' => 'Payment Method is required.'],
                ]);
            }
            $rawAmount = $payload['paymentAmount'] ?? $course['fee_ngn'];
            if (!is_numeric($rawAmount) || (float)$rawAmount < 0) {
                tx_json_response(422, [
                    'success' => false,
                    'message' => 'Please enter a valid payment amount.',
                    'errors'  => ['paymentAmount' => 'Enter a valid numeric amount.'],
                ]);
            }
            $paymentAmount = (float)$rawAmount;
        }

        $status = $hasPaymentDetails ? 'payment_submitted' : 'pending_payment';
        $submittedAt = $hasPaymentDetails ? gmdate('Y-m-d H:i:s') : null;

        $ins = $pdo->prepare(
            'INSERT INTO `portal_enrollments`
                (`student_id`, `course_id`, `status`, `payment_amount`, `payment_method`, `payment_reference`, `payment_note`, `payment_submitted_at`)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
        );
        $ins->execute([
            $user['id'],
            $courseId,
            $status,
            $paymentAmount,
            $hasPaymentDetails ? $paymentMethod : null,
            $hasPaymentDetails ? $paymentReference : null,
            $paymentNote !== '' ? $paymentNote : null,
            $submittedAt,
        ]);

        tx_json_response(201, [
            'success' => true,
            'id'      => (int)$pdo->lastInsertId(),
            'status'  => $status,
            'message' => $hasPaymentDetails
                ? 'Application and payment details submitted! An administrator will verify your payment and approve course access.'
                : 'Application saved. Please complete payment and submit your payment reference for admin verification.',
        ]);
    }

    // --- Student: Submit or resubmit payment details for an application ---
    if ($action === 'submit_payment') {
        $user = tx_require_auth($pdo);
        tx_require_write_access($user);
        if ($user['role'] !== 'student') {
            tx_json_response(403, ['success' => false, 'message' => 'Only student accounts can submit course payments.']);
        }

        $enrollmentId = (int)($payload['enrollmentId'] ?? 0);
        $paymentMethod = tx_clean_str($payload['paymentMethod'] ?? '', 80);
        $paymentReference = tx_clean_str($payload['paymentReference'] ?? '', 150);
        $paymentNote = tx_clean_str($payload['paymentNote'] ?? '', 1000);
        $rawAmount = $payload['paymentAmount'] ?? '';

        $errors = [];
        if ($paymentMethod === '') {
            $errors['paymentMethod'] = 'Payment Method is required.';
        }
        if ($paymentReference === '') {
            $errors['paymentReference'] = 'Transaction Reference / Receipt ID is required.';
        }
        if ($rawAmount === '' || !is_numeric($rawAmount) || (float)$rawAmount < 0) {
            $errors['paymentAmount'] = 'Please enter a valid payment amount.';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please complete all required payment details.',
                'errors'  => $errors,
            ]);
        }

        $stmt = $pdo->prepare('SELECT * FROM `portal_enrollments` WHERE `id` = ? AND `student_id` = ? LIMIT 1');
        $stmt->execute([$enrollmentId, $user['id']]);
        $row = $stmt->fetch();
        if (!$row) {
            tx_json_response(404, ['success' => false, 'message' => 'Course application not found.']);
        }

        if ($row['status'] === 'approved') {
            tx_json_response(409, ['success' => false, 'message' => 'This enrollment has already been approved.']);
        }

        $upd = $pdo->prepare(
            "UPDATE `portal_enrollments`
             SET `status` = 'payment_submitted',
                 `payment_amount` = ?,
                 `payment_method` = ?,
                 `payment_reference` = ?,
                 `payment_note` = ?,
                 `payment_submitted_at` = UTC_TIMESTAMP(),
                 `admin_remarks` = NULL
             WHERE `id` = ?"
        );
        $upd->execute([
            (float)$rawAmount,
            $paymentMethod,
            $paymentReference,
            $paymentNote !== '' ? $paymentNote : null,
            $enrollmentId,
        ]);

        tx_json_response(200, [
            'success' => true,
            'message' => 'Payment details submitted! Your enrollment is now awaiting admin verification and approval.',
        ]);
    }

    // --- Student: Withdraw unapproved application ---
    if ($action === 'withdraw_application') {
        $user = tx_require_auth($pdo);
        $enrollmentId = (int)($payload['enrollmentId'] ?? 0);

        $stmt = $pdo->prepare('SELECT `id`, `status` FROM `portal_enrollments` WHERE `id` = ? AND `student_id` = ? LIMIT 1');
        $stmt->execute([$enrollmentId, $user['id']]);
        $row = $stmt->fetch();
        if (!$row) {
            tx_json_response(404, ['success' => false, 'message' => 'Application not found.']);
        }
        if (!in_array($row['status'], ['pending_payment', 'rejected'], true)) {
            tx_json_response(409, ['success' => false, 'message' => 'Only pending or rejected applications can be withdrawn.']);
        }

        $del = $pdo->prepare('DELETE FROM `portal_enrollments` WHERE `id` = ?');
        $del->execute([$enrollmentId]);

        tx_json_response(200, ['success' => true, 'message' => 'Application withdrawn.']);
    }

    // --- Student: Mark lesson complete/incomplete (approved courses only) ---
    if ($action === 'toggle_lesson_progress') {
        $user = tx_require_auth($pdo);
        $lessonId = (int)($payload['lessonId'] ?? 0);
        if ($lessonId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid lesson ID.']);
        }

        $checkStmt = $pdo->prepare(
            "SELECT l.`id`
             FROM `portal_lessons` l
             INNER JOIN `portal_enrollments` e ON e.`course_id` = l.`course_id`
             WHERE l.`id` = ? AND e.`student_id` = ? AND e.`status` = 'approved'
             LIMIT 1"
        );
        $checkStmt->execute([$lessonId, $user['id']]);
        if (!$checkStmt->fetch()) {
            tx_json_response(403, ['success' => false, 'message' => 'You must be approved for this course to track lesson progress.']);
        }

        $existingStmt = $pdo->prepare(
            'SELECT `id` FROM `portal_lesson_progress` WHERE `student_id` = ? AND `lesson_id` = ? LIMIT 1'
        );
        $existingStmt->execute([$user['id'], $lessonId]);
        $existing = $existingStmt->fetch();

        if ($existing) {
            $del = $pdo->prepare('DELETE FROM `portal_lesson_progress` WHERE `id` = ?');
            $del->execute([(int)$existing['id']]);
            tx_json_response(200, ['success' => true, 'completed' => false]);
        } else {
            $ins = $pdo->prepare('INSERT INTO `portal_lesson_progress` (`student_id`, `lesson_id`) VALUES (?, ?)');
            $ins->execute([$user['id'], $lessonId]);
            tx_json_response(200, ['success' => true, 'completed' => true]);
        }
    }

    // --- Staff/Admin: Create or update course ---
    if ($action === 'save_course') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $id = (int)($payload['id'] ?? 0);
        $code = strtoupper(tx_clean_str($payload['code'] ?? '', 32));
        $title = tx_clean_str($payload['title'] ?? '', 200);
        $category = tx_clean_str($payload['category'] ?? 'Robotics', 100);
        $description = tx_clean_str($payload['description'] ?? '', 4000);
        $learningModel = tx_clean_str($payload['learningModel'] ?? 'Virtual', 30);
        $duration = tx_clean_str($payload['duration'] ?? '8 Weeks', 80);
        $feeRaw = $payload['feeNgn'] ?? 0;
        $paymentInstructions = tx_clean_str($payload['paymentInstructions'] ?? '', 2000);
        $schedule = tx_clean_str($payload['schedule'] ?? '', 150);
        $capacity = (int)($payload['capacity'] ?? 30);
        $status = tx_clean_str($payload['status'] ?? 'published', 20);
        $instructorName = tx_clean_str($payload['instructorName'] ?? $actor['fullName'], 150);

        if (!in_array($learningModel, ['Virtual', 'Hybrid', 'In-Person'], true)) {
            $learningModel = 'Virtual';
        }
        if (!in_array($status, ['published', 'draft', 'archived'], true)) {
            $status = 'published';
        }
        if ($capacity < 1) {
            $capacity = 30;
        }

        $errors = [];
        if ($code === '') {
            $errors['code'] = 'Course Code is required (e.g. TX-ROB-101).';
        }
        if ($title === '') {
            $errors['title'] = 'Course Title is required.';
        }
        if ($description === '') {
            $errors['description'] = 'Course Description is required.';
        }
        if (!is_numeric($feeRaw) || (float)$feeRaw < 0) {
            $errors['feeNgn'] = 'Course fee must be 0 or greater.';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please correct the highlighted course fields.',
                'errors'  => $errors,
            ]);
        }

        $feeNgn = (float)$feeRaw;

        // Ensure unique course code
        $dupStmt = $pdo->prepare('SELECT `id` FROM `portal_courses` WHERE `code` = ? AND `id` != ? LIMIT 1');
        $dupStmt->execute([$code, $id]);
        if ($dupStmt->fetch()) {
            tx_json_response(409, [
                'success' => false,
                'message' => 'Another course already uses that course code.',
                'errors'  => ['code' => 'Course code already exists.'],
            ]);
        }

        if ($id > 0) {
            $upd = $pdo->prepare(
                'UPDATE `portal_courses`
                 SET `code` = ?, `title` = ?, `category` = ?, `description` = ?, `learning_model` = ?,
                     `duration` = ?, `fee_ngn` = ?, `payment_instructions` = ?, `schedule` = ?,
                     `capacity` = ?, `status` = ?, `instructor_name` = ?
                 WHERE `id` = ?'
            );
            $upd->execute([
                $code,
                $title,
                $category !== '' ? $category : 'Robotics',
                $description,
                $learningModel,
                $duration !== '' ? $duration : '8 Weeks',
                $feeNgn,
                $paymentInstructions !== '' ? $paymentInstructions : null,
                $schedule !== '' ? $schedule : null,
                $capacity,
                $status,
                $instructorName !== '' ? $instructorName : $actor['fullName'],
                $id,
            ]);
            tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Course updated successfully.']);
        } else {
            $ins = $pdo->prepare(
                'INSERT INTO `portal_courses`
                    (`code`, `title`, `category`, `description`, `learning_model`, `duration`, `fee_ngn`,
                     `payment_instructions`, `schedule`, `capacity`, `status`, `instructor_id`, `instructor_name`)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $ins->execute([
                $code,
                $title,
                $category !== '' ? $category : 'Robotics',
                $description,
                $learningModel,
                $duration !== '' ? $duration : '8 Weeks',
                $feeNgn,
                $paymentInstructions !== '' ? $paymentInstructions : null,
                $schedule !== '' ? $schedule : null,
                $capacity,
                $status,
                $actor['id'],
                $instructorName !== '' ? $instructorName : $actor['fullName'],
            ]);
            tx_json_response(201, ['success' => true, 'id' => (int)$pdo->lastInsertId(), 'message' => 'Course created successfully.']);
        }
    }

    // --- Staff/Admin: Delete course ---
    if ($action === 'delete_course') {
        tx_require_staff($pdo);
        $courseId = (int)($payload['courseId'] ?? 0);
        if ($courseId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid course ID.']);
        }
        $del = $pdo->prepare('DELETE FROM `portal_courses` WHERE `id` = ?');
        $del->execute([$courseId]);
        tx_json_response(200, ['success' => true, 'message' => 'Course deleted.']);
    }

    // --- Staff/Admin: Create or update lesson ---
    if ($action === 'save_lesson') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $id = (int)($payload['id'] ?? 0);
        $courseId = (int)($payload['courseId'] ?? 0);
        $moduleOrder = max(1, (int)($payload['moduleOrder'] ?? 1));
        $title = tx_clean_str($payload['title'] ?? '', 200);
        $summary = tx_clean_str($payload['summary'] ?? '', 1000);
        $content = tx_clean_str($payload['content'] ?? '', 20000);
        $resourceUrl = tx_clean_str($payload['resourceUrl'] ?? '', 500);
        $durationRaw = $payload['durationMinutes'] ?? null;
        $durationMinutes = ($durationRaw !== null && $durationRaw !== '' && is_numeric($durationRaw))
            ? max(1, (int)$durationRaw)
            : null;

        $errors = [];
        if ($courseId <= 0) {
            $errors['courseId'] = 'Valid course is required.';
        }
        if ($title === '') {
            $errors['title'] = 'Lesson Title is required.';
        }
        if ($content === '') {
            $errors['content'] = 'Lesson Content is required.';
        }
        if ($resourceUrl !== '' && !preg_match('/^https?:\/\//i', $resourceUrl)) {
            $errors['resourceUrl'] = 'Resource URL must start with http:// or https://';
        }
        if (!empty($errors)) {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please correct the highlighted lesson fields.',
                'errors'  => $errors,
            ]);
        }

        if ($id > 0) {
            $upd = $pdo->prepare(
                'UPDATE `portal_lessons`
                 SET `module_order` = ?, `title` = ?, `summary` = ?, `content` = ?, `resource_url` = ?, `duration_minutes` = ?
                 WHERE `id` = ? AND `course_id` = ?'
            );
            $upd->execute([
                $moduleOrder,
                $title,
                $summary !== '' ? $summary : null,
                $content,
                $resourceUrl !== '' ? $resourceUrl : null,
                $durationMinutes,
                $id,
                $courseId,
            ]);
            tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Lesson updated.']);
        } else {
            $ins = $pdo->prepare(
                'INSERT INTO `portal_lessons`
                    (`course_id`, `module_order`, `title`, `summary`, `content`, `resource_url`, `duration_minutes`, `created_by`)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $ins->execute([
                $courseId,
                $moduleOrder,
                $title,
                $summary !== '' ? $summary : null,
                $content,
                $resourceUrl !== '' ? $resourceUrl : null,
                $durationMinutes,
                $actor['id'],
            ]);
            tx_json_response(201, ['success' => true, 'id' => (int)$pdo->lastInsertId(), 'message' => 'Lesson added.']);
        }
    }

    // --- Staff/Admin: Delete lesson ---
    if ($action === 'delete_lesson') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $lessonId = (int)($payload['lessonId'] ?? 0);
        if ($lessonId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid lesson ID.']);
        }
        $del = $pdo->prepare('DELETE FROM `portal_lessons` WHERE `id` = ?');
        $del->execute([$lessonId]);
        tx_log_activity($pdo, $actor, 'Courses & Lessons', 'Lesson Deleted', "Deleted lesson #{$lessonId}", 'warning', 'lesson', $lessonId);
        tx_json_response(200, ['success' => true, 'message' => 'Lesson removed.']);
    }

    // --- Staff/Admin: Create announcement (Course-specific OR Global) ---
    if ($action === 'create_announcement') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $courseId = isset($payload['courseId']) && (int)$payload['courseId'] > 0 ? (int)$payload['courseId'] : null;
        $audience = tx_clean_str($payload['audience'] ?? ($courseId ? 'course' : 'all'), 20);
        if (!in_array($audience, ['all', 'students', 'staff', 'course'], true)) {
            $audience = $courseId ? 'course' : 'all';
        }
        if ($courseId === null && $audience === 'course') {
            $audience = 'all';
        }
        $title = tx_clean_str($payload['title'] ?? '', 200);
        $body = tx_clean_str($payload['body'] ?? '', 4000);

        if ($title === '' || $body === '') {
            tx_json_response(422, ['success' => false, 'message' => 'Announcement title and message are required.']);
        }

        $ins = $pdo->prepare(
            'INSERT INTO `portal_announcements` (`course_id`, `audience`, `title`, `body`, `author_id`) VALUES (?, ?, ?, ?, ?)'
        );
        $ins->execute([$courseId, $audience, $title, $body, $actor['id']]);
        $newId = (int)$pdo->lastInsertId();
        tx_log_activity($pdo, $actor, 'Announcements', 'Announcement Posted', "Posted '{$title}' (audience: {$audience})", 'info', 'announcement', $newId, $title);
        tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Announcement posted.']);
    }

    // --- Staff/Admin: Delete announcement ---
    if ($action === 'delete_announcement') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $announcementId = (int)($payload['announcementId'] ?? 0);
        if ($announcementId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid announcement ID.']);
        }
        $del = $pdo->prepare('DELETE FROM `portal_announcements` WHERE `id` = ?');
        $del->execute([$announcementId]);
        tx_log_activity($pdo, $actor, 'Announcements', 'Announcement Deleted', "Deleted announcement #{$announcementId}", 'warning', 'announcement', $announcementId);
        tx_json_response(200, ['success' => true, 'message' => 'Announcement deleted.']);
    }

    // --- Admin/Staff: Verify payment & approve or reject student course enrollment ---
    if ($action === 'review_enrollment') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $enrollmentId = (int)($payload['enrollmentId'] ?? 0);
        $decision = tx_clean_str($payload['decision'] ?? '', 20);
        $remarks = tx_clean_str($payload['adminRemarks'] ?? '', 1000);

        if ($enrollmentId <= 0 || !in_array($decision, ['approved', 'rejected'], true)) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid enrollment review decision.']);
        }
        if ($decision === 'rejected' && $remarks === '') {
            tx_json_response(422, [
                'success' => false,
                'message' => 'Please provide a brief reason so the student knows what to fix.',
                'errors'  => ['adminRemarks' => 'Reason for rejection is required.'],
            ]);
        }

        $stmt = $pdo->prepare('SELECT `id`, `course_id`, `student_id`, `status` FROM `portal_enrollments` WHERE `id` = ? LIMIT 1');
        $stmt->execute([$enrollmentId]);
        $row = $stmt->fetch();
        if (!$row) {
            tx_json_response(404, ['success' => false, 'message' => 'Enrollment record not found.']);
        }

        $upd = $pdo->prepare(
            'UPDATE `portal_enrollments`
             SET `status` = ?,
                 `verified_by` = ?,
                 `verified_at` = UTC_TIMESTAMP(),
                 `admin_remarks` = ?
             WHERE `id` = ?'
        );
        $upd->execute([
            $decision,
            $actor['id'],
            $remarks !== '' ? $remarks : null,
            $enrollmentId,
        ]);

        tx_log_activity(
            $pdo,
            $actor,
            'Enrollments & Payments',
            $decision === 'approved' ? 'Payment Verified & Approved' : 'Enrollment Payment Rejected',
            "Enrollment #{$enrollmentId} (Student #{$row['student_id']}, Course #{$row['course_id']}) -> {$decision}" . ($remarks !== '' ? " | Note: {$remarks}" : ''),
            $decision === 'approved' ? 'info' : 'warning',
            'enrollment',
            $enrollmentId
        );

        tx_json_response(200, [
            'success' => true,
            'status'  => $decision,
            'message' => $decision === 'approved'
                ? 'Payment verified and course enrollment approved! The student now has access to the course.'
                : 'Enrollment payment rejected. The student will see your note and can resubmit payment details.',
        ]);
    }

    if (tx_handle_extra_post_routes($pdo, $action, $payload)) {
        exit;
    }

    tx_json_response(400, ['success' => false, 'message' => 'Unsupported POST action.']);
} catch (Throwable $e) {
    error_log('[TechnoXian Portal API] ' . $e->getMessage());
    tx_json_response(500, [
        'success' => false,
        'message' => 'Server error while processing portal request. Please try again later.',
    ]);
}
