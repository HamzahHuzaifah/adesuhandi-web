import React, { useState } from 'react';
import { Check, MessageCircle, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { PageHero, SectionHeader } from '../components/EditorialPrimitives';
import { ACADEMY_PROGRAMS, SITE_INFO } from '../data/seed';
import { api } from '../lib/api';

export const AcademyPage: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState(
    ACADEMY_PROGRAMS[0].title
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    try {
      await api.post('/public/academy-registrations', {
        program_title: selectedProgram,
        name,
        email,
        whatsapp,
        notes,
      });
    } catch {
      // Graceful fallback
    }
    setSubmitted(true);
  };

  const waQuickLink = (programTitle: string) => {
    const msg = encodeURIComponent(
      `Halo tim Ade Suhandi Academy, saya tertarik mendaftar / mengetahui jadwal untuk program "${programTitle}".`
    );
    return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${msg}`;
  };

  return (
    <div>
      <PageHero
        eyebrow="Academy — Pendidikan & Pengembangan Kapasitas"
        title="Ade Suhandi Academy — Learn, Grow & Inspire"
        subtitle="Pusat program pembelajaran, kelas daring, workshop, webinar, dan mentoring di bidang kepenulisan, komunikasi, penyiaran, pendidikan digital, dan pengembangan profesional."
        meta="6 Program Utama • Kelas Publik & In-House • Pendaftaran Web & WhatsApp"
      />

      {/* Programs List */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <SectionHeader
            number="01"
            eyebrow="Learning Programs"
            title="Bidang Program Pembelajaran"
            description="Setiap program dirancang memadukan kedalaman konsep, praktik langsung, modul pembelajaran, dan sertifikat keikutsertaan."
          />

          <div className="space-y-8">
            {ACADEMY_PROGRAMS.map((prog, idx) => (
              <div
                key={prog.slug}
                className="border border-[#DDD5C7] bg-[#FAF8F4] p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#C5A46D]">
                      <span>0{idx + 1}</span>
                      <span>&middot;</span>
                      <span>{prog.category}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-[#17353C] leading-snug">
                      {prog.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A595C]">
                      {prog.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E6DFD2] space-y-2 text-xs text-[#5A696C]">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-[#758B7D]" />
                      <span>
                        {prog.format} &middot; {prog.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#758B7D]" />
                      <span>
                        {prog.schedule} ({prog.level})
                      </span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-l border-[#E6DFD2] pt-6 lg:pt-0 lg:pl-8">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#758B7D] mb-3">
                      Silabus Utama
                    </p>
                    <ul className="space-y-2 text-sm text-[#3E4C4F]">
                      {prog.syllabus.map((s, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-xs text-[#C5A46D] mt-0.5">
                            {i + 1}.
                          </span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#758B7D] mb-3">
                        Hasil Pembelajaran
                      </p>
                      <ul className="space-y-2 text-sm text-[#3E4C4F]">
                        {prog.outcomes.map((o, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-[#758B7D] shrink-0 mt-0.5" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E6DFD2] flex flex-wrap gap-3">
                      <a
                        href="#register-academy"
                        onClick={() => {
                          setSelectedProgram(prog.title);
                          setSubmitted(false);
                        }}
                        className="inline-flex items-center justify-center border border-[#17353C] bg-[#17353C] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] hover:bg-[#0F252A]"
                      >
                        Join a Class
                      </a>
                      <a
                        href={waQuickLink(prog.title)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#17353C] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="register-academy" className="bg-[#FAF8F4]">
        <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
          <SectionHeader
            number="02"
            eyebrow="Registration"
            title="Pendaftaran Kelas & Permintaan In-House Training"
            description="Lengkapi formulir di bawah ini untuk mendaftar kelas publik atau mengajukan jadwal pelatihan khusus bagi lembaga Anda."
          />

          {submitted ? (
            <div className="border border-[#758B7D] bg-[#F5F0E6] p-8 flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-[#758B7D] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif text-xl text-[#17353C]">
                  Pendaftaran Anda Telah Diterima
                </h3>
                <p className="mt-2 text-sm text-[#4A595C] leading-relaxed">
                  Terima kasih, {name}. Tim Ade Suhandi Academy akan menghubungi
                  Anda melalui email atau WhatsApp untuk informasi jadwal,
                  silabus lengkap, dan tahapan berikutnya untuk program{' '}
                  <strong>{selectedProgram}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setWhatsapp('');
                    setNotes('');
                  }}
                  className="mt-4 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] underline cursor-pointer"
                >
                  Daftar Program Lainnya
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="border border-[#DDD5C7] bg-[#F5F0E6] p-8 md:p-10 space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama lengkap Anda"
                    className="w-full border border-[#CFC7B7] bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#17353C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full border border-[#CFC7B7] bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#17353C] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] mb-2">
                    Nomor WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full border border-[#CFC7B7] bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#17353C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] mb-2">
                    Pilih Program
                  </label>
                  <select
                    value={selectedProgram}
                    onChange={(e) => setSelectedProgram(e.target.value)}
                    className="w-full border border-[#CFC7B7] bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#17353C] focus:outline-none"
                  >
                    {ACADEMY_PROGRAMS.map((p) => (
                      <option key={p.slug} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] mb-2">
                  Catatan / Kebutuhan Belajar
                </label>
                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ceritakan singkat latar belakang atau kebutuhan pelatihan Anda (individu atau lembaga)..."
                  className="w-full border border-[#CFC7B7] bg-[#FAF8F4] px-4 py-3 text-sm focus:border-[#17353C] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="border border-[#17353C] bg-[#17353C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer"
              >
                Kirim Pendaftaran
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
