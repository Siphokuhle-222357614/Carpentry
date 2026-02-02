<?php
require_once 'config.php';

// Clear remember me cookie if exists
if (isset($_COOKIE['remember_token'])) {
    setcookie('remember_token', '', time() - 3600, "/");
}

// Clear session
session_unset();
session_destroy();

// Redirect to home page
redirect('index.html');
?>
