import { Router, Response } from 'express';
import bcrypt from 'bcryptjs';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { pool } from '../config/db';
import {
  requireAuth,
  requireRoles,
  AuthRequest,
  UserRole,
} from '../middleware/auth';
import { uploadImage } from '../middleware/upload';
import { safeParseJson, slugify } from '../utils/json';

const router = Router();

// All admin endpoints require valid JWT
router.use(requireAuth);

// ======================== DASHBOARD STATS ========================
router.get('/dashboard', async (_req: AuthRequest, res: Response) => {
  try {
    const tables = [
      'books',
      'articles',
      'journal_entries',
      'academy_programs',
      'media_items',
      'projects',
      'services',
      'subscribers',
    ];
    const counts: Record<string, number> = {};
    for (const t of tables) {
      const [r] = await pool.query<RowDataPacket[]>(`SELECT COUNT(*) AS cnt FROM ${t}`);
      counts[t] = Number(r[0]?.cnt || 0);
    }

    const [unreadMsg] = await pool.query<RowDataPacket[]>(
      `SELECT COUNT(*) AS cnt FROM messages WHERE status = 'unread'`
    );
    const [newCollab] = await pool.query<RowDataPacket[]>(
      `SELECT COUNT(*) AS cnt FROM collaborations WHERE status = 'new'`
    );
    const [newReg] = await pool.query<RowDataPacket[]>(
      `SELECT COUNT(*) AS cnt FROM academy_registrations WHERE status = 'new'`
    );

    res.json({
      counts: {
        ...counts,
        unread_messages: Number(unreadMsg[0]?.cnt || 0),
        new_collaborations: Number(newCollab[0]?.cnt || 0),
        new_registrations: Number(newReg[0]?.cnt || 0),
      },
    });
  } catch (err) {
    console.error('[Admin] dashboard error:', err);
    res.status(500).json({ error: 'Gagal memuat statistik dashboard.' });
  }
});

// ======================== IMAGE UPLOAD ========================
router.post(
  '/upload/image',
  uploadImage.single('image'),
  (req: AuthRequest, res: Response) => {
    if (!req.file) {
      res.status(400).json({ error: 'File gambar wajib dipilih.' });
      return;
    }
    res.status(201).json({
      url: `/uploads/images/${req.file.filename}`,
      filename: req.file.filename,
    });
  }
);

// ======================== SITE SETTINGS ========================
router.get(
  '/settings',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM site_settings ORDER BY setting_group ASC, setting_key ASC'
    );
    res.json(rows);
  }
);

router.put(
  '/settings',
  requireRoles('super_admin', 'editor'),
  async (req: AuthRequest, res: Response) => {
    try {
      const items = req.body as Record<string, string>;
      for (const [key, value] of Object.entries(items)) {
        await pool.query(
          `INSERT INTO site_settings (setting_key, setting_group, label, setting_value)
           VALUES (?, 'general', ?, ?)
           ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
          [key, key, typeof value === 'string' ? value : JSON.stringify(value)]
        );
      }
      res.json({ message: 'Pengaturan website berhasil disimpan.' });
    } catch (err) {
      console.error('[Admin] update settings error:', err);
      res.status(500).json({ error: 'Gagal menyimpan pengaturan website.' });
    }
  }
);

// ======================== PAGE CONTENTS (100% EDITABLE STATIC PAGES) ========================
router.get(
  '/pages',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM page_contents ORDER BY page_key ASC'
    );
    res.json(
      rows.map((r) => ({
        page_key: r.page_key,
        title: r.title,
        content: safeParseJson(r.content_json, {}),
        updated_at: r.updated_at,
      }))
    );
  }
);

router.put(
  '/pages/:pageKey',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { title, content } = req.body as {
        title?: string;
        content?: Record<string, unknown>;
      };
      if (!content || typeof content !== 'object') {
        res.status(400).json({ error: 'Payload content (object) wajib diisi.' });
        return;
      }
      await pool.query(
        `INSERT INTO page_contents (page_key, title, content_json)
         VALUES (?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = COALESCE(VALUES(title), title),
           content_json = VALUES(content_json)`,
        [req.params.pageKey, title || req.params.pageKey, JSON.stringify(content)]
      );
      res.json({ message: `Halaman "${req.params.pageKey}" berhasil diperbarui.` });
    } catch (err) {
      console.error('[Admin] update page error:', err);
      res.status(500).json({ error: 'Gagal memperbarui konten halaman.' });
    }
  }
);

// ======================== BOOKS CRUD ========================
router.get(
  '/books',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM books ORDER BY sort_order ASC, id DESC'
    );
    res.json(
      rows.map((r) => ({
        ...r,
        featured: Boolean(r.featured),
        synopsis: safeParseJson(r.synopsis_json, []),
        excerpts: safeParseJson(r.excerpts_json, []),
        toc: safeParseJson(r.toc_json, []),
        testimonials: safeParseJson(r.testimonials_json, []),
      }))
    );
  }
);

router.post(
  '/books',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const b = req.body;
      const slug = b.slug ? slugify(b.slug) : slugify(b.title || `buku-${Date.now()}`);
      const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO books
         (slug, title, subtitle, category, year, publisher, isbn, pages, format, price,
          cover_image, back_cover_image, cover_tone, featured, synopsis_json, excerpts_json,
          toc_json, testimonials_json, buy_url, sort_order, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          slug,
          b.title,
          b.subtitle || null,
          b.category || 'Pengembangan Diri',
          b.year || '2026',
          b.publisher || 'Pustaka Ade',
          b.isbn || null,
          Number(b.pages || 200),
          b.format || 'Softcover',
          b.price || 'Rp89.000',
          b.cover_image || null,
          b.back_cover_image || null,
          b.cover_tone || 'teal',
          b.featured ? 1 : 0,
          JSON.stringify(b.synopsis || []),
          JSON.stringify(b.excerpts || []),
          JSON.stringify(b.toc || []),
          JSON.stringify(b.testimonials || []),
          b.buy_url || null,
          Number(b.sort_order || 0),
          b.status || 'published',
        ]
      );
      res.status(201).json({ id: result.insertId, slug });
    } catch (err) {
      console.error('[Admin] create book error:', err);
      res.status(500).json({ error: 'Gagal menambahkan buku.' });
    }
  }
);

router.put(
  '/books/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const b = req.body;
      const slug = b.slug ? slugify(b.slug) : slugify(b.title);
      await pool.query(
        `UPDATE books SET
          slug=?, title=?, subtitle=?, category=?, year=?, publisher=?, isbn=?, pages=?,
          format=?, price=?, cover_image=?, back_cover_image=?, cover_tone=?, featured=?,
          synopsis_json=?, excerpts_json=?, toc_json=?, testimonials_json=?, buy_url=?,
          sort_order=?, status=?
         WHERE id=?`,
        [
          slug,
          b.title,
          b.subtitle || null,
          b.category || 'Pengembangan Diri',
          b.year || '2026',
          b.publisher || 'Pustaka Ade',
          b.isbn || null,
          Number(b.pages || 200),
          b.format || 'Softcover',
          b.price || 'Rp89.000',
          b.cover_image || null,
          b.back_cover_image || null,
          b.cover_tone || 'teal',
          b.featured ? 1 : 0,
          JSON.stringify(b.synopsis || []),
          JSON.stringify(b.excerpts || []),
          JSON.stringify(b.toc || []),
          JSON.stringify(b.testimonials || []),
          b.buy_url || null,
          Number(b.sort_order || 0),
          b.status || 'published',
          req.params.id,
        ]
      );
      res.json({ message: 'Data buku berhasil diperbarui.' });
    } catch (err) {
      console.error('[Admin] update book error:', err);
      res.status(500).json({ error: 'Gagal memperbarui buku.' });
    }
  }
);

router.delete(
  '/books/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    res.json({ message: 'Buku berhasil dihapus.' });
  }
);

// ======================== ARTICLES (IDEAS) CRUD ========================
router.get('/articles', async (req: AuthRequest, res: Response) => {
  const isAuthorOnly = req.user?.role === 'author';
  const [rows] = await pool.query<RowDataPacket[]>(
    isAuthorOnly
      ? 'SELECT * FROM articles WHERE author_id = ? ORDER BY id DESC'
      : 'SELECT * FROM articles ORDER BY id DESC',
    isAuthorOnly ? [req.user!.id] : []
  );
  res.json(
    rows.map((r) => ({
      ...r,
      featured: Boolean(r.featured),
      body: safeParseJson(r.body_json, []),
    }))
  );
});

router.post('/articles', async (req: AuthRequest, res: Response) => {
  try {
    const a = req.body;
    const slug = a.slug ? slugify(a.slug) : slugify(a.title || `artikel-${Date.now()}`);
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO articles
       (slug, title, category, published_date, read_time, excerpt, pull_quote, body_json, cover_image, author_id, featured, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        a.title,
        a.category || 'Education',
        a.published_date || new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }),
        a.read_time || '5 menit baca',
        a.excerpt || null,
        a.pull_quote || null,
        JSON.stringify(a.body || []),
        a.cover_image || null,
        req.user!.id,
        a.featured ? 1 : 0,
        a.status || 'published',
      ]
    );
    res.status(201).json({ id: result.insertId, slug });
  } catch (err) {
    console.error('[Admin] create article error:', err);
    res.status(500).json({ error: 'Gagal menambahkan artikel.' });
  }
});

router.put('/articles/:id', async (req: AuthRequest, res: Response) => {
  try {
    const a = req.body;
    const slug = a.slug ? slugify(a.slug) : slugify(a.title);
    const params = [
      slug,
      a.title,
      a.category || 'Education',
      a.published_date || '',
      a.read_time || '5 menit baca',
      a.excerpt || null,
      a.pull_quote || null,
      JSON.stringify(a.body || []),
      a.cover_image || null,
      a.featured ? 1 : 0,
      a.status || 'published',
      req.params.id,
    ];
    if (req.user?.role === 'author') {
      await pool.query(
        `UPDATE articles SET slug=?, title=?, category=?, published_date=?, read_time=?,
         excerpt=?, pull_quote=?, body_json=?, cover_image=?, featured=?, status=?
         WHERE id=? AND author_id=?`,
        [...params, req.user.id]
      );
    } else {
      await pool.query(
        `UPDATE articles SET slug=?, title=?, category=?, published_date=?, read_time=?,
         excerpt=?, pull_quote=?, body_json=?, cover_image=?, featured=?, status=?
         WHERE id=?`,
        params
      );
    }
    res.json({ message: 'Artikel berhasil diperbarui.' });
  } catch (err) {
    console.error('[Admin] update article error:', err);
    res.status(500).json({ error: 'Gagal memperbarui artikel.' });
  }
});

router.delete('/articles/:id', async (req: AuthRequest, res: Response) => {
  if (req.user?.role === 'author') {
    await pool.query('DELETE FROM articles WHERE id = ? AND author_id = ?', [
      req.params.id,
      req.user.id,
    ]);
  } else {
    await pool.query('DELETE FROM articles WHERE id = ?', [req.params.id]);
  }
  res.json({ message: 'Artikel berhasil dihapus.' });
});

// ======================== JOURNAL CRUD ========================
router.get(
  '/journal',
  requireRoles('super_admin', 'editor', 'author', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM journal_entries ORDER BY id DESC'
    );
    res.json(
      rows.map((r) => ({
        ...r,
        story: safeParseJson(r.story_json, []),
        gallery: safeParseJson(r.gallery_json, []),
      }))
    );
  }
);

router.post(
  '/journal',
  requireRoles('super_admin', 'editor', 'author', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const j = req.body;
    const slug = j.slug ? slugify(j.slug) : slugify(j.title || `journal-${Date.now()}`);
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO journal_entries
       (slug, title, category, event_date, location, summary, story_json, caption, cover_image, gallery_json, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        j.title,
        j.category || 'Daily Activities',
        j.event_date || '',
        j.location || null,
        j.summary || null,
        JSON.stringify(j.story || []),
        j.caption || null,
        j.cover_image || null,
        JSON.stringify(j.gallery || []),
        j.status || 'published',
      ]
    );
    res.status(201).json({ id: result.insertId, slug });
  }
);

router.put(
  '/journal/:id',
  requireRoles('super_admin', 'editor', 'author', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const j = req.body;
    const slug = j.slug ? slugify(j.slug) : slugify(j.title);
    await pool.query(
      `UPDATE journal_entries SET
        slug=?, title=?, category=?, event_date=?, location=?, summary=?,
        story_json=?, caption=?, cover_image=?, gallery_json=?, status=?
       WHERE id=?`,
      [
        slug,
        j.title,
        j.category || 'Daily Activities',
        j.event_date || '',
        j.location || null,
        j.summary || null,
        JSON.stringify(j.story || []),
        j.caption || null,
        j.cover_image || null,
        JSON.stringify(j.gallery || []),
        j.status || 'published',
        req.params.id,
      ]
    );
    res.json({ message: 'Catatan journal berhasil diperbarui.' });
  }
);

router.delete(
  '/journal/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM journal_entries WHERE id = ?', [req.params.id]);
    res.json({ message: 'Catatan journal berhasil dihapus.' });
  }
);

// ======================== ACADEMY CRUD ========================
router.get(
  '/academy',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM academy_programs ORDER BY sort_order ASC, id DESC'
    );
    res.json(
      rows.map((r) => ({
        ...r,
        outcomes: safeParseJson(r.outcomes_json, []),
        syllabus: safeParseJson(r.syllabus_json, []),
      }))
    );
  }
);

router.post(
  '/academy',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const p = req.body;
    const slug = p.slug ? slugify(p.slug) : slugify(p.title || `program-${Date.now()}`);
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO academy_programs
       (slug, title, short_title, category, format, duration, schedule, level, price, summary, outcomes_json, syllabus_json, instructor_name, cover_image, sort_order, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        p.title,
        p.short_title || p.title,
        p.category || 'Academy',
        p.format || null,
        p.duration || null,
        p.schedule || null,
        p.level || null,
        p.price || null,
        p.summary || null,
        JSON.stringify(p.outcomes || []),
        JSON.stringify(p.syllabus || []),
        p.instructor_name || 'Ade Suhandi',
        p.cover_image || null,
        Number(p.sort_order || 0),
        p.status || 'published',
      ]
    );
    res.status(201).json({ id: result.insertId, slug });
  }
);

router.put(
  '/academy/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const p = req.body;
    const slug = p.slug ? slugify(p.slug) : slugify(p.title);
    await pool.query(
      `UPDATE academy_programs SET
        slug=?, title=?, short_title=?, category=?, format=?, duration=?, schedule=?,
        level=?, price=?, summary=?, outcomes_json=?, syllabus_json=?, instructor_name=?,
        cover_image=?, sort_order=?, status=?
       WHERE id=?`,
      [
        slug,
        p.title,
        p.short_title || p.title,
        p.category || 'Academy',
        p.format || null,
        p.duration || null,
        p.schedule || null,
        p.level || null,
        p.price || null,
        p.summary || null,
        JSON.stringify(p.outcomes || []),
        JSON.stringify(p.syllabus || []),
        p.instructor_name || 'Ade Suhandi',
        p.cover_image || null,
        Number(p.sort_order || 0),
        p.status || 'published',
        req.params.id,
      ]
    );
    res.json({ message: 'Program Academy berhasil diperbarui.' });
  }
);

router.delete(
  '/academy/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM academy_programs WHERE id = ?', [req.params.id]);
    res.json({ message: 'Program Academy berhasil dihapus.' });
  }
);

// ======================== MEDIA CRUD ========================
router.get(
  '/media',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM media_items ORDER BY sort_order ASC, id DESC'
    );
    res.json(rows);
  }
);

router.post(
  '/media',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const m = req.body;
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO media_items
       (title, program, category, published_date, duration, summary, youtube_url, thumbnail_url, sort_order, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        m.title,
        m.program || 'Enjoy the Talk',
        m.category || 'Podcast',
        m.published_date || '',
        m.duration || null,
        m.summary || null,
        m.youtube_url || null,
        m.thumbnail_url || null,
        Number(m.sort_order || 0),
        m.status || 'published',
      ]
    );
    res.status(201).json({ id: result.insertId });
  }
);

router.put(
  '/media/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const m = req.body;
    await pool.query(
      `UPDATE media_items SET
        title=?, program=?, category=?, published_date=?, duration=?, summary=?,
        youtube_url=?, thumbnail_url=?, sort_order=?, status=?
       WHERE id=?`,
      [
        m.title,
        m.program || 'Enjoy the Talk',
        m.category || 'Podcast',
        m.published_date || '',
        m.duration || null,
        m.summary || null,
        m.youtube_url || null,
        m.thumbnail_url || null,
        Number(m.sort_order || 0),
        m.status || 'published',
        req.params.id,
      ]
    );
    res.json({ message: 'Item media berhasil diperbarui.' });
  }
);

router.delete(
  '/media/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM media_items WHERE id = ?', [req.params.id]);
    res.json({ message: 'Item media berhasil dihapus.' });
  }
);

// ======================== PROJECTS CRUD ========================
router.get(
  '/projects',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM projects ORDER BY sort_order ASC, id DESC'
    );
    res.json(
      rows.map((r) => ({
        ...r,
        is_published: Boolean(r.is_published),
        mission: safeParseJson(r.mission_json, []),
        programs: safeParseJson(r.programs_json, []),
        impact: safeParseJson(r.impact_json, []),
        collaborationOpportunities: safeParseJson(r.collaboration_json, []),
      }))
    );
  }
);

router.post(
  '/projects',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const p = req.body;
    const slug = p.slug ? slugify(p.slug) : slugify(p.name || `project-${Date.now()}`);
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO projects
       (slug, name, tagline, focus, status_label, summary, background, vision, mission_json, programs_json, impact_json, collaboration_json, website_url, cover_image, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        p.name,
        p.tagline || null,
        p.focus || 'Ekosistem',
        p.status_label || 'Aktif',
        p.summary || null,
        p.background || null,
        p.vision || null,
        JSON.stringify(p.mission || []),
        JSON.stringify(p.programs || []),
        JSON.stringify(p.impact || []),
        JSON.stringify(p.collaborationOpportunities || []),
        p.website_url || null,
        p.cover_image || null,
        Number(p.sort_order || 0),
        p.is_published === false ? 0 : 1,
      ]
    );
    res.status(201).json({ id: result.insertId, slug });
  }
);

router.put(
  '/projects/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const p = req.body;
    const slug = p.slug ? slugify(p.slug) : slugify(p.name);
    await pool.query(
      `UPDATE projects SET
        slug=?, name=?, tagline=?, focus=?, status_label=?, summary=?, background=?,
        vision=?, mission_json=?, programs_json=?, impact_json=?, collaboration_json=?,
        website_url=?, cover_image=?, sort_order=?, is_published=?
       WHERE id=?`,
      [
        slug,
        p.name,
        p.tagline || null,
        p.focus || 'Ekosistem',
        p.status_label || 'Aktif',
        p.summary || null,
        p.background || null,
        p.vision || null,
        JSON.stringify(p.mission || []),
        JSON.stringify(p.programs || []),
        JSON.stringify(p.impact || []),
        JSON.stringify(p.collaborationOpportunities || []),
        p.website_url || null,
        p.cover_image || null,
        Number(p.sort_order || 0),
        p.is_published === false ? 0 : 1,
        req.params.id,
      ]
    );
    res.json({ message: 'Proyek berhasil diperbarui.' });
  }
);

router.delete(
  '/projects/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM projects WHERE id = ?', [req.params.id]);
    res.json({ message: 'Proyek berhasil dihapus.' });
  }
);

// ======================== SERVICES CRUD ========================
router.get(
  '/services',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM services ORDER BY sort_order ASC, id DESC'
    );
    res.json(
      rows.map((r) => ({
        ...r,
        is_published: Boolean(r.is_published),
        benefits: safeParseJson(r.benefits_json, []),
        workflow: safeParseJson(r.workflow_json, []),
        deliverables: safeParseJson(r.deliverables_json, []),
      }))
    );
  }
);

router.post(
  '/services',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const s = req.body;
    const slug = s.slug ? slugify(s.slug) : slugify(s.title || `service-${Date.now()}`);
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO services
       (slug, title, short_desc, audience, format, description, benefits_json, workflow_json, deliverables_json, sort_order, is_published)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        s.title,
        s.short_desc || null,
        s.audience || null,
        s.format || null,
        s.description || null,
        JSON.stringify(s.benefits || []),
        JSON.stringify(s.workflow || []),
        JSON.stringify(s.deliverables || []),
        Number(s.sort_order || 0),
        s.is_published === false ? 0 : 1,
      ]
    );
    res.status(201).json({ id: result.insertId, slug });
  }
);

router.put(
  '/services/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    const s = req.body;
    const slug = s.slug ? slugify(s.slug) : slugify(s.title);
    await pool.query(
      `UPDATE services SET
        slug=?, title=?, short_desc=?, audience=?, format=?, description=?,
        benefits_json=?, workflow_json=?, deliverables_json=?, sort_order=?, is_published=?
       WHERE id=?`,
      [
        slug,
        s.title,
        s.short_desc || null,
        s.audience || null,
        s.format || null,
        s.description || null,
        JSON.stringify(s.benefits || []),
        JSON.stringify(s.workflow || []),
        JSON.stringify(s.deliverables || []),
        Number(s.sort_order || 0),
        s.is_published === false ? 0 : 1,
        req.params.id,
      ]
    );
    res.json({ message: 'Layanan berhasil diperbarui.' });
  }
);

router.delete(
  '/services/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM services WHERE id = ?', [req.params.id]);
    res.json({ message: 'Layanan berhasil dihapus.' });
  }
);

// ======================== INBOX: MESSAGES, COLLABORATIONS, REGISTRATIONS, SUBSCRIBERS ========================
router.get(
  '/messages',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM messages ORDER BY id DESC'
    );
    res.json(rows);
  }
);

router.patch(
  '/messages/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('UPDATE messages SET status = ? WHERE id = ?', [
      req.body.status || 'read',
      req.params.id,
    ]);
    res.json({ message: 'Status pesan diperbarui.' });
  }
);

router.delete(
  '/messages/:id',
  requireRoles('super_admin', 'editor'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM messages WHERE id = ?', [req.params.id]);
    res.json({ message: 'Pesan dihapus.' });
  }
);

router.get(
  '/collaborations',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM collaborations ORDER BY id DESC'
    );
    res.json(rows);
  }
);

router.patch(
  '/collaborations/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query(
      'UPDATE collaborations SET status = ?, admin_notes = ? WHERE id = ?',
      [req.body.status || 'reviewed', req.body.admin_notes || null, req.params.id]
    );
    res.json({ message: 'Status kolaborasi diperbarui.' });
  }
);

router.delete(
  '/collaborations/:id',
  requireRoles('super_admin', 'editor'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM collaborations WHERE id = ?', [req.params.id]);
    res.json({ message: 'Data kolaborasi dihapus.' });
  }
);

router.get(
  '/academy-registrations',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM academy_registrations ORDER BY id DESC'
    );
    res.json(rows);
  }
);

router.patch(
  '/academy-registrations/:id',
  requireRoles('super_admin', 'editor', 'content_admin'),
  async (req: AuthRequest, res: Response) => {
    await pool.query(
      'UPDATE academy_registrations SET status = ? WHERE id = ?',
      [req.body.status || 'contacted', req.params.id]
    );
    res.json({ message: 'Status pendaftaran diperbarui.' });
  }
);

router.get(
  '/subscribers',
  requireRoles('super_admin', 'editor'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM subscribers ORDER BY id DESC'
    );
    res.json(rows);
  }
);

router.delete(
  '/subscribers/:id',
  requireRoles('super_admin', 'editor'),
  async (req: AuthRequest, res: Response) => {
    await pool.query('DELETE FROM subscribers WHERE id = ?', [req.params.id]);
    res.json({ message: 'Subscriber dihapus.' });
  }
);

// ======================== USERS & 4-ROLE MANAGEMENT (SUPER ADMIN ONLY) ========================
router.get(
  '/users',
  requireRoles('super_admin'),
  async (_req: AuthRequest, res: Response) => {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, name, email, role, is_active, created_at FROM users ORDER BY id ASC'
    );
    res.json(rows.map((r) => ({ ...r, is_active: Boolean(r.is_active) })));
  }
);

router.post(
  '/users',
  requireRoles('super_admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { name, email, password, role } = req.body as {
        name?: string;
        email?: string;
        password?: string;
        role?: UserRole;
      };
      if (!name || !email || !password || password.length < 6) {
        res.status(400).json({ error: 'Nama, email, dan password (min 6 karakter) wajib diisi.' });
        return;
      }
      const hash = await bcrypt.hash(password, 10);
      const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
        [name, email.trim().toLowerCase(), hash, role || 'editor']
      );
      res.status(201).json({ id: result.insertId, message: 'Pengguna berhasil dibuat.' });
    } catch (err) {
      console.error('[Admin] create user error:', err);
      res.status(500).json({ error: 'Gagal membuat pengguna (email mungkin sudah terdaftar).' });
    }
  }
);

router.put(
  '/users/:id',
  requireRoles('super_admin'),
  async (req: AuthRequest, res: Response) => {
    const { name, role, is_active, password } = req.body;
    if (password && String(password).length >= 6) {
      const hash = await bcrypt.hash(String(password), 10);
      await pool.query(
        'UPDATE users SET name=?, role=?, is_active=?, password_hash=? WHERE id=?',
        [name, role, is_active ? 1 : 0, hash, req.params.id]
      );
    } else {
      await pool.query(
        'UPDATE users SET name=?, role=?, is_active=? WHERE id=?',
        [name, role, is_active ? 1 : 0, req.params.id]
      );
    }
    res.json({ message: 'Pengguna berhasil diperbarui.' });
  }
);

router.delete(
  '/users/:id',
  requireRoles('super_admin'),
  async (req: AuthRequest, res: Response) => {
    if (Number(req.params.id) === req.user?.id) {
      res.status(400).json({ error: 'Tidak dapat menghapus akun Anda sendiri.' });
      return;
    }
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'Pengguna dihapus.' });
  }
);

export default router;
