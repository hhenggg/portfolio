// Zero-dependency dev server for the static portfolio.
//   npm run dev            -> http://localhost:3000 (PORT overrides; next free port is used if busy)
// Serves the repo root, live-reloads the browser on file changes (Server-Sent Events).
// The live-reload client is injected into HTML responses only; files on disk are never modified.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = process.env.HOST || '127.0.0.1';
const START_PORT = Number.parseInt(process.env.PORT, 10) || 3000;
const MAX_PORT_TRIES = 20;
const SSE_PATH = '/__livereload';
const IGNORED_SEGMENTS = new Set(['.git', 'node_modules', '.idea']);

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const LIVE_RELOAD_SNIPPET = `<script>(function(){var es=new EventSource('${SSE_PATH}'),down=false;` +
    `es.onmessage=function(e){if(e.data==='reload')location.reload();};` +
    `es.onerror=function(){down=true;};` +
    `es.onopen=function(){if(down)location.reload();};})();</script>`;

// ---------- live reload ----------
const clients = new Set();

function broadcast(data) {
    for (const res of clients) res.write(`data: ${data}\n\n`);
}

function handleSse(req, res) {
    res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-store',
        Connection: 'keep-alive',
    });
    res.write('retry: 500\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
}

setInterval(() => { for (const res of clients) res.write(': ping\n\n'); }, 25000).unref();

let reloadTimer = null;
function onFsEvent(_event, filename) {
    if (!filename) return;
    const segments = String(filename).split(/[\\/]/);
    if (segments.some((s) => IGNORED_SEGMENTS.has(s) || s === '.DS_Store')) return;
    clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => broadcast('reload'), 80);
}

function startWatcher() {
    try {
        fs.watch(ROOT, { recursive: true }, onFsEvent);
    } catch {
        // Platforms without recursive watch: watch each directory individually.
        const walk = (dir) => {
            try { fs.watch(dir, (e, f) => onFsEvent(e, f && path.relative(ROOT, path.join(dir, f)))); } catch { return; }
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                if (entry.isDirectory() && !IGNORED_SEGMENTS.has(entry.name)) walk(path.join(dir, entry.name));
            }
        };
        walk(ROOT);
    }
}

// ---------- static files ----------
function resolveRequestPath(rawUrl) {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(rawUrl, 'http://localhost').pathname);
    } catch {
        return { status: 400 };
    }
    if (pathname.includes('\0')) return { status: 400 };

    const target = path.resolve(ROOT, '.' + path.posix.normalize('/' + pathname));
    if (target !== ROOT && !target.startsWith(ROOT + path.sep)) return { status: 403 }; // traversal
    const rel = path.relative(ROOT, target).split(path.sep);
    if (rel.some((s) => IGNORED_SEGMENTS.has(s) || s === '.claude' || s === '.raycast')) return { status: 404 };
    return { target };
}

function statSafe(p) {
    try { return fs.statSync(p); } catch { return null; }
}

function send(req, res, status, file) {
    const ext = path.extname(file).toLowerCase();
    const type = MIME[ext] || 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-store' };
    let body = fs.readFileSync(file);
    if (ext === '.html') {
        let html = body.toString('utf8');
        const i = html.search(/<\/body>(?![\s\S]*<\/body>)/i);
        html = i === -1 ? html + LIVE_RELOAD_SNIPPET : html.slice(0, i) + LIVE_RELOAD_SNIPPET + html.slice(i);
        body = Buffer.from(html, 'utf8');
    }
    headers['Content-Length'] = body.length;
    res.writeHead(status, headers);
    res.end(req.method === 'HEAD' ? undefined : body);
}

function sendText(res, status, text) {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(text);
}

function sendNotFound(req, res) {
    const page = path.join(ROOT, '404.html');
    if (statSafe(page)) send(req, res, 404, page);
    else sendText(res, 404, 'Not found');
}

const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.setHeader('Allow', 'GET, HEAD');
        return sendText(res, 405, 'Method not allowed');
    }
    if (req.url.split('?')[0] === SSE_PATH) return handleSse(req, res);

    const { target, status } = resolveRequestPath(req.url);
    if (status) return sendText(res, status, status === 403 ? 'Forbidden' : 'Bad request');

    let file = target;
    let stat = statSafe(file);
    if (stat && stat.isDirectory()) {
        file = path.join(file, 'index.html');
        stat = statSafe(file);
    }
    if (!stat || !stat.isFile()) return sendNotFound(req, res);

    try {
        send(req, res, 200, file);
    } catch (err) {
        console.error(err);
        sendText(res, 500, 'Server error');
    }
});

// ---------- listen (try next port if busy) ----------
function listen(port, attemptsLeft) {
    const onListening = () => {
        server.removeListener('error', onError);
        console.log(`\n  Portfolio dev server running at  http://localhost:${port}\n  Live reload on. Press Ctrl+C to stop.\n`);
        startWatcher();
    };
    function onError(err) {
        server.removeListener('listening', onListening);
        if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
            console.log(`Port ${port} is busy, trying ${port + 1}...`);
            listen(port + 1, attemptsLeft - 1);
        } else {
            console.error(err.message);
            process.exit(1);
        }
    }
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, HOST);
}

function shutdown() {
    for (const res of clients) res.end();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 500).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

listen(START_PORT, MAX_PORT_TRIES);
