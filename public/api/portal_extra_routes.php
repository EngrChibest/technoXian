<?php
declare(strict_types=1);

/**
 * Extended PHP + MySQL Portal Modules included by public/api/portal.php:
 * - Website Form Leads (all 7 phpMyAdmin submission tables)
 * - Global & Course Announcements
 * - Attendance Register & Student Attendance Stats
 * - Weekly Timetable
 * - CBT Quizzes / Timed Assessments (auto-save, resume, early submit, grading)
 * - Grades & Course Completion Certificates
 * - Forensic System Activity Logs (paginated + filtered)
 */

function tx_compute_grade(float $total): array
{
    if ($total >= 80) return ['A', 'Distinction'];
    if ($total >= 70) return ['B', 'Very Good'];
    if ($total >= 60) return ['C', 'Credit'];
    if ($total >= 50) return ['D', 'Pass'];
    return ['F', 'Needs Improvement'];
}

function tx_handle_extra_get_routes(PDO $pdo, string $action): bool
{
    // 1. All Announcements (Global + Enrolled Courses for students; All for staff/admin)
    if ($action === 'get_announcements') {
        $user = tx_require_auth($pdo);
        $isStaff = tx_is_staff_role($user['effectiveRole']);

        if ($isStaff) {
            $stmt = $pdo->query(
                "SELECT a.*, c.`code` AS `course_code`, c.`title` AS `course_title`, u.`full_name` AS `author_name`
                 FROM `portal_announcements` a
                 LEFT JOIN `portal_courses` c ON c.`id` = a.`course_id`
                 LEFT JOIN `portal_users` u ON u.`id` = a.`author_id`
                 ORDER BY a.`created_at` DESC, a.`id` DESC
                 LIMIT 200"
            );
        } else {
            $stmt = $pdo->prepare(
                "SELECT a.*, c.`code` AS `course_code`, c.`title` AS `course_title`, u.`full_name` AS `author_name`
                 FROM `portal_announcements` a
                 LEFT JOIN `portal_courses` c ON c.`id` = a.`course_id`
                 LEFT JOIN `portal_users` u ON u.`id` = a.`author_id`
                 WHERE a.`course_id` IS NULL AND a.`audience` IN ('all', 'students')
                    OR a.`course_id` IN (
                        SELECT e.`course_id` FROM `portal_enrollments` e
                        WHERE e.`student_id` = ? AND e.`status` = 'approved'
                    )
                 ORDER BY a.`created_at` DESC, a.`id` DESC
                 LIMIT 100"
            );
            $stmt->execute([$user['id']]);
        }

        $items = array_map(static function (array $r): array {
            return [
                'id'          => (int)$r['id'],
                'courseId'    => $r['course_id'] !== null ? (int)$r['course_id'] : null,
                'courseCode'  => $r['course_code'] ?? '',
                'courseTitle' => $r['course_title'] ?? '',
                'audience'    => (string)($r['audience'] ?? ($r['course_id'] ? 'course' : 'all')),
                'title'       => (string)$r['title'],
                'body'        => (string)$r['body'],
                'authorName'  => $r['author_name'] ?? 'TechnoXian Staff',
                'createdAt'   => (string)$r['created_at'],
            ];
        }, $stmt->fetchAll());

        tx_json_response(200, ['success' => true, 'announcements' => $items]);
    }

    // 2. Website Form Leads (Staff/Admin — reads all 7 phpMyAdmin website tables)
    if ($action === 'get_leads') {
        tx_require_staff($pdo);
        $tables = [
            'tech_centre' => 'tech_centre_partnerships',
            'roboclub'    => 'roboclub_registrations',
            'nxr_lab'     => 'nxr_lab_inquiries',
            'corporate'   => 'corporate_registrations',
            'volunteer'   => 'volunteer_registrations',
            'wrc'         => 'wrc_registrations',
            'contact'     => 'contact_messages',
            'newsletter'  => 'newsletter_subscribers',
        ];

        $category = trim((string)($_GET['category'] ?? 'all'));
        $counts = [];
        $records = [];

        foreach ($tables as $key => $table) {
            try {
                $cntStmt = $pdo->query("SELECT COUNT(*) FROM `{$table}`");
                $counts[$key] = (int)$cntStmt->fetchColumn();
                if ($category === 'all' || $category === $key) {
                    $limit = $category === 'all' ? 100 : 500;
                    $rows = $pdo->query("SELECT * FROM `{$table}` ORDER BY `created_at` DESC, `id` DESC LIMIT {$limit}")->fetchAll();
                    $records[$key] = $rows;
                }
            } catch (Throwable $ignored) {
                $counts[$key] = 0;
                if ($category === 'all' || $category === $key) {
                    $records[$key] = [];
                }
            }
        }

        tx_json_response(200, [
            'success' => true,
            'counts'  => $counts,
            'records' => $records,
        ]);
    }

    // 3. Attendance (Staff/Admin: roster + session records; Student: personal attendance history)
    if ($action === 'get_attendance') {
        $user = tx_require_auth($pdo);
        $isStaff = tx_is_staff_role($user['effectiveRole']);
        $courseId = (int)($_GET['courseId'] ?? 0);
        $sessionDate = tx_clean_str($_GET['sessionDate'] ?? gmdate('Y-m-d'), 10);

        if ($isStaff) {
            $roster = [];
            $records = [];
            $recentDates = [];

            if ($courseId > 0) {
                $rStmt = $pdo->prepare(
                    "SELECT u.`id` AS `student_id`, u.`full_name`, u.`email`, u.`portal_code`
                     FROM `portal_enrollments` e
                     INNER JOIN `portal_users` u ON u.`id` = e.`student_id`
                     WHERE e.`course_id` = ? AND e.`status` = 'approved'
                     ORDER BY u.`full_name` ASC"
                );
                $rStmt->execute([$courseId]);
                $roster = array_map(static function (array $r): array {
                    return [
                        'studentId'  => (int)$r['student_id'],
                        'fullName'   => (string)$r['full_name'],
                        'email'      => (string)$r['email'],
                        'portalCode' => $r['portal_code'] ?: tx_generate_portal_code('student', (int)$r['student_id']),
                    ];
                }, $rStmt->fetchAll());

                $aStmt = $pdo->prepare(
                    'SELECT `student_id`, `status`, `remarks`, `updated_at`
                     FROM `portal_attendance`
                     WHERE `course_id` = ? AND `session_date` = ?'
                );
                $aStmt->execute([$courseId, $sessionDate]);
                foreach ($aStmt->fetchAll() as $row) {
                    $records[(int)$row['student_id']] = [
                        'status'    => (string)$row['status'],
                        'remarks'   => (string)($row['remarks'] ?? ''),
                        'updatedAt' => (string)$row['updated_at'],
                    ];
                }

                $dStmt = $pdo->prepare(
                    "SELECT `session_date`,
                            COUNT(*) AS `total`,
                            SUM(CASE WHEN `status` = 'present' THEN 1 ELSE 0 END) AS `present_count`,
                            SUM(CASE WHEN `status` = 'late' THEN 1 ELSE 0 END) AS `late_count`,
                            SUM(CASE WHEN `status` = 'absent' THEN 1 ELSE 0 END) AS `absent_count`
                     FROM `portal_attendance`
                     WHERE `course_id` = ?
                     GROUP BY `session_date`
                     ORDER BY `session_date` DESC
                     LIMIT 30"
                );
                $dStmt->execute([$courseId]);
                $recentDates = $dStmt->fetchAll();
            }

            tx_json_response(200, [
                'success'     => true,
                'courseId'    => $courseId,
                'sessionDate' => $sessionDate,
                'roster'      => $roster,
                'records'     => $records,
                'recentDates' => $recentDates,
            ]);
        }

        // Student personal attendance history
        $stmt = $pdo->prepare(
            "SELECT a.*, c.`code` AS `course_code`, c.`title` AS `course_title`
             FROM `portal_attendance` a
             INNER JOIN `portal_courses` c ON c.`id` = a.`course_id`
             WHERE a.`student_id` = ?
             ORDER BY a.`session_date` DESC, a.`id` DESC
             LIMIT 200"
        );
        $stmt->execute([$user['id']]);
        $rows = $stmt->fetchAll();

        $total = count($rows);
        $present = 0;
        $late = 0;
        $absent = 0;
        $excused = 0;
        $history = [];
        foreach ($rows as $r) {
            if ($r['status'] === 'present') $present++;
            elseif ($r['status'] === 'late') $late++;
            elseif ($r['status'] === 'absent') $absent++;
            elseif ($r['status'] === 'excused') $excused++;

            $history[] = [
                'id'          => (int)$r['id'],
                'courseId'    => (int)$r['course_id'],
                'courseCode'  => (string)$r['course_code'],
                'courseTitle' => (string)$r['course_title'],
                'sessionDate' => (string)$r['session_date'],
                'status'      => (string)$r['status'],
                'remarks'     => (string)($r['remarks'] ?? ''),
            ];
        }
        $rate = $total > 0 ? round((($present + $late) / $total) * 100, 1) : 100.0;

        tx_json_response(200, [
            'success' => true,
            'summary' => [
                'total'      => $total,
                'present'    => $present,
                'late'       => $late,
                'absent'     => $absent,
                'excused'    => $excused,
                'percentage' => $rate,
            ],
            'history' => $history,
        ]);
    }

    // 4. Weekly Timetable
    if ($action === 'get_timetable') {
        $user = tx_require_auth($pdo);
        $isStaff = tx_is_staff_role($user['effectiveRole']);

        if ($isStaff) {
            $stmt = $pdo->query(
                "SELECT t.*, c.`code` AS `course_code`, c.`title` AS `course_title`, c.`learning_model`
                 FROM `portal_timetable` t
                 INNER JOIN `portal_courses` c ON c.`id` = t.`course_id`
                 ORDER BY FIELD(t.`day_of_week`, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), t.`start_time` ASC"
            );
        } else {
            $stmt = $pdo->prepare(
                "SELECT t.*, c.`code` AS `course_code`, c.`title` AS `course_title`, c.`learning_model`
                 FROM `portal_timetable` t
                 INNER JOIN `portal_courses` c ON c.`id` = t.`course_id`
                 INNER JOIN `portal_enrollments` e ON e.`course_id` = t.`course_id` AND e.`student_id` = ? AND e.`status` = 'approved'
                 ORDER BY FIELD(t.`day_of_week`, 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'), t.`start_time` ASC"
            );
            $stmt->execute([$user['id']]);
        }

        $slots = array_map(static function (array $r): array {
            return [
                'id'             => (int)$r['id'],
                'courseId'       => (int)$r['course_id'],
                'courseCode'     => (string)$r['course_code'],
                'courseTitle'    => (string)$r['course_title'],
                'learningModel'  => (string)$r['learning_model'],
                'dayOfWeek'      => (string)$r['day_of_week'],
                'startTime'      => (string)$r['start_time'],
                'endTime'        => (string)$r['end_time'],
                'roomOrLink'     => (string)($r['room_or_link'] ?? ''),
                'instructorName' => (string)($r['instructor_name'] ?? ''),
                'topic'          => (string)($r['topic'] ?? ''),
            ];
        }, $stmt->fetchAll());

        tx_json_response(200, ['success' => true, 'slots' => $slots]);
    }

    // 5. CBT Quizzes & Attempts
    if ($action === 'get_quizzes') {
        $user = tx_require_auth($pdo);
        $isStaff = tx_is_staff_role($user['effectiveRole']);

        if ($isStaff) {
            $stmt = $pdo->query(
                "SELECT q.*, c.`code` AS `course_code`, c.`title` AS `course_title`,
                        (SELECT COUNT(*) FROM `portal_quiz_attempts` a WHERE a.`quiz_id` = q.`id` AND a.`status` = 'submitted') AS `submission_count`,
                        (SELECT ROUND(AVG(a2.`percentage`), 1) FROM `portal_quiz_attempts` a2 WHERE a2.`quiz_id` = q.`id` AND a2.`status` = 'submitted') AS `avg_percentage`
                 FROM `portal_quizzes` q
                 INNER JOIN `portal_courses` c ON c.`id` = q.`course_id`
                 ORDER BY q.`created_at` DESC, q.`id` DESC"
            );
            $quizzes = array_map(static function (array $r): array {
                $questions = json_decode((string)$r['questions_json'], true);
                if (!is_array($questions)) $questions = [];
                return [
                    'id'              => (int)$r['id'],
                    'courseId'        => (int)$r['course_id'],
                    'courseCode'      => (string)$r['course_code'],
                    'courseTitle'     => (string)$r['course_title'],
                    'title'           => (string)$r['title'],
                    'description'     => (string)($r['description'] ?? ''),
                    'durationMinutes' => (int)$r['duration_minutes'],
                    'passMark'        => (float)$r['pass_mark'],
                    'status'          => (string)$r['status'],
                    'allowRetake'     => (bool)$r['allow_retake'],
                    'questions'       => $questions,
                    'questionCount'   => count($questions),
                    'submissionCount' => (int)($r['submission_count'] ?? 0),
                    'avgPercentage'   => $r['avg_percentage'] !== null ? (float)$r['avg_percentage'] : null,
                    'createdAt'       => (string)$r['created_at'],
                ];
            }, $stmt->fetchAll());

            tx_json_response(200, ['success' => true, 'quizzes' => $quizzes]);
        }

        // Student view: published quizzes for approved courses + student's own latest attempt (never expose correct answers until submitted)
        $stmt = $pdo->prepare(
            "SELECT q.*, c.`code` AS `course_code`, c.`title` AS `course_title`
             FROM `portal_quizzes` q
             INNER JOIN `portal_courses` c ON c.`id` = q.`course_id`
             INNER JOIN `portal_enrollments` e ON e.`course_id` = q.`course_id` AND e.`student_id` = ? AND e.`status` = 'approved'
             WHERE q.`status` IN ('published', 'closed')
             ORDER BY q.`created_at` DESC"
        );
        $stmt->execute([$user['id']]);
        $quizRows = $stmt->fetchAll();

        $attStmt = $pdo->prepare(
            'SELECT * FROM `portal_quiz_attempts` WHERE `student_id` = ? ORDER BY `id` DESC'
        );
        $attStmt->execute([$user['id']]);
        $attemptsByQuiz = [];
        foreach ($attStmt->fetchAll() as $a) {
            $qid = (int)$a['quiz_id'];
            if (!isset($attemptsByQuiz[$qid])) {
                $attemptsByQuiz[$qid] = [
                    'id'          => (int)$a['id'],
                    'quizId'      => $qid,
                    'answers'     => json_decode((string)($a['answers_json'] ?? '{}'), true) ?: [],
                    'score'       => (float)$a['score'],
                    'totalPoints' => (float)$a['total_points'],
                    'percentage'  => (float)$a['percentage'],
                    'passed'      => (bool)$a['passed'],
                    'status'      => (string)$a['status'],
                    'startedAt'   => (string)$a['started_at'],
                    'submittedAt' => $a['submitted_at'] ? (string)$a['submitted_at'] : null,
                ];
            }
        }

        $quizzes = [];
        foreach ($quizRows as $r) {
            $qid = (int)$r['id'];
            $rawQuestions = json_decode((string)$r['questions_json'], true);
            if (!is_array($rawQuestions)) $rawQuestions = [];
            $sanitizedQuestions = array_map(static function (array $q): array {
                return [
                    'id'       => $q['id'] ?? '',
                    'question' => $q['question'] ?? '',
                    'options'  => is_array($q['options'] ?? null) ? $q['options'] : [],
                    'points'   => isset($q['points']) ? (float)$q['points'] : 1,
                ];
            }, $rawQuestions);

            $quizzes[] = [
                'id'              => $qid,
                'courseId'        => (int)$r['course_id'],
                'courseCode'      => (string)$r['course_code'],
                'courseTitle'     => (string)$r['course_title'],
                'title'           => (string)$r['title'],
                'description'     => (string)($r['description'] ?? ''),
                'durationMinutes' => (int)$r['duration_minutes'],
                'passMark'        => (float)$r['pass_mark'],
                'status'          => (string)$r['status'],
                'allowRetake'     => (bool)$r['allow_retake'],
                'questions'       => $sanitizedQuestions,
                'questionCount'   => count($sanitizedQuestions),
                'latestAttempt'   => $attemptsByQuiz[$qid] ?? null,
                'createdAt'       => (string)$r['created_at'],
            ];
        }

        tx_json_response(200, ['success' => true, 'quizzes' => $quizzes]);
    }

    if ($action === 'get_quiz_attempts') {
        tx_require_staff($pdo);
        $quizId = (int)($_GET['quizId'] ?? 0);
        if ($quizId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid quiz ID.']);
        }
        $stmt = $pdo->prepare(
            'SELECT a.*, u.`full_name` AS `student_name`, u.`email` AS `student_email`, u.`portal_code`
             FROM `portal_quiz_attempts` a
             INNER JOIN `portal_users` u ON u.`id` = a.`student_id`
             WHERE a.`quiz_id` = ?
             ORDER BY a.`submitted_at` DESC, a.`id` DESC'
        );
        $stmt->execute([$quizId]);
        $attempts = array_map(static function (array $r): array {
            return [
                'id'           => (int)$r['id'],
                'studentId'    => (int)$r['student_id'],
                'studentName'  => (string)$r['student_name'],
                'studentEmail' => (string)$r['student_email'],
                'portalCode'   => $r['portal_code'] ?: tx_generate_portal_code('student', (int)$r['student_id']),
                'score'        => (float)$r['score'],
                'totalPoints'  => (float)$r['total_points'],
                'percentage'   => (float)$r['percentage'],
                'passed'       => (bool)$r['passed'],
                'status'       => (string)$r['status'],
                'startedAt'    => (string)$r['started_at'],
                'submittedAt'  => $r['submitted_at'] ? (string)$r['submitted_at'] : null,
            ];
        }, $stmt->fetchAll());

        tx_json_response(200, ['success' => true, 'attempts' => $attempts]);
    }

    // 6. Grades & Certificates
    if ($action === 'get_grades') {
        $user = tx_require_auth($pdo);
        $isStaff = tx_is_staff_role($user['effectiveRole']);
        $courseId = (int)($_GET['courseId'] ?? 0);

        if ($isStaff) {
            $sql = "SELECT e.`course_id`, e.`student_id`,
                           u.`full_name` AS `student_name`, u.`email` AS `student_email`, u.`portal_code`,
                           c.`code` AS `course_code`, c.`title` AS `course_title`,
                           g.`id` AS `grade_id`, g.`ca_score`, g.`project_score`, g.`exam_score`, g.`total_score`, g.`grade`, g.`remark`, g.`updated_at` AS `graded_at`,
                           cert.`id` AS `certificate_id`, cert.`certificate_code`, cert.`status` AS `certificate_status`, cert.`issued_at`
                    FROM `portal_enrollments` e
                    INNER JOIN `portal_users` u ON u.`id` = e.`student_id`
                    INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                    LEFT JOIN `portal_grades` g ON g.`course_id` = e.`course_id` AND g.`student_id` = e.`student_id`
                    LEFT JOIN `portal_certificates` cert ON cert.`course_id` = e.`course_id` AND cert.`student_id` = e.`student_id`
                    WHERE e.`status` = 'approved'";
            $params = [];
            if ($courseId > 0) {
                $sql .= ' AND e.`course_id` = ?';
                $params[] = $courseId;
            }
            $sql .= ' ORDER BY c.`title` ASC, u.`full_name` ASC';
            $stmt = $pdo->prepare($sql);
            $stmt->execute($params);
        } else {
            $stmt = $pdo->prepare(
                "SELECT e.`course_id`, e.`student_id`,
                        u.`full_name` AS `student_name`, u.`email` AS `student_email`, u.`portal_code`,
                        c.`code` AS `course_code`, c.`title` AS `course_title`,
                        g.`id` AS `grade_id`, g.`ca_score`, g.`project_score`, g.`exam_score`, g.`total_score`, g.`grade`, g.`remark`, g.`updated_at` AS `graded_at`,
                        cert.`id` AS `certificate_id`, cert.`certificate_code`, cert.`status` AS `certificate_status`, cert.`issued_at`
                 FROM `portal_enrollments` e
                 INNER JOIN `portal_users` u ON u.`id` = e.`student_id`
                 INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                 LEFT JOIN `portal_grades` g ON g.`course_id` = e.`course_id` AND g.`student_id` = e.`student_id`
                 LEFT JOIN `portal_certificates` cert ON cert.`course_id` = e.`course_id` AND cert.`student_id` = e.`student_id`
                 WHERE e.`student_id` = ? AND e.`status` = 'approved'
                 ORDER BY c.`title` ASC"
            );
            $stmt->execute([$user['id']]);
        }

        $rows = array_map(static function (array $r): array {
            return [
                'courseId'          => (int)$r['course_id'],
                'studentId'         => (int)$r['student_id'],
                'studentName'       => (string)$r['student_name'],
                'studentEmail'      => (string)$r['student_email'],
                'portalCode'        => $r['portal_code'] ?: tx_generate_portal_code('student', (int)$r['student_id']),
                'courseCode'        => (string)$r['course_code'],
                'courseTitle'       => (string)$r['course_title'],
                'gradeId'           => $r['grade_id'] !== null ? (int)$r['grade_id'] : null,
                'caScore'           => $r['ca_score'] !== null ? (float)$r['ca_score'] : 0.0,
                'projectScore'      => $r['project_score'] !== null ? (float)$r['project_score'] : 0.0,
                'examScore'         => $r['exam_score'] !== null ? (float)$r['exam_score'] : 0.0,
                'totalScore'        => $r['total_score'] !== null ? (float)$r['total_score'] : null,
                'grade'             => $r['grade'] !== null ? (string)$r['grade'] : '—',
                'remark'            => $r['remark'] !== null ? (string)$r['remark'] : '',
                'gradedAt'          => $r['graded_at'] ? (string)$r['graded_at'] : null,
                'certificateId'     => $r['certificate_id'] !== null ? (int)$r['certificate_id'] : null,
                'certificateCode'   => $r['certificate_code'] ? (string)$r['certificate_code'] : null,
                'certificateStatus' => $r['certificate_status'] ? (string)$r['certificate_status'] : null,
                'issuedAt'          => $r['issued_at'] ? (string)$r['issued_at'] : null,
            ];
        }, $stmt->fetchAll());

        tx_json_response(200, ['success' => true, 'grades' => $rows]);
    }

    // 7. Forensic Activity Logs (Admin only, paginated + filtered)
    if ($action === 'get_activity_logs') {
        tx_require_admin($pdo);

        $page = max(1, (int)($_GET['page'] ?? 1));
        $limit = min(100, max(10, (int)($_GET['limit'] ?? 30)));
        $offset = ($page - 1) * $limit;

        $module = tx_clean_str($_GET['module'] ?? '', 80);
        $severity = tx_clean_str($_GET['severity'] ?? '', 20);
        $search = tx_clean_str($_GET['search'] ?? '', 120);
        $dateFrom = tx_clean_str($_GET['dateFrom'] ?? '', 10);
        $dateTo = tx_clean_str($_GET['dateTo'] ?? '', 10);

        $where = [];
        $params = [];
        if ($module !== '' && $module !== 'all') {
            $where[] = '`module` = ?';
            $params[] = $module;
        }
        if (in_array($severity, ['info', 'warning', 'critical'], true)) {
            $where[] = '`severity` = ?';
            $params[] = $severity;
        }
        if ($search !== '') {
            $like = '%' . $search . '%';
            $where[] = '(`actor_name` LIKE ? OR `actor_email` LIKE ? OR `action` LIKE ? OR `details` LIKE ? OR `target_name` LIKE ?)';
            array_push($params, $like, $like, $like, $like, $like);
        }
        if ($dateFrom !== '') {
            $where[] = 'DATE(`created_at`) >= ?';
            $params[] = $dateFrom;
        }
        if ($dateTo !== '') {
            $where[] = 'DATE(`created_at`) <= ?';
            $params[] = $dateTo;
        }

        $whereSql = !empty($where) ? ('WHERE ' . implode(' AND ', $where)) : '';

        $countStmt = $pdo->prepare("SELECT COUNT(*) FROM `portal_activity_logs` {$whereSql}");
        $countStmt->execute($params);
        $total = (int)$countStmt->fetchColumn();

        $listStmt = $pdo->prepare(
            "SELECT * FROM `portal_activity_logs` {$whereSql} ORDER BY `id` DESC LIMIT {$limit} OFFSET {$offset}"
        );
        $listStmt->execute($params);
        $logs = array_map(static function (array $r): array {
            return [
                'id'         => (int)$r['id'],
                'actorId'    => $r['actor_id'] !== null ? (int)$r['actor_id'] : null,
                'actorName'  => (string)$r['actor_name'],
                'actorEmail' => (string)($r['actor_email'] ?? ''),
                'actorRole'  => (string)($r['actor_role'] ?? ''),
                'module'     => (string)$r['module'],
                'action'     => (string)$r['action'],
                'details'    => (string)($r['details'] ?? ''),
                'severity'   => (string)$r['severity'],
                'targetType' => (string)($r['target_type'] ?? ''),
                'targetId'   => (string)($r['target_id'] ?? ''),
                'targetName' => (string)($r['target_name'] ?? ''),
                'ipAddress'  => (string)($r['ip_address'] ?? ''),
                'createdAt'  => (string)$r['created_at'],
            ];
        }, $listStmt->fetchAll());

        $modStmt = $pdo->query('SELECT DISTINCT `module` FROM `portal_activity_logs` ORDER BY `module` ASC');
        $modules = $modStmt->fetchAll(PDO::FETCH_COLUMN);

        tx_json_response(200, [
            'success'    => true,
            'logs'       => $logs,
            'total'      => $total,
            'page'       => $page,
            'limit'      => $limit,
            'totalPages' => max(1, (int)ceil($total / $limit)),
            'modules'    => $modules,
        ]);
    }

    // 9. Role-Scoped Portal Notifications (Admin/Staff vs Student)
    if ($action === 'get_notifications') {
        $user = tx_require_auth($pdo);
        $userId = (int)$user['id'];
        $role = (string)($user['effectiveRole'] ?? $user['role'] ?? 'student');
        $isAdmin = $role === 'admin';
        $isStaff = $role === 'staff' || $isAdmin;

        // Ensure read-tracking table exists cleanly
        try {
            $pdo->exec(
                "CREATE TABLE IF NOT EXISTS `portal_notification_reads` (
                  `user_id` INT UNSIGNED NOT NULL,
                  `notif_key` VARCHAR(120) NOT NULL,
                  `read_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                  PRIMARY KEY (`user_id`, `notif_key`),
                  INDEX `idx_portal_notif_reads_at` (`read_at`)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
            );
        } catch (Throwable $ignored) {}

        $readMap = [];
        try {
            $readStmt = $pdo->prepare('SELECT `notif_key` FROM `portal_notification_reads` WHERE `user_id` = ?');
            $readStmt->execute([$userId]);
            foreach ($readStmt->fetchAll(PDO::FETCH_COLUMN) as $rk) {
                $readMap[(string)$rk] = true;
            }
        } catch (Throwable $ignored) {}

        $notifications = [];

        if ($isStaff) {
            $base = $isAdmin ? '/portal/admin' : '/portal/staff';

            // A. Recent Website Form Submissions across ALL 8 tables
            $leadSources = [
                'tech_centre' => ['table' => 'tech_centre_partnerships', 'label' => 'School Tech Centre', 'nameCol' => 'school_name', 'subCol' => 'partnership_model'],
                'roboclub'    => ['table' => 'roboclub_registrations',   'label' => 'RoboClub Form',      'nameCol' => "CONCAT(first_name, ' ', last_name)", 'subCol' => 'learning_focus'],
                'nxr_lab'     => ['table' => 'nxr_lab_inquiries',        'label' => 'NXR Lab Inquiry',    'nameCol' => 'entity_name', 'subCol' => 'rep_name'],
                'corporate'   => ['table' => 'corporate_registrations',  'label' => 'Corporate Club',     'nameCol' => 'entity_name', 'subCol' => 'club_name'],
                'volunteer'   => ['table' => 'volunteer_registrations',  'label' => 'Volunteer Application', 'nameCol' => 'full_name', 'subCol' => 'institution_name'],
                'wrc'         => ['table' => 'wrc_registrations',        'label' => 'WRC Registration',   'nameCol' => 'full_name', 'subCol' => 'interest_category'],
                'contact'     => ['table' => 'contact_messages',         'label' => 'Contact Message',    'nameCol' => 'full_name', 'subCol' => 'subject'],
                'newsletter'  => ['table' => 'newsletter_subscribers',   'label' => 'Newsletter Signup',  'nameCol' => 'full_name', 'subCol' => 'email'],
            ];

            foreach ($leadSources as $cat => $cfg) {
                try {
                    $q = $pdo->query(
                        "SELECT `id`, {$cfg['nameCol']} AS `primary_name`, `{$cfg['subCol']}` AS `sub_info`, `created_at`
                         FROM `{$cfg['table']}`
                         ORDER BY `created_at` DESC, `id` DESC
                         LIMIT 5"
                    );
                    foreach ($q->fetchAll() as $row) {
                        $name = trim((string)($row['primary_name'] ?? '')) ?: ('Record #' . $row['id']);
                        $sub = trim((string)($row['sub_info'] ?? ''));
                        $notifications[] = [
                            'key'       => "lead:{$cat}:{$row['id']}",
                            'category'  => 'lead',
                            'title'     => "New {$cfg['label']}",
                            'message'   => $sub !== '' ? "{$name} — {$sub}" : "{$name} submitted the {$cfg['label']} form.",
                            'path'      => "{$base}/leads?tab={$cat}",
                            'createdAt' => (string)$row['created_at'],
                        ];
                    }
                } catch (Throwable $ignored) {}
            }

            // B. Pending Payment Verifications & New Enrollments
            try {
                $eStmt = $pdo->query(
                    "SELECT e.`id`, e.`status`, e.`updated_at`, u.`full_name` AS `student_name`, c.`title` AS `course_title`
                     FROM `portal_enrollments` e
                     INNER JOIN `portal_users` u ON u.`id` = e.`student_id`
                     INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                     WHERE e.`status` IN ('payment_submitted', 'pending_payment')
                     ORDER BY e.`updated_at` DESC, e.`id` DESC
                     LIMIT 8"
                );
                foreach ($eStmt->fetchAll() as $er) {
                    $isPaymentSubmitted = $er['status'] === 'payment_submitted';
                    $notifications[] = [
                        'key'       => "admin_enroll:{$er['id']}:{$er['status']}",
                        'category'  => 'payment',
                        'title'     => $isPaymentSubmitted ? 'Payment Awaiting Approval' : 'New Course Application',
                        'message'   => "{$er['student_name']} — {$er['course_title']}",
                        'path'      => "{$base}/enrollments",
                        'createdAt' => (string)$er['updated_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // C. Recent Portal Account Signups & Security/System Logs (Admin only)
            if ($isAdmin) {
                try {
                    $uStmt = $pdo->query(
                        "SELECT `id`, `full_name`, `role`, `created_at`
                         FROM `portal_users`
                         WHERE `id` <> {$userId}
                         ORDER BY `created_at` DESC, `id` DESC
                         LIMIT 5"
                    );
                    foreach ($uStmt->fetchAll() as $ur) {
                        $uRole = ucfirst((string)$ur['role']);
                        $notifications[] = [
                            'key'       => "admin_user:{$ur['id']}",
                            'category'  => 'user',
                            'title'     => "New {$uRole} Account",
                            'message'   => "{$ur['full_name']} joined the TechnoXian Portal.",
                            'path'      => '/portal/admin/users',
                            'createdAt' => (string)$ur['created_at'],
                        ];
                    }
                } catch (Throwable $ignored) {}

                try {
                    $lStmt = $pdo->query(
                        "SELECT `id`, `module`, `action`, `details`, `severity`, `created_at`
                         FROM `portal_activity_logs`
                         WHERE `severity` IN ('warning', 'critical')
                         ORDER BY `created_at` DESC, `id` DESC
                         LIMIT 5"
                    );
                    foreach ($lStmt->fetchAll() as $lr) {
                        $notifications[] = [
                            'key'       => "admin_log:{$lr['id']}",
                            'category'  => 'system',
                            'title'     => "{$lr['module']}: {$lr['action']}",
                            'message'   => (string)($lr['details'] ?: 'Review in System Activity Logs.'),
                            'path'      => '/portal/admin/logs',
                            'createdAt' => (string)$lr['created_at'],
                        ];
                    }
                } catch (Throwable $ignored) {}
            } else {
                // Staff: Recent student quiz submissions
                try {
                    $qStmt = $pdo->query(
                        "SELECT qa.`id`, qa.`percentage`, qa.`submitted_at`, u.`full_name` AS `student_name`, q.`title` AS `quiz_title`
                         FROM `portal_quiz_attempts` qa
                         INNER JOIN `portal_users` u ON u.`id` = qa.`student_id`
                         INNER JOIN `portal_quizzes` q ON q.`id` = qa.`quiz_id`
                         WHERE qa.`status` = 'submitted'
                         ORDER BY qa.`submitted_at` DESC, qa.`id` DESC
                         LIMIT 5"
                    );
                    foreach ($qStmt->fetchAll() as $qr) {
                        $pct = round((float)$qr['percentage']);
                        $notifications[] = [
                            'key'       => "staff_quiz:{$qr['id']}",
                            'category'  => 'quiz',
                            'title'     => 'CBT Quiz Submitted',
                            'message'   => "{$qr['student_name']} scored {$pct}% on {$qr['quiz_title']}.",
                            'path'      => '/portal/staff/quizzes',
                            'createdAt' => (string)($qr['submitted_at'] ?: gmdate('Y-m-d H:i:s')),
                        ];
                    }
                } catch (Throwable $ignored) {}
            }

            // D. Recent Staff / Global Announcements
            try {
                $aStmt = $pdo->query(
                    "SELECT `id`, `title`, `body`, `created_at`
                     FROM `portal_announcements`
                     WHERE `audience` IN ('all', 'staff')
                     ORDER BY `created_at` DESC, `id` DESC
                     LIMIT 5"
                );
                foreach ($aStmt->fetchAll() as $ar) {
                    $notifications[] = [
                        'key'       => "ann:{$ar['id']}",
                        'category'  => 'announcement',
                        'title'     => (string)$ar['title'],
                        'message'   => mb_substr((string)$ar['body'], 0, 120, 'UTF-8'),
                        'path'      => "{$base}/announcements",
                        'createdAt' => (string)$ar['created_at'],
                    ];
                }
            } catch (Throwable $ignored) {}
        } else {
            // STUDENT / USER-ONLY NOTIFICATIONS (strictly scoped to this user)

            // 1. Global / Student / Enrolled-Course Announcements
            try {
                $aStmt = $pdo->prepare(
                    "SELECT a.`id`, a.`title`, a.`body`, a.`created_at`, c.`title` AS `course_title`
                     FROM `portal_announcements` a
                     LEFT JOIN `portal_courses` c ON c.`id` = a.`course_id`
                     WHERE (a.`course_id` IS NULL AND a.`audience` IN ('all', 'students'))
                        OR a.`course_id` IN (
                            SELECT e.`course_id` FROM `portal_enrollments` e
                            WHERE e.`student_id` = ? AND e.`status` = 'approved'
                        )
                     ORDER BY a.`created_at` DESC, a.`id` DESC
                     LIMIT 8"
                );
                $aStmt->execute([$userId]);
                foreach ($aStmt->fetchAll() as $ar) {
                    $prefix = !empty($ar['course_title']) ? "[{$ar['course_title']}] " : '';
                    $notifications[] = [
                        'key'       => "ann:{$ar['id']}",
                        'category'  => 'announcement',
                        'title'     => $prefix . (string)$ar['title'],
                        'message'   => mb_substr((string)$ar['body'], 0, 120, 'UTF-8'),
                        'path'      => '/portal/student/announcements',
                        'createdAt' => (string)$ar['created_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // 2. Personal Enrollment & Payment Updates
            try {
                $eStmt = $pdo->prepare(
                    "SELECT e.`id`, e.`status`, e.`updated_at`, c.`title` AS `course_title`
                     FROM `portal_enrollments` e
                     INNER JOIN `portal_courses` c ON c.`id` = e.`course_id`
                     WHERE e.`student_id` = ?
                     ORDER BY e.`updated_at` DESC, e.`id` DESC
                     LIMIT 6"
                );
                $eStmt->execute([$userId]);
                foreach ($eStmt->fetchAll() as $er) {
                    $st = (string)$er['status'];
                    $titleMap = [
                        'approved'          => 'Enrollment Approved!',
                        'payment_submitted' => 'Payment Under Review',
                        'pending_payment'   => 'Payment Pending',
                        'rejected'          => 'Enrollment Update Required',
                    ];
                    $msgMap = [
                        'approved'          => "You now have full access to {$er['course_title']}.",
                        'payment_submitted' => "Your payment proof for {$er['course_title']} is being verified.",
                        'pending_payment'   => "Complete payment to unlock {$er['course_title']}.",
                        'rejected'          => "Please review admin feedback for {$er['course_title']}.",
                    ];
                    $notifications[] = [
                        'key'       => "stu_enroll:{$er['id']}:{$st}",
                        'category'  => 'payment',
                        'title'     => $titleMap[$st] ?? 'Enrollment Update',
                        'message'   => $msgMap[$st] ?? "Status updated for {$er['course_title']}.",
                        'path'      => '/portal/student/enrollments',
                        'createdAt' => (string)$er['updated_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // 3. Personal Grades Posted / Updated
            try {
                $gStmt = $pdo->prepare(
                    "SELECT g.`id`, g.`grade`, g.`total_score`, g.`updated_at`, c.`title` AS `course_title`
                     FROM `portal_grades` g
                     INNER JOIN `portal_courses` c ON c.`id` = g.`course_id`
                     WHERE g.`student_id` = ?
                     ORDER BY g.`updated_at` DESC, g.`id` DESC
                     LIMIT 5"
                );
                $gStmt->execute([$userId]);
                foreach ($gStmt->fetchAll() as $gr) {
                    $score = round((float)$gr['total_score'], 1);
                    $notifications[] = [
                        'key'       => "stu_grade:{$gr['id']}:{$gr['updated_at']}",
                        'category'  => 'grade',
                        'title'     => "Grade Published ({$gr['grade']})",
                        'message'   => "You scored {$score}% in {$gr['course_title']}.",
                        'path'      => '/portal/student/grades',
                        'createdAt' => (string)$gr['updated_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // 4. Certificates Issued
            try {
                $cStmt = $pdo->prepare(
                    "SELECT cert.`id`, cert.`certificate_code`, cert.`issued_at`, c.`title` AS `course_title`
                     FROM `portal_certificates` cert
                     INNER JOIN `portal_courses` c ON c.`id` = cert.`course_id`
                     WHERE cert.`student_id` = ? AND cert.`status` = 'active'
                     ORDER BY cert.`issued_at` DESC, cert.`id` DESC
                     LIMIT 5"
                );
                $cStmt->execute([$userId]);
                foreach ($cStmt->fetchAll() as $cr) {
                    $notifications[] = [
                        'key'       => "stu_cert:{$cr['id']}",
                        'category'  => 'certificate',
                        'title'     => 'Certificate Issued!',
                        'message'   => "Your verified certificate ({$cr['certificate_code']}) for {$cr['course_title']} is ready.",
                        'path'      => '/portal/student/grades',
                        'createdAt' => (string)$cr['issued_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // 5. Published CBT Quizzes in Approved Courses
            try {
                $qStmt = $pdo->prepare(
                    "SELECT q.`id`, q.`title`, q.`created_at`, c.`title` AS `course_title`
                     FROM `portal_quizzes` q
                     INNER JOIN `portal_courses` c ON c.`id` = q.`course_id`
                     INNER JOIN `portal_enrollments` e ON e.`course_id` = q.`course_id`
                     WHERE e.`student_id` = ? AND e.`status` = 'approved' AND q.`status` = 'published'
                     ORDER BY q.`created_at` DESC, q.`id` DESC
                     LIMIT 5"
                );
                $qStmt->execute([$userId]);
                foreach ($qStmt->fetchAll() as $qr) {
                    $notifications[] = [
                        'key'       => "stu_quiz:{$qr['id']}",
                        'category'  => 'quiz',
                        'title'     => 'CBT Assessment Available',
                        'message'   => "{$qr['title']} ({$qr['course_title']})",
                        'path'      => '/portal/student/quizzes',
                        'createdAt' => (string)$qr['created_at'],
                    ];
                }
            } catch (Throwable $ignored) {}

            // 6. Recent Personal Attendance Records
            try {
                $attStmt = $pdo->prepare(
                    "SELECT a.`id`, a.`status`, a.`session_date`, a.`updated_at`, c.`title` AS `course_title`
                     FROM `portal_attendance` a
                     INNER JOIN `portal_courses` c ON c.`id` = a.`course_id`
                     WHERE a.`student_id` = ?
                     ORDER BY a.`updated_at` DESC, a.`id` DESC
                     LIMIT 4"
                );
                $attStmt->execute([$userId]);
                foreach ($attStmt->fetchAll() as $att) {
                    $stLabel = ucfirst((string)$att['status']);
                    $notifications[] = [
                        'key'       => "stu_att:{$att['id']}:{$att['status']}",
                        'category'  => 'attendance',
                        'title'     => "Attendance Marked: {$stLabel}",
                        'message'   => "{$att['course_title']} ({$att['session_date']})",
                        'path'      => '/portal/student/attendance',
                        'createdAt' => (string)$att['updated_at'],
                    ];
                }
            } catch (Throwable $ignored) {}
        }

        // Sort newest first & cap at 25
        usort($notifications, static function (array $a, array $b): int {
            return strcmp($b['createdAt'], $a['createdAt']);
        });
        $notifications = array_slice($notifications, 0, 25);

        $unreadCount = 0;
        foreach ($notifications as &$item) {
            $item['isRead'] = isset($readMap[$item['key']]);
            if (!$item['isRead']) {
                $unreadCount++;
            }
        }
        unset($item);

        tx_json_response(200, [
            'success'       => true,
            'role'          => $role,
            'unreadCount'   => $unreadCount,
            'notifications' => $notifications,
        ]);
    }

    return false;
}

function tx_handle_extra_post_routes(PDO $pdo, string $action, array $payload): bool
{
    // 1. Delete website lead (Admin only)
    if ($action === 'delete_lead') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        $tables = [
            'tech_centre' => 'tech_centre_partnerships',
            'roboclub'    => 'roboclub_registrations',
            'nxr_lab'     => 'nxr_lab_inquiries',
            'corporate'   => 'corporate_registrations',
            'volunteer'   => 'volunteer_registrations',
            'wrc'         => 'wrc_registrations',
            'contact'     => 'contact_messages',
            'newsletter'  => 'newsletter_subscribers',
        ];
        $category = tx_clean_str($payload['category'] ?? '', 30);
        $leadId = (int)($payload['id'] ?? 0);
        if (!isset($tables[$category]) || $leadId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid lead category or ID.']);
        }
        $table = $tables[$category];
        $pdo->prepare("DELETE FROM `{$table}` WHERE `id` = ?")->execute([$leadId]);
        tx_log_activity($pdo, $actor, 'Website Leads', 'Lead Deleted', "Removed record #{$leadId} from {$table}", 'warning', $category, $leadId);
        tx_json_response(200, ['success' => true, 'message' => 'Lead record deleted.']);
    }

    // 2. Save Attendance Batch (Staff/Admin)
    if ($action === 'save_attendance_batch') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $courseId = (int)($payload['courseId'] ?? 0);
        $sessionDate = tx_clean_str($payload['sessionDate'] ?? '', 10);
        $entries = $payload['entries'] ?? [];

        if ($courseId <= 0 || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $sessionDate) || !is_array($entries)) {
            tx_json_response(422, ['success' => false, 'message' => 'Valid course, session date (YYYY-MM-DD), and attendance entries are required.']);
        }

        $sql = 'INSERT INTO `portal_attendance` (`course_id`, `student_id`, `session_date`, `status`, `remarks`, `marked_by`)
                VALUES (?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                  `status` = VALUES(`status`),
                  `remarks` = VALUES(`remarks`),
                  `marked_by` = VALUES(`marked_by`),
                  `updated_at` = CURRENT_TIMESTAMP';
        $stmt = $pdo->prepare($sql);
        $saved = 0;

        foreach ($entries as $entry) {
            $sid = (int)($entry['studentId'] ?? 0);
            $st = tx_clean_str($entry['status'] ?? 'present', 20);
            if ($sid <= 0 || !in_array($st, ['present', 'absent', 'late', 'excused'], true)) {
                continue;
            }
            $rem = tx_clean_str($entry['remarks'] ?? '', 255);
            $stmt->execute([$courseId, $sid, $sessionDate, $st, $rem !== '' ? $rem : null, $actor['id']]);
            $saved++;
        }

        tx_log_activity($pdo, $actor, 'Attendance', 'Attendance Saved', "Marked {$saved} students for Course #{$courseId} on {$sessionDate}", 'info', 'course', $courseId);
        tx_json_response(200, ['success' => true, 'saved' => $saved, 'message' => "Attendance saved for {$saved} student(s)."]);
    }

    // 3. Save / Delete Timetable Slot (Staff/Admin)
    if ($action === 'save_timetable_slot') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $id = (int)($payload['id'] ?? 0);
        $courseId = (int)($payload['courseId'] ?? 0);
        $dayOfWeek = tx_clean_str($payload['dayOfWeek'] ?? '', 20);
        $startTime = tx_clean_str($payload['startTime'] ?? '', 20);
        $endTime = tx_clean_str($payload['endTime'] ?? '', 20);
        $roomOrLink = tx_clean_str($payload['roomOrLink'] ?? '', 255);
        $instructorName = tx_clean_str($payload['instructorName'] ?? $actor['fullName'], 150);
        $topic = tx_clean_str($payload['topic'] ?? '', 200);

        $validDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
        if ($courseId <= 0 || !in_array($dayOfWeek, $validDays, true) || $startTime === '' || $endTime === '') {
            tx_json_response(422, ['success' => false, 'message' => 'Course, Day of Week, Start Time, and End Time are required.']);
        }

        if ($id > 0) {
            $upd = $pdo->prepare(
                'UPDATE `portal_timetable`
                 SET `course_id` = ?, `day_of_week` = ?, `start_time` = ?, `end_time` = ?, `room_or_link` = ?, `instructor_name` = ?, `topic` = ?
                 WHERE `id` = ?'
            );
            $upd->execute([$courseId, $dayOfWeek, $startTime, $endTime, $roomOrLink ?: null, $instructorName ?: null, $topic ?: null, $id]);
            tx_log_activity($pdo, $actor, 'Timetable', 'Timetable Slot Updated', "Updated {$dayOfWeek} {$startTime}-{$endTime} for Course #{$courseId}", 'info', 'timetable', $id);
            tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Timetable slot updated.']);
        } else {
            $ins = $pdo->prepare(
                'INSERT INTO `portal_timetable` (`course_id`, `day_of_week`, `start_time`, `end_time`, `room_or_link`, `instructor_name`, `topic`, `created_by`)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $ins->execute([$courseId, $dayOfWeek, $startTime, $endTime, $roomOrLink ?: null, $instructorName ?: null, $topic ?: null, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'Timetable', 'Timetable Slot Created', "Added {$dayOfWeek} {$startTime}-{$endTime} for Course #{$courseId}", 'info', 'timetable', $newId);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Timetable slot added.']);
        }
    }

    if ($action === 'delete_timetable_slot') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $slotId = (int)($payload['slotId'] ?? 0);
        if ($slotId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid timetable slot ID.']);
        }
        $pdo->prepare('DELETE FROM `portal_timetable` WHERE `id` = ?')->execute([$slotId]);
        tx_log_activity($pdo, $actor, 'Timetable', 'Timetable Slot Removed', "Removed slot #{$slotId}", 'warning', 'timetable', $slotId);
        tx_json_response(200, ['success' => true, 'message' => 'Timetable slot deleted.']);
    }

    // 4. CBT Quiz CRUD (Staff/Admin)
    if ($action === 'save_quiz') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $id = (int)($payload['id'] ?? 0);
        $courseId = (int)($payload['courseId'] ?? 0);
        $title = tx_clean_str($payload['title'] ?? '', 200);
        $description = tx_clean_str($payload['description'] ?? '', 2000);
        $durationMinutes = max(5, min(240, (int)($payload['durationMinutes'] ?? 30)));
        $passMark = max(0, min(100, (float)($payload['passMark'] ?? 50)));
        $status = tx_clean_str($payload['status'] ?? 'published', 20);
        $allowRetake = !empty($payload['allowRetake']) ? 1 : 0;
        $questions = $payload['questions'] ?? [];

        if (!in_array($status, ['published', 'draft', 'closed'], true)) {
            $status = 'published';
        }
        if ($courseId <= 0 || $title === '' || !is_array($questions) || count($questions) === 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Course, Quiz Title, and at least one question are required.']);
        }

        $cleanQuestions = [];
        foreach ($questions as $idx => $q) {
            $qText = tx_clean_str($q['question'] ?? '', 1000);
            $opts = is_array($q['options'] ?? null)
                ? array_values(array_map(static function ($o) { return tx_clean_str($o, 400); }, $q['options']))
                : [];
            $correctIdx = (int)($q['correctIndex'] ?? 0);
            $points = max(1, (float)($q['points'] ?? 1));
            if ($qText === '' || count($opts) < 2) continue;
            $cleanQuestions[] = [
                'id'           => $q['id'] ?? ('q_' . ($idx + 1)),
                'question'     => $qText,
                'options'      => $opts,
                'correctIndex' => max(0, min(count($opts) - 1, $correctIdx)),
                'points'       => $points,
            ];
        }
        if (empty($cleanQuestions)) {
            tx_json_response(422, ['success' => false, 'message' => 'Each question needs text and at least 2 options.']);
        }
        $qJson = json_encode($cleanQuestions, JSON_UNESCAPED_UNICODE);

        if ($id > 0) {
            $upd = $pdo->prepare(
                'UPDATE `portal_quizzes`
                 SET `course_id` = ?, `title` = ?, `description` = ?, `duration_minutes` = ?, `pass_mark` = ?, `questions_json` = ?, `status` = ?, `allow_retake` = ?
                 WHERE `id` = ?'
            );
            $upd->execute([$courseId, $title, $description ?: null, $durationMinutes, $passMark, $qJson, $status, $allowRetake, $id]);
            tx_log_activity($pdo, $actor, 'CBT Assessments', 'Quiz Updated', "Updated quiz '{$title}' (" . count($cleanQuestions) . " questions)", 'info', 'quiz', $id, $title);
            tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Quiz updated successfully.']);
        } else {
            $ins = $pdo->prepare(
                'INSERT INTO `portal_quizzes` (`course_id`, `title`, `description`, `duration_minutes`, `pass_mark`, `questions_json`, `status`, `allow_retake`, `created_by`)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
            );
            $ins->execute([$courseId, $title, $description ?: null, $durationMinutes, $passMark, $qJson, $status, $allowRetake, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'CBT Assessments', 'Quiz Created', "Created quiz '{$title}' (" . count($cleanQuestions) . " questions)", 'info', 'quiz', $newId, $title);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Quiz published successfully.']);
        }
    }

    if ($action === 'delete_quiz') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);
        $quizId = (int)($payload['quizId'] ?? 0);
        if ($quizId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid quiz ID.']);
        }
        $pdo->prepare('DELETE FROM `portal_quizzes` WHERE `id` = ?')->execute([$quizId]);
        tx_log_activity($pdo, $actor, 'CBT Assessments', 'Quiz Deleted', "Deleted quiz #{$quizId}", 'warning', 'quiz', $quizId);
        tx_json_response(200, ['success' => true, 'message' => 'Quiz deleted.']);
    }

    // 5. CBT Quiz Taking (Student: Start / Resume, Auto-Save Progress, Early or Timed Submit)
    if ($action === 'start_quiz_attempt') {
        $user = tx_require_auth($pdo);
        tx_require_write_access($user);
        $quizId = (int)($payload['quizId'] ?? 0);
        if ($quizId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid quiz ID.']);
        }

        $qStmt = $pdo->prepare(
            "SELECT q.*
             FROM `portal_quizzes` q
             INNER JOIN `portal_enrollments` e ON e.`course_id` = q.`course_id` AND e.`student_id` = ? AND e.`status` = 'approved'
             WHERE q.`id` = ? AND q.`status` = 'published'
             LIMIT 1"
        );
        $qStmt->execute([$user['id'], $quizId]);
        $quiz = $qStmt->fetch();
        if (!$quiz) {
            tx_json_response(403, ['success' => false, 'message' => 'You are not approved for this course or the quiz is closed.']);
        }

        // Resume any in-progress attempt seamlessly!
        $inProg = $pdo->prepare(
            "SELECT * FROM `portal_quiz_attempts` WHERE `quiz_id` = ? AND `student_id` = ? AND `status` = 'in_progress' ORDER BY `id` DESC LIMIT 1"
        );
        $inProg->execute([$quizId, $user['id']]);
        $activeAttempt = $inProg->fetch();

        if ($activeAttempt) {
            $startedTs = strtotime($activeAttempt['started_at'] . ' UTC') ?: time();
            $elapsed = max(0, time() - $startedTs);
            $remaining = max(0, ((int)$quiz['duration_minutes'] * 60) - $elapsed);
            tx_json_response(200, [
                'success'          => true,
                'resumed'          => true,
                'attemptId'        => (int)$activeAttempt['id'],
                'answers'          => json_decode((string)($activeAttempt['answers_json'] ?? '{}'), true) ?: [],
                'remainingSeconds' => $remaining,
                'startedAt'        => (string)$activeAttempt['started_at'],
            ]);
        }

        // Check prior submission if retakes disallowed
        if (!(bool)$quiz['allow_retake']) {
            $prevStmt = $pdo->prepare(
                "SELECT `id` FROM `portal_quiz_attempts` WHERE `quiz_id` = ? AND `student_id` = ? AND `status` = 'submitted' LIMIT 1"
            );
            $prevStmt->execute([$quizId, $user['id']]);
            if ($prevStmt->fetch()) {
                tx_json_response(409, ['success' => false, 'message' => 'You have already submitted this assessment. Retakes are disabled.']);
            }
        }

        $startedAt = gmdate('Y-m-d H:i:s');
        $ins = $pdo->prepare(
            "INSERT INTO `portal_quiz_attempts` (`quiz_id`, `student_id`, `answers_json`, `status`, `started_at`)
             VALUES (?, ?, '{}', 'in_progress', ?)"
        );
        $ins->execute([$quizId, $user['id'], $startedAt]);
        $attemptId = (int)$pdo->lastInsertId();

        tx_json_response(201, [
            'success'          => true,
            'resumed'          => false,
            'attemptId'        => $attemptId,
            'answers'          => (object)[],
            'remainingSeconds' => (int)$quiz['duration_minutes'] * 60,
            'startedAt'        => $startedAt,
        ]);
    }

    if ($action === 'save_quiz_progress') {
        $user = tx_require_auth($pdo);
        $attemptId = (int)($payload['attemptId'] ?? 0);
        $answers = $payload['answers'] ?? [];
        if ($attemptId <= 0 || !is_array($answers)) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid attempt payload.']);
        }
        $upd = $pdo->prepare(
            "UPDATE `portal_quiz_attempts` SET `answers_json` = ? WHERE `id` = ? AND `student_id` = ? AND `status` = 'in_progress'"
        );
        $upd->execute([json_encode($answers, JSON_UNESCAPED_UNICODE), $attemptId, $user['id']]);
        tx_json_response(200, ['success' => true]);
    }

    if ($action === 'submit_quiz_attempt') {
        $user = tx_require_auth($pdo);
        $attemptId = (int)($payload['attemptId'] ?? 0);
        $answers = is_array($payload['answers'] ?? null) ? $payload['answers'] : [];

        $aStmt = $pdo->prepare(
            'SELECT a.*, q.`questions_json`, q.`pass_mark`, q.`title` AS `quiz_title`
             FROM `portal_quiz_attempts` a
             INNER JOIN `portal_quizzes` q ON q.`id` = a.`quiz_id`
             WHERE a.`id` = ? AND a.`student_id` = ?
             LIMIT 1'
        );
        $aStmt->execute([$attemptId, $user['id']]);
        $att = $aStmt->fetch();
        if (!$att) {
            tx_json_response(404, ['success' => false, 'message' => 'Quiz attempt not found.']);
        }
        if ($att['status'] === 'submitted') {
            tx_json_response(200, [
                'success'     => true,
                'alreadyDone' => true,
                'score'       => (float)$att['score'],
                'totalPoints' => (float)$att['total_points'],
                'percentage'  => (float)$att['percentage'],
                'passed'      => (bool)$att['passed'],
                'message'     => 'Quiz already submitted.',
            ]);
        }

        $questions = json_decode((string)$att['questions_json'], true) ?: [];
        $score = 0.0;
        $totalPoints = 0.0;

        foreach ($questions as $q) {
            $qid = (string)($q['id'] ?? '');
            $pts = (float)($q['points'] ?? 1);
            $totalPoints += $pts;
            if (array_key_exists($qid, $answers) && $answers[$qid] !== null && (int)$answers[$qid] === (int)($q['correctIndex'] ?? -1)) {
                $score += $pts;
            }
        }

        $percentage = $totalPoints > 0 ? round(($score / $totalPoints) * 100, 2) : 0.0;
        $passed = $percentage >= (float)$att['pass_mark'] ? 1 : 0;

        $upd = $pdo->prepare(
            "UPDATE `portal_quiz_attempts`
             SET `answers_json` = ?, `score` = ?, `total_points` = ?, `percentage` = ?, `passed` = ?, `status` = 'submitted', `submitted_at` = UTC_TIMESTAMP()
             WHERE `id` = ?"
        );
        $upd->execute([json_encode($answers, JSON_UNESCAPED_UNICODE), $score, $totalPoints, $percentage, $passed, $attemptId]);

        tx_log_activity($pdo, $user, 'CBT Assessments', 'Quiz Submitted', "Submitted '{$att['quiz_title']}' — Score: {$score}/{$totalPoints} ({$percentage}%)", 'info', 'quiz_attempt', $attemptId, $att['quiz_title']);

        tx_json_response(200, [
            'success'     => true,
            'score'       => $score,
            'totalPoints' => $totalPoints,
            'percentage'  => $percentage,
            'passed'      => (bool)$passed,
            'message'     => 'Assessment submitted and graded successfully!',
        ]);
    }

    // 6. Save Grade (Staff/Admin)
    if ($action === 'save_grade') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $courseId = (int)($payload['courseId'] ?? 0);
        $studentId = (int)($payload['studentId'] ?? 0);
        $ca = max(0, min(30, (float)($payload['caScore'] ?? 0)));
        $project = max(0, min(30, (float)($payload['projectScore'] ?? 0)));
        $exam = max(0, min(40, (float)($payload['examScore'] ?? 0)));
        $total = min(100, round($ca + $project + $exam, 2));
        [$letterGrade, $defaultRemark] = tx_compute_grade($total);
        $remark = tx_clean_str($payload['remark'] ?? $defaultRemark, 255);

        if ($courseId <= 0 || $studentId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Course and student are required.']);
        }

        $sql = 'INSERT INTO `portal_grades` (`course_id`, `student_id`, `ca_score`, `project_score`, `exam_score`, `total_score`, `grade`, `remark`, `graded_by`)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                  `ca_score` = VALUES(`ca_score`),
                  `project_score` = VALUES(`project_score`),
                  `exam_score` = VALUES(`exam_score`),
                  `total_score` = VALUES(`total_score`),
                  `grade` = VALUES(`grade`),
                  `remark` = VALUES(`remark`),
                  `graded_by` = VALUES(`graded_by`),
                  `updated_at` = CURRENT_TIMESTAMP';
        $pdo->prepare($sql)->execute([$courseId, $studentId, $ca, $project, $exam, $total, $letterGrade, $remark ?: $defaultRemark, $actor['id']]);

        tx_log_activity($pdo, $actor, 'Grades & Certificates', 'Grade Recorded', "Course #{$courseId} Student #{$studentId} -> {$total}% ({$letterGrade})", 'info', 'grade', "{$courseId}_{$studentId}");

        tx_json_response(200, [
            'success'    => true,
            'totalScore' => $total,
            'grade'      => $letterGrade,
            'remark'     => $remark ?: $defaultRemark,
            'message'    => 'Student grade saved.',
        ]);
    }

    // 7. Issue / Revoke Course Certificate (Staff/Admin)
    if ($action === 'issue_certificate') {
        $actor = tx_require_staff($pdo);
        tx_require_write_access($actor);

        $courseId = (int)($payload['courseId'] ?? 0);
        $studentId = (int)($payload['studentId'] ?? 0);
        if ($courseId <= 0 || $studentId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Course and student are required.']);
        }

        $gStmt = $pdo->prepare('SELECT `total_score`, `grade` FROM `portal_grades` WHERE `course_id` = ? AND `student_id` = ? LIMIT 1');
        $gStmt->execute([$courseId, $studentId]);
        $gRow = $gStmt->fetch();

        $grade = tx_clean_str($payload['grade'] ?? ($gRow['grade'] ?? 'Pass'), 10);
        $score = isset($payload['score']) ? (float)$payload['score'] : ($gRow ? (float)$gRow['total_score'] : null);
        $remarks = tx_clean_str($payload['remarks'] ?? 'Successfully completed TechnoXian Robotics & Innovation curriculum', 255);

        $exist = $pdo->prepare('SELECT `id`, `certificate_code` FROM `portal_certificates` WHERE `student_id` = ? AND `course_id` = ? LIMIT 1');
        $exist->execute([$studentId, $courseId]);
        $existing = $exist->fetch();

        if ($existing) {
            $pdo->prepare("UPDATE `portal_certificates` SET `grade` = ?, `score` = ?, `remarks` = ?, `status` = 'active', `issued_by` = ?, `issued_at` = CURRENT_TIMESTAMP WHERE `id` = ?")
                ->execute([$grade, $score, $remarks, $actor['id'], (int)$existing['id']]);
            $certCode = (string)$existing['certificate_code'];
        } else {
            $certCode = sprintf('TXN-%s-%03d-%04d', gmdate('Y'), $courseId, $studentId) . '-' . strtoupper(substr(bin2hex(random_bytes(2)), 0, 4));
            $pdo->prepare('INSERT INTO `portal_certificates` (`certificate_code`, `student_id`, `course_id`, `grade`, `score`, `remarks`, `status`, `issued_by`) VALUES (?, ?, ?, ?, ?, ?, \'active\', ?)')
                ->execute([$certCode, $studentId, $courseId, $grade, $score, $remarks, $actor['id']]);
        }

        tx_log_activity($pdo, $actor, 'Grades & Certificates', 'Certificate Issued', "Issued certificate {$certCode} for Student #{$studentId} (Course #{$courseId})", 'warning', 'certificate', $certCode);
        tx_json_response(200, ['success' => true, 'certificateCode' => $certCode, 'message' => "Certificate {$certCode} issued!"]);
    }

    if ($action === 'revoke_certificate') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        $certificateId = (int)($payload['certificateId'] ?? 0);
        if ($certificateId <= 0) {
            tx_json_response(422, ['success' => false, 'message' => 'Invalid certificate ID.']);
        }
        $pdo->prepare("UPDATE `portal_certificates` SET `status` = 'revoked' WHERE `id` = ?")->execute([$certificateId]);
        tx_log_activity($pdo, $actor, 'Grades & Certificates', 'Certificate Revoked', "Revoked certificate #{$certificateId}", 'critical', 'certificate', $certificateId);
        tx_json_response(200, ['success' => true, 'message' => 'Certificate revoked.']);
    }

    // 10. Mark Notifications Read (Authenticated User — personal UI read state)
    if ($action === 'mark_notifications_read') {
        $user = tx_require_auth($pdo);
        $userId = (int)$user['id'];
        $keys = $payload['keys'] ?? [];

        if (!is_array($keys) || count($keys) === 0) {
            tx_json_response(200, ['success' => true, 'marked' => 0]);
        }

        try {
            $pdo->exec(
                "CREATE TABLE IF NOT EXISTS `portal_notification_reads` (
                  `user_id` INT UNSIGNED NOT NULL,
                  `notif_key` VARCHAR(120) NOT NULL,
                  `read_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                  PRIMARY KEY (`user_id`, `notif_key`),
                  INDEX `idx_portal_notif_reads_at` (`read_at`)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci"
            );
        } catch (Throwable $ignored) {}

        $stmt = $pdo->prepare('INSERT IGNORE INTO `portal_notification_reads` (`user_id`, `notif_key`) VALUES (?, ?)');
        $marked = 0;
        foreach (array_slice($keys, 0, 100) as $rawKey) {
            $k = tx_clean_str((string)$rawKey, 120);
            if ($k !== '') {
                $stmt->execute([$userId, $k]);
                $marked++;
            }
        }

        tx_json_response(200, ['success' => true, 'marked' => $marked]);
    }

    return false;
}
