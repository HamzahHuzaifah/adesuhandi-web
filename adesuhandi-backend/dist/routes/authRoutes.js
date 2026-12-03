"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            res.status(400).json({ error: 'Email dan kata sandi wajib diisi.' });
            return;
        }
        const [rows] = await db_1.pool.query('SELECT id, name, email, password_hash, role, is_active FROM users WHERE email = ? LIMIT 1', [email.trim().toLowerCase()]);
        const user = rows[0];
        if (!user || !user.is_active) {
            res.status(401).json({ error: 'Email atau kata sandi tidak valid.' });
            return;
        }
        const ok = await bcryptjs_1.default.compare(password, user.password_hash);
        if (!ok) {
            res.status(401).json({ error: 'Email atau kata sandi tidak valid.' });
            return;
        }
        const payload = {
            id: Number(user.id),
            name: String(user.name),
            email: String(user.email),
            role: user.role,
        };
        const token = (0, auth_1.signToken)(payload);
        res.json({ token, user: payload });
    }
    catch (err) {
        console.error('[Auth] Login error:', err);
        res.status(500).json({ error: 'Terjadi kesalahan saat proses login.' });
    }
});
// GET /api/auth/me
router.get('/me', auth_1.requireAuth, (req, res) => {
    res.json({ user: req.user });
});
// PUT /api/auth/password
router.put('/password', auth_1.requireAuth, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword || newPassword.length < 6) {
            res.status(400).json({
                error: 'Kata sandi baru minimal 6 karakter dan kata sandi lama wajib diisi.',
            });
            return;
        }
        const [rows] = await db_1.pool.query('SELECT password_hash FROM users WHERE id = ? LIMIT 1', [req.user.id]);
        if (!rows[0]) {
            res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
            return;
        }
        const valid = await bcryptjs_1.default.compare(currentPassword, rows[0].password_hash);
        if (!valid) {
            res.status(400).json({ error: 'Kata sandi lama tidak sesuai.' });
            return;
        }
        const newHash = await bcryptjs_1.default.hash(newPassword, 10);
        await db_1.pool.query('UPDATE users SET password_hash = ? WHERE id = ?', [
            newHash,
            req.user.id,
        ]);
        res.json({ message: 'Kata sandi berhasil diperbarui.' });
    }
    catch (err) {
        console.error('[Auth] Change password error:', err);
        res.status(500).json({ error: 'Gagal memperbarui kata sandi.' });
    }
});
exports.default = router;
