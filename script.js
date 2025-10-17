// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add fixed header class on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // In a real application, you would send the form data to a server
        // For this demo, we'll just show a success message
        const formElements = contactForm.elements;
        let formData = {};
        
        for (let i = 0; i < formElements.length; i++) {
            if (formElements[i].type !== 'submit') {
                formData[formElements[i].placeholder] = formElements[i].value;
            }
        }
        
        console.log('Form data:', formData);
        
        // Show success message
        contactForm.innerHTML = '<div class="success-message"><h3>Thank you for your message!</h3><p>I will get back to you as soon as possible.</p></div>';
    });
}

// Add animation to skill cards
const skillCards = document.querySelectorAll('.skill-card');
const animateOnScroll = function() {
    skillCards.forEach(card => {
        const cardPosition = card.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (cardPosition < screenPosition) {
            card.classList.add('animate');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
});