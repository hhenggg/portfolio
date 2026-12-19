const CONFIG = {
    mobileBreakpoint: 768,
    mobileNavDuration: 0.2,
    backToTopThreshold: 0.85,
};
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let introPlayed = false;

/* ─── Data / static content ─────────────────────────────────────────── */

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

/* ─── Navigation behaviour (always on) ──────────────────────────────── */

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

function initSmoothNav() {
    document.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.getElementById(link.dataset.section);
            if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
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

    if (prefersReducedMotion || !window.gsap) {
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
            if (prefersReducedMotion || !window.gsap) {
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

    const behavior = prefersReducedMotion ? 'auto' : 'smooth';
    button.addEventListener('click', () => {
        const top = document.getElementById('top');
        if (top) {
            top.scrollIntoView({ behavior, block: 'start' });
        } else {
            window.scrollTo({ top: 0, behavior });
        }
    });

    ScrollTrigger.create({
        trigger: hero,
        start: `bottom ${Math.round(CONFIG.backToTopThreshold * 100)}%`,
        onEnter: () => button.classList.add('visible'),
        onLeaveBack: () => button.classList.remove('visible'),
    });
}

/* ─── Effect 3: hero intro ──────────────────────────────────────────── */

function heroIntro() {
    const items = '.hero-eyebrow, .hero-role, .hero-subtitle, .hero-cta, .hero-status, .scroll-indicator';
    if (introPlayed) {                                   // matchMedia re-run: just show the final state
        gsap.set(items, { opacity: 1 });
        gsap.set('.hero-word', { y: 0, yPercent: 0 });
        gsap.set('.hero-spot', { opacity: 1 });
        return;
    }
    introPlayed = true;
    // CSS (.js .hero-word) starts the words at translateY(110%); GSAP would read that as ~106px of `y`
    // and keep it. Zero `y` first so only yPercent drives the rise.
    gsap.set('.hero-word', { y: 0 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    tl.fromTo('.hero-grid', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power1.out' }, 0)
      .fromTo('.hero-spot', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' }, 0)
      .fromTo('.hero-eyebrow', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }, 0.1)
      .fromTo('.hero-word', { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.09 }, 0.2)
      .fromTo('.hero-role, .hero-subtitle', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.7)
      .fromTo('.hero-cta', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 1.0)
      .fromTo('.hero-status', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5 }, 1.3)
      .fromTo('.scroll-indicator', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.5);
}

function heroScrollFade() {
    gsap.to('.hero-content', {
        y: -60, opacity: 0, ease: 'none',
        scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.5 },
    });
}

/* ─── Effect 1: hero pointer spotlight + lit grid ───────────────────── */

function heroPointerField() {
    const hero = document.getElementById('hero');
    const spot = hero && hero.querySelector('.hero-spot');
    const lit = hero && hero.querySelector('.hero-lit');
    if (!spot || !lit) return;

    const ac = new AbortController();
    let rest = { x: 0, y: 0 };
    const measure = () => { rest = { x: hero.clientWidth * 0.5, y: hero.clientHeight * 0.42 }; };
    measure();
    gsap.set(spot, { xPercent: -50, yPercent: -50, x: rest.x, y: rest.y });

    const paint = () => {
        lit.style.setProperty('--mx', gsap.getProperty(spot, 'x') + 'px');
        lit.style.setProperty('--my', gsap.getProperty(spot, 'y') + 'px');
    };
    const toX = gsap.quickTo(spot, 'x', { duration: 0.6, ease: 'power3.out', onUpdate: paint });
    const toY = gsap.quickTo(spot, 'y', { duration: 0.6, ease: 'power3.out' });

    hero.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') return;
        lit.classList.add('is-on');
        toX(e.pageX); toY(e.pageY);                      // hero sits at document (0,0): page coords == hero coords
    }, { signal: ac.signal });
    hero.addEventListener('pointerleave', () => {
        lit.classList.remove('is-on');
        toX(rest.x); toY(rest.y);
    }, { signal: ac.signal });

    ScrollTrigger.addEventListener('refresh', measure);
    return () => {
        ac.abort();
        ScrollTrigger.removeEventListener('refresh', measure);
        lit.classList.remove('is-on');
        lit.style.removeProperty('--mx');
        lit.style.removeProperty('--my');
    };
}

/* ─── Effect 2: ambient drift (touch devices) ───────────────────────── */

function heroAmbientDrift() {
    const hero = document.getElementById('hero');
    const spot = hero && hero.querySelector('.hero-spot');
    if (!spot) return;
    gsap.set(spot, { xPercent: -50, yPercent: -50, x: hero.clientWidth * 0.5, y: hero.clientHeight * 0.42 });
    const drift = gsap.to(spot, { x: '+=90', y: '+=50', duration: 9, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    ScrollTrigger.create({
        trigger: hero, start: 'top bottom', end: 'bottom top',
        onToggle: (s) => drift.paused(!s.isActive),
    });
}

/* ─── Effect 4: magnetic CTA buttons ────────────────────────────────── */

function magneticButtons() {
    const ac = new AbortController();
    document.querySelectorAll('[data-magnetic]').forEach((zone) => {
        const btn = zone.querySelector('.magnetic');
        if (!btn) return;
        const k = parseFloat(zone.dataset.magnetic) || 0.3;
        const xTo = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3.out' });
        const yTo = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3.out' });
        const clampX = gsap.utils.clamp(-10, 10), clampY = gsap.utils.clamp(-8, 8);
        let r = null;
        zone.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'touch') r = zone.getBoundingClientRect();
        }, { signal: ac.signal });
        zone.addEventListener('pointermove', (e) => {
            if (!r) return;
            xTo(clampX((e.clientX - (r.left + r.width / 2)) * k));
            yTo(clampY((e.clientY - (r.top + r.height / 2)) * k));
        }, { signal: ac.signal });
        zone.addEventListener('pointerleave', () => { r = null; xTo(0); yTo(0); }, { signal: ac.signal });
    });
    return () => { ac.abort(); gsap.set('.magnetic', { x: 0, y: 0 }); };
}

/* ─── Effects 5 + 6: card glow + project tilt ───────────────────────── */

function cardEffects() {
    const ac = new AbortController();
    const opts = { signal: ac.signal };
    let scrolled = false;
    window.addEventListener('scroll', () => { scrolled = true; }, { passive: true, signal: ac.signal });

    document.querySelectorAll('[data-glow]').forEach((card) => {
        const glow = card.querySelector('.card-glow');
        if (!glow) return;
        const tiltMax = parseFloat(card.dataset.tilt) || 0;          // degrees, 0 = glow only
        const rx = tiltMax ? gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: 'power3.out' }) : null;
        const ry = tiltMax ? gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: 'power3.out' }) : null;
        if (tiltMax) gsap.set(card, { transformPerspective: 900 });

        let rect = null, raf = 0, ex = 0, ey = 0;
        const frame = () => {
            raf = 0;
            if (!rect || scrolled) { rect = card.getBoundingClientRect(); scrolled = false; }
            const px = ex - rect.left, py = ey - rect.top;
            glow.style.setProperty('--px', px + 'px');
            glow.style.setProperty('--py', py + 'px');
            if (tiltMax) {
                ry(((px / rect.width) - 0.5) * 2 * tiltMax);
                rx(-((py / rect.height) - 0.5) * 2 * tiltMax);
            }
        };
        card.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'touch') rect = card.getBoundingClientRect();
        }, opts);
        card.addEventListener('pointermove', (e) => {
            if (e.pointerType === 'touch') return;
            ex = e.clientX; ey = e.clientY;
            if (!raf) raf = requestAnimationFrame(frame);
        }, opts);
        card.addEventListener('pointerleave', () => {
            rect = null;
            if (tiltMax) { rx(0); ry(0); }
        }, opts);
    });
    return () => {
        ac.abort();
        gsap.set('[data-tilt]', { rotationX: 0, rotationY: 0 });
        document.querySelectorAll('.card-glow').forEach((g) => { g.style.removeProperty('--px'); g.style.removeProperty('--py'); });
    };
}

/* ─── Effect 7: scroll reveals ──────────────────────────────────────── */

function scrollReveals(isMobile) {
    gsap.set('.reveal', { y: isMobile ? 18 : 28 });                  // opacity:0 comes from CSS (.js .reveal)
    ScrollTrigger.batch('.reveal', {
        start: isMobile ? 'top 94%' : 'top 88%',
        once: true, interval: 0.08, batchMax: 6,
        onEnter: (batch) => gsap.to(batch, {
            opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: isMobile ? 0.06 : 0.09,
        }),
    });
}

function experienceBullets() {
    gsap.utils.toArray('.exp-card').forEach((card) => {
        const bullets = card.querySelectorAll('.exp-bullet');
        gsap.set(bullets, { opacity: 0, x: -12 });
        ScrollTrigger.create({
            trigger: card.querySelector('.exp-groups') || card, start: 'top 80%', once: true,
            onEnter: () => gsap.to(bullets, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out', stagger: 0.045 }),
        });
    });
}

/* ─── Effect 8: stat count-up ───────────────────────────────────────── */

function statCountUp() {
    const els = document.querySelectorAll('[data-count]');
    els.forEach((el) => {
        const to = parseFloat(el.dataset.count), suffix = el.dataset.suffix || '';
        const o = { v: 0 };
        el.textContent = '0' + suffix;
        ScrollTrigger.create({
            trigger: el, start: 'top 90%', once: true,
            onEnter: () => gsap.to(o, {
                v: to, duration: 1.1, ease: 'power2.out', snap: { v: 1 },
                onUpdate: () => { el.textContent = o.v + suffix; },
            }),
        });
    });
    // On revert (e.g. reduced motion toggled mid-session) restore the final numbers.
    return () => els.forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
}

/* ─── Effect 9: section label rule draws in ─────────────────────────── */
// Uses --rule (not --line: :root already defines --line as the hero grid colour).

function sectionLabelRules() {
    gsap.set('.section-label', { '--rule': 0 });
    ScrollTrigger.batch('.section-label', {
        start: 'top 90%', once: true,
        onEnter: (b) => gsap.to(b, { '--rule': 1, duration: 0.9, ease: 'power2.out', delay: 0.15, stagger: 0.1 }),
    });
}

/* ─── Effect 10: scroll progress hairline ───────────────────────────── */

function scrollProgress() {
    gsap.fromTo('#scroll-progress', { scaleX: 0 }, {
        scaleX: 1, ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
}

/* ─── Orchestrator ──────────────────────────────────────────────────── */

function initAnimations() {
    initDataRender();                                    // content first, so it never depends on GSAP
    initFooterYear();

    const root = document.documentElement;
    if (!window.gsap || !window.ScrollTrigger) {         // CDN failed: show everything, keep basic nav
        root.classList.remove('js');
        initSmoothNav();
        initMobileNav();
        return;
    }

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.defaults({ toggleActions: 'play none none none' });

    // behaviour (always on, not decoration)
    initNavScroll();
    initMobileNav();
    initSmoothNav();
    initBackToTop();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

    const mm = gsap.matchMedia();
    mm.add({
        motionOK: '(prefers-reduced-motion: no-preference)',
        reduce: '(prefers-reduced-motion: reduce)',
        canHover: '(hover: hover) and (pointer: fine)',
    }, (ctx) => {
        const { motionOK, canHover } = ctx.conditions;
        if (!motionOK) { root.classList.remove('js'); return; }      // everything visible, no motion
        root.classList.add('js');
        const isMobile = window.matchMedia('(max-width: 767px)').matches;   // not reactive on purpose (avoids replaying the intro on resize)

        const cleanups = [];
        try {
            heroIntro();
            heroScrollFade();
            scrollReveals(isMobile);
            experienceBullets();
            cleanups.push(statCountUp());
            sectionLabelRules();
            scrollProgress();

            if (canHover) {
                cleanups.push(heroPointerField(), cardEffects(), magneticButtons());
            } else {
                heroAmbientDrift();                                  // touch: cheap transform-only drift
            }
        } catch (err) {
            // Never leave content hidden because an effect threw.
            console.error('Animation setup failed; showing static content.', err);
            root.classList.remove('js');
        }
        return () => cleanups.forEach((fn) => fn && fn());
    });
}
