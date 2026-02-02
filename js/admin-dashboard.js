// Check if admin is logged in
async function checkAdminAuth() {
    try {
        const response = await fetch('php/check_session.php');
        const result = await response.json();
        
        if (!result.logged_in) {
            window.location.href = 'auth.html';
            return;
        }
        
        if (result.role !== 'admin') {
            window.location.href = 'dashboard.html';
            return;
        }
        
        // Load admin data
        loadAdminData();
    } catch (error) {
        console.error('Auth check failed:', error);
        window.location.href = 'auth.html';
    }
}

// Load admin dashboard data
async function loadAdminData() {
    try {
        const response = await fetch('php/get_admin_stats.php');
        const data = await response.json();
        
        if (data.success) {
            // Update stats
            document.getElementById('totalUsers').textContent = data.total_users || 0;
            document.getElementById('totalMessages').textContent = data.total_messages || 0;
            document.getElementById('totalProjects').textContent = data.total_projects || 0;
            document.getElementById('newMessages').textContent = data.new_messages || 0;
            
            // Load users list
            if (data.recent_users) {
                displayUsers(data.recent_users);
            }
            
            // Load messages list
            if (data.recent_messages) {
                displayMessages(data.recent_messages);
            }
        }
    } catch (error) {
        console.error('Failed to load admin data:', error);
    }
}

// Display users list
function displayUsers(users) {
    const usersList = document.getElementById('usersList');
    
    if (users.length === 0) {
        usersList.innerHTML = '<p class="loading">No users found</p>';
        return;
    }
    
    usersList.innerHTML = users.map(user => `
        <div class="data-item">
            <h4>${user.first_name} ${user.last_name}</h4>
            <p>📧 ${user.email}</p>
            ${user.phone ? `<p>📞 ${user.phone}</p>` : ''}
            <p class="item-meta">Role: <strong>${user.role}</strong> | Joined: ${new Date(user.created_at).toLocaleDateString()}</p>
        </div>
    `).join('');
}

// Display messages list
function displayMessages(messages) {
    const messagesList = document.getElementById('messagesList');
    
    if (messages.length === 0) {
        messagesList.innerHTML = '<p class="loading">No messages found</p>';
        return;
    }
    
    messagesList.innerHTML = messages.map(msg => `
        <div class="data-item">
            <h4>${msg.name}</h4>
            <p>📧 ${msg.email}</p>
            <p>${msg.project_details.substring(0, 100)}${msg.project_details.length > 100 ? '...' : ''}</p>
            <p class="item-meta">
                ${new Date(msg.created_at).toLocaleDateString()} 
                <span class="status-badge status-${msg.status}">${msg.status.toUpperCase()}</span>
            </p>
        </div>
    `).join('');
}

// Refresh data
function refreshData() {
    loadAdminData();
}

// Export data (placeholder)
function exportData() {
    alert('Export functionality will be implemented soon!');
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', checkAdminAuth);
