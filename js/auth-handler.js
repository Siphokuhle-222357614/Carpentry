// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Handle Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const messageDiv = document.getElementById('loginMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.textContent = 'Signing in...';
            
            const formData = new FormData(this);
            
            try {
                const response = await fetch('php/login.php', {
                    method: 'POST',
                    body: formData
                });
                
                // Log response for debugging
                console.log('Response status:', response.status);
                console.log('Response ok:', response.ok);
                
                if (!response.ok) {
                    throw new Error(`Server error: ${response.status}`);
                }
                
                const result = await response.json();
                console.log('Login result:', result);
                
                if (result.success) {
                    messageDiv.className = 'auth-message success';
                    messageDiv.textContent = result.message;
                    messageDiv.style.display = 'block';
                    
                    // Redirect after success
                    setTimeout(() => {
                        window.location.href = result.redirect;
                    }, 1000);
                } else {
                    messageDiv.className = 'auth-message error';
                    messageDiv.textContent = result.message;
                    messageDiv.style.display = 'block';
                    
                    // Re-enable button
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            } catch (error) {
                console.error('Login error:', error);
                messageDiv.className = 'auth-message error';
                messageDiv.textContent = 'Error: ' + error.message + ' - Check if XAMPP/WAMP is running';
                messageDiv.style.display = 'block';
                
                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        });
    }

    // Handle Register Form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const messageDiv = document.getElementById('registerMessage');
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Check if passwords match
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                messageDiv.className = 'auth-message error';
                messageDiv.textContent = 'Passwords do not match!';
                messageDiv.style.display = 'block';
                return;
            }
            
            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.textContent = 'Creating Account...';
            
            const formData = new FormData(this);
            
            try {
                const response = await fetch('php/register.php', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (result.success) {
                    messageDiv.className = 'auth-message success';
                    messageDiv.textContent = result.message;
                    messageDiv.style.display = 'block';
                    
                    // Clear form
                    this.reset();
                    
                    // Redirect after success
                    setTimeout(() => {
                        window.location.href = result.redirect;
                    }, 1500);
                } else {
                    messageDiv.className = 'auth-message error';
                    messageDiv.textContent = result.message;
                    messageDiv.style.display = 'block';
                    
                    // Re-enable button
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            } catch (error) {
                messageDiv.className = 'auth-message error';
                messageDiv.textContent = 'An error occurred. Please try again.';
                messageDiv.style.display = 'block';
                
                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        });
    }

    // Toggle between login and register forms
    document.querySelectorAll('.toggle-form-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('data-target');
            const loginForm = document.querySelector('.login-form');
            const registerForm = document.querySelector('.register-form');
            
            // Clear messages
            const loginMsg = document.getElementById('loginMessage');
            const registerMsg = document.getElementById('registerMessage');
            if (loginMsg) loginMsg.style.display = 'none';
            if (registerMsg) registerMsg.style.display = 'none';
            
            if (target === 'register') {
                loginForm.classList.remove('active');
                registerForm.classList.add('active');
                document.title = 'Register - TUZE B.I.C. Carpentry';
            } else {
                registerForm.classList.remove('active');
                loginForm.classList.add('active');
                document.title = 'Login - TUZE B.I.C. Carpentry';
            }
        });
    });
    
});
