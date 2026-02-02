# TUZE B.I.C. Authentication System Setup Guide

## Prerequisites
- PHP 7.4 or higher
- MySQL 5.7 or higher
- Apache/Nginx web server
- XAMPP/WAMP (recommended for local development)

## Installation Steps

### 1. Database Setup
1. Open phpMyAdmin (http://localhost/phpmyadmin)
2. Click on "SQL" tab
3. Copy and paste the contents of `database/setup.sql`
4. Click "Go" to execute

This will create:
- Database: `tuze_bic_db`
- Tables: `users`, `contact_messages`, `projects`
- Default admin account (email: admin@tuzebic.com, password: admin123)

### 2. Configure Database Connection
Edit `php/config.php` if needed to match your database settings:
```php
define('DB_HOST', 'localhost');
define('DB_USER', 'root');        // Change if needed
define('DB_PASS', '');            // Add your password
define('DB_NAME', 'tuze_bic_db');
```

### 3. File Permissions
Ensure the `php` folder has proper permissions for the web server to read and execute.

### 4. Test the System
1. Navigate to: http://localhost/your-project-folder/auth.html
2. Try registering a new account
3. Try logging in

## Features Included

### Authentication System
✅ User Registration with validation
✅ Secure Login with password hashing
✅ Session management
✅ Remember Me functionality
✅ Role-based access (user/admin)
✅ Logout functionality

### Security Features
✅ SQL injection prevention (prepared statements)
✅ Password hashing (bcrypt)
✅ Input sanitization
✅ XSS protection
✅ CSRF token ready

### Database Tables

#### users
- id (Primary Key)
- first_name
- last_name
- email (Unique)
- password (Hashed)
- phone
- role (user/admin)
- remember_token
- created_at
- last_login

#### contact_messages
- id (Primary Key)
- name
- email
- project_details
- status (new/read/responded)
- created_at

#### projects
- id (Primary Key)
- title
- description
- category
- image_url
- completion_date
- created_at

## API Endpoints

### POST /php/register.php
Register a new user
**Parameters:**
- firstName
- lastName
- email
- password
- confirmPassword
- phone (optional)

### POST /php/login.php
Login user
**Parameters:**
- email
- password
- rememberMe (optional)

### GET /php/logout.php
Logout current user

### GET /php/check_session.php
Check if user is logged in

### POST /php/contact_submit.php
Submit contact form
**Parameters:**
- name
- email
- project

## Default Admin Account
**Email:** admin@tuzebic.com  
**Password:** admin123

⚠️ **Important:** Change this password immediately in production!

## Troubleshooting

### "Connection failed" error
- Check if MySQL is running
- Verify database credentials in config.php
- Ensure database exists

### Forms not submitting
- Check browser console for JavaScript errors
- Ensure PHP files are accessible
- Verify file paths are correct

### Session issues
- Ensure `session_start()` is called
- Check PHP session configuration
- Clear browser cookies

## Next Steps

1. Change default admin password
2. Add email verification (optional)
3. Implement password reset functionality
4. Add CAPTCHA for security
5. Set up SSL certificate for production
6. Configure email sending for notifications

## Security Recommendations for Production

1. Use HTTPS (SSL/TLS)
2. Change database password
3. Enable PHP error logging (disable display)
4. Implement rate limiting
5. Add CSRF tokens
6. Use environment variables for sensitive data
7. Regular security updates
8. Backup database regularly
