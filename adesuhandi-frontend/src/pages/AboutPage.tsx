import React from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowRight, Check } from 'lucide-react';
import { ABOUT_JOURNEY, ABOUT_VALUES, SITE_INFO } from '../data/seed';
import {
  PageHero,
  SectionHeader,
  EditorialFrame,
} from '../components/EditorialPrimitives';

export const AboutPage: React.FC = () => {
  const handleDownloadProfile = () => {
    const profileText = [
      'MEDIA KIT & PROFIL RESMI — ADE SUHANDI',
      'Website: https://adesuhandi.com',
      'Tagline: Menyalakan Gagasan, Menggerakkan Perubahan.',
      'Peran: Writer • Educator • Communication Practitioner • Broadcaster • Penggerak Literasi',
      '',
      'BIOGRAFI SINGKAT:',
      'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, dan penggerak literasi yang aktif mengembangkan gagasan melalui buku, pendidikan, media, dan berbagai inisiatif kolaboratif seperti Pustaka Ade, Cahaya Institute, Creator Connect Indonesia, dan Istimewa Academy.',
      '',
      'KONTAK RESMI:',
      `Email: ${SITE_INFO.email}`,
      `WhatsApp: https://wa.me/${SITE_INFO.whatsappNumber}`,
    ].join('\n');

    const blob = new Blob([profileText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Profil-Resmi-Ade-Suhandi.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <PageHero
        eyebrow="About — Tentang Ade Suhandi"
        title="Menerjemahkan Gagasan Menjadi Karya dan Gerakan"
        subtitle="Bukan sekadar biodata profesional, melainkan narasi perjalanan intelektual, nilai-nilai, pengalaman mengajar, kepenulisan, komunikasi, dan visi membangun ruang bertumbuh bagi masyarakat."
        meta="Writer • Educator • Communication Practitioner • Broadcaster • Penggerak Literasi"
      />

      {/* Personal Profile */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <EditorialFrame
                label="Potret Editorial Ade Suhandi"
                caption="Foto profil resmi resolusi tinggi untuk halaman About & Media Kit."
                aspect="portrait"
                tone="teal"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D] mb-4">
                Personal Profile
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#17353C] leading-snug">
                Menulis untuk Menginspirasi, Berkarya untuk Menggerakkan Perubahan.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#455457]">
                <p>
                  Ade Suhandi adalah penulis, educator, praktisi komunikasi,
                  broadcaster, dan penggerak literasi yang aktif mengembangkan
                  gagasan melalui buku, pendidikan, media, dan berbagai inisiatif
                  kolaboratif.
                </p>
                <p>
                  Dalam perjalanan profesionalnya, ia terlibat dalam pengembangan
                  program penyiaran, pendidikan digital, pelatihan komunikasi,
                  penguatan literasi, serta pendampingan ekosistem kreatif.
                </p>
                <p>
                  Ia percaya bahwa pengetahuan tidak seharusnya berhenti menjadi
                  gagasan di atas kertas, tetapi perlu diterjemahkan menjadi karya,
                  ruang belajar, dan gerakan yang memberi manfaat nyata bagi
                  kehidupan.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={handleDownloadProfile}
                  className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Profile</span>
                </button>
                <Link
                  to="/collaboration"
                  className="inline-flex items-center gap-2 border border-[#17353C] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6] transition-colors"
                >
                  <span>Undang Sebagai Narasumber</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Journey */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeader
            number="01"
            eyebrow="My Journey & Experience"
            title="Lintasan Perjalanan Profesional"
            description="Catatan bidang kiprah utama yang membentuk ekosistem karya Ade Suhandi. Riwayat pendidikan dan capaian rinci dapat diperbarui langsung dari Admin CMS sesuai CV terverifikasi."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ABOUT_JOURNEY.map((item, idx) => (
              <div
                key={item.title}
                className="border border-[#DDD5C7] bg-[#F5F0E6] p-8"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D]">
                  0{idx + 1} — {item.period}
                </p>
                <h3 className="mt-3 font-serif text-xl font-medium text-[#17353C]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4D5C5F]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy & Vision/Mission */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeader
            number="02"
            eyebrow="Philosophy & Vision"
            title="Nilai, Visi, dan Misi Berkarya"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-8 md:p-10">
              <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                Visi Besar
              </p>
              <blockquote className="mt-4 font-serif text-2xl italic leading-snug">
                &ldquo;Membangun rumah gagasan dan ekosistem kolaboratif yang
                menyalakan kesadaran, memperluas literasi, dan menggerakkan
                perubahan positif bagi masyarakat.&rdquo;
              </blockquote>
              <div className="mt-8 pt-6 border-t border-[#2A4B53] space-y-3 text-sm text-[#D1DCDA]">
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Menghadirkan karya tulis dan buku yang relevan lintas generasi.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Mengembangkan ruang belajar melalui Academy dan pelatihan.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="h-4 w-4 text-[#C5A46D] shrink-0 mt-0.5" />
                  <span>Menghubungkan pendidik, kreator, dan institusi dalam kolaborasi.</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ABOUT_VALUES.map((val) => (
                <div
                  key={val.title}
                  className="border border-[#DDD5C7] bg-[#FAF8F4] p-7"
                >
                  <div className="h-px w-8 bg-[#C5A46D] mb-4" />
                  <h3 className="font-serif text-xl font-medium text-[#17353C]">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A696C]">
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Kit */}
      <section className="bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeader
            number="03"
            eyebrow="Media Kit"
            title="Materi Resmi untuk Penyelenggara Acara & Mitra"
            description="Tersedia biografi singkat, profil narasumber, dan foto resmi untuk kebutuhan publikasi seminar, wawancara media, maupun proposal kemitraan."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#DDD5C7] bg-[#F5F0E6] p-7">
              <p className="text-xs uppercase tracking-[0.18em] text-[#758B7D]">
                Biografi Singkat (50 Kata)
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#455457]">
                Ade Suhandi adalah penulis, educator, praktisi komunikasi,
                broadcaster, dan penggerak literasi. Ia menggagas Pustaka Ade,
                Cahaya Institute, Creator Connect Indonesia, dan Istimewa Academy
                untuk menghadirkan dampak nyata melalui gagasan dan kolaborasi.
              </p>
            </div>
            <div className="border border-[#DDD5C7] bg-[#F5F0E6] p-7">
              <p className="text-xs uppercase tracking-[0.18em] text-[#758B7D]">
                Topik Utama Pembicara
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[#455457]">
                <li>• Pendidikan Digital & Masa Depan Guru</li>
                <li>• Komunikasi Efektif & Public Speaking</li>
                <li>• Literasi & Menulis Buku dari Pengalaman</li>
                <li>• Broadcasting, Media & Personal Branding</li>
              </ul>
            </div>
            <div className="border border-[#DDD5C7] bg-[#F5F0E6] p-7 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#758B7D]">
                  Unduh Paket Profil
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#455457]">
                  Unduh ringkasan profil resmi atau hubungi tim untuk permintaan
                  foto resolusi tinggi dan kebutuhan press release.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadProfile}
                className="mt-6 inline-flex items-center justify-center gap-2 border border-[#17353C] bg-[#17353C] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] hover:bg-[#0F252A] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Unduh Media Kit</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
