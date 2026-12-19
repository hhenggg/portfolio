const EXPERIENCE = [
    {
        role: 'Software Developer (Backend)',
        company: 'Otres Technologies',
        period: 'Jan 2026 — Dec 2026',
        location: 'Phnom Penh',
        summary: 'Backend for a social media app: video, photos, stories, music, articles and templates. Team of 15 across backend, web, mobile and QA, shipping through GitLab merge requests and code review.',
        stats: [
            { to: 3,  suffix: '',  label: 'Production servers' },
            { to: 10, suffix: 'k', label: 'Req/s on permission checks, under 2 ms (k6)' },
            { to: 15, suffix: '',  label: 'Person team: backend, web, mobile, QA' },
            { to: 3,  suffix: '',  label: 'Video qualities, streamed over HLS' },
        ],
        groups: [
            {
                title: 'Architecture & APIs',
                bullets: [
                    'Designed the architecture: <strong>Go microservices over gRPC</strong>, plus the PostgreSQL schema and table relationships.',
                    'Built the APIs for video, photo, music, article and template posts.',
                    'Built stories with reactions, comments, <strong>cursor-based pagination</strong> and <strong>idempotent</strong> endpoints.',
                    'Implemented auth: email signup with one-time codes, sessions, password reset and OAuth tokens between services.',
                ],
            },
            {
                title: 'Media & Feed',
                bullets: [
                    'Built the video pipeline: MinIO / Cloudflare R2 uploads, ffmpeg encoding into <strong>3 qualities</strong> and <strong>HLS</strong> streaming.',
                    'Created the personalized “For You” feed with the <strong>Gorse</strong> recommendation engine and image embeddings for video posts.',
                    'Used Redis Pub/Sub for real-time updates and PgBouncer to pool database connections.',
                ],
            },
            {
                title: 'Production & Reliability',
                bullets: [
                    'Launched production on <strong>3 servers</strong> running PostgreSQL 18, Redis, nginx, Cloudflare and systemd.',
                    'Set up Prometheus, Grafana and Loki monitoring and used it to find and fix live outages.',
                    'Load tested with k6: <strong>10,000 req/s</strong> on permission checks under <strong>2 ms</strong>, 5,000 concurrent simulated users, 200 simultaneous uploads with <strong>0 failures</strong>.',
                    'Ran a security review with OWASP ZAP and govulncheck and documented the findings for the team.',
                ],
            },
        ],
        tech: ['Go', 'Go Fiber', 'gRPC', 'PostgreSQL', 'Redis', 'PgBouncer', 'MinIO', 'Cloudflare R2', 'ffmpeg', 'HLS', 'Gorse', 'nginx', 'systemd', 'Prometheus', 'Grafana', 'Loki', 'k6', 'OWASP ZAP', 'GitLab'],
    },
];

// `core` items are shown first and highlighted; `wide` makes the card span the full row on large screens.
const SKILLS = [
    { category: 'Languages', blurb: 'Go first, plus what the rest of the stack needs.', core: ['Go', 'Python', 'Java'], items: ['PHP', 'TypeScript / JavaScript', 'SQL', 'C++', 'HTML', 'CSS'] },
    { category: 'Backend', blurb: 'Services, APIs and auth.', core: ['gRPC', 'Go Fiber', 'REST APIs'], items: ['Microservices', 'OAuth 2.0 / JWT', 'Background workers', 'Spring Boot', 'Laravel'] },
    { category: 'Data', blurb: 'Storage, caching, search and pooling.', core: ['PostgreSQL', 'Redis'], items: ['PgBouncer', 'MongoDB', 'Elasticsearch', 'MinIO', 'Cloudflare R2'] },
    { category: 'Servers', blurb: 'Shipping and running it in production.', core: ['Linux (Ubuntu)', 'Docker'], items: ['nginx', 'systemd', 'Cloudflare', 'GitHub Actions', 'ffmpeg', 'HLS'] },
    { category: 'Monitoring & testing', blurb: 'Metrics, logs, load and security tests.', core: ['Prometheus', 'Grafana'], items: ['Loki', 'k6', 'OWASP ZAP'] },
    { category: 'AI', blurb: 'Retrieval, embeddings and recommendations.', core: ['RAG'], items: ['Sentence embeddings', 'LLM APIs (Groq)', 'Gorse recommendations'] },
    { category: 'Frontend & tools', blurb: 'Enough frontend to ship the whole feature.', wide: true, core: ['React', 'Vue / Nuxt'], items: ['Tailwind', 'Streamlit', 'Git', 'VS Code'] },
];

const PROJECTS = [
    {
        featured: true,
        title: 'Hotel Management System',
        role: 'Backend & Full-Stack Developer',
        meta: 'Team of 2 · wrote 47 of 50 commits',
        period: 'Jun — Aug 2026',
        hook: 'End-to-end hotel operations, from online booking to housekeeping and reports.',
        bullets: [
            '<strong>Booking to checkout:</strong> reservations, rooms, rate plans, guest bills, online payments and promo codes.',
            '<strong>Operations:</strong> housekeeping, restaurant orders and reports.',
            '<strong>Spring Boot 3 (Java 21)</strong> API, about 240 Java files, with JWT roles and permissions, plus a <strong>React 18 + TypeScript</strong> frontend.',
            '<strong>CI/CD:</strong> GitHub Actions builds Docker images and deploys to DigitalOcean on every push.',
        ],
        tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'MongoDB', 'JWT', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
        links: { live: 'https://hotel-mangement-system-nu.vercel.app/hotel', repo: null },
    },
    {
        featured: false,
        title: 'Python Docs RAG Search',
        role: 'AI / Backend Developer',
        meta: '',
        period: 'Jul 2026',
        hook: 'Ask Python questions in plain English; answers cite the official Python 3.14 docs.',
        bullets: [
            'Split <strong>413 docs into 19,601 chunks</strong> and embedded them with sentence-transformers.',
            'Ranks by cosine similarity, then <strong>Llama 3.3 70B</strong> on Groq writes a cited answer.',
            'A tuned relevance cut-off makes it say “I don\'t know” instead of guessing.',
            'Tested and scored on 10 questions.',
        ],
        tech: ['Python', 'Streamlit', 'sentence-transformers', 'RAG', 'Groq', 'Llama 3.3'],
        links: { live: 'https://searchenginefinaltest.streamlit.app/', repo: null },
    },
    {
        featured: false,
        title: 'LoanBridge – P2P Lending Marketplace',
        role: 'Full-Stack Developer',
        meta: '',
        period: 'May 2026',
        hook: 'Admin dashboard for a peer-to-peer lending platform.',
        bullets: [
            'Approve loan applications and manage borrowers and lenders.',
            'Track revenue with <strong>Chart.js</strong> charts.',
            'Built both the <strong>Laravel</strong> REST API and the <strong>Nuxt 3</strong> frontend.',
            'A mock API lets the Vercel demo run without a server.',
        ],
        tech: ['Laravel', 'Nuxt 3', 'Vue 3', 'Chart.js', 'REST API'],
        links: { live: 'https://p2p-lending-marketplace.vercel.app', repo: null },
    },
];

// Tailwind classes are written out literally (no string-built class names) so the CDN's DOM observer picks them up.
const TAG_CLASS = 'tech-tag chip font-mono text-[11px] font-medium px-2.5 py-1 rounded-md text-slate-300 bg-slate-800/50 border border-slate-700/40';
const GLOW = '<span class="card-glow" aria-hidden="true"></span>';
const ARROW = '<svg class="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>';

function renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;

    list.innerHTML = EXPERIENCE.map((job) => {
        const stats = job.stats.map((s) => {
            const final = `${s.to}${s.suffix || ''}`;
            return `
            <div class="stat-tile rounded-xl border border-slate-800/70 bg-slate-950/40 px-4 py-4">
                <p class="font-sans text-2xl sm:text-3xl font-semibold text-slate-100 tracking-tight tabular-nums">
                    <span aria-hidden="true" data-count="${s.to}" data-suffix="${s.suffix || ''}">${final}</span><span class="sr-only">${final}</span>
                </p>
                <p class="mt-1 text-xs text-slate-400 leading-snug">${s.label}</p>
            </div>`;
        }).join('');

        const groups = job.groups.map((g) => `
            <div class="exp-group grid md:grid-cols-[11rem_1fr] gap-x-6 gap-y-3 py-5 border-t border-slate-800/50">
                <h4 class="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400 pt-0.5">${g.title}</h4>
                <ul class="list-none m-0 p-0 flex flex-col gap-2.5">
                    ${g.bullets.map((b) => `<li class="exp-bullet flex items-start gap-3 text-[15px] text-slate-300 leading-relaxed"><span class="mt-[0.65em] h-1 w-1 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span><span>${b}</span></li>`).join('')}
                </ul>
            </div>`).join('');

        const tech = job.tech.map((t) => `<span class="${TAG_CLASS}">${t}</span>`).join('');

        return `
            <article class="exp-card glow-card reveal rounded-2xl border border-slate-800/60 bg-slate-900/30 p-6 sm:p-8" data-glow>
                ${GLOW}
                <header class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-6">
                    <div>
                        <h3 class="font-sans text-xl sm:text-2xl font-semibold text-slate-100">${job.role} <span class="text-emerald-400">· ${job.company}</span></h3>
                        <p class="mt-2 text-sm text-slate-400 max-w-2xl leading-relaxed">${job.summary}</p>
                    </div>
                    <div class="sm:text-right shrink-0">
                        <p class="font-mono text-sm text-slate-300">${job.period}</p>
                        <p class="font-mono text-xs text-slate-400 mt-1">${job.location}</p>
                    </div>
                </header>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-3">${stats}</div>
                <div class="exp-groups">${groups}</div>
                <div class="flex flex-wrap gap-1.5 pt-6 border-t border-slate-800/50">${tech}</div>
            </article>`;
    }).join('');
}

function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = SKILLS.map((skill, i) => {
        // Core items come first in brighter text; everything is a plain dot list (no boxes).
        const core = skill.core.map((c) => `<li class="skill-item flex items-start gap-2 text-sm font-medium text-slate-100 leading-snug whitespace-nowrap">${c}</li>`).join('');
        const rest = skill.items.map((it) => `<li class="skill-item flex items-start gap-2 text-sm text-slate-300 leading-snug whitespace-nowrap">${it}</li>`).join('');
        return `
        <div class="skill-card glow-card reveal flex flex-col ${skill.wide ? 'sm:col-span-2 lg:col-span-3' : ''} p-6 rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-700 transition-colors duration-200" data-glow>
            ${GLOW}
            <div class="flex items-baseline justify-between gap-3">
                <h3 class="font-sans text-base font-semibold text-slate-100">${skill.category}</h3>
                <span class="font-mono text-[11px] text-slate-500" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
            </div>
            <p class="mt-1 text-sm text-slate-400 leading-relaxed">${skill.blurb}</p>
            <ul class="list-none m-0 mt-5 pt-5 border-t border-slate-800/60 p-0 flex flex-wrap gap-x-5 gap-y-2.5">${core}${rest}</ul>
        </div>`;
    }).join('');
}

function renderProjects() {
    const list = document.getElementById('projects-list');
    if (!list) return;

    list.innerHTML = PROJECTS.map((p, i) => {
        const f = !!p.featured;
        const bullets = p.bullets.map((b) => `<li class="project-bullet flex items-start gap-3 text-sm text-slate-300 leading-relaxed"><span class="mt-[0.6em] h-1 w-1 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span><span>${b}</span></li>`).join('');
        const tags = p.tech.map((t) => `<span class="${TAG_CLASS}">${t}</span>`).join('');
        const live = p.links && p.links.live ? `
            <div class="${f ? 'mt-6' : 'mt-auto pt-6'}">
                <a href="${p.links.live}" target="_blank" rel="noopener noreferrer" aria-label="Live demo of ${p.title} (opens in a new tab)" class="group inline-flex items-center gap-2 font-mono text-xs font-medium text-emerald-300 border border-emerald-400/30 bg-emerald-400/5 hover:bg-emerald-400/10 hover:border-emerald-400/60 rounded-lg px-3.5 py-2 transition-colors duration-200">
                    Live demo ${ARROW}
                </a>
            </div>` : '';

        const intro = `
                <div class="flex items-center justify-between gap-4 mb-4">
                    <p class="font-mono text-xs text-slate-400">${String(i + 1).padStart(2, '0')}${f ? ' · <span class="text-emerald-400">Featured</span>' : ''}</p>
                    <p class="font-mono text-xs text-slate-400">${p.period}</p>
                </div>
                <h3 class="font-sans ${f ? 'text-2xl lg:text-3xl' : 'text-xl'} font-semibold text-slate-100 leading-snug tracking-tight">${p.title}</h3>
                <p class="font-mono text-[13px] text-emerald-400 mt-1.5">${p.role}</p>
                ${p.meta ? `<p class="font-mono text-xs text-slate-400 mt-1">${p.meta}</p>` : ''}
                <p class="mt-4 ${f ? 'text-lg' : 'text-[15px]'} font-light text-slate-200 leading-relaxed">${p.hook}</p>`;
        const details = `
                <p class="card-label mb-3">Highlights</p>
                <ul class="list-none m-0 p-0 flex flex-col gap-2.5">${bullets}</ul>
                <p class="card-label mt-6 mb-3 pt-5 border-t border-slate-800/60">Stack</p>
                <div class="flex flex-wrap gap-1.5">${tags}</div>`;

        const body = f
            ? `<div class="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-8 lg:gap-12">
                    <div class="flex flex-col">${intro}${live}</div>
                    <div class="lg:border-l lg:border-slate-800/60 lg:pl-12">${details}</div>
               </div>`
            : `${intro}<div class="mt-6 pt-5 border-t border-slate-800/60">${details}</div>${live}`;

        return `
            <article class="project-card glow-card reveal flex flex-col ${f ? 'md:col-span-2 p-6 sm:p-8 lg:p-10' : 'p-6 sm:p-7'} rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-700 transition-colors duration-300" data-glow data-tilt="${f ? 1.5 : 3}">
                ${GLOW}
                ${body}
            </article>`;
    }).join('');
}

window.EXPERIENCE = EXPERIENCE;
window.SKILLS = SKILLS;
window.PROJECTS = PROJECTS;
window.renderExperience = renderExperience;
window.renderSkills = renderSkills;
window.renderProjects = renderProjects;
