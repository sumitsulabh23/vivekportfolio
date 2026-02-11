// ============================================
// NAVIGATION
// ============================================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Active link highlighting
function setActiveLink() {
    const sections = document.querySelectorAll('.section, .hero');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', setActiveLink);

// ============================================
// TYPING ANIMATION
// ============================================
const typingText = document.getElementById('typing-text');
const texts = [
    'Cyber Security Student',
    'Penetration Testing Enthusiast',
    'Ethical Hacker',
    'Security Researcher'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeText() {
    const currentText = texts[textIndex];

    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingSpeed = 500; // Pause before next text
    }

    setTimeout(typeText, typingSpeed);
}

// Start typing animation
setTimeout(typeText, 1000);

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate skill progress bars
            if (entry.target.classList.contains('skill-card')) {
                const progressBar = entry.target.querySelector('.progress-bar');
                const progress = progressBar.getAttribute('data-progress');
                setTimeout(() => {
                    progressBar.style.width = progress + '%';
                }, 200);
            }
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('.section, .skill-card, .project-card, .cert-card, .about-text, .timeline-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// ============================================
// CONTACT FORM
// ============================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Here you would typically send the data to a server
    // For now, we'll just show a success message

    // Create success message
    const successMessage = document.createElement('div');
    successMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 240, 255, 0.95);
        color: #0a0e27;
        padding: 2rem 3rem;
        border-radius: 12px;
        font-weight: 600;
        font-size: 1.1rem;
        z-index: 10000;
        box-shadow: 0 10px 40px rgba(0, 240, 255, 0.5);
        animation: fadeIn 0.3s ease;
    `;
    successMessage.textContent = 'Message sent successfully! (Demo mode - form not actually submitted)';
    document.body.appendChild(successMessage);

    // Remove message after 3 seconds
    setTimeout(() => {
        successMessage.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(successMessage);
        }, 300);
    }, 3000);

    // Reset form
    contactForm.reset();
});

// ============================================
// SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// CURSOR TRAIL EFFECT (Optional Enhancement)
// ============================================
let cursorTrail = [];
const trailLength = 10;

document.addEventListener('mousemove', (e) => {
    // Only on desktop
    if (window.innerWidth > 768) {
        cursorTrail.push({ x: e.clientX, y: e.clientY });

        if (cursorTrail.length > trailLength) {
            cursorTrail.shift();
        }
    }
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll event listeners
window.addEventListener('scroll', debounce(() => {
    setActiveLink();
}, 10));

// ============================================
// EASTER EGG - KONAMI CODE
// ============================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiSequence.length);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';

        // Add rainbow animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);

        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// ============================================
// CERTIFICATE MODAL
// ============================================
const modal = document.getElementById('cert-modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('modal-caption');
const closeBtn = document.querySelector('.modal-close');

// Open modal
document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', (e) => {
        // Prevent opening if clicking on other interactive elements if any (already handles btn-view)
        const imgSrc = card.getAttribute('data-cert-img');
        const title = card.querySelector('h3').textContent;
        const provider = card.querySelector('.cert-provider').textContent;

        modal.style.display = 'block';
        modalImg.src = imgSrc;
        captionText.innerHTML = `${provider} - ${title}`;
        document.body.style.overflow = 'hidden'; // Disable scroll
    });
});

// Close modal
const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scroll
};

closeBtn.addEventListener('click', closeModal);

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close on Escape key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModal();
    }
});

// ============================================
// CERTIFICATION FILTERING
// ============================================
const filterBtns = document.querySelectorAll('.filter-btn');
const certCards = document.querySelectorAll('.cert-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        certCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');

            if (filterValue === 'all' || filterValue === cardCategory) {
                card.classList.remove('hide');
                // Optional: add a small delay for animation if needed
                setTimeout(() => {
                    card.style.display = 'flex';
                }, 10);
            } else {
                card.classList.add('hide');
                setTimeout(() => {
                    card.style.display = 'none';
                }, 400); // Wait for transition
            }
        });
    });
});

// ============================================
// INITIALIZE
// ============================================
console.log('%c🔒 Welcome to Vivek Kumar\'s Portfolio', 'color: #00f0ff; font-size: 20px; font-weight: bold;');
console.log('%c⚠️  Security Notice: This is a portfolio website. Please report any vulnerabilities responsibly.', 'color: #00ff41; font-size: 12px;');
console.log('%c💻 Built with HTML, CSS, and JavaScript', 'color: #a8b2d1; font-size: 12px;');

// Log some fun ASCII art
console.log(`
    ╔═══════════════════════════════════════╗
    ║                                       ║
    ║   ██╗   ██╗██╗  ██╗                  ║
    ║   ██║   ██║██║ ██╔╝                  ║
    ║   ██║   ██║█████╔╝                   ║
    ║   ╚██╗ ██╔╝██╔═██╗                   ║
    ║    ╚████╔╝ ██║  ██╗                  ║
    ║     ╚═══╝  ╚═╝  ╚═╝                  ║
    ║                                       ║
    ║   Cyber Security Portfolio            ║
    ║                                       ║
    ╚═══════════════════════════════════════╝
`);
