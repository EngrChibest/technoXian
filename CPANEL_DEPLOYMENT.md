# TechnoXian Nigeria — cPanel (PHP + MySQL) Deployment Guide

All 7 website forms now submit directly to your domain's MySQL database via PHP (`/api/submit.php`) with no Google Forms or EmailJS dependencies.

## Forms & Database Tables

| Website Form | Route | MySQL Table |
| :--- | :--- | :--- |
| RoboClub Interest Form | `/register` | `roboclub_registrations` |
| NXR LAB Inquiry | `/nxr-lab-form` | `nxr_lab_inquiries` |
| Corporate Club Registration (3 sections) | `/corporate-form` | `corporate_registrations` |
| Volunteer Registration Form | `/volunteer-form` | `volunteer_registrations` |
| World Robotics Championship 2026 | `/popup` | `wrc_registrations` |
| Contact Us | `/contact` | `contact_messages` |
| Newsletter Subscription | `/` (Home) | `newsletter_subscribers` |

---

## Step 1: Create the MySQL Database & Import Schema in cPanel

1. Log in to **cPanel** for `technoxiannigeria.com`.
2. Open **MySQL® Databases** (or **Manage My Databases**):
   - Create a database (e.g., `cpaneluser_technoxian`).
   - Create a MySQL user with a strong password.
   - Add that user to the database with **ALL PRIVILEGES**.
3. Open **phpMyAdmin** in cPanel:
   - Select your new database on the left.
   - Click the **Import** tab.
   - Upload `database/schema.sql` from this repository and click **Import** / **Go**.
   - Confirm all **7 tables** appear in the database.

---

## Step 2: Build & Upload to `public_html`

1. Build the production bundle (if building locally):
   ```bash
   npm install --legacy-peer-deps
   CI=false npm run build
   ```
   *(The `build/` folder automatically includes `.htaccess` and the `api/` PHP backend.)*
2. Upload the **contents** of `build/` into `public_html/` on cPanel (via **File Manager** — make sure **Show Hidden Files** is enabled so `.htaccess` and `api/.htaccess` are uploaded — or via FTP/Git Version Control in cPanel).

---

## Step 3: Add Your Database Credentials

1. In cPanel **File Manager**, open `public_html/api/`.
2. Copy `config.example.php` to `config.php` (in the same `public_html/api/` folder).
3. Edit `public_html/api/config.php` and fill in your cPanel database credentials:
   ```php
   return [
       'db_host' => 'localhost',
       'db_port' => 3306,
       'db_name' => 'YOUR_CPANEL_DB_NAME',
       'db_user' => 'YOUR_CPANEL_DB_USER',
       'db_pass' => 'YOUR_CPANEL_DB_PASSWORD',
       'db_charset' => 'utf8mb4',
       'allowed_origins' => [
           'https://technoxiannigeria.com',
           'https://www.technoxiannigeria.com',
       ],
   ];
   ```
   *(Direct web access to `config.php` and `db.php` is automatically blocked by `public_html/api/.htaccess`.)*

---

## Step 4: Verify Database Connection & DNS

1. Make sure `technoxiannigeria.com`'s DNS **A record** points to your **cPanel server IP** (not GitHub Pages) since both the React frontend and PHP API are hosted together on cPanel.
2. Visit `https://technoxiannigeria.com/api/health.php` in your browser.
   - You should see:
     ```json
     {"ok":true,"database":"connected","tables_found":7,"tables_expected":7,"missing_tables":[]}
     ```
3. Test submitting a form on `https://technoxiannigeria.com/register` (or `/contact`), then refresh the corresponding table in **phpMyAdmin** to confirm the row was saved.
4. *(Optional)* Delete `public_html/api/health.php` after confirming everything is connected.
