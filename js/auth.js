// Authentication System
class AuthSystem {

// In your auth.js, add this method to the AuthSystem class
updateNavbarUser() {
    const user = this.currentUser;
    if (user) {
        // Update navbar user info
        const initials = user.firstName.charAt(0) + user.lastName.charAt(0);
        const avatarElements = document.querySelectorAll('.avatar-initials');
        const userNameElements = document.querySelectorAll('.user-name');
        const userEmailElements = document.querySelectorAll('.user-email');
        
        avatarElements.forEach(el => el.textContent = initials.toUpperCase());
        userNameElements.forEach(el => el.textContent = `${user.firstName} ${user.lastName}`);
        userEmailElements.forEach(el => el.textContent = user.email);
        
        // Update user status in mobile menu
        const userStatus = document.querySelector('.user-status');
        if (userStatus) {
            userStatus.textContent = 'Logged in';
        }
    }
}


    constructor() {
        this.currentUser = null;
        this.users = JSON.parse(localStorage.getItem('users')) || [];
        this.contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        this.init();
    }

    init() {
        this.checkAuthState();
        this.setupEventListeners();
    }

    checkAuthState() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUI();
        }
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => this.handleLogout(e));
        }

        // User avatar dropdown
        const userAvatar = document.getElementById('userAvatar');
        const dropdownMenu = document.getElementById('dropdownMenu');
        if (userAvatar && dropdownMenu) {
            userAvatar.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdownMenu.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', () => {
                dropdownMenu.classList.remove('show');
            });
        }
    }

    handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            this.updateUI();
            alert('Login successful!');
            window.location.href = 'index.html';
        } else {
            alert('Invalid email or password');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const phone = document.getElementById('phone').value;

        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }

        if (this.users.find(u => u.email === email)) {
            alert('Email already registered');
            return;
        }

        const newUser = {
            id: this.generateId(),
            firstName,
            lastName,
            email,
            password,
            phone,
            role: 'user',
            joinDate: new Date().toISOString()
        };

        this.users.push(newUser);
        localStorage.setItem('users', JSON.stringify(this.users));

        this.currentUser = newUser;
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        this.updateUI();
        alert('Registration successful!');
        window.location.href = 'index.html';
    }

    handleLogout(e) {
        e.preventDefault();
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.updateUI();
        window.location.href = 'index.html';
    }

    updateUI() {
        const authButtons = document.getElementById('authButtons');
        const userMenu = document.querySelector('.user-menu');
        const userAvatar = document.getElementById('userAvatar');
        const adminLinks = document.querySelectorAll('.admin-only');

        if (this.currentUser) {
            if (authButtons) authButtons.style.display = 'none';
            if (userMenu) userMenu.style.display = 'flex';
            if (userAvatar) {
                const initials = this.currentUser.firstName.charAt(0) + this.currentUser.lastName.charAt(0);
                userAvatar.textContent = initials.toUpperCase();
            }

            // Show/hide admin links based on role
            adminLinks.forEach(link => {
                link.style.display = this.currentUser.role === 'admin' ? 'block' : 'none';
            });
        } else {
            if (authButtons) authButtons.style.display = 'block';
            if (userMenu) userMenu.style.display = 'none';
        }
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    // Contact form handling
    saveContact(formData) {
        const contact = {
            id: this.generateId(),
            ...formData,
            date: new Date().toISOString(),
            status: 'new'
        };
        
        this.contacts.push(contact);
        localStorage.setItem('contacts', JSON.stringify(this.contacts));
        return contact;
    }

    getContacts() {
        return this.contacts;
    }

    getUsers() {
        return this.users;
    }

    deleteUser(userId) {
        this.users = this.users.filter(user => user.id !== userId);
        localStorage.setItem('users', JSON.stringify(this.users));
        
        // If deleted user is current user, log them out
        if (this.currentUser && this.currentUser.id === userId) {
            this.handleLogout(new Event('click'));
        }
    }

    deleteContact(contactId) {
        this.contacts = this.contacts.filter(contact => contact.id !== contactId);
        localStorage.setItem('contacts', JSON.stringify(this.contacts));
    }
}


// Call this method after successful login/register
// In handleLogin and handleRegister methods, add:
this.updateNavbarUser();

// Initialize auth system
const auth = new AuthSystem();