import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { RowDataPacket } from 'mysql2';
import { pool } from '../config/db';
import {
  requireAuth,
  signToken,
  AuthRequest,
  UserRole,
} from '../middleware/auth';

const router = Router();

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };
    if (!email || !password) {
      res.status(400).json({ error: 'Email dan kata sandi wajib diisi.' });
      return;
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, name, email, password_hash, role, is_active FROM users WHERE email = ? LIMIT 1',
      [email.trim().toLowerCase()]
    );

    const user = rows[0];
    if (!user || !user.is_active) {
      res.status(401).json({ error: 'Email atau kata sandi tidak valid.' });
      return;
    }

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      res.status(401).json({ error: 'Email atau kata sandi tidak valid.' });
      return;
    }

    const payload = {
      id: Number(user.id),
      name: String(user.name),
      email: String(user.email),
      role: user.role as UserRole,
    };

    const token = signToken(payload);
    res.json({ token, user: payload });
  } catch (err) {
    console.error('[Auth] Login error:', err);
    res.status(500).json({ error: 'Terjadi kesalahan saat proses login.' });
  }
});

// GET /api/auth/me
router.get('/me', requireAuth, (req: AuthRequest, res: Response) => {
  res.json({ user: req.user });
});

// PUT /api/auth/password
router.put('/password', requireAuth, async (req: AuthRequest, res: Response) => {
  try {
    const { currentPassword, newPassword } = req.body as {
      currentPassword?: string;
      newPassword?: string;
    };
    if (!currentPassword || !newPassword || newPassword.length < 6) {
      res.status(400).json({
        error: 'Kata sandi baru minimal 6 karakter dan kata sandi lama wajib diisi.',
      });
      return;
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT password_hash FROM users WHERE id = ? LIMIT 1',
      [req.user!.id]
    );
    if (!rows[0]) {
      res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
      return;
    }

    const valid = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!valid) {
      res.status(400).json({ error: 'Kata sandi lama tidak sesuai.' });
      return;
    }

    const newHash = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [
      newHash,
      req.user!.id,
    ]);
    res.json({ message: 'Kata sandi berhasil diperbarui.' });
  } catch (err) {
    console.error('[Auth] Change password error:', err);
    res.status(500).json({ error: 'Gagal memperbarui kata sandi.' });
  }
});

export default router;
