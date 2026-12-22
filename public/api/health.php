<?php
declare(strict_types=1);

/**
 * Database connectivity health check endpoint.
 * Visit https://technoxiannigeria.com/api/health.php after uploading to cPanel
 * to confirm PHP + MySQL are connected and all 7 tables exist.
 */

require_once __DIR__ . '/db.php';

header('Content-Type: application/json; charset=utf-8');

$expectedTables = [
    'roboclub_registrations',
    'nxr_lab_inquiries',
    'corporate_registrations',
    'volunteer_registrations',
    'wrc_registrations',
    'contact_messages',
    'newsletter_subscribers',
];

try {
    $config = tx_load_config();
    tx_apply_cors($config);
    $pdo = tx_get_pdo($config);

    $stmt = $pdo->query('SHOW TABLES');
    $existingTables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    $missingTables = array_values(array_diff($expectedTables, $existingTables));

    tx_json_response(200, [
        'ok' => count($missingTables) === 0,
        'database' => 'connected',
        'tables_found' => count($expectedTables) - count($missingTables),
        'tables_expected' => count($expectedTables),
        'missing_tables' => $missingTables,
    ]);
} catch (Throwable $e) {
    tx_json_response(500, [
        'ok' => false,
        'database' => 'error',
        'message' => $e->getMessage(),
    ]);
}
