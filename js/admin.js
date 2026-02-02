// Admin Dashboard Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is admin
    if (!auth.currentUser || auth.currentUser.role !== 'admin') {
        window.location.href = 'index.html';
        return;
    }
    
    loadAdminData();
    setupAdminTabs();
});

function loadAdminData() {
    // Load statistics
    const users = auth.getUsers();
    const contacts = auth.getContacts();
    
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalContacts').textContent = contacts.length;
    document.getElementById('totalProjects').textContent = '12'; // Mock data
    document.getElementById('revenue').textContent = '$45,800'; // Mock data
    
    // Load users table
    loadUsersTable(users);
    
    // Load contacts table
    loadContactsTable(contacts);
}

function loadUsersTable(users) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        const joinDate = new Date(user.joinDate);
        
        row.innerHTML = `
            <td>${user.id.substring(0, 8)}</td>
            <td>${user.firstName} ${user.lastName}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${joinDate.toLocaleDateString()}</td>
            <td>
                <button class="btn-primary btn-sm" onclick="editUser('${user.id}')">Edit</button>
                <button class="btn-danger btn-sm" onclick="deleteUser('${user.id}')">Delete</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function loadContactsTable(contacts) {
    const tbody = document.getElementById('contactsTableBody');
    tbody.innerHTML = '';
    
    contacts.forEach(contact => {
        const row = document.createElement('tr');
        const contactDate = new Date(contact.date);
        
        row.innerHTML = `
            <td>${contact.id.substring(0, 8)}</td>
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.service}</td>
            <td>${contactDate.toLocaleDateString()}</td>
            <td><span style="color: ${contact.status === 'new' ? 'var(--warning)' : 'var(--success)'}">${contact.status}</span></td>
            <td>
                <button class="btn-primary btn-sm">View</button>
                <button class="btn-danger btn-sm" onclick="deleteContact('${contact.id}')">Delete</button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function setupAdminTabs() {
    const tabs = document.querySelectorAll('.admin-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Show corresponding content
            const tabName = tab.getAttribute('data-tab');
            document.getElementById(`${tabName}Tab`).classList.add('active');
        });
    });
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        auth.deleteUser(userId);
        loadAdminData(); // Refresh the table
    }
}

function deleteContact(contactId) {
    if (confirm('Are you sure you want to delete this contact message?')) {
        auth.deleteContact(contactId);
        loadAdminData(); // Refresh the table
    }
}

function editUser(userId) {
    alert(`Edit user ${userId} - This would open an edit form in a real application`);
}