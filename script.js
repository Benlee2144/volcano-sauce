// =============================================
// JOHN & TERRY'S SPICE OF LIFE
// Interactive JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initSmokeParticles();
    initEmberParticles();
    initScrollAnimations();
    initProductCards();
    initHeatScale();
    initSmoothScroll();
});

// =============================================
// NAVIGATION
// =============================================

function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Navbar scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 4px 30px rgba(255, 69, 0, 0.4)';
        } else {
            navbar.style.background = 'linear-gradient(180deg, rgba(10, 10, 10, 0.98) 0%, rgba(10, 10, 10, 0.9) 100%)';
            navbar.style.boxShadow = '0 4px 30px rgba(255, 69, 0, 0.3)';
        }

        lastScroll = currentScroll;
    });

    // Active link highlighting
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// =============================================
// SMOKE PARTICLES
// =============================================

function initSmokeParticles() {
    const container = document.getElementById('smoke-container');
    if (!container) return;

    function createSmokeParticle() {
        const particle = document.createElement('div');
        particle.className = 'smoke-particle';

        // Random position at bottom of screen
        const startX = Math.random() * window.innerWidth;
        particle.style.left = `${startX}px`;
        particle.style.bottom = '-100px';

        // Random size
        const size = 80 + Math.random() * 120;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        // Random animation duration
        const duration = 8 + Math.random() * 6;
        particle.style.animationDuration = `${duration}s`;

        // Random delay
        const delay = Math.random() * 4;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);

        // Remove after animation
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }

    // Create initial particles
    for (let i = 0; i < 8; i++) {
        setTimeout(createSmokeParticle, i * 500);
    }

    // Continue creating particles
    setInterval(createSmokeParticle, 2000);
}

// =============================================
// EMBER PARTICLES
// =============================================

function initEmberParticles() {
    const container = document.getElementById('ember-container');
    if (!container) return;

    function createEmber() {
        const ember = document.createElement('div');
        ember.className = 'ember';

        // Random position at bottom
        const startX = Math.random() * window.innerWidth;
        ember.style.left = `${startX}px`;
        ember.style.bottom = '0';

        // Random drift direction
        const drift = (Math.random() - 0.5) * 200;
        ember.style.setProperty('--drift', `${drift}px`);

        // Random size
        const size = 2 + Math.random() * 4;
        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;

        // Random animation duration
        const duration = 4 + Math.random() * 4;
        ember.style.animationDuration = `${duration}s`;

        container.appendChild(ember);

        // Remove after animation
        setTimeout(() => {
            ember.remove();
        }, duration * 1000);
    }

    // Create embers periodically
    setInterval(createEmber, 300);
}

// =============================================
// SCROLL ANIMATIONS
// =============================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                // Add staggered animation to product cards
                if (entry.target.classList.contains('products-grid')) {
                    const cards = entry.target.querySelectorAll('.product-card');
                    cards.forEach((card, index) => {
                        setTimeout(() => {
                            card.classList.add('card-animate-in');
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe sections and grids
    document.querySelectorAll('section, .products-grid').forEach(el => {
        observer.observe(el);
    });
}

// =============================================
// PRODUCT CARDS INTERACTIONS
// =============================================

function initProductCards() {
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        // Mouse move effect for 3D tilt
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });

        // Add dynamic smoke on hover
        card.addEventListener('mouseenter', () => {
            createCardSmoke(card);
        });
    });
}

function createCardSmoke(card) {
    const container = card.querySelector('.product-image-container');
    if (!container) return;

    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const smoke = document.createElement('div');
            smoke.className = 'dynamic-smoke';

            const x = 20 + Math.random() * 60;
            smoke.style.left = `${x}%`;
            smoke.style.bottom = '30%';

            container.appendChild(smoke);

            setTimeout(() => {
                smoke.remove();
            }, 2000);
        }, i * 200);
    }
}

// =============================================
// HEAT SCALE ANIMATION
// =============================================

function initHeatScale() {
    const heatLevels = document.querySelectorAll('.heat-level');

    heatLevels.forEach(level => {
        level.addEventListener('mouseenter', () => {
            const levelNum = parseInt(level.dataset.level);

            // Highlight all levels up to this one
            heatLevels.forEach(l => {
                const lNum = parseInt(l.dataset.level);
                if (lNum <= levelNum) {
                    l.style.transform = 'scaleY(1.3)';
                    l.style.boxShadow = '0 0 20px currentColor';
                }
            });
        });

        level.addEventListener('mouseleave', () => {
            heatLevels.forEach(l => {
                l.style.transform = '';
                l.style.boxShadow = '';
            });
        });
    });
}

// =============================================
// SMOOTH SCROLL
// =============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Debounce function for performance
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// =============================================
// DYNAMIC CSS FOR SMOKE
// =============================================

const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    .dynamic-smoke {
        position: absolute;
        width: 40px;
        height: 40px;
        background: radial-gradient(circle, rgba(150, 150, 150, 0.4) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        animation: dynamicSmokeRise 2s ease-out forwards;
        z-index: 10;
    }

    @keyframes dynamicSmokeRise {
        0% {
            transform: translateY(0) scale(0.5);
            opacity: 0;
        }
        20% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-150px) scale(1.5);
            opacity: 0;
        }
    }

    .animate-in {
        animation: fadeInUp 0.6s ease forwards;
    }

    .card-animate-in {
        animation: cardFadeIn 0.5s ease forwards;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes cardFadeIn {
        from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    .nav-link.active {
        color: var(--color-lava-orange);
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(dynamicStyles);

// =============================================
// PARALLAX EFFECT ON HERO
// =============================================

window.addEventListener('scroll', throttle(() => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroLogo = document.querySelector('.hero-logo');

    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;

        if (heroLogo) {
            heroLogo.style.transform = `translateY(${scrolled * 0.2}px) scale(${1 - scrolled * 0.0005})`;
        }
    }
}, 16));

// =============================================
// LAVA CURSOR EFFECT
// =============================================

let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', throttle((e) => {
    // Only on desktop
    if (window.innerWidth < 768) return;

    cursorTrail.push({ x: e.clientX, y: e.clientY, time: Date.now() });

    if (cursorTrail.length > maxTrailLength) {
        cursorTrail.shift();
    }
}, 50));

// =============================================
// PRELOADER (Optional - Add HTML element if needed)
// =============================================

window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }

    // Trigger initial animations
    document.body.classList.add('loaded');
});

// =============================================
// CONSOLE BRANDING
// =============================================

console.log('%c🌋 John & Terry\'s Volcano Sauce 🌋', 'color: #ff4500; font-size: 24px; font-weight: bold;');
console.log('%cIgnite Your Taste Buds!', 'color: #ff6b35; font-size: 14px;');
