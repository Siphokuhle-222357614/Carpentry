<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'logged_in' => false,
    'user_name' => '',
    'user_email' => '',
    'role' => ''
];

if (is_logged_in()) {
    $response['logged_in'] = true;
    $response['user_name'] = $_SESSION['user_name'] ?? '';
    $response['user_email'] = $_SESSION['user_email'] ?? '';
    $response['role'] = $_SESSION['role'] ?? 'user';
}

echo json_encode($response);
?>
