// Language Management
const translations = {
    id: {
        // Navigation
        "Home": "Home",
        "Tentang": "Tentang",
        "Layanan": "Layanan",
        "Jangkauan": "Jangkauan",
        "Kontak": "Kontak",
    },
    en: {
        // Navigation
        "Home": "Home",
        "Tentang": "About",
        "Layanan": "Services",
        "Jangkauan": "Coverage",
        "Kontak": "Contact",
    }
};

let currentLanguage = 'id';

// Language Toggle with Animation
document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        currentLanguage = lang;

        // Update active button
        document.querySelectorAll('.lang-btn').forEach(b => {
            b.classList.remove('active');
        });
        btn.classList.add('active');

        // Animate language change
        btn.style.animation = 'none';
        setTimeout(() => {
            btn.style.animation = 'pulse 0.5s ease';
        }, 10);

        // Update all translatable content
        updateLanguage(lang);

        // Save preference
        localStorage.setItem('preferredLanguage', lang);
    });
});

function updateLanguage(lang) {
    document.querySelectorAll('[data-en][data-id]').forEach(element => {
        const text = element.dataset[lang];
        if (text) {
            element.textContent = text;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// Load saved language preference
window.addEventListener('load', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'id';
    const langBtn = document.querySelector(`[data-lang="${savedLang}"]`);
    if (langBtn) {
        langBtn.click();
    }
});

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const phone = contactForm.querySelector('input[type="tel"]').value;
        const message = contactForm.querySelector('textarea').value;

        // WhatsApp message
        const waMessage = encodeURIComponent(
            `Halo Parkin Production!\n\nNama: ${name}\nEmail: ${email}\nNo. Telepon: ${phone}\n\nPesan:\n${message}`
        );

        // Open WhatsApp with message
        window.open(`https://wa.me/6285353222333?text=${waMessage}`, '_blank');

        // Clear form
        contactForm.reset();
        
        // Show success message
        showNotification('Message sent via WhatsApp!', 'success');
    });
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.querySelectorAll('.service-card, .feature-card, .gallery-item, .info-box').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add CSS for mobile nav menu
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 2rem;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
            gap: 1rem;
            display: flex !important;
            z-index: 999;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(10px, 10px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -7px);
        }
    }
`;
document.head.appendChild(style);

// Preload saved language on page load
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('preferredLanguage') || 'id';
    const activeBtn = document.querySelector(`.lang-btn[data-lang="${savedLang}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        updateLanguage(savedLang);
    }
});

// Add subtle parallax effect on hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.scrollY;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

console.log('✅ Parkin Production website loaded successfully!');