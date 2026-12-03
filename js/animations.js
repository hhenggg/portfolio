gsap.registerPlugin(ScrollTrigger);

const CONFIG = {
    mobileBreakpoint: 768,
    mobileNavDuration: 0.2,
    skillsStagger: 0.08,
    projectBulletStagger: 0.05,
    educationDelayStep: 0.1,
    backToTopThreshold: 0.85,
};
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
    gsap.globalTimeline.timeScale(100);
}

ScrollTrigger.defaults({
    toggleActions: 'play none none none',
});

function initDataRender() {
    if (typeof window.renderExperience === 'function') {
        window.renderExperience();
    }
    if (typeof window.renderSkills === 'function') {
        window.renderSkills();
    }
    if (typeof window.renderProjects === 'function') {
        window.renderProjects();
    }
}

function initFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initNavScroll() {
    const nav = document.querySelector('.nav-fixed');
    if (!nav) return;

    ScrollTrigger.create({
        start: 80,
        onUpdate: (self) => {
            nav.classList.toggle('scrolled', self.scroll() > 80);
        }
    });

    const sections = ['hero', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
    sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
            trigger: el,
            start: 'top center',
            end: 'bottom center',
            onEnter: () => setActiveNav(id),
            onEnterBack: () => setActiveNav(id),
        });
    });
}

function setActiveNav(id) {
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', link.dataset.section === id);
    });
}

function initHeroAnimations() {
    const tl = gsap.timeline({ delay: 0.15 });

    tl.fromTo('.hero-greeting', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' });
    tl.fromTo('.hero-name', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.25');
    tl.fromTo('.hero-role', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.4');
    tl.fromTo('.hero-subtitle', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3');
    tl.fromTo('.hero-link', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, '-=0.25');
    tl.fromTo('.hero-now', { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.1');
    tl.fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');

    if (!prefersReducedMotion) {
        gsap.to('.hero-content', {
            y: -60,
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
            }
        });
    }
}

function initScrollReveals() {
    gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 30 }, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
            }
        });
    });

    gsap.utils.toArray('.reveal-left').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, x: -30 }, {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
            }
        });
    });

    gsap.utils.toArray('.reveal-scale').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, scale: 0.95 }, {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
            }
        });
    });
}

function initStaggerReveals() {
    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        gsap.fromTo(skillsGrid.children, { opacity: 0, y: 30 }, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: CONFIG.skillsStagger,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: skillsGrid,
                start: 'top 80%',
                once: true,
            }
        });
    }

    gsap.utils.toArray('.project-card').forEach((card) => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                once: true,
            }
        });

        tl.fromTo(card, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
        tl.fromTo(card.querySelectorAll('.tech-tag'), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.04, ease: 'back.out(1.5)' }, '-=0.3');
        tl.fromTo(card.querySelectorAll('.project-bullet'), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.3, stagger: CONFIG.projectBulletStagger, ease: 'power2.out' }, '-=0.2');
    });

    gsap.utils.toArray('.edu-item').forEach((item, i) => {
        gsap.fromTo(item, { opacity: 0, x: -20 }, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                once: true,
            },
            delay: i * CONFIG.educationDelayStep
        });
    });
}

function initSmoothNav() {
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(link.dataset.section);
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeMobileNav();
        });
    });
}

function closeMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('nav-mobile');
    if (!toggle || !mobileMenu) return;

    const finishClose = () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        mobileMenu.style.opacity = '';
        mobileMenu.style.transform = '';
    };

    if (prefersReducedMotion) {
        finishClose();
    } else {
        gsap.to(mobileMenu, {
            opacity: 0,
            y: -10,
            duration: 0.15,
            ease: 'power2.out',
            onComplete: finishClose,
        });
    }

    toggle.querySelector('.hamburger-icon').classList.remove('hidden');
    toggle.querySelector('.close-icon').classList.add('hidden');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('nav-mobile');
    if (!toggle || !mobileMenu) return;

    toggle.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('hidden');
        if (isOpen) {
            closeMobileNav();
        } else {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            if (prefersReducedMotion) {
                mobileMenu.style.opacity = '1';
                mobileMenu.style.transform = 'translateY(0)';
            } else {
                gsap.fromTo(mobileMenu,
                    { opacity: 0, y: -10 },
                    { opacity: 1, y: 0, duration: CONFIG.mobileNavDuration, ease: 'power2.out' }
                );
            }
            toggle.querySelector('.hamburger-icon').classList.add('hidden');
            toggle.querySelector('.close-icon').classList.remove('hidden');
            toggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        }
    });
}

function initBackToTop() {
    const button = document.getElementById('back-to-top');
    const hero = document.getElementById('hero');
    if (!button || !hero) return;

    button.addEventListener('click', () => {
        const top = document.getElementById('top');
        if (top) {
            top.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    ScrollTrigger.create({
        trigger: hero,
        start: `bottom ${Math.round(CONFIG.backToTopThreshold * 100)}%`,
        onEnter: () => button.classList.add('visible'),
        onLeaveBack: () => button.classList.remove('visible'),
    });
}

function initAnimations() {
    initDataRender();
    initFooterYear();
    initNavScroll();
    initMobileNav();
    initHeroAnimations();
    initScrollReveals();
    initStaggerReveals();
    initSmoothNav();
    initBackToTop();
}
