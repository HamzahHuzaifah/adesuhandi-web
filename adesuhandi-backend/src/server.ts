import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import dotenv from 'dotenv';
import { RowDataPacket } from 'mysql2';
import { pool, testDbConnection } from './config/db';
import { runInitialSeedIfNeeded } from './seed/initSeed';
import authRoutes from './routes/authRoutes';
import publicRoutes from './routes/publicRoutes';
import adminRoutes from './routes/adminRoutes';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);
const SITE_URL = (process.env.SITE_URL || 'https://adesuhandi.com').replace(/\/$/, '');

// Wajib di balik reverse proxy cPanel / CloudLinux
app.set('trust proxy', 1);

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

// Health check
app.get('/api/health', async (_req: Request, res: Response) => {
  const dbOk = await testDbConnection();
  res.json({
    status: 'ok',
    service: 'adesuhandi-backend',
    database: dbOk ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

// Uploaded media & proposals
const uploadsDir = path.resolve(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsDir));

// SEO: robots.txt
app.get('/robots.txt', (_req: Request, res: Response) => {
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
  );
});

// SEO: Dynamic XML Sitemap
app.get('/sitemap.xml', async (_req: Request, res: Response) => {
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

  const dynamicPaths: string[] = [];
  try {
    const [books] = await pool.query<RowDataPacket[]>(
      `SELECT slug FROM books WHERE status = 'published'`
    );
    books.forEach((b) => dynamicPaths.push(`/books/${b.slug}`));

    const [articles] = await pool.query<RowDataPacket[]>(
      `SELECT slug FROM articles WHERE status = 'published'`
    );
    articles.forEach((a) => dynamicPaths.push(`/ideas/${a.slug}`));

    const [projects] = await pool.query<RowDataPacket[]>(
      `SELECT slug FROM projects WHERE is_published = 1`
    );
    projects.forEach((p) => dynamicPaths.push(`/projects/${p.slug}`));

    const [services] = await pool.query<RowDataPacket[]>(
      `SELECT slug FROM services WHERE is_published = 1`
    );
    services.forEach((s) => dynamicPaths.push(`/services/${s.slug}`));
  } catch {
    // Fallback to static paths if DB unavailable
  }

  const urls = [...staticPaths, ...dynamicPaths]
    .map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`)
    .join('\n');

  res.type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
  );
});

// Pola A (Single-Domain cPanel): Sajikan static React SPA dari folder /public
const publicDir = path.resolve(__dirname, '../public');
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));
}

// Fallback SPA aman untuk Express 5 (wajib middleware, BUKAN app.get('*'))
app.use((req: Request, res: Response, next: NextFunction) => {
  if (
    req.method === 'GET' &&
    !req.path.startsWith('/api') &&
    !req.path.startsWith('/uploads')
  ) {
    const indexPath = path.join(publicDir, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
      return;
    }
  }
  next();
});

// Error handler (termasuk error Multer upload)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Server Error]', err.message);
  res.status(400).json({ error: err.message || 'Terjadi kesalahan pada server.' });
});

async function start() {
  const dbOk = await testDbConnection();
  if (dbOk) {
    await runInitialSeedIfNeeded();
  }
  app.listen(PORT, () => {
    console.log(`[ADESUHANDI.COM] Backend running on port ${PORT}`);
  });
}

start();
