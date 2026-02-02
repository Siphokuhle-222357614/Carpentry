// Check if user is logged in
async function checkAuth() {
    try {
        const response = await fetch('php/check_session.php');
        const result = await response.json();
        
        if (!result.logged_in) {
            window.location.href = 'auth.html';
            return;
        }
        
        // Display user info
        document.getElementById('userName').textContent = result.user_name;
        document.getElementById('profileName').textContent = result.user_name;
        document.getElementById('profileEmail').textContent = result.user_email || 'Not available';
        
        // Load user data
        loadUserData();
    } catch (error) {
        console.error('Auth check failed:', error);
        window.location.href = 'auth.html';
    }
}

// Load user dashboard data
async function loadUserData() {
    try {
        const response = await fetch('php/get_user_data.php');
        const data = await response.json();
        
        if (data.success) {
            // Update profile info
            if (data.phone) {
                document.getElementById('profilePhone').textContent = data.phone;
            }
            if (data.created_at) {
                const date = new Date(data.created_at);
                document.getElementById('profileCreated').textContent = date.toLocaleDateString();
                
                // Calculate account age
                const today = new Date();
                const diffTime = Math.abs(today - date);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                document.getElementById('accountAge').textContent = diffDays;
            }
        }
    } catch (error) {
        console.error('Failed to load user data:', error);
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', checkAuth);
