# TechnoXian Nigeria — cPanel (PHP + MySQL) Deployment Guide

All 7 website forms submit directly to your domain's MySQL database via PHP (`/api/submit.php`) with no Google Forms or EmailJS dependencies. Every push to `master` automatically builds and deploys the site to your cPanel server via [deploy-cpanel.yml](.github/workflows/deploy-cpanel.yml).

## Forms & Database Tables

| Website Form | Route | MySQL Table |
| :--- | :--- | :--- |
| RoboClub Interest Form | `/register` | `roboclub_registrations` |
| NXR LAB Inquiry | `/nxr-lab-form` | `nxr_lab_inquiries` |
| Corporate Club Registration (3 sections) | `/corporate-form` | `corporate_registrations` |
| Volunteer Registration Form | `/volunteer-form` | `volunteer_registrations` |
| World Robotics Championship | `/popup` | `wrc_registrations` |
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

## Step 4: Database Configuration (`api/config.php`)

- **Automatic (via GitHub Secrets):** If `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS` are saved under **Settings → Secrets and variables → Actions**, the workflow automatically generates and deploys `public_html/api/config.php` on every run—you do not need to edit it manually on cPanel.
- **Manual fallback:** If you prefer not to store DB secrets in GitHub, copy `public_html/api/config.example.php` to `public_html/api/config.php` in cPanel **File Manager** and fill in your credentials. The workflow automatically preserves a manual `api/config.php`.
- Direct web access to `config.php` and `db.php` is always blocked by `public_html/api/.htaccess`.

---

## Step 5: Verify DNS & Live Forms

1. Confirm `technoxiannigeria.com` DNS **A record** points to your **cPanel server IP** (not GitHub Pages).
2. Submit a test entry on `https://technoxiannigeria.com/register` (or `/contact`) and verify the new row appears in **phpMyAdmin**.

---

## Step 6: Student & Staff Course Portal (`/login`)

The portal uses the same cPanel MySQL database (`api/config.php`) and automatically creates its 7 `portal_*` tables on first request (they are also included in `database/schema.sql`):

- `portal_users`, `portal_sessions`, `portal_courses`, `portal_enrollments`, `portal_lessons`, `portal_lesson_progress`, `portal_announcements`

### First-Time Administrator Setup
1. Visit `https://technoxiannigeria.com/login` after deployment.
2. When no staff/admin account exists yet, an **Admin Setup** tab is shown once to create the primary administrator account.
3. Once created, sign in as Admin to:
   - Create courses with fees (`₦`) and payment instructions.
   - Add lessons/modules and post course announcements.
   - Create additional **Staff** or **Admin** accounts under **Users & Staff**.
   - Review student payment references under **Payment Approvals** and click **Verify & Approve** (or **Reject** with a reason) to unlock course content for verified students.

