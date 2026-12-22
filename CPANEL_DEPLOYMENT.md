# TechnoXian Nigeria — cPanel (PHP + MySQL) Deployment Guide

All 7 website forms submit directly to your domain's MySQL database via PHP (`/api/submit.php`) with no Google Forms or EmailJS dependencies. Every push to `master` automatically builds and deploys the site to your cPanel server via [deploy-cpanel.yml](.github/workflows/deploy-cpanel.yml).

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
   - Create a database (e.g. `cpaneluser_technoxian`).
   - Create a MySQL user with a strong password.
   - Add that user to the database with **ALL PRIVILEGES**.
3. Open **phpMyAdmin** in cPanel:
   - Select your new database on the left.
   - Click the **Import** tab.
   - Upload `database/schema.sql` from this repository and click **Import** / **Go**.
   - Confirm all **7 tables** appear in the database.

---

## Step 2: Create a Dedicated cPanel FTP Account for Auto-Deploy

1. In cPanel, open **FTP Accounts**.
2. Create an FTP account (e.g. `deploy`):
   - **Log In:** `deploy` (full username will be `deploy@technoxiannigeria.com`)
   - **Password:** choose a strong password
   - **Directory:** set this to `public_html` (remove any auto-filled subfolder like `/deploy`)
3. Click **Create FTP Account**, then click **Configure FTP Client** next to it to confirm your **FTP Server** hostname (e.g. `ftp.technoxiannigeria.com` or your cPanel server IP/hostname — without `ftp://`).

---

## Step 3: Add GitHub Actions Secrets & Run First Deploy

1. Open **Settings → Secrets and variables → Actions** on GitHub:
   `https://github.com/EngrChibest/technoXian/settings/secrets/actions`
2. Click **New repository secret** and add these secrets:

| Secret Name | Value |
| :--- | :--- |
| `FTP_SERVER` | Your cPanel FTP server hostname or IP (e.g. `ftp.technoxiannigeria.com` — no `ftp://`) |
| `FTP_USERNAME` | Full FTP username (e.g. `deploy@technoxiannigeria.com`) |
| `FTP_PASSWORD` | Password for that FTP account |
| `FTP_SERVER_DIR` | `./` if the FTP account directory is already `public_html`, OR `public_html/` if using your main cPanel login *(must end with `/`)* |

*(Optional repository variables under **Variables** tab if your host uses non-default FTP settings: `FTP_PROTOCOL` = `ftps` or `ftp`, `FTP_PORT` = `21`, `FTP_SECURITY` = `loose` or `strict`.)*

3. Open the **Actions** tab on GitHub → select **Deploy to cPanel (technoxiannigeria.com)** → click **Run workflow** (on `master`).
   - GitHub Actions builds the React app and uploads `build/` (including `.htaccess` and `api/`) directly into `public_html/`.
   - `api/config.php`, `.well-known/`, and `cgi-bin/` are excluded from overwrite/deletion so your DB credentials and AutoSSL stay intact on every deploy.

---

## Step 4: Create `public_html/api/config.php` on cPanel (One-Time)

1. In cPanel **File Manager**, open `public_html/api/`.
2. Copy `config.example.php` to `config.php` (in `public_html/api/config.php`).
3. Edit `public_html/api/config.php` with your Step 1 MySQL credentials:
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

## Step 5: Verify DNS & Live Forms

1. Confirm `technoxiannigeria.com` DNS **A record** points to your **cPanel server IP** (not GitHub Pages).
2. Visit `https://technoxiannigeria.com/api/health.php` — you should see:
   ```json
   {"ok":true,"database":"connected","tables_found":7,"tables_expected":7,"missing_tables":[]}
   ```
3. Submit a test entry on `https://technoxiannigeria.com/register` (or `/contact`) and verify the new row appears in **phpMyAdmin**.
4. *(Optional)* Delete `public_html/api/health.php` on cPanel once verified.
