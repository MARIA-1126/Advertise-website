/* ========================================
   Services Page JavaScript
   ======================================== */

// Service card click tracking (for analytics)
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const serviceTitle = this.querySelector('.service-title').textContent;
        console.log('Service selected:', serviceTitle);
        // Add visual feedback
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    });
});

// Process step hover effects
document.querySelectorAll('.process-step').forEach(step => {
    step.addEventListener('mouseenter', function() {
        this.querySelector('.process-step-number').style.backgroundColor = '#157a6f';
    });
    
    step.addEventListener('mouseleave', function() {
        this.querySelector('.process-step-number').style.backgroundColor = '#1a9e8f';
    });
});