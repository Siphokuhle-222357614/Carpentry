# Setup Instructions - TUZE BIC Website

## ⚠️ Critical: Don't Open HTML Files Directly!

Your website uses PHP for backend functionality. Opening HTML files directly in the browser (`file://` protocol) will cause CORS errors and prevent your application from working.

## ✅ Correct Way to Run the Application

### Step 1: Start XAMPP
1. Open XAMPP Control Panel
2. Start **Apache** and **MySQL** modules

### Step 2: Move Project to htdocs
Move your project folder to XAMPP's htdocs directory:
```
From: C:\Users\User1\Music\Tuze BIC WIL\Tuze BIC II
To:   C:\xampp\htdocs\tuze-bic
```

### Step 3: Access via Localhost
Open your browser and go to:
```
http://localhost/tuze-bic/auth.html
```

## 🔧 Fixes Applied

### 1. Fixed "Cannot read properties of null" Error
- **Problem**: JavaScript was trying to access DOM elements before they loaded
- **Solution**: Wrapped all code in `DOMContentLoaded` event listener
- **Files Modified**: `js/auth-handler.js`

### 2. Fixed CORS Error
- **Problem**: Opening files with `file://` protocol instead of `http://`
- **Solution**: Run through XAMPP web server (see instructions above)

## 📝 Database Setup

If you haven't set up the database yet:
1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Create a new database (check `php/config.php` for the database name)
3. Import `database/setup.sql`

## ✅ Verification

After following the steps above:
- ✅ No more "null" errors
- ✅ No more CORS errors  
- ✅ Login/Register forms work properly
- ✅ PHP backend can be accessed

## 🚀 Quick Start
```bash
# 1. Start XAMPP (Apache + MySQL)
# 2. Navigate to:
http://localhost/tuze-bic/index.html
```
