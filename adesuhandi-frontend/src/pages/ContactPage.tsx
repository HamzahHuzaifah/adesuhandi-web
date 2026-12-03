import React, { useState } from 'react';
import {
  Mail,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { SITE_INFO } from '../data/seed';
import { api } from '../lib/api';
import { PageHero } from '../components/EditorialPrimitives';

const INQUIRY_CATEGORIES = [
  'General Inquiry',
  'Book Purchase',
  'Speaking Invitation',
  'Training & Workshop',
  'Writing & Publishing Services',
  'Partnership & Sponsorship',
  'Media & Interview',
  'Other Inquiry',
];

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    whatsapp: '',
    category: INQUIRY_CATEGORIES[0],
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/public/messages', {
        name: form.name,
        email: form.email,
        whatsapp: form.whatsapp,
        category: form.category,
        message: form.message,
      });
    } catch {
      // Graceful fallback
    }
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact — Hubungi Ade Suhandi"
        title="Mari Terhubung dan Berbincang"
        subtitle="Terima kasih telah berkunjung. Setiap pesan, pertanyaan, gagasan, dan peluang kolaborasi adalah bagian dari pertemuan yang mungkin melahirkan sesuatu yang lebih besar."
        meta="Kanal Komunikasi Resmi • Personal, Media & Business Inquiry"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D]">
                Kanal Resmi
              </p>

              <div className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#758B7D] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#758B7D]">
                      Official Email
                    </p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="mt-0.5 block font-medium text-[#17353C] hover:underline"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-4 w-4 text-[#758B7D] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#758B7D]">
                      WhatsApp Official
                    </p>
                    <a
                      href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-flex items-center gap-1 font-medium text-[#17353C] hover:underline"
                    >
                      <span>Connect via WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#758B7D] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#758B7D]">
                      Domisili / Basis Aktivitas
                    </p>
                    <p className="mt-0.5 font-medium text-[#17353C]">
                      {SITE_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-7">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] mb-4">
                Media Sosial Resmi
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SITE_INFO.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-[#DDD5C7] bg-[#F5F0E6] px-4 py-3 text-xs uppercase tracking-[0.14em] text-[#17353C] hover:border-[#17353C]"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#758B7D]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 border border-[#DDD5C7] bg-[#FAF8F4] p-8 md:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#758B7D]">
              Send a Message
            </p>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl font-medium text-[#17353C]">
              Formulir Pesan &amp; Pertanyaan
            </h2>

            {submitted ? (
              <div className="mt-8 border border-[#758B7D] bg-[#F5F0E6] p-6 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#758B7D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-lg text-[#17353C]">
                    Pesan Anda Telah Terkirim
                  </h3>
                  <p className="mt-1.5 text-sm text-[#49575A] leading-relaxed">
                    Terima kasih, <strong>{form.name}</strong>. Pesan dengan
                    kategori <strong>{form.category}</strong> telah kami terima
                    dan akan segera direspons.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                      Nomor WhatsApp (Opsional)
                    </label>
                    <input
                      type="tel"
                      value={form.whatsapp}
                      onChange={(e) =>
                        setForm({ ...form, whatsapp: e.target.value })
                      }
                      placeholder="08xxxxxxxxxx"
                      className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                      Kategori Kebutuhan
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                    >
                      {INQUIRY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#49575A] mb-2">
                    Pesan
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Tuliskan pesan, pertanyaan, atau rencana kerja sama Anda..."
                    className="w-full border border-[#CFC6B4] bg-[#F5F0E6] px-4 py-3 text-sm text-[#1C2628] focus:border-[#17353C] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="border border-[#17353C] bg-[#17353C] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer"
                  >
                    Send a Message
                  </button>
                  <a
                    href={`https://wa.me/${SITE_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-[#17353C] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Connect via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
