// Modern Navbar Functionality
class ModernNavbar {
    constructor() {
        this.nav = document.querySelector('.modern-nav');
        this.mobileToggle = document.getElementById('mobileToggle');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.closeMobileMenu = document.getElementById('closeMobileMenu');
        this.searchBtn = document.getElementById('searchBtn');
        this.searchOverlay = document.getElementById('searchOverlay');
        this.closeSearch = document.getElementById('closeSearch');
        this.userAvatar = document.getElementById('userAvatar');
        this.userDropdown = document.getElementById('userDropdown');
        
        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSearch();
        this.setupUserDropdown();
        this.setupActiveLinks();
        this.setupAuthState();
    }

    setupScrollEffect() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }

            // Hide navbar on scroll down, show on scroll up
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                this.nav.style.transform = 'translateY(-100%)';
            } else {
                this.nav.style.transform = 'translateY(0)';
            }

            lastScrollY = window.scrollY;
        });
    }

    setupMobileMenu() {
        if (!this.mobileToggle || !this.mobileMenu) return;
        
        this.mobileToggle.addEventListener('click', () => {
            this.mobileToggle.classList.toggle('active');
            this.mobileMenu.classList.toggle('active');
            document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        if (this.closeMobileMenu) {
            this.closeMobileMenu.addEventListener('click', () => {
                this.mobileToggle.classList.remove('active');
                this.mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close mobile menu when clicking on links
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.mobileToggle.classList.remove('active');
                this.mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    setupSearch() {
        if (!this.searchBtn || !this.searchOverlay) return;
        
        this.searchBtn.addEventListener('click', () => {
            this.searchOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        if (this.closeSearch) {
            this.closeSearch.addEventListener('click', () => {
                this.searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close search when clicking outside
        this.searchOverlay.addEventListener('click', (e) => {
            if (e.target === this.searchOverlay) {
                this.searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close search with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.searchOverlay.classList.contains('active')) {
                this.searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    setupUserDropdown() {
        if (!this.userAvatar || !this.userDropdown) return;
        
        this.userAvatar.addEventListener('click', (e) => {
            e.stopPropagation();
            this.userDropdown.classList.toggle('show');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            this.userDropdown.classList.remove('show');
        });

        // Prevent dropdown from closing when clicking inside
        this.userDropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    setupActiveLinks() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        const mobileLinks = document.querySelectorAll('.mobile-nav-link');

        // Update desktop links
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('active');
            }
        });

        // Update mobile links
        mobileLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            if (linkHref === currentPage) {
                link.classList.add('active');
            }
        });
    }

    setupAuthState() {
        // This will be integrated with your auth system
        const user = JSON.parse(localStorage.getItem('currentUser'));
        
        if (user) {
            this.updateUserInfo(user);
        } else {
            this.showAuthButtons();
        }
    }

    updateUserInfo(user) {
        const initials = user.firstName.charAt(0) + user.lastName.charAt(0);
        const avatarElements = document.querySelectorAll('.avatar-initials');
        const userNameElements = document.querySelectorAll('.user-name');
        const userEmailElements = document.querySelectorAll('.user-email');
        const authLinks = document.querySelectorAll('.auth-link');

        // Update all avatar initials
        avatarElements.forEach(element => {
            element.textContent = initials.toUpperCase();
        });

        // Update user names
        userNameElements.forEach(element => {
            element.textContent = `${user.firstName} ${user.lastName}`;
        });

        // Update user emails
        userEmailElements.forEach(element => {
            element.textContent = user.email;
        });

        // Hide auth buttons in mobile menu
        authLinks.forEach(link => {
            link.style.display = 'none';
        });

        // Show admin links if user is admin
        if (user.role === 'admin') {
            const adminLinks = document.querySelectorAll('.admin-only');
            adminLinks.forEach(link => {
                link.style.display = 'flex';
            });
        }
    }

    showAuthButtons() {
        const authLinks = document.querySelectorAll('.auth-link');
        authLinks.forEach(link => {
            link.style.display = 'flex';
        });
    }
}

// Initialize modern navbar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ModernNavbar();
});