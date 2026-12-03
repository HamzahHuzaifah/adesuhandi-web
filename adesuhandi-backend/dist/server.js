"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = require("./config/db");
const initSeed_1 = require("./seed/initSeed");
const authRoutes_1 = __importDefault(require("./routes/authRoutes"));
const publicRoutes_1 = __importDefault(require("./routes/publicRoutes"));
const adminRoutes_1 = __importDefault(require("./routes/adminRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = Number(process.env.PORT || 3000);
const SITE_URL = (process.env.SITE_URL || 'https://adesuhandi.com').replace(/\/$/, '');
// Wajib di balik reverse proxy cPanel / CloudLinux
app.set('trust proxy', 1);
app.use((0, cors_1.default)());
app.use(express_1.default.json({ limit: '5mb' }));
app.use(express_1.default.urlencoded({ extended: true, limit: '5mb' }));
// Health check
app.get('/api/health', async (_req, res) => {
    const dbOk = await (0, db_1.testDbConnection)();
    res.json({
        status: 'ok',
        service: 'adesuhandi-backend',
        database: dbOk ? 'connected' : 'disconnected',
        timestamp: new Date().toISOString(),
    });
});
// API Routes
app.use('/api/auth', authRoutes_1.default);
app.use('/api/public', publicRoutes_1.default);
app.use('/api/admin', adminRoutes_1.default);
// Uploaded media & proposals
const uploadsDir = path_1.default.resolve(__dirname, '../uploads');
app.use('/uploads', express_1.default.static(uploadsDir));
// SEO: robots.txt
app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
});
// SEO: Dynamic XML Sitemap
app.get('/sitemap.xml', async (_req, res) => {
    const staticPaths = [
        '/',
        '/about',
        '/books',
        '/ideas',
        '/academy',
        '/media',
        '/projects',
        '/services',
        '/collaboration',
        '/journal',
        '/contact',
    ];
    const dynamicPaths = [];
    try {
        const [books] = await db_1.pool.query(`SELECT slug FROM books WHERE status = 'published'`);
        books.forEach((b) => dynamicPaths.push(`/books/${b.slug}`));
        const [articles] = await db_1.pool.query(`SELECT slug FROM articles WHERE status = 'published'`);
        articles.forEach((a) => dynamicPaths.push(`/ideas/${a.slug}`));
        const [projects] = await db_1.pool.query(`SELECT slug FROM projects WHERE is_published = 1`);
        projects.forEach((p) => dynamicPaths.push(`/projects/${p.slug}`));
        const [services] = await db_1.pool.query(`SELECT slug FROM services WHERE is_published = 1`);
        services.forEach((s) => dynamicPaths.push(`/services/${s.slug}`));
    }
    catch {
        // Fallback to static paths if DB unavailable
    }
    const urls = [...staticPaths, ...dynamicPaths]
        .map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`)
        .join('\n');
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
});
// Pola A (Single-Domain cPanel): Sajikan static React SPA dari folder /public
const publicDir = path_1.default.resolve(__dirname, '../public');
if (fs_1.default.existsSync(publicDir)) {
    app.use(express_1.default.static(publicDir));
}
// Fallback SPA aman untuk Express 5 (wajib middleware, BUKAN app.get('*'))
app.use((req, res, next) => {
    if (req.method === 'GET' &&
        !req.path.startsWith('/api') &&
        !req.path.startsWith('/uploads')) {
        const indexPath = path_1.default.join(publicDir, 'index.html');
        if (fs_1.default.existsSync(indexPath)) {
            res.sendFile(indexPath);
            return;
        }
    }
    next();
});
// Error handler (termasuk error Multer upload)
app.use((err, _req, res, _next) => {
    console.error('[Server Error]', err.message);
    res.status(400).json({ error: err.message || 'Terjadi kesalahan pada server.' });
});
async function start() {
    const dbOk = await (0, db_1.testDbConnection)();
    if (dbOk) {
        await (0, initSeed_1.runInitialSeedIfNeeded)();
    }
    app.listen(PORT, () => {
        console.log(`[ADESUHANDI.COM] Backend running on port ${PORT}`);
    });
}
start();
