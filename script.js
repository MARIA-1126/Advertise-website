/* ========================================
   Mobile Menu Toggle
   ======================================== */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
    const isActive = navLinks.classList.contains('active');
    
    if (isActive) {
        navLinks.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    } else {
        navLinks.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
});

/* ========================================
   Services Dropdown (Mobile)
   ======================================== */
const servicesDropdown = document.getElementById('servicesDropdown');
const dropdownToggle = servicesDropdown ? servicesDropdown.querySelector('.dropdown-toggle') : null;
const dropdownMenu = document.getElementById('dropdownMenu');

if (servicesDropdown && dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', (e) => {
        // Only toggle on mobile (when dropdown-menu is hidden by CSS)
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const isOpen = dropdownMenu.classList.contains('active');

            if (isOpen) {
                dropdownMenu.classList.remove('active');
            } else {
                dropdownMenu.classList.add('active');
            }
        }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!servicesDropdown.contains(e.target)) {
            dropdownMenu.classList.remove('active');
        }
    });
}

// Handle resize - reset mobile states
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navLinks.classList.remove('active');
        if (dropdownMenu) {
            dropdownMenu.classList.remove('active');
        }
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
});

/* ========================================
   Smooth Scroll for Anchor Links
   ======================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});