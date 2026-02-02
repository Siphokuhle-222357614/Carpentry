// Profile Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    loadProfileData();
});

function loadProfileData() {
    const user = auth.currentUser;
    
    if (!user) {
        window.location.href = 'login.html';
        return;
    }
    
    // Update profile elements
    document.getElementById('profileAvatar').textContent = 
        (user.firstName.charAt(0) + user.lastName.charAt(0)).toUpperCase();
    document.getElementById('profileName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('profileEmail').textContent = user.email;
    
    document.getElementById('infoFirstName').textContent = user.firstName;
    document.getElementById('infoLastName').textContent = user.lastName;
    document.getElementById('infoEmail').textContent = user.email;
    document.getElementById('infoPhone').textContent = user.phone || 'Not provided';
    document.getElementById('infoRole').textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    
    const joinDate = new Date(user.joinDate);
    document.getElementById('infoJoinDate').textContent = joinDate.toLocaleDateString();
}

function editProfile() {
    alert('Edit profile functionality would go here!');
    // In a real app, this would open a modal or form for editing profile information
}