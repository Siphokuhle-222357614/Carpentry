<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'success' => false,
    'message' => ''
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get and sanitize input
    $name = sanitize_input($_POST['name'] ?? '');
    $email = sanitize_input($_POST['email'] ?? '');
    $projectDetails = sanitize_input($_POST['project'] ?? '');
    
    // Validation
    if (empty($name) || empty($email) || empty($projectDetails)) {
        $response['message'] = 'All fields are required';
        echo json_encode($response);
        exit();
    }
    
    // Validate email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'Invalid email format';
        echo json_encode($response);
        exit();
    }
    
    // Insert contact message into database
    $stmt = $conn->prepare("INSERT INTO contact_messages (name, email, project_details, created_at) VALUES (?, ?, ?, NOW())");
    $stmt->bind_param("sss", $name, $email, $projectDetails);
    
    if ($stmt->execute()) {
        $response['success'] = true;
        $response['message'] = 'Thank you! Your message has been sent successfully. We will contact you soon.';
    } else {
        $response['message'] = 'Failed to send message. Please try again.';
    }
    
    $stmt->close();
} else {
    $response['message'] = 'Invalid request method';
}

echo json_encode($response);
$conn->close();
?>
