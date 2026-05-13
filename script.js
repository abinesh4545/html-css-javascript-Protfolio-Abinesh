// ========== Mobile Menu ==========
function toggleMenu() {
    document.querySelector('.menu_link').classList.toggle('open');
    document.querySelector('.smart-icon').classList.toggle('active');
}

document.addEventListener('click', function(e) {
    const menu = document.querySelector('.smart-menu');
    const menuLink = document.querySelector('.menu_link');
    if (menu && !menu.contains(e.target) && menuLink.classList.contains('open')) {
        menuLink.classList.remove('open');
        document.querySelector('.smart-icon').classList.remove('active');
    }
});

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ========== Sticky Nav hide/show ==========
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const nav = document.getElementById('desktop-nav') || document.getElementById('smart');
    if (nav) {
        nav.style.transform = (currentScroll > lastScroll && currentScroll > 100)
            ? 'translateY(-100%)' : 'translateY(0)';
    }
    lastScroll = currentScroll;

    // Scroll-to-top button
    const btn = document.querySelector('.scroll-top');
    if (btn) btn.style.display = currentScroll > 500 ? 'flex' : 'none';
});

// ========== Active Nav Link ==========
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 200) current = sec.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a, .menu_link a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) link.classList.add('active');
    });
});

// ========== General Scroll Animations ==========
const generalObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            generalObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .slide-in-right, .zoom-in, .bounce-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    generalObserver.observe(el);
});

// ========== SKILLS — Scroll-triggered stagger animation ==========
(function () {
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (!entry.isIntersecting) return;
            const card = entry.target;
            card.classList.add('visible');

            // Stagger each pill
            card.querySelectorAll('.skill-item').forEach(function(item, i) {
                setTimeout(function() {
                    item.classList.add('visible');
                }, 60 + i * 50);
            });

            skillObserver.unobserve(card);
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.skill-category').forEach(function(card, i) {
        card.style.transitionDelay = (i * 0.07) + 's';
        skillObserver.observe(card);
    });
})();

// ========== Typewriter ==========
const tw = document.querySelector('.typewriter');
if (tw) {
    const text = tw.textContent;
    tw.textContent = '';
    let i = 0;
    setTimeout(function type() {
        if (i < text.length) { tw.textContent += text[i++]; setTimeout(type, 90); }
    }, 600);
}

// ========== Parallax on hero ==========
window.addEventListener('scroll', () => {
    const hero = document.querySelector('#profile');
    if (hero) hero.style.transform = `translateY(${window.pageYOffset * 0.4}px)`;
});

// ========== Console Easter Egg ==========
console.log('%c Abinesh\'s Portfolio 🚀', 'font-size:18px;font-weight:bold;color:#6366f1;padding:8px;');
