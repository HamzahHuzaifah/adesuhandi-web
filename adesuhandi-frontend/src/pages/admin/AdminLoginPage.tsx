import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { api, TOKEN_KEY, USER_KEY } from '../../lib/api';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@adesuhandi.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      navigate('/admin/dashboard', { replace: true });
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: string } } })?.response?.data
          ?.error || 'Gagal login. Pastikan backend & MySQL sudah berjalan.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="paper-grain min-h-screen bg-[#17353C] flex flex-col justify-center px-6 py-12">
      <div className="mx-auto w-full max-w-md bg-[#FAF8F4] border border-[#DDD5C7] p-8 md:p-10 relative z-10">
        <div className="flex items-center justify-between border-b border-[#E6DFD2] pb-5 mb-7">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-[0.05em] text-[#17353C]">
              ADE SUHANDI<span className="text-[#C5A46D]">.</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#758B7D] mt-1">
              Editorial CMS &amp; Admin Panel
            </p>
          </div>
          <div className="h-10 w-10 border border-[#C5A46D] flex items-center justify-center text-[#17353C]">
            <Lock className="h-4 w-4" />
          </div>
        </div>

        {error && (
          <div className="mb-5 border border-[#8C3B3B] bg-[#FBF2F2] px-4 py-3 text-xs text-[#7A2A2A]">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
              Email Pengelola
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
              Kata Sandi
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi..."
              className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-[#17353C] bg-[#17353C] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div className="mt-7 pt-5 border-t border-[#E6DFD2] flex items-center justify-between text-xs text-[#5A696C]">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[#17353C] hover:text-[#758B7D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Website</span>
          </Link>
          <span className="text-[11px] text-[#758B7D]">4-Role RBAC</span>
        </div>
      </div>
    </div>
  );
};
