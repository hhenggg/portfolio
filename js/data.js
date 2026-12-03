const EXPERIENCE = [
    {
        role: 'Backend Engineer',
        company: 'Kaifinn',
        period: 'Feb 2026 — Nov 2026',
        location: 'Phnom Penh',
        summary: 'Social media startup for Cambodian users — video, photos, stories, templates, music, articles and chat. Team of about 10.',
        stats: [
            { value: '8', label: 'Go services authored' },
            { value: '~650', label: 'Commits' },
            { value: '10k', label: 'Req/s under 2 ms' },
            { value: '3', label: 'Production servers' },
        ],
        bullets: [
            'Main author of 8 Go backend services — auth, post, media, feed, template, music, article and the shared gRPC contracts.',
            'Built the login system: email signup with one-time codes, sessions, password reset, and OAuth service tokens so services can call each other safely.',
            'Built the media pipeline: uploads to object storage (MinIO, Cloudflare R2), ffmpeg video encoding into 3 quality levels, and streaming playback for web and mobile.',
            'Built the “For You” feed with the Gorse recommendation engine and an image-embedding service for video posts.',
            'Launched production in Nov 2026 on 3 servers (database, workers, API): PostgreSQL 18, PgBouncer, Redis, nginx behind Cloudflare, a private TLS certificate authority and systemd services.',
            'Set up monitoring with Prometheus, Grafana and Loki, and used it to find and fix live outages such as the database running out of connections.',
            'Load tested with k6: 10,000 req/s on permission checks at under 2 ms, 5,000 concurrent simulated users, and 200 simultaneous uploads with 0 failures.',
            'Ran a security review with OWASP ZAP and govulncheck and wrote up the findings for the team.',
        ],
        tech: ['Go', 'gRPC', 'PostgreSQL', 'PgBouncer', 'Redis', 'MinIO', 'Cloudflare R2', 'ffmpeg', 'Gorse', 'nginx', 'systemd', 'Prometheus', 'Grafana', 'Loki', 'k6', 'OWASP ZAP'],
    },
];

const SKILLS = [
    {
        category: 'Languages',
        items: ['Go', 'Python', 'Java', 'PHP', 'TypeScript', 'JavaScript', 'SQL', 'C++', 'Dart'],
    },
    {
        category: 'Backend',
        items: ['REST APIs', 'gRPC', 'OAuth 2.0 / JWT', 'Microservices', 'Background workers', 'Spring Boot', 'Laravel', 'Express.js'],
    },
    {
        category: 'Data & Storage',
        items: ['PostgreSQL', 'PgBouncer', 'Redis', 'MongoDB', 'MySQL', 'Elasticsearch', 'MinIO', 'Cloudflare R2'],
    },
    {
        category: 'Infrastructure',
        items: ['Linux (Ubuntu)', 'Docker', 'GitHub Actions', 'nginx', 'systemd', 'Cloudflare', 'DigitalOcean', 'ffmpeg'],
    },
    {
        category: 'Observability & Testing',
        items: ['Prometheus', 'Grafana', 'Loki', 'k6 load testing', 'OWASP ZAP'],
    },
    {
        category: 'AI & ML',
        items: ['RAG', 'Sentence embeddings', 'LLM APIs (Groq)', 'Gorse recommendations'],
    },
    {
        category: 'Frontend & Mobile',
        items: ['React', 'Vue / Nuxt', 'Flutter', 'Tailwind CSS', 'Streamlit'],
    },
    {
        category: 'Tools',
        items: ['Git / GitHub', 'VS Code', 'PhpStorm', 'IntelliJ', 'Postman', 'Insomnia'],
    },
];

const PROJECTS = [
    {
        title: 'Hotel Management System',
        role: 'Backend & Full-Stack Developer',
        description: 'Team of 2 — wrote 47 of 50 commits',
        period: 'Jun — Aug 2026',
        bullets: [
            'Full hotel system: reservations, rooms, rate plans, guest bills, online booking with payments and promo codes, housekeeping, restaurant orders and reports',
            'Spring Boot 3 (Java 21) backend with PostgreSQL, Redis and MongoDB — about 240 Java files',
            'JWT login with roles and permissions',
            'React 18 + TypeScript frontend',
            'GitHub Actions builds Docker images and deploys them to a DigitalOcean server on every push',
        ],
        tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Redis', 'MongoDB', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
        links: {
            live: null,
            repo: null,
        },
    },
    {
        title: 'Python Docs RAG Search',
        role: 'AI / Backend Developer',
        description: 'Answers Python questions in plain English, citing the official Python 3.14 docs',
        period: 'Jul 2026',
        bullets: [
            'Split 413 docs into 19,601 chunks and embedded them with sentence-transformers',
            'Ranks chunks by cosine similarity; Llama 3.3 70B on Groq writes the answer with sources',
            'A tuned relevance cut-off makes it say it doesn\'t know instead of guessing',
            'Evaluated on 10 test questions with scores recorded',
        ],
        tech: ['Python', 'Streamlit', 'sentence-transformers', 'RAG', 'Groq', 'Llama 3.3'],
        links: {
            live: 'https://searchenginefinaltest.streamlit.app/',
            repo: null,
        },
    },
    {
        title: 'Peer to Peer Lending Marketplace Platform',
        role: 'Full Stack Developer',
        description: 'Team Project — Paragon International University',
        period: 'May 2026',
        bullets: [
            'Developed backend and admin dashboard using Laravel and Nuxt.js',
            'Implemented user management: approving, rejecting, and managing accounts',
            'Built loan request management with approval/rejection workflows',
            'Designed data visualization dashboards with charts and statistics',
            'Utilized RESTful APIs for backend-frontend data flow',
            'Collaborated with frontend developers for system reliability',
        ],
        tech: ['Laravel', 'Nuxt.js', 'MySQL', 'Tailwind CSS', 'GitHub'],
        links: {
            live: 'https://p2p-lending-marketplace.vercel.app',
            repo: null,
        },
    },
    {
        title: 'Product Management Mobile App',
        role: 'Full-Stack Developer',
        description: 'Team Project — Paragon International University',
        bullets: [
            'Built cross-platform mobile app with Flutter and Node.js/Express REST API',
            'Implemented 5 RESTful endpoints with PostgreSQL and connection pooling',
            'Developed category filtering with bottom sheet UI and detail views',
            'Implemented auth flow with form validation and singleton AuthService',
            'Created dashboard with real-time product statistics and inventory value',
            'Built tab navigation, loading states, error handling, and smooth animations',
        ],
        tech: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'PostgreSQL', 'REST API'],
        links: {
            live: null,
            repo: null,
        },
    },
];

const TAG_CLASS = 'tech-tag font-mono text-[11px] font-medium px-2.5 py-1 rounded-md text-slate-300 bg-slate-800/50 border border-slate-700/40';

function renderExperience() {
    const list = document.getElementById('experience-list');
    if (!list) return;

    list.innerHTML = EXPERIENCE.map((job) => {
        const statsMarkup = job.stats.map((stat) => `
            <div class="rounded-xl border border-slate-800/70 bg-slate-950/40 px-4 py-4">
                <p class="font-sans text-2xl font-semibold text-slate-100 tracking-tight">${stat.value}</p>
                <p class="mt-1 text-xs text-slate-500 leading-snug">${stat.label}</p>
            </div>
        `).join('');

        const bulletsMarkup = job.bullets.map((bullet) => (
            `<li class="exp-bullet flex items-start gap-3 text-[15px] text-slate-400 leading-relaxed"><span class="mt-[0.6em] h-1 w-1 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span><span>${bullet}</span></li>`
        )).join('');

        const techMarkup = job.tech.map((tag) => `<span class="${TAG_CLASS}">${tag}</span>`).join('');

        return `
            <article class="exp-card reveal rounded-2xl border border-slate-800/60 bg-slate-900/30 p-6 sm:p-8">
                <header class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-6">
                    <div>
                        <h3 class="font-sans text-xl sm:text-2xl font-semibold text-slate-100">${job.role} <span class="text-emerald-400">· ${job.company}</span></h3>
                        <p class="mt-2 text-sm text-slate-500 max-w-2xl leading-relaxed">${job.summary}</p>
                    </div>
                    <div class="sm:text-right shrink-0">
                        <p class="font-mono text-sm text-slate-300">${job.period}</p>
                        <p class="font-mono text-xs text-slate-500 mt-1">${job.location}</p>
                    </div>
                </header>
                <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">${statsMarkup}</div>
                <ul class="list-none m-0 p-0 flex flex-col gap-3 mb-7">${bulletsMarkup}</ul>
                <div class="flex flex-wrap gap-1.5 pt-6 border-t border-slate-800/50">${techMarkup}</div>
            </article>
        `;
    }).join('');
}

function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;

    grid.innerHTML = SKILLS.map((skill) => {
        const itemsMarkup = skill.items.map((item) => (
            `<span class="font-mono text-xs px-2.5 py-1 rounded-md text-slate-300 bg-slate-800/40 border border-slate-700/30">${item}</span>`
        )).join('');

        return `
            <div class="skill-card p-5 rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-700 transition-colors duration-200">
                <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-emerald-400 mb-4">${skill.category}</h3>
                <div class="flex flex-wrap gap-1.5">${itemsMarkup}</div>
            </div>
        `;
    }).join('');
}

function renderProjects() {
    const list = document.getElementById('projects-list');
    if (!list) return;

    list.innerHTML = PROJECTS.map((project, index) => {
        const techMarkup = project.tech.map((tag) => `<span class="${TAG_CLASS}">${tag}</span>`).join('');

        const bulletsMarkup = project.bullets.map((bullet) => (
            `<li class="project-bullet flex items-start gap-3 py-1 text-sm text-slate-400 leading-relaxed"><span class="mt-[0.6em] h-1 w-1 rounded-full bg-emerald-400 shrink-0" aria-hidden="true"></span><span>${bullet}</span></li>`
        )).join('');

        const liveMarkup = project.links.live ? `
            <div class="mt-5 pt-4 border-t border-slate-800/50">
                <a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-mono text-xs text-emerald-400 hover:text-emerald-300 transition-colors duration-200 group">
                    <span>View live</span>
                    <svg class="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                </a>
            </div>
        ` : '';

        return `
            <div class="project-card flex flex-col p-6 rounded-2xl bg-slate-900/30 border border-slate-800/60 hover:border-slate-700 transition-colors duration-300">
                <div class="flex items-center justify-between gap-4 mb-3">
                    <p class="font-mono text-xs text-slate-600">${String(index + 1).padStart(2, '0')}</p>
                    ${project.period ? `<p class="font-mono text-xs text-slate-500">${project.period}</p>` : ''}
                </div>
                <h3 class="font-sans text-lg font-semibold text-slate-100 mb-1 leading-snug">${project.title}</h3>
                <p class="font-mono text-sm text-emerald-400 mb-0.5">${project.role}</p>
                <p class="text-sm text-slate-500 mb-4">${project.description}</p>
                <div class="flex flex-wrap gap-1.5 mb-4">${techMarkup}</div>
                <ul class="list-none m-0 p-0 flex-1">${bulletsMarkup}</ul>
                ${liveMarkup}
            </div>
        `;
    }).join('');
}

window.EXPERIENCE = EXPERIENCE;
window.SKILLS = SKILLS;
window.PROJECTS = PROJECTS;
window.renderExperience = renderExperience;
window.renderSkills = renderSkills;
window.renderProjects = renderProjects;
