// <!-- JAVASCRIPT FOR INTERACTIVITY -->
/* --- 1. Skill Bars Animation on Scroll --- */
const skillBars = document.querySelectorAll('.skill-bar');
const skillSection = document.querySelector('#skills');

const animateSkills = () => {
    const sectionPos = skillSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (sectionPos < screenPos) {
        skillBars.forEach(bar => {
            bar.style.width = bar.getAttribute('data-width');
        });
    }
};

// --- 2. Navbar Background Change on Scroll ---
const navbar = document.querySelector('nav');
const handleNavbar = () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.padding = '15px 10%';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        navbar.style.padding = '20px 10%';
    }
};

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

window.addEventListener('scroll', () => {
    animateSkills();
    handleNavbar();
});

// Initialize animations on load
window.onload = animateSkills;