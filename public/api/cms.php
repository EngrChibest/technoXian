<?php
declare(strict_types=1);

/**
 * TechnoXian Nigeria Website Content Manager (CMS) API
 *
 * Public GET:
 *   - public_content : returns active partner logos, events, community stories, gallery snapshots & settings
 *
 * Admin GET (requires admin auth):
 *   - admin_content  : returns all records (active + hidden) & settings for dashboard management
 *
 * Admin POST (requires admin auth + write access):
 *   - upload_image   : multipart/form-data secure raster image upload to /uploads/cms/
 *   - save_partner / delete_partner
 *   - save_event   / delete_event
 *   - save_story   / delete_story
 *   - save_gallery / delete_gallery
 *   - save_cms_settings
 */

require_once __DIR__ . '/portal_bootstrap.php';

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

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$action = trim((string)($_GET['action'] ?? ''));

function tx_ensure_cms_schema(PDO $pdo): void
{
    static $ready = false;
    if ($ready) {
        return;
    }

    $statements = [
        "CREATE TABLE IF NOT EXISTS `site_partners` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `site_events` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `site_stories` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `site_gallery` (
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
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",

        "CREATE TABLE IF NOT EXISTS `site_cms_settings` (
          `setting_key` VARCHAR(80) NOT NULL,
          `setting_value` VARCHAR(255) NOT NULL,
          `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          PRIMARY KEY (`setting_key`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci",
    ];

    foreach ($statements as $sql) {
        $pdo->exec($sql);
    }

    // Seed initial default settings once
    $defaultSettings = [
        'include_default_partners' => '1',
        'include_default_events'   => '1',
        'include_default_gallery'  => '1',
        'stories_seeded'           => '0',
    ];
    $insSet = $pdo->prepare('INSERT IGNORE INTO `site_cms_settings` (`setting_key`, `setting_value`) VALUES (?, ?)');
    foreach ($defaultSettings as $k => $v) {
        $insSet->execute([$k, $v]);
    }

    // Seed the 3 existing community stories once so Admin can edit/delete them immediately
    $seeded = (string)$pdo->query("SELECT `setting_value` FROM `site_cms_settings` WHERE `setting_key` = 'stories_seeded'")->fetchColumn();
    if ($seeded !== '1') {
        $storyCount = (int)$pdo->query('SELECT COUNT(*) FROM `site_stories`')->fetchColumn();
        if ($storyCount === 0) {
            $seedStories = [
                [
                    'Mrs. Adebayo',
                    'Parent · Lagos',
                    'TX RoboClub',
                    'Joining TechnoXian RoboClub helped my son build his first autonomous line-following robot and compete with confidence on a national stage.',
                    1,
                ],
                [
                    'Engr. Ibrahim',
                    'STEM Coordinator · Abuja',
                    'School Partnership',
                    'The hands-on NXR Lab mentorship, structured curriculum, and portal CBT assessments elevated our entire STEM programme and prepared our school team for WRC.',
                    2,
                ],
                [
                    'Chidinma O.',
                    'RoboClub Alumni · Nigeria',
                    'Student Outcome',
                    'From zero coding experience to building real IoT and robotics projects in 8 weeks—the instructors make complex engineering practical and exciting.',
                    3,
                ],
            ];
            $insStory = $pdo->prepare(
                'INSERT INTO `site_stories` (`author`, `role`, `category`, `quote`, `sort_order`, `is_active`) VALUES (?, ?, ?, ?, ?, 1)'
            );
            foreach ($seedStories as $st) {
                $insStory->execute($st);
            }
        }
        $pdo->prepare("UPDATE `site_cms_settings` SET `setting_value` = '1' WHERE `setting_key` = 'stories_seeded'")->execute();
    }

    $ready = true;
}

function tx_load_cms_settings(PDO $pdo): array
{
    $rows = $pdo->query('SELECT `setting_key`, `setting_value` FROM `site_cms_settings`')->fetchAll();
    $map = [];
    foreach ($rows as $r) {
        $map[(string)$r['setting_key']] = (string)$r['setting_value'];
    }
    return [
        'includeDefaultPartners' => ($map['include_default_partners'] ?? '1') === '1',
        'includeDefaultEvents'   => ($map['include_default_events'] ?? '1') === '1',
        'includeDefaultGallery'  => ($map['include_default_gallery'] ?? '1') === '1',
    ];
}

function tx_format_partner(array $r): array
{
    return [
        'id'         => (int)$r['id'],
        'name'       => (string)$r['name'],
        'logoUrl'    => (string)$r['logo_url'],
        'websiteUrl' => (string)($r['website_url'] ?? ''),
        'sortOrder'  => (int)$r['sort_order'],
        'isActive'   => (bool)$r['is_active'],
        'createdAt'  => (string)$r['created_at'],
    ];
}

function tx_format_event(array $r): array
{
    return [
        'id'          => (int)$r['id'],
        'title'       => (string)$r['title'],
        'date'        => (string)$r['event_date'],
        'location'    => (string)$r['location'],
        'description' => (string)$r['description'],
        'imageUrl'    => (string)$r['image_url'],
        'linkUrl'     => (string)($r['link_url'] ?? ''),
        'sortOrder'   => (int)$r['sort_order'],
        'isActive'    => (bool)$r['is_active'],
        'createdAt'   => (string)$r['created_at'],
    ];
}

function tx_format_story(array $r): array
{
    return [
        'id'        => (int)$r['id'],
        'author'    => (string)$r['author'],
        'role'      => (string)$r['role'],
        'category'  => (string)$r['category'],
        'quote'     => (string)$r['quote'],
        'sortOrder' => (int)$r['sort_order'],
        'isActive'  => (bool)$r['is_active'],
        'createdAt' => (string)$r['created_at'],
    ];
}

function tx_format_gallery(array $r): array
{
    return [
        'id'        => (int)$r['id'],
        'imageUrl'  => (string)$r['image_url'],
        'caption'   => (string)$r['caption'],
        'placement' => (string)($r['placement'] ?? 'both'),
        'sortOrder' => (int)$r['sort_order'],
        'isActive'  => (bool)$r['is_active'],
        'createdAt' => (string)$r['created_at'],
    ];
}

function tx_safe_url_or_path(string $val, int $maxLen = 500): string
{
    $clean = tx_clean_str($val, $maxLen);
    if ($clean === '') {
        return '';
    }
    // Allow relative paths starting with /uploads/ or /assets/ or standard http(s) URLs
    if (preg_match('#^/(uploads|assets)/[A-Za-z0-9._/\-]+$#', $clean)) {
        return $clean;
    }
    if (preg_match('#^https?://#i', $clean)) {
        return $clean;
    }
    return '';
}

function tx_cleanup_uploaded_file_if_unused(PDO $pdo, string $url): void
{
    if (!preg_match('#^/uploads/cms/[A-Za-z0-9._\-]+$#', $url)) {
        return;
    }
    $count = 0;
    foreach (
        [
            ['site_partners', 'logo_url'],
            ['site_events', 'image_url'],
            ['site_gallery', 'image_url'],
        ] as [$tbl, $col]
    ) {
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM `{$tbl}` WHERE `{$col}` = ?");
        $stmt->execute([$url]);
        $count += (int)$stmt->fetchColumn();
    }
    if ($count === 0) {
        $rootDir = dirname(__DIR__);
        $fullPath = $rootDir . $url;
        if (is_file($fullPath)) {
            @unlink($fullPath);
        }
    }
}

try {
    $pdo = tx_get_pdo($config);
    tx_ensure_portal_schema($pdo);
    tx_ensure_cms_schema($pdo);

    // ==================== GET ROUTES ====================
    if ($method === 'GET') {
        if ($action === 'public_content' || $action === '') {
            $partners = array_map(
                'tx_format_partner',
                $pdo->query('SELECT * FROM `site_partners` WHERE `is_active` = 1 ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $events = array_map(
                'tx_format_event',
                $pdo->query('SELECT * FROM `site_events` WHERE `is_active` = 1 ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $stories = array_map(
                'tx_format_story',
                $pdo->query('SELECT * FROM `site_stories` WHERE `is_active` = 1 ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $gallery = array_map(
                'tx_format_gallery',
                $pdo->query('SELECT * FROM `site_gallery` WHERE `is_active` = 1 ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );

            header('Cache-Control: no-cache, must-revalidate');
            tx_json_response(200, [
                'success'  => true,
                'settings' => tx_load_cms_settings($pdo),
                'partners' => $partners,
                'events'   => $events,
                'stories'  => $stories,
                'gallery'  => $gallery,
            ]);
        }

        if ($action === 'admin_content') {
            tx_require_admin($pdo);

            $partners = array_map(
                'tx_format_partner',
                $pdo->query('SELECT * FROM `site_partners` ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $events = array_map(
                'tx_format_event',
                $pdo->query('SELECT * FROM `site_events` ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $stories = array_map(
                'tx_format_story',
                $pdo->query('SELECT * FROM `site_stories` ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );
            $gallery = array_map(
                'tx_format_gallery',
                $pdo->query('SELECT * FROM `site_gallery` ORDER BY `sort_order` ASC, `id` DESC')->fetchAll()
            );

            tx_json_response(200, [
                'success'  => true,
                'settings' => tx_load_cms_settings($pdo),
                'partners' => $partners,
                'events'   => $events,
                'stories'  => $stories,
                'gallery'  => $gallery,
            ]);
        }

        tx_json_response(400, ['success' => false, 'message' => 'Unknown CMS GET action.']);
    }

    // ==================== POST ROUTES (ADMIN ONLY) ====================
    if ($method === 'POST') {
        $actor = tx_require_admin($pdo);
        tx_require_write_access($actor);

        // 1. Multipart Image Upload -> /uploads/cms/
        if ($action === 'upload_image') {
            if (!isset($_FILES['image']) || !is_array($_FILES['image'])) {
                tx_json_response(422, ['success' => false, 'message' => 'Please select an image file to upload.']);
            }
            $file = $_FILES['image'];
            if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
                tx_json_response(422, ['success' => false, 'message' => 'File upload failed. Please try a smaller PNG, JPG, or WebP image (max 5MB).']);
            }
            $size = (int)($file['size'] ?? 0);
            if ($size <= 0 || $size > 5 * 1024 * 1024) {
                tx_json_response(422, ['success' => false, 'message' => 'Image size must be under 5 MB.']);
            }

            $tmpPath = (string)$file['tmp_name'];
            $imgInfo = @getimagesize($tmpPath);
            if ($imgInfo === false) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid image file. Upload a valid PNG, JPG, WebP, or GIF image.']);
            }

            $mime = (string)($imgInfo['mime'] ?? '');
            $extMap = [
                'image/png'  => 'png',
                'image/jpeg' => 'jpg',
                'image/webp' => 'webp',
                'image/gif'  => 'gif',
            ];
            if (!isset($extMap[$mime])) {
                tx_json_response(422, ['success' => false, 'message' => 'Only PNG, JPG, WebP, and GIF images are supported.']);
            }

            $category = preg_replace('/[^a-z0-9_]/', '', strtolower((string)($_POST['category'] ?? 'media'))) ?: 'media';
            $rootDir = dirname(__DIR__);
            $uploadDir = $rootDir . '/uploads/cms';

            if (!is_dir($uploadDir) && !@mkdir($uploadDir, 0755, true)) {
                tx_json_response(500, ['success' => false, 'message' => 'Server could not create /uploads/cms directory.']);
            }

            // Harden uploads directory against script execution
            $htaccessPath = $uploadDir . '/.htaccess';
            if (!is_file($htaccessPath)) {
                @file_put_contents(
                    $htaccessPath,
                    "Options -Indexes -ExecCGI\n<FilesMatch \"\\.(php|phtml|php3|php4|php5|phar|cgi|pl|py|sh)$\">\n  Require all denied\n</FilesMatch>\n"
                );
            }

            $filename = sprintf('cms_%s_%s_%s.%s', $category, gmdate('YmdHis'), bin2hex(random_bytes(5)), $extMap[$mime]);
            $destPath = $uploadDir . '/' . $filename;

            if (!move_uploaded_file($tmpPath, $destPath)) {
                tx_json_response(500, ['success' => false, 'message' => 'Failed to save uploaded image on server.']);
            }
            @chmod($destPath, 0644);

            $publicUrl = '/uploads/cms/' . $filename;
            tx_log_activity($pdo, $actor, 'Website CMS', 'Image Uploaded', "Uploaded {$category} asset: {$publicUrl}", 'info', 'cms_image', $filename);

            tx_json_response(201, [
                'success' => true,
                'url'     => $publicUrl,
                'message' => 'Image uploaded successfully.',
            ]);
        }

        $payload = tx_read_json_body();

        // 2. Partner Logos CRUD
        if ($action === 'save_partner') {
            $id = (int)($payload['id'] ?? 0);
            $name = tx_clean_str($payload['name'] ?? '', 160);
            $logoUrl = tx_safe_url_or_path((string)($payload['logoUrl'] ?? ''), 500);
            $websiteUrl = tx_safe_url_or_path((string)($payload['websiteUrl'] ?? ''), 500);
            $sortOrder = (int)($payload['sortOrder'] ?? 0);
            $isActive = !isset($payload['isActive']) || (bool)$payload['isActive'] ? 1 : 0;

            if ($name === '' || $logoUrl === '') {
                tx_json_response(422, ['success' => false, 'message' => 'Partner name and logo image are required.']);
            }

            if ($id > 0) {
                $pdo->prepare(
                    'UPDATE `site_partners` SET `name` = ?, `logo_url` = ?, `website_url` = ?, `sort_order` = ?, `is_active` = ? WHERE `id` = ?'
                )->execute([$name, $logoUrl, $websiteUrl !== '' ? $websiteUrl : null, $sortOrder, $isActive, $id]);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Partner Logo Updated', "Updated partner logo: {$name}", 'info', 'site_partner', $id, $name);
                tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Partner logo updated.']);
            }

            $pdo->prepare(
                'INSERT INTO `site_partners` (`name`, `logo_url`, `website_url`, `sort_order`, `is_active`, `created_by`) VALUES (?, ?, ?, ?, ?, ?)'
            )->execute([$name, $logoUrl, $websiteUrl !== '' ? $websiteUrl : null, $sortOrder, $isActive, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'Website CMS', 'Partner Logo Added', "Added partner logo to marquee: {$name}", 'info', 'site_partner', $newId, $name);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Partner logo added to the sliding marquee!']);
        }

        if ($action === 'delete_partner') {
            $id = (int)($payload['id'] ?? 0);
            if ($id <= 0) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid partner ID.']);
            }
            $row = $pdo->prepare('SELECT `name`, `logo_url` FROM `site_partners` WHERE `id` = ?');
            $row->execute([$id]);
            $existing = $row->fetch();
            $pdo->prepare('DELETE FROM `site_partners` WHERE `id` = ?')->execute([$id]);
            if ($existing) {
                tx_cleanup_uploaded_file_if_unused($pdo, (string)$existing['logo_url']);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Partner Logo Deleted', "Removed partner logo: {$existing['name']}", 'warning', 'site_partner', $id, (string)$existing['name']);
            }
            tx_json_response(200, ['success' => true, 'message' => 'Partner logo deleted.']);
        }

        // 3. Events & Updates CRUD
        if ($action === 'save_event') {
            $id = (int)($payload['id'] ?? 0);
            $title = tx_clean_str($payload['title'] ?? '', 200);
            $eventDate = tx_clean_str($payload['date'] ?? '', 120);
            $location = tx_clean_str($payload['location'] ?? '', 160);
            $description = tx_clean_str($payload['description'] ?? '', 3000);
            $imageUrl = tx_safe_url_or_path((string)($payload['imageUrl'] ?? ''), 500);
            $linkUrl = tx_clean_str($payload['linkUrl'] ?? '', 500);
            $sortOrder = (int)($payload['sortOrder'] ?? 0);
            $isActive = !isset($payload['isActive']) || (bool)$payload['isActive'] ? 1 : 0;

            if ($title === '' || $eventDate === '' || $location === '' || $description === '' || $imageUrl === '') {
                tx_json_response(422, ['success' => false, 'message' => 'Title, date, location, description, and cover image are required.']);
            }

            if ($id > 0) {
                $pdo->prepare(
                    'UPDATE `site_events` SET `title` = ?, `event_date` = ?, `location` = ?, `description` = ?, `image_url` = ?, `link_url` = ?, `sort_order` = ?, `is_active` = ? WHERE `id` = ?'
                )->execute([$title, $eventDate, $location, $description, $imageUrl, $linkUrl !== '' ? $linkUrl : null, $sortOrder, $isActive, $id]);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Event Updated', "Updated event: {$title}", 'info', 'site_event', $id, $title);
                tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Event updated!']);
            }

            $pdo->prepare(
                'INSERT INTO `site_events` (`title`, `event_date`, `location`, `description`, `image_url`, `link_url`, `sort_order`, `is_active`, `created_by`) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
            )->execute([$title, $eventDate, $location, $description, $imageUrl, $linkUrl !== '' ? $linkUrl : null, $sortOrder, $isActive, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'Website CMS', 'Event Created', "Published event: {$title}", 'info', 'site_event', $newId, $title);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Event published to Events & Updates!']);
        }

        if ($action === 'delete_event') {
            $id = (int)($payload['id'] ?? 0);
            if ($id <= 0) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid event ID.']);
            }
            $row = $pdo->prepare('SELECT `title`, `image_url` FROM `site_events` WHERE `id` = ?');
            $row->execute([$id]);
            $existing = $row->fetch();
            $pdo->prepare('DELETE FROM `site_events` WHERE `id` = ?')->execute([$id]);
            if ($existing) {
                tx_cleanup_uploaded_file_if_unused($pdo, (string)$existing['image_url']);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Event Deleted', "Deleted event: {$existing['title']}", 'warning', 'site_event', $id, (string)$existing['title']);
            }
            tx_json_response(200, ['success' => true, 'message' => 'Event deleted.']);
        }

        // 4. Community Stories CRUD
        if ($action === 'save_story') {
            $id = (int)($payload['id'] ?? 0);
            $author = tx_clean_str($payload['author'] ?? '', 140);
            $role = tx_clean_str($payload['role'] ?? '', 160);
            $category = tx_clean_str($payload['category'] ?? 'Community Story', 80) ?: 'Community Story';
            $quote = tx_clean_str($payload['quote'] ?? '', 2000);
            $sortOrder = (int)($payload['sortOrder'] ?? 0);
            $isActive = !isset($payload['isActive']) || (bool)$payload['isActive'] ? 1 : 0;

            if ($author === '' || $role === '' || $quote === '') {
                tx_json_response(422, ['success' => false, 'message' => 'Author name, role/location, and quote are required.']);
            }

            if ($id > 0) {
                $pdo->prepare(
                    'UPDATE `site_stories` SET `author` = ?, `role` = ?, `category` = ?, `quote` = ?, `sort_order` = ?, `is_active` = ? WHERE `id` = ?'
                )->execute([$author, $role, $category, $quote, $sortOrder, $isActive, $id]);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Community Story Updated', "Updated story by {$author}", 'info', 'site_story', $id, $author);
                tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Community story updated!']);
            }

            $pdo->prepare(
                'INSERT INTO `site_stories` (`author`, `role`, `category`, `quote`, `sort_order`, `is_active`, `created_by`) VALUES (?, ?, ?, ?, ?, ?, ?)'
            )->execute([$author, $role, $category, $quote, $sortOrder, $isActive, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'Website CMS', 'Community Story Added', "Published story by {$author}", 'info', 'site_story', $newId, $author);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Community story published!']);
        }

        if ($action === 'delete_story') {
            $id = (int)($payload['id'] ?? 0);
            if ($id <= 0) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid story ID.']);
            }
            $row = $pdo->prepare('SELECT `author` FROM `site_stories` WHERE `id` = ?');
            $row->execute([$id]);
            $existing = $row->fetch();
            $pdo->prepare('DELETE FROM `site_stories` WHERE `id` = ?')->execute([$id]);
            if ($existing) {
                tx_log_activity($pdo, $actor, 'Website CMS', 'Community Story Deleted', "Deleted story by {$existing['author']}", 'warning', 'site_story', $id, (string)$existing['author']);
            }
            tx_json_response(200, ['success' => true, 'message' => 'Community story deleted.']);
        }

        // 5. Gallery Snapshots CRUD
        if ($action === 'save_gallery') {
            $id = (int)($payload['id'] ?? 0);
            $imageUrl = tx_safe_url_or_path((string)($payload['imageUrl'] ?? ''), 500);
            $caption = tx_clean_str($payload['caption'] ?? '', 255);
            $placement = (string)($payload['placement'] ?? 'both');
            if (!in_array($placement, ['both', 'home', 'about'], true)) {
                $placement = 'both';
            }
            $sortOrder = (int)($payload['sortOrder'] ?? 0);
            $isActive = !isset($payload['isActive']) || (bool)$payload['isActive'] ? 1 : 0;

            if ($imageUrl === '' || $caption === '') {
                tx_json_response(422, ['success' => false, 'message' => 'Gallery photo and caption are required.']);
            }

            if ($id > 0) {
                $pdo->prepare(
                    'UPDATE `site_gallery` SET `image_url` = ?, `caption` = ?, `placement` = ?, `sort_order` = ?, `is_active` = ? WHERE `id` = ?'
                )->execute([$imageUrl, $caption, $placement, $sortOrder, $isActive, $id]);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Gallery Photo Updated', "Updated gallery snapshot: {$caption}", 'info', 'site_gallery', $id, $caption);
                tx_json_response(200, ['success' => true, 'id' => $id, 'message' => 'Gallery snapshot updated!']);
            }

            $pdo->prepare(
                'INSERT INTO `site_gallery` (`image_url`, `caption`, `placement`, `sort_order`, `is_active`, `created_by`) VALUES (?, ?, ?, ?, ?, ?)'
            )->execute([$imageUrl, $caption, $placement, $sortOrder, $isActive, $actor['id']]);
            $newId = (int)$pdo->lastInsertId();
            tx_log_activity($pdo, $actor, 'Website CMS', 'Gallery Photo Added', "Uploaded gallery snapshot: {$caption}", 'info', 'site_gallery', $newId, $caption);
            tx_json_response(201, ['success' => true, 'id' => $newId, 'message' => 'Gallery snapshot added!']);
        }

        if ($action === 'delete_gallery') {
            $id = (int)($payload['id'] ?? 0);
            if ($id <= 0) {
                tx_json_response(422, ['success' => false, 'message' => 'Invalid gallery ID.']);
            }
            $row = $pdo->prepare('SELECT `caption`, `image_url` FROM `site_gallery` WHERE `id` = ?');
            $row->execute([$id]);
            $existing = $row->fetch();
            $pdo->prepare('DELETE FROM `site_gallery` WHERE `id` = ?')->execute([$id]);
            if ($existing) {
                tx_cleanup_uploaded_file_if_unused($pdo, (string)$existing['image_url']);
                tx_log_activity($pdo, $actor, 'Website CMS', 'Gallery Photo Deleted', "Deleted gallery snapshot: {$existing['caption']}", 'warning', 'site_gallery', $id, (string)$existing['caption']);
            }
            tx_json_response(200, ['success' => true, 'message' => 'Gallery snapshot deleted.']);
        }

        // 6. Save CMS Display Settings (built-in default toggles)
        if ($action === 'save_cms_settings') {
            $map = [
                'include_default_partners' => !empty($payload['includeDefaultPartners']) ? '1' : '0',
                'include_default_events'   => !empty($payload['includeDefaultEvents']) ? '1' : '0',
                'include_default_gallery'  => !empty($payload['includeDefaultGallery']) ? '1' : '0',
            ];
            $stmt = $pdo->prepare(
                'INSERT INTO `site_cms_settings` (`setting_key`, `setting_value`) VALUES (?, ?)
                 ON DUPLICATE KEY UPDATE `setting_value` = VALUES(`setting_value`)'
            );
            foreach ($map as $k => $v) {
                $stmt->execute([$k, $v]);
            }
            tx_log_activity($pdo, $actor, 'Website CMS', 'Display Settings Updated', 'Updated built-in default content visibility settings', 'info', 'cms_settings', 'all');
            tx_json_response(200, [
                'success'  => true,
                'settings' => tx_load_cms_settings($pdo),
                'message'  => 'Display settings saved!',
            ]);
        }

        tx_json_response(400, ['success' => false, 'message' => 'Unknown CMS POST action.']);
    }

    tx_json_response(405, ['success' => false, 'message' => 'Method not allowed.']);
} catch (PDOException $e) {
    error_log('TechnoXian CMS DB error [' . $action . ']: ' . $e->getMessage());
    tx_json_response(500, ['success' => false, 'message' => 'Database error while updating website content.']);
} catch (Throwable $e) {
    error_log('TechnoXian CMS error [' . $action . ']: ' . $e->getMessage());
    tx_json_response(500, ['success' => false, 'message' => 'Unexpected error in Website Content Manager.']);
}
