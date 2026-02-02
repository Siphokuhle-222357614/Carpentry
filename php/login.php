<?php
require_once 'config.php';

header('Content-Type: application/json');

$response = [
    'success' => false,
    'message' => ''
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get and sanitize input
    $email = sanitize_input($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $rememberMe = isset($_POST['rememberMe']) ? true : false;
    
    // Validation
    if (empty($email) || empty($password)) {
        $response['message'] = 'Email and password are required';
        echo json_encode($response);
        exit();
    }
    
    // Check if user exists
    $stmt = $conn->prepare("SELECT id, first_name, last_name, email, password, role FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 1) {
        $user = $result->fetch_assoc();
        
        // Verify password
        if (password_verify($password, $user['password'])) {
            // Set session variables
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['user_name'] = $user['first_name'] . ' ' . $user['last_name'];
            $_SESSION['user_email'] = $user['email'];
            $_SESSION['role'] = $user['role'];
            
            // Set remember me cookie if checked
            if ($rememberMe) {
                $token = bin2hex(random_bytes(32));
                setcookie('remember_token', $token, time() + (86400 * 30), "/"); // 30 days
                
                // Store token in database
                $updateToken = $conn->prepare("UPDATE users SET remember_token = ? WHERE id = ?");
                $updateToken->bind_param("si", $token, $user['id']);
                $updateToken->execute();
                $updateToken->close();
            }
            
            // Update last login
            $updateLogin = $conn->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
            $updateLogin->bind_param("i", $user['id']);
            $updateLogin->execute();
            $updateLogin->close();
            
            $response['success'] = true;
            $response['message'] = 'Login successful!';
            $response['redirect'] = $user['role'] === 'admin' ? '../admin-dashboard.html' : '../dashboard.html';
        } else {
            $response['message'] = 'Invalid email or password';
        }
    } else {
        $response['message'] = 'Invalid email or password';
    }
    
    $stmt->close();
} else {
    $response['message'] = 'Invalid request method';
}

echo json_encode($response);
$conn->close();
?>
