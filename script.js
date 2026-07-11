document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('lang-select');
    const elements = document.querySelectorAll('[data-i18n]');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    // --- Theme Handling ---
    const savedTheme = localStorage.getItem('portfolio_theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('ph-moon');
        themeIcon.classList.add('ph-sun');
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('ph-moon');
            themeIcon.classList.add('ph-sun');
            localStorage.setItem('portfolio_theme', 'dark');
        } else {
            themeIcon.classList.remove('ph-sun');
            themeIcon.classList.add('ph-moon');
            localStorage.setItem('portfolio_theme', 'light');
        }
    });

    // --- Language Handling ---
    const savedLang = localStorage.getItem('portfolio_lang') || 'uz';
    langSelect.value = savedLang;
    setLanguage(savedLang);

    langSelect.addEventListener('change', (e) => {
        const lang = e.target.value;
        setLanguage(lang);
        localStorage.setItem('portfolio_lang', lang);
    });

    function setLanguage(lang) {
        if (!translations[lang]) return;

        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                if (el.tagName === 'TEXTPATH') {
                    el.textContent = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });
    }

    // --- Senior Level Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Select elements to animate and stagger their entrance if they are grouped
    const revealElements = document.querySelectorAll('header, .hero-content, .hero-image-wrapper, .stat-item, .card, .service-list li, .step, .cta-box, .footer-brand, .footer-contact, .footer-social');
    
    revealElements.forEach((el, index) => {
        el.classList.add('reveal-up');
        // Add slight delay based on position to create a staggered effect
        // We group by parent to stagger siblings nicely
        let delay = 0;
        if (el.classList.contains('card') || el.classList.contains('stat-item') || el.classList.contains('step') || el.tagName.toLowerCase().includes('footer-')) {
             const siblings = Array.from(el.parentElement.children);
             const elIndex = siblings.indexOf(el);
             delay = elIndex * 0.15;
        } else if (el.classList.contains('hero-image-wrapper')) {
             delay = 0.3; // Show text first, then image
        }
        
        el.style.transitionDelay = `${delay}s`;
        observer.observe(el);
    });
});
