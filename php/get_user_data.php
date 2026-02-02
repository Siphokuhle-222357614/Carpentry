<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'success' => false,
    'message' => ''
];

if (is_logged_in()) {
    $userId = $_SESSION['user_id'];
    
    $stmt = $conn->prepare("SELECT first_name, last_name, email, phone, created_at, last_login FROM users WHERE id = ?");
    $stmt->bind_param("i", $userId);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        
        $response['success'] = true;
        $response['first_name'] = $user['first_name'];
        $response['last_name'] = $user['last_name'];
        $response['email'] = $user['email'];
        $response['phone'] = $user['phone'];
        $response['created_at'] = $user['created_at'];
        $response['last_login'] = $user['last_login'];
    }
    
    $stmt->close();
} else {
    $response['message'] = 'Not logged in';
}

echo json_encode($response);
$conn->close();
?>
