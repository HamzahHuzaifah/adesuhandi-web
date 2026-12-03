import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../../lib/api';

interface DashboardCounts {
  books: number;
  articles: number;
  journal_entries: number;
  academy_programs: number;
  media_items: number;
  projects: number;
  services: number;
  subscribers: number;
  unread_messages: number;
  new_collaborations: number;
  new_registrations: number;
}

export const AdminDashboardPage: React.FC = () => {
  const [counts, setCounts] = useState<DashboardCounts | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((res) => setCounts(res.data.counts))
      .catch(() =>
        setError(
          'Tidak dapat terhubung ke API backend. Pastikan adesuhandi-backend dan MySQL aktif.'
        )
      );
  }, []);

  const cards = [
    { label: 'Katalog Buku', value: counts?.books ?? 0, to: '/admin/collections/books' },
    { label: 'Artikel Ideas', value: counts?.articles ?? 0, to: '/admin/collections/articles' },
    { label: 'Catatan Journal', value: counts?.journal_entries ?? 0, to: '/admin/collections/journal' },
    { label: 'Program Academy', value: counts?.academy_programs ?? 0, to: '/admin/collections/academy' },
    { label: 'Konten Media', value: counts?.media_items ?? 0, to: '/admin/collections/media' },
    { label: 'Proyek Ekosistem', value: counts?.projects ?? 0, to: '/admin/collections/projects' },
    { label: 'Layanan Profesional', value: counts?.services ?? 0, to: '/admin/collections/services' },
    { label: 'Subscriber Newsletter', value: counts?.subscribers ?? 0, to: '/admin/inbox/messages' },
  ];

  return (
    <div>
      <div className="border-b border-[#DDD5C7] pb-6 mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
          Admin Dashboard
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#17353C]">
          Ringkasan Ekosistem ADESUHANDI.COM
        </h1>
      </div>

      {error && (
        <div className="mb-6 border border-[#C5A46D] bg-[#FAF8F4] p-4 text-sm text-[#5A4B32]">
          {error}
        </div>
      )}

      {/* Priority Inbox Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        <Link
          to="/admin/inbox/messages"
          className="border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-6 hover:bg-[#0F252A] transition-colors"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A46D]">
            Pesan Belum Dibaca
          </p>
          <p className="mt-3 font-serif text-4xl">
            {counts?.unread_messages ?? 0}
          </p>
        </Link>
        <Link
          to="/admin/inbox/collaborations"
          className="border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-6 hover:bg-[#0F252A] transition-colors"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A46D]">
            Pengajuan Kolaborasi Baru
          </p>
          <p className="mt-3 font-serif text-4xl">
            {counts?.new_collaborations ?? 0}
          </p>
        </Link>
        <Link
          to="/admin/inbox/messages"
          className="border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-6 hover:bg-[#0F252A] transition-colors"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C5A46D]">
            Pendaftar Academy Baru
          </p>
          <p className="mt-3 font-serif text-4xl">
            {counts?.new_registrations ?? 0}
          </p>
        </Link>
      </div>

      {/* Content Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => (
          <Link
            key={c.label}
            to={c.to}
            className="border border-[#DDD5C7] bg-[#FAF8F4] p-6 flex flex-col justify-between hover:border-[#17353C] transition-colors"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-[#758B7D]">
              {c.label}
            </p>
            <div className="mt-4 flex items-end justify-between">
              <span className="font-serif text-3xl text-[#17353C]">
                {c.value}
              </span>
              <ArrowRight className="h-4 w-4 text-[#758B7D]" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Editorial Actions */}
      <div className="mt-10 border border-[#DDD5C7] bg-[#FAF8F4] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-serif text-lg text-[#17353C]">
            Kelola Teks Beranda, Foto Profil, &amp; Pengaturan Global
          </p>
          <p className="text-xs text-[#5A696C] mt-1">
            Ubah headline Hero, foto Ade Suhandi, riwayat About, nomor WhatsApp, dan tautan media sosial tanpa menyentuh kode.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/pages"
            className="border border-[#17353C] bg-[#17353C] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#0F252A]"
          >
            Edit Halaman
          </Link>
          <Link
            to="/admin/settings"
            className="border border-[#17353C] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6]"
          >
            Settings
          </Link>
        </div>
      </div>
    </div>
  );
};
