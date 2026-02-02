<?php
// Enable error reporting
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

try {
    require_once 'config.php';
    
    $response = [
        'success' => true,
        'message' => 'PHP is working!',
        'config_loaded' => true,
        'database_connected' => !$conn->connect_error,
        'post_data' => $_POST,
        'server_method' => $_SERVER['REQUEST_METHOD']
    ];
    
    echo json_encode($response);
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Error: ' . $e->getMessage(),
        'trace' => $e->getTraceAsString()
    ]);
}
?>
