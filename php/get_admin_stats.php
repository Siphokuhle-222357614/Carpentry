<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'success' => false,
    'message' => ''
];

// Check if user is admin
if (!is_logged_in() || !is_admin()) {
    $response['message'] = 'Unauthorized access';
    echo json_encode($response);
    exit();
}

try {
    // Get total users
    $usersResult = $conn->query("SELECT COUNT(*) as total FROM users");
    $usersRow = $usersResult->fetch_assoc();
    $response['total_users'] = $usersRow['total'];
    
    // Get total messages
    $messagesResult = $conn->query("SELECT COUNT(*) as total FROM contact_messages");
    $messagesRow = $messagesResult->fetch_assoc();
    $response['total_messages'] = $messagesRow['total'];
    
    // Get total projects
    $projectsResult = $conn->query("SELECT COUNT(*) as total FROM projects");
    $projectsRow = $projectsResult->fetch_assoc();
    $response['total_projects'] = $projectsRow['total'];
    
    // Get new messages count
    $newMessagesResult = $conn->query("SELECT COUNT(*) as total FROM contact_messages WHERE status = 'new'");
    $newMessagesRow = $newMessagesResult->fetch_assoc();
    $response['new_messages'] = $newMessagesRow['total'];
    
    // Get recent users (last 5)
    $recentUsersResult = $conn->query("SELECT id, first_name, last_name, email, phone, role, created_at FROM users ORDER BY created_at DESC LIMIT 5");
    $response['recent_users'] = [];
    while ($user = $recentUsersResult->fetch_assoc()) {
        $response['recent_users'][] = $user;
    }
    
    // Get recent messages (last 5)
    $recentMessagesResult = $conn->query("SELECT id, name, email, project_details, status, created_at FROM contact_messages ORDER BY created_at DESC LIMIT 5");
    $response['recent_messages'] = [];
    while ($message = $recentMessagesResult->fetch_assoc()) {
        $response['recent_messages'][] = $message;
    }
    
    $response['success'] = true;
} catch (Exception $e) {
    $response['message'] = 'Error fetching data: ' . $e->getMessage();
}

echo json_encode($response);
$conn->close();
?>
