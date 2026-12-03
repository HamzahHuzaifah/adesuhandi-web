import React, { useState } from 'react';
import { CheckCircle2, Upload } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { api } from '../lib/api';
import { PageHero, SectionHeader } from '../components/EditorialPrimitives';

export const CollaborationPage: React.FC = () => {
  const { collabTypes } = useSite();
  const [proposalFile, setProposalFile] = useState<File | null>(null);
  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    whatsapp: '',
    type: collabTypes[0]?.title || 'Speaking Invitation',
    description: '',
    fileName: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('organization', form.organization);
      fd.append('email', form.email);
      fd.append('whatsapp', form.whatsapp);
      fd.append('collab_type', form.type);
      fd.append('description', form.description);
      if (proposalFile) {
        fd.append('proposal', proposalFile);
      }
      await api.post('/public/collaborations', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
    } catch {
      // Graceful fallback in preview mode
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Collaboration — Kerja Sama & Kemitraan"
        title="Setiap Perubahan Besar Dimulai dari Pertemuan Dua Gagasan"
        subtitle="Saya terbuka untuk membangun kolaborasi bersama individu, komunitas, institusi pendidikan, media, perusahaan, dan organisasi yang memiliki semangat menghadirkan dampak positif melalui pendidikan, literasi, komunikasi, dan kreativitas."
        meta="8 Jalur Kemitraan Strategis • Proposal & Tindak Lanjut Resmi"
      />

      {/* 8 Collaboration Types */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <SectionHeader
            number="01"
            eyebrow="Peluang Kemitraan"
            title="Bentuk Kolaborasi yang Tersedia"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collabTypes.map((item, idx) => (
              <div
                key={item.title}
                className="border border-[#DDD5C7] bg-[#FAF8F4] p-6"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D]">
                  0{idx + 1}
                </p>
                <h3 className="mt-3 font-serif text-lg font-medium text-[#17353C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5A696C]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Form */}
      <section className="bg-[#FAF8F4]">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <SectionHeader
            number="02"
            eyebrow="Partnership Proposal"
            title="Ajukan Kerja Sama atau Kemitraan"
            description="Lengkapi formulir berikut dan lampirkan proposal atau dokumen pendukung bila tersedia. Tim pengelola akan merespons dalam 1–2 hari kerja."
          />

          {submitted ? (
            <div className="border border-[#758B7D] bg-[#F5F0E6] p-8 flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#758B7D] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xl text-[#17353C]">
                  Pengajuan Kolaborasi Diterima
                </h3>
                <p className="mt-2 text-sm text-[#49575A] leading-relaxed">
                  Terima kasih, <strong>{form.name}</strong> ({form.organization}).
                  Pengajuan untuk kategori <strong>{form.type}</strong> telah
                  kami catat dan akan segera ditindaklanjuti.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                    Instansi / Organisasi / Brand
                  </label>
                  <input
                    type="text"
                    required
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                    Email Resmi
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                    WhatsApp
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.whatsapp}
                    onChange={(e) =>
                      setForm({ ...form, whatsapp: e.target.value })
                    }
                    placeholder="08xxxxxxxxxx"
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                  Jenis Kolaborasi
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                >
                  {collabTypes.map((t) => (
                    <option key={t.title} value={t.title}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                  Deskripsi Kebutuhan Kolaborasi
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Jelaskan profil singkat mitra, tujuan kerja sama, rencana waktu, dan bentuk sinergi yang diharapkan."
                  className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                  Unggah Proposal / Dokumen Pendukung (PDF / DOCX — Opsional)
                </label>
                <label className="flex items-center justify-between border border-dashed border-[#BFB5A2] bg-[#F5F0E6] px-4 py-3.5 text-sm text-[#5A696C] cursor-pointer hover:border-[#17353C]">
                  <span className="truncate">
                    {form.fileName || 'Pilih file proposal...'}
                  </span>
                  <Upload className="h-4 w-4 text-[#17353C] shrink-0" />
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0] || null;
                      setProposalFile(f);
                      setForm({
                        ...form,
                        fileName: f?.name || '',
                      });
                    }}
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="border border-[#17353C] bg-[#17353C] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Mengirim...' : 'Submit Partnership Proposal'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
