// ========================================
// AELG AB - Interactive Scripts
// King of the AI Forest
// ========================================

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';

        // Random sizes
        const size = 2 + Math.random() * 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Random colors (gold variations)
        const colors = ['#d4a855', '#f0d088', '#b8923e', '#2d6a54'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];

        particlesContainer.appendChild(particle);
    }
}

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Navbar background on scroll
const nav = document.querySelector('.nav');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.style.background = 'rgba(10, 22, 40, 0.95)';
        nav.style.backdropFilter = 'blur(10px)';
    } else {
        nav.style.background = 'linear-gradient(to bottom, rgba(10, 22, 40, 0.95), transparent)';
        nav.style.backdropFilter = 'none';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.about-card, .purpose-item, .project-card, .question-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add stagger delay to elements
document.querySelectorAll('.about-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.1) + 's';
});

document.querySelectorAll('.purpose-item').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.1) + 's';
});

document.querySelectorAll('.project-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.05) + 's';
});

// Mouse parallax effect on hero logo
const heroLogo = document.querySelector('.hero-logo');
const hero = document.querySelector('.hero');

if (heroLogo && hero) {
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 50;
        const y = (e.clientY - rect.top - rect.height / 2) / 50;

        heroLogo.style.transform = `translateY(${-15 + y}px) rotateX(${-y}deg) rotateY(${x}deg)`;
    });

    hero.addEventListener('mouseleave', () => {
        heroLogo.style.transform = 'translateY(0)';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createParticles();

    // Add loaded class for initial animations
    document.body.classList.add('loaded');
});

// Console easter egg
console.log('%c🦌 AELG AB', 'font-size: 24px; font-weight: bold; color: #d4a855;');
console.log('%cKing of the AI Forest', 'font-size: 14px; color: #94a3b8;');
console.log('%cBuilding the future, one experiment at a time.', 'font-size: 12px; color: #2d6a54;');
