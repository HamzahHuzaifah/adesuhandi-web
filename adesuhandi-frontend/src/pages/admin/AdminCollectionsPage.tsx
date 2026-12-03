import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, Upload, Save } from 'lucide-react';
import { api, uploadAdminImage } from '../../lib/api';
import { useSite } from '../../context/SiteContext';

type FieldType = 'text' | 'textarea' | 'lines' | 'image' | 'select' | 'checkbox';

interface FieldSpec {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  required?: boolean;
}

interface CollectionConfig {
  title: string;
  endpoint: string;
  displayKey: string;
  subtitleKey: string;
  fields: FieldSpec[];
}

const CONFIGS: Record<string, CollectionConfig> = {
  books: {
    title: 'Katalog Buku (Books)',
    endpoint: '/admin/books',
    displayKey: 'title',
    subtitleKey: 'category',
    fields: [
      { key: 'title', label: 'Judul Buku', type: 'text', required: true },
      { key: 'subtitle', label: 'Subjudul', type: 'text' },
      { key: 'slug', label: 'Slug URL (otomatis jika kosong)', type: 'text' },
      { key: 'category', label: 'Kategori', type: 'text' },
      { key: 'year', label: 'Tahun Terbit', type: 'text' },
      { key: 'publisher', label: 'Penerbit', type: 'text' },
      { key: 'isbn', label: 'ISBN', type: 'text' },
      { key: 'format', label: 'Format', type: 'text' },
      { key: 'price', label: 'Harga', type: 'text' },
      { key: 'cover_image', label: 'Foto Cover Depan', type: 'image' },
      { key: 'cover_tone', label: 'Warna Fallback Cover', type: 'select', options: ['teal', 'ivory', 'sage', 'charcoal', 'burgundy'] },
      { key: 'featured', label: 'Tampilkan di Featured Home', type: 'checkbox' },
      { key: 'synopsis', label: 'Sinopsis (1 baris = 1 paragraf)', type: 'lines' },
      { key: 'excerpts', label: 'Kutipan / Inside the Book (1 baris = 1 kutipan)', type: 'lines' },
      { key: 'toc', label: 'Daftar Isi Ringkas (1 baris = 1 bab)', type: 'lines' },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    ],
  },
  articles: {
    title: 'Artikel & Opini (Ideas)',
    endpoint: '/admin/articles',
    displayKey: 'title',
    subtitleKey: 'category',
    fields: [
      { key: 'title', label: 'Judul Artikel', type: 'text', required: true },
      { key: 'slug', label: 'Slug URL', type: 'text' },
      { key: 'category', label: 'Kategori', type: 'select', options: ['Education', 'Communication', 'Literacy', 'Self Development', 'Social Reflection', 'Spiritual Reflection'] },
      { key: 'published_date', label: 'Tanggal Publikasi', type: 'text' },
      { key: 'read_time', label: 'Estimasi Waktu Baca', type: 'text' },
      { key: 'cover_image', label: 'Foto Artikel (Opsional)', type: 'image' },
      { key: 'excerpt', label: 'Ringkasan / Excerpt', type: 'textarea' },
      { key: 'pull_quote', label: 'Kutipan Utama (Pull Quote)', type: 'textarea' },
      { key: 'body', label: 'Isi Artikel (1 baris = 1 paragraf)', type: 'lines' },
      { key: 'featured', label: 'Artikel Unggulan', type: 'checkbox' },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    ],
  },
  journal: {
    title: 'Catatan Perjalanan (Journal)',
    endpoint: '/admin/journal',
    displayKey: 'title',
    subtitleKey: 'event_date',
    fields: [
      { key: 'title', label: 'Judul Catatan', type: 'text', required: true },
      { key: 'slug', label: 'Slug URL', type: 'text' },
      { key: 'category', label: 'Kategori Aktivitas', type: 'text' },
      { key: 'event_date', label: 'Tanggal Kegiatan', type: 'text' },
      { key: 'location', label: 'Lokasi', type: 'text' },
      { key: 'cover_image', label: 'Foto Dokumentasi', type: 'image' },
      { key: 'caption', label: 'Caption Foto', type: 'text' },
      { key: 'summary', label: 'Ringkasan Singkat', type: 'textarea' },
      { key: 'story', label: 'Cerita Lengkap (1 baris = 1 paragraf)', type: 'lines' },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    ],
  },
  academy: {
    title: 'Program Academy',
    endpoint: '/admin/academy',
    displayKey: 'title',
    subtitleKey: 'format',
    fields: [
      { key: 'title', label: 'Nama Program', type: 'text', required: true },
      { key: 'short_title', label: 'Nama Pendek (untuk Kartu)', type: 'text' },
      { key: 'slug', label: 'Slug URL', type: 'text' },
      { key: 'category', label: 'Bidang Program', type: 'text' },
      { key: 'format', label: 'Format Kelas', type: 'text' },
      { key: 'duration', label: 'Durasi', type: 'text' },
      { key: 'schedule', label: 'Jadwal', type: 'text' },
      { key: 'level', label: 'Sasaran Peserta', type: 'text' },
      { key: 'summary', label: 'Deskripsi Program', type: 'textarea' },
      { key: 'outcomes', label: 'Hasil yang Diperoleh (1 baris = 1 poin)', type: 'lines' },
      { key: 'syllabus', label: 'Silabus (1 baris = 1 modul)', type: 'lines' },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    ],
  },
  media: {
    title: 'Media, Podcast & Video',
    endpoint: '/admin/media',
    displayKey: 'title',
    subtitleKey: 'program',
    fields: [
      { key: 'title', label: 'Judul Episode / Video', type: 'text', required: true },
      { key: 'program', label: 'Nama Program (mis. Enjoy the Talk)', type: 'text' },
      { key: 'category', label: 'Kategori', type: 'select', options: ['Podcast', 'Video Inspirasi', 'Interview', 'Broadcasting', 'Dokumentasi', 'Behind the Book'] },
      { key: 'published_date', label: 'Tanggal', type: 'text' },
      { key: 'duration', label: 'Durasi (mis. 35:10)', type: 'text' },
      { key: 'youtube_url', label: 'Link YouTube / Embed', type: 'text' },
      { key: 'thumbnail_url', label: 'Thumbnail Custom (Opsional)', type: 'image' },
      { key: 'summary', label: 'Deskripsi Singkat', type: 'textarea' },
      { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
    ],
  },
  projects: {
    title: 'Proyek & Ekosistem (Projects)',
    endpoint: '/admin/projects',
    displayKey: 'name',
    subtitleKey: 'focus',
    fields: [
      { key: 'name', label: 'Nama Inisiatif / Proyek', type: 'text', required: true },
      { key: 'slug', label: 'Slug URL', type: 'text' },
      { key: 'tagline', label: 'Tagline', type: 'text' },
      { key: 'focus', label: 'Fokus Bidang', type: 'text' },
      { key: 'status_label', label: 'Status Label (mis. Aktif)', type: 'text' },
      { key: 'cover_image', label: 'Foto / Logo Proyek', type: 'image' },
      { key: 'website_url', label: 'Tautan Website Resmi', type: 'text' },
      { key: 'summary', label: 'Ringkasan', type: 'textarea' },
      { key: 'background', label: 'Latar Belakang', type: 'textarea' },
      { key: 'vision', label: 'Visi', type: 'textarea' },
      { key: 'mission', label: 'Misi (1 baris = 1 poin)', type: 'lines' },
      { key: 'programs', label: 'Program Utama (1 baris = 1 item)', type: 'lines' },
      { key: 'impact', label: 'Capaian / Dampak (1 baris = 1 item)', type: 'lines' },
      { key: 'collaborationOpportunities', label: 'Peluang Kerja Sama (1 baris = 1 item)', type: 'lines' },
      { key: 'is_published', label: 'Publikasikan', type: 'checkbox' },
    ],
  },
  services: {
    title: 'Layanan Profesional (Services)',
    endpoint: '/admin/services',
    displayKey: 'title',
    subtitleKey: 'format',
    fields: [
      { key: 'title', label: 'Nama Layanan', type: 'text', required: true },
      { key: 'slug', label: 'Slug URL', type: 'text' },
      { key: 'short_desc', label: 'Deskripsi Singkat', type: 'textarea' },
      { key: 'audience', label: 'Sasaran Pengguna', type: 'text' },
      { key: 'format', label: 'Bentuk Layanan', type: 'text' },
      { key: 'description', label: 'Penjelasan Lengkap', type: 'textarea' },
      { key: 'benefits', label: 'Manfaat (1 baris = 1 poin)', type: 'lines' },
      { key: 'workflow', label: 'Alur Kerja (1 baris = 1 tahap)', type: 'lines' },
      { key: 'deliverables', label: 'Hasil yang Diperoleh (1 baris = 1 item)', type: 'lines' },
      { key: 'is_published', label: 'Publikasikan', type: 'checkbox' },
    ],
  },
};

export const AdminCollectionsPage: React.FC = () => {
  const { type = 'books' } = useParams<{ type: string }>();
  const config = CONFIGS[type] || CONFIGS.books;
  const { refreshSite } = useSite();

  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    const { data } = await api.get(config.endpoint);
    setItems(Array.isArray(data) ? data : []);
  };

  useEffect(() => {
    setEditing(null);
    loadItems().catch(() => setItems([]));
  }, [type]);

  const openNew = () => {
    const blank: Record<string, unknown> = { status: 'published', is_published: true };
    for (const f of config.fields) {
      if (f.type === 'lines') blank[f.key] = [];
      else if (f.type === 'checkbox') blank[f.key] = f.key === 'is_published';
      else if (f.type === 'select' && f.options) blank[f.key] = f.options[0];
      else blank[f.key] = '';
    }
    setEditing(blank);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await api.put(`${config.endpoint}/${editing.id}`, editing);
      } else {
        await api.post(config.endpoint, editing);
      }
      setEditing(null);
      await loadItems();
      await refreshSite();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: unknown) => {
    if (!window.confirm('Yakin ingin menghapus item ini?')) return;
    await api.delete(`${config.endpoint}/${id}`);
    await loadItems();
    await refreshSite();
  };

  return (
    <div>
      <div className="border-b border-[#DDD5C7] pb-6 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#758B7D]">
            CMS Manager
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#17353C]">
            {config.title}
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Tambah Baru</span>
        </button>
      </div>

      {/* Form Modal / Panel */}
      {editing && (
        <form
          onSubmit={handleSave}
          className="mb-10 border border-[#17353C] bg-[#FAF8F4] p-6 md:p-8 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-[#E6DFD2] pb-4">
            <h2 className="font-serif text-xl text-[#17353C]">
              {editing.id ? 'Edit Item' : 'Tambah Item Baru'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-[#5A696C] hover:text-[#17353C] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {config.fields.map((field) => {
              const value = editing[field.key];
              const isFull = field.type === 'textarea' || field.type === 'lines' || field.type === 'image';

              return (
                <div key={field.key} className={isFull ? 'md:col-span-2' : ''}>
                  {field.type === 'checkbox' ? (
                    <label className="inline-flex items-center gap-2.5 text-sm text-[#17353C] cursor-pointer pt-2">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) =>
                          setEditing({ ...editing, [field.key]: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#17353C]"
                      />
                      <span>{field.label}</span>
                    </label>
                  ) : (
                    <>
                      <label className="block text-xs font-medium uppercase tracking-[0.14em] text-[#49575A] mb-1.5">
                        {field.label}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          value={String(value ?? '')}
                          onChange={(e) =>
                            setEditing({ ...editing, [field.key]: e.target.value })
                          }
                          className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                        >
                          {field.options?.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      ) : field.type === 'textarea' ? (
                        <textarea
                          rows={3}
                          value={String(value ?? '')}
                          onChange={(e) =>
                            setEditing({ ...editing, [field.key]: e.target.value })
                          }
                          className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                        />
                      ) : field.type === 'lines' ? (
                        <textarea
                          rows={4}
                          value={Array.isArray(value) ? value.join('\n') : ''}
                          onChange={(e) =>
                            setEditing({
                              ...editing,
                              [field.key]: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            })
                          }
                          className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                        />
                      ) : field.type === 'image' ? (
                        <div className="flex flex-col sm:flex-row gap-3">
                          <input
                            type="text"
                            value={String(value ?? '')}
                            onChange={(e) =>
                              setEditing({ ...editing, [field.key]: e.target.value })
                            }
                            placeholder="/uploads/images/..."
                            className="flex-1 border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                          />
                          <label className="inline-flex items-center justify-center gap-2 border border-[#17353C] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#17353C] cursor-pointer hover:bg-[#17353C] hover:text-[#F5F0E6]">
                            <Upload className="h-3.5 w-3.5" />
                            <span>Upload</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0];
                                if (!f) return;
                                const url = await uploadAdminImage(f);
                                setEditing((prev) =>
                                  prev ? { ...prev, [field.key]: url } : prev
                                );
                              }}
                            />
                          </label>
                        </div>
                      ) : (
                        <input
                          type="text"
                          required={field.required}
                          value={String(value ?? '')}
                          onChange={(e) =>
                            setEditing({ ...editing, [field.key]: e.target.value })
                          }
                          className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-3.5 py-2.5 text-sm text-[#1C2628]"
                        />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E6DFD2] flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="border border-[#CFC6B4] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#49575A] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? 'Menyimpan...' : 'Simpan'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Items Table */}
      <div className="border border-[#DDD5C7] bg-[#FAF8F4] overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#DDD5C7] bg-[#F0EAE0] text-[11px] uppercase tracking-[0.16em] text-[#5A696C]">
              <th className="px-5 py-3.5">Judul / Nama</th>
              <th className="px-5 py-3.5">Kategori / Info</th>
              <th className="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E0D3] text-sm">
            {items.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-5 py-10 text-center text-[#5A696C]">
                  Belum ada data di modul ini. Klik &ldquo;Tambah Baru&rdquo; untuk memulai.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr key={String(item.id)} className="hover:bg-[#F5F0E6]">
                  <td className="px-5 py-4 font-medium text-[#17353C]">
                    {String(item[config.displayKey] || '-')}
                  </td>
                  <td className="px-5 py-4 text-xs text-[#5A696C]">
                    {String(item[config.subtitleKey] || '-')}
                  </td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="inline-flex items-center gap-1 border border-[#D5CCB9] px-3 py-1.5 text-xs text-[#17353C] hover:border-[#17353C] mr-2 cursor-pointer"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center gap-1 border border-[#D5CCB9] px-3 py-1.5 text-xs text-[#7A2A2A] hover:border-[#7A2A2A] cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Hapus</span>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
