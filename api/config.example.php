<?php
/**
 * TechnoXian Nigeria cPanel Database Configuration
 *
 * SETUP:
 * 1. Copy this file to `config.php` in the same folder (`public_html/api/config.php`).
 * 2. Fill in your cPanel MySQL database name, username, and password.
 * 3. NEVER commit `config.php` with real credentials to Git.
 */

return [
    'db_host' => 'localhost',
    'db_port' => 3306,
    'db_name' => 'YOUR_CPANEL_DB_NAME',
    'db_user' => 'YOUR_CPANEL_DB_USER',
    'db_pass' => 'YOUR_CPANEL_DB_PASSWORD',
    'db_charset' => 'utf8mb4',

    // Allowed origins for CORS (same-origin requests always work)
    'allowed_origins' => [
        'https://technoxiannigeria.com',
        'https://www.technoxiannigeria.com',
        'http://localhost:3000',
    ],
];
