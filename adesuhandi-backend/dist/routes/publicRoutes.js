"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const db_1 = require("../config/db");
const json_1 = require("../utils/json");
const upload_1 = require("../middleware/upload");
const router = (0, express_1.Router)();
// GET /api/public/bootstrap — Settings + All Editable Page Contents in 1 fast call
router.get('/bootstrap', async (_req, res) => {
    try {
        const [settingsRows] = await db_1.pool.query('SELECT setting_key, setting_value FROM site_settings');
        const settings = {};
        for (const row of settingsRows) {
            settings[row.setting_key] = row.setting_value ?? '';
        }
        const [pageRows] = await db_1.pool.query('SELECT page_key, title, content_json FROM page_contents');
        const pages = {};
        for (const row of pageRows) {
            pages[row.page_key] = (0, json_1.safeParseJson)(row.content_json, {});
        }
        res.json({
            settings,
            socials: (0, json_1.safeParseJson)(settings.socials_json, []),
            pages,
        });
    }
    catch (err) {
        console.error('[Public] bootstrap error:', err);
        res.status(500).json({ error: 'Gagal memuat konfigurasi website.' });
    }
});
// GET /api/public/books
router.get('/books', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM books WHERE status = 'published' ORDER BY sort_order ASC, id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            featured: Boolean(r.featured),
            synopsis: (0, json_1.safeParseJson)(r.synopsis_json, []),
            excerpts: (0, json_1.safeParseJson)(r.excerpts_json, []),
            toc: (0, json_1.safeParseJson)(r.toc_json, []),
            testimonials: (0, json_1.safeParseJson)(r.testimonials_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] books error:', err);
        res.status(500).json({ error: 'Gagal memuat daftar buku.' });
    }
});
// GET /api/public/books/:slug
router.get('/books/:slug', async (req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM books WHERE slug = ? AND status = 'published' LIMIT 1`, [req.params.slug]);
        if (!rows[0]) {
            res.status(404).json({ error: 'Buku tidak ditemukan.' });
            return;
        }
        const r = rows[0];
        res.json({
            ...r,
            featured: Boolean(r.featured),
            synopsis: (0, json_1.safeParseJson)(r.synopsis_json, []),
            excerpts: (0, json_1.safeParseJson)(r.excerpts_json, []),
            toc: (0, json_1.safeParseJson)(r.toc_json, []),
            testimonials: (0, json_1.safeParseJson)(r.testimonials_json, []),
        });
    }
    catch (err) {
        console.error('[Public] book detail error:', err);
        res.status(500).json({ error: 'Gagal memuat detail buku.' });
    }
});
// GET /api/public/articles (Ideas)
router.get('/articles', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM articles WHERE status = 'published' ORDER BY id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            featured: Boolean(r.featured),
            date: r.published_date,
            readTime: r.read_time,
            pullQuote: r.pull_quote,
            body: (0, json_1.safeParseJson)(r.body_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] articles error:', err);
        res.status(500).json({ error: 'Gagal memuat artikel.' });
    }
});
// GET /api/public/articles/:slug
router.get('/articles/:slug', async (req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM articles WHERE slug = ? AND status = 'published' LIMIT 1`, [req.params.slug]);
        if (!rows[0]) {
            res.status(404).json({ error: 'Artikel tidak ditemukan.' });
            return;
        }
        const r = rows[0];
        res.json({
            ...r,
            featured: Boolean(r.featured),
            date: r.published_date,
            readTime: r.read_time,
            pullQuote: r.pull_quote,
            body: (0, json_1.safeParseJson)(r.body_json, []),
        });
    }
    catch (err) {
        console.error('[Public] article detail error:', err);
        res.status(500).json({ error: 'Gagal memuat artikel.' });
    }
});
// GET /api/public/journal
router.get('/journal', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM journal_entries WHERE status = 'published' ORDER BY id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            date: r.event_date,
            story: (0, json_1.safeParseJson)(r.story_json, []),
            gallery: (0, json_1.safeParseJson)(r.gallery_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] journal error:', err);
        res.status(500).json({ error: 'Gagal memuat catatan journal.' });
    }
});
// GET /api/public/academy
router.get('/academy', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM academy_programs WHERE status = 'published' ORDER BY sort_order ASC, id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            shortTitle: r.short_title,
            outcomes: (0, json_1.safeParseJson)(r.outcomes_json, []),
            syllabus: (0, json_1.safeParseJson)(r.syllabus_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] academy error:', err);
        res.status(500).json({ error: 'Gagal memuat program Academy.' });
    }
});
// GET /api/public/media
router.get('/media', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM media_items WHERE status = 'published' ORDER BY sort_order ASC, id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            date: r.published_date,
        })));
    }
    catch (err) {
        console.error('[Public] media error:', err);
        res.status(500).json({ error: 'Gagal memuat konten media.' });
    }
});
// GET /api/public/projects
router.get('/projects', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC, id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            status: r.status_label,
            websiteUrl: r.website_url,
            mission: (0, json_1.safeParseJson)(r.mission_json, []),
            programs: (0, json_1.safeParseJson)(r.programs_json, []),
            impact: (0, json_1.safeParseJson)(r.impact_json, []),
            collaborationOpportunities: (0, json_1.safeParseJson)(r.collaboration_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] projects error:', err);
        res.status(500).json({ error: 'Gagal memuat daftar proyek.' });
    }
});
// GET /api/public/projects/:slug
router.get('/projects/:slug', async (req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM projects WHERE slug = ? AND is_published = 1 LIMIT 1`, [req.params.slug]);
        if (!rows[0]) {
            res.status(404).json({ error: 'Proyek tidak ditemukan.' });
            return;
        }
        const r = rows[0];
        res.json({
            ...r,
            status: r.status_label,
            websiteUrl: r.website_url,
            mission: (0, json_1.safeParseJson)(r.mission_json, []),
            programs: (0, json_1.safeParseJson)(r.programs_json, []),
            impact: (0, json_1.safeParseJson)(r.impact_json, []),
            collaborationOpportunities: (0, json_1.safeParseJson)(r.collaboration_json, []),
        });
    }
    catch (err) {
        console.error('[Public] project detail error:', err);
        res.status(500).json({ error: 'Gagal memuat detail proyek.' });
    }
});
// GET /api/public/services
router.get('/services', async (_req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM services WHERE is_published = 1 ORDER BY sort_order ASC, id DESC`);
        res.json(rows.map((r) => ({
            ...r,
            shortDesc: r.short_desc,
            benefits: (0, json_1.safeParseJson)(r.benefits_json, []),
            workflow: (0, json_1.safeParseJson)(r.workflow_json, []),
            deliverables: (0, json_1.safeParseJson)(r.deliverables_json, []),
        })));
    }
    catch (err) {
        console.error('[Public] services error:', err);
        res.status(500).json({ error: 'Gagal memuat layanan.' });
    }
});
// GET /api/public/services/:slug
router.get('/services/:slug', async (req, res) => {
    try {
        const [rows] = await db_1.pool.query(`SELECT * FROM services WHERE slug = ? AND is_published = 1 LIMIT 1`, [req.params.slug]);
        if (!rows[0]) {
            res.status(404).json({ error: 'Layanan tidak ditemukan.' });
            return;
        }
        const r = rows[0];
        res.json({
            ...r,
            shortDesc: r.short_desc,
            benefits: (0, json_1.safeParseJson)(r.benefits_json, []),
            workflow: (0, json_1.safeParseJson)(r.workflow_json, []),
            deliverables: (0, json_1.safeParseJson)(r.deliverables_json, []),
        });
    }
    catch (err) {
        console.error('[Public] service detail error:', err);
        res.status(500).json({ error: 'Gagal memuat detail layanan.' });
    }
});
// ======================== PUBLIC FORM SUBMISSIONS ========================
// POST /api/public/messages (Contact Form)
router.post('/messages', async (req, res) => {
    try {
        const { name, email, whatsapp, category, subject, message } = req.body;
        if (!name || !email || !message) {
            res.status(400).json({ error: 'Nama, email, dan pesan wajib diisi.' });
            return;
        }
        const [result] = await db_1.pool.query(`INSERT INTO messages (name, email, whatsapp, category, subject, message)
       VALUES (?, ?, ?, ?, ?, ?)`, [name, email, whatsapp || null, category || 'General Inquiry', subject || null, message]);
        res.status(201).json({ id: result.insertId, message: 'Pesan Anda berhasil dikirim.' });
    }
    catch (err) {
        console.error('[Public] contact submit error:', err);
        res.status(500).json({ error: 'Gagal mengirim pesan.' });
    }
});
// POST /api/public/collaborations (With optional proposal upload)
router.post('/collaborations', upload_1.uploadProposal.single('proposal'), async (req, res) => {
    try {
        const { name, organization, email, whatsapp, collab_type, description } = req.body;
        if (!name || !organization || !email || !whatsapp || !description) {
            res.status(400).json({ error: 'Mohon lengkapi seluruh kolom wajib.' });
            return;
        }
        const proposalFile = req.file ? `/uploads/proposals/${req.file.filename}` : null;
        const [result] = await db_1.pool.query(`INSERT INTO collaborations (name, organization, email, whatsapp, collab_type, description, proposal_file)
         VALUES (?, ?, ?, ?, ?, ?, ?)`, [
            name,
            organization,
            email,
            whatsapp,
            collab_type || 'Partnership',
            description,
            proposalFile,
        ]);
        res.status(201).json({
            id: result.insertId,
            proposalFile,
            message: 'Pengajuan kolaborasi berhasil diterima.',
        });
    }
    catch (err) {
        console.error('[Public] collaboration submit error:', err);
        res.status(500).json({ error: 'Gagal mengirim pengajuan kolaborasi.' });
    }
});
// POST /api/public/academy-registrations
router.post('/academy-registrations', async (req, res) => {
    try {
        const { program_title, name, email, whatsapp, notes } = req.body;
        if (!program_title || !name || !email || !whatsapp) {
            res.status(400).json({ error: 'Program, nama, email, dan WhatsApp wajib diisi.' });
            return;
        }
        const [result] = await db_1.pool.query(`INSERT INTO academy_registrations (program_title, name, email, whatsapp, notes)
       VALUES (?, ?, ?, ?, ?)`, [program_title, name, email, whatsapp, notes || null]);
        res.status(201).json({
            id: result.insertId,
            message: 'Pendaftaran program Academy berhasil dicatat.',
        });
    }
    catch (err) {
        console.error('[Public] academy register error:', err);
        res.status(500).json({ error: 'Gagal menyimpan pendaftaran.' });
    }
});
// POST /api/public/subscribers (Newsletter)
router.post('/subscribers', async (req, res) => {
    try {
        const { email } = req.body;
        if (!email || !email.includes('@')) {
            res.status(400).json({ error: 'Alamat email tidak valid.' });
            return;
        }
        await db_1.pool.query(`INSERT INTO subscribers (email, status) VALUES (?, 'active')
       ON DUPLICATE KEY UPDATE status = 'active'`, [email.trim().toLowerCase()]);
        res.status(201).json({ message: 'Terima kasih telah berlangganan Newsletter.' });
    }
    catch (err) {
        console.error('[Public] subscribe error:', err);
        res.status(500).json({ error: 'Gagal mendaftarkan email.' });
    }
});
exports.default = router;
