<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'success' => false,
    'message' => '',
    'details' => []
];

try {
    // Test connection
    if ($conn->connect_error) {
        $response['message'] = 'Database connection failed';
        $response['details'][] = $conn->connect_error;
        echo json_encode($response);
        exit();
    }
    
    $response['details'][] = 'Database connected successfully';
    
    // Test if tables exist
    $tables = ['users', 'contact_messages', 'projects'];
    foreach ($tables as $table) {
        $result = $conn->query("SHOW TABLES LIKE '$table'");
        if ($result->num_rows > 0) {
            $response['details'][] = "Table '$table' exists ✓";
        } else {
            $response['details'][] = "Table '$table' NOT FOUND ✗";
        }
    }
    
    // Count records in each table
    foreach ($tables as $table) {
        $result = $conn->query("SELECT COUNT(*) as count FROM $table");
        if ($result) {
            $row = $result->fetch_assoc();
            $response['details'][] = "Table '$table' has {$row['count']} records";
        }
    }
    
    // Check if admin user exists
    $adminCheck = $conn->query("SELECT email, role FROM users WHERE email = 'admin@tuzebic.com'");
    if ($adminCheck && $adminCheck->num_rows > 0) {
        $admin = $adminCheck->fetch_assoc();
        $response['details'][] = "Admin user found: {$admin['email']} (role: {$admin['role']}) ✓";
    } else {
        $response['details'][] = "Admin user NOT FOUND ✗";
    }
    
    $response['success'] = true;
    $response['message'] = 'Database tests completed';
    
} catch (Exception $e) {
    $response['message'] = 'Error during testing';
    $response['details'][] = $e->getMessage();
}

echo json_encode($response);
$conn->close();
?>
