import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, CheckCircle2, Mail } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { api } from '../lib/api';
import { Reveal } from '../components/MotionEditorial';
import {
  SectionHeader,
  EditorialFrame,
  BookCoverMock,
  ExLibrisStamp,
  MonolineBookWatermark,
  EditorialDivider,
} from '../components/EditorialPrimitives';

export const HomePage: React.FC = () => {
  const { siteInfo, homeContent, books, articles, academy, projects, media } = useSite();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const featuredBooks = books.filter((b) => b.featured).slice(0, 3);
  const latestArticles = articles.slice(0, 3);
  const featuredMedia = media.slice(0, 3);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      await api.post('/public/subscribers', { email: newsletterEmail.trim() });
    } catch {
      // Fallback gracefully when running frontend-only preview
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 01. HERO SECTION */}
      <section className="paper-grain relative overflow-hidden border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-[#C5A46D]" />
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#758B7D]">
                  {siteInfo.roles}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.1] tracking-[-0.015em] text-[#17353C]">
                {homeContent.heroHeadline}{' '}
                <span className="italic font-normal">
                  {homeContent.heroHeadlineItalic}
                </span>
              </h1>

              <p className="mt-6 text-base md:text-lg leading-relaxed text-[#49575A] max-w-2xl">
                {homeContent.heroSubheadline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/books"
                  className="inline-flex items-center gap-2.5 border border-[#17353C] bg-[#17353C] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#0F252A]"
                >
                  <span>{homeContent.heroPrimaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/collaboration"
                  className="inline-flex items-center gap-2.5 border border-[#17353C] bg-transparent px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] transition-colors hover:bg-[#17353C] hover:text-[#F5F0E6]"
                >
                  <span>{homeContent.heroSecondaryCta}</span>
                </Link>
              </div>

              {/* 5 Pillars Strip */}
              <div className="mt-12 pt-6 border-t border-[#E5DEC9] flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#758B7D]">
                {homeContent.pillars.map((pillar, idx) => (
                  <React.Fragment key={pillar}>
                    {idx > 0 && <span className="text-[#C5A46D]">•</span>}
                    <span>{pillar}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              {homeContent.heroPhotoUrl ? (
                <div className="aspect-[4/5] border border-[#DDD5C7] overflow-hidden bg-[#17353C]">
                  <img
                    src={homeContent.heroPhotoUrl}
                    alt={siteInfo.brand}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <EditorialFrame
                  label="Potret Resmi Ade Suhandi"
                  caption="Foto editorial utama dengan pencahayaan natural & ruang kerja literasi."
                  aspect="portrait"
                  tone="teal"
                />
              )}
              <div className="hidden sm:block absolute -bottom-7 -left-7 bg-[#FAF8F4] p-1.5 rounded-full border border-[#DDD5C7]">
                <ExLibrisStamp size="sm" tone="teal" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. ABOUT PREVIEW */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <Reveal className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeader
            number="01"
            eyebrow="About Me"
            title={homeContent.aboutTitle}
            actionLabel="Read My Story"
            actionTo="/about"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              {homeContent.aboutPhotoUrl ? (
                <div className="aspect-[16/10] border border-[#DDD5C7] overflow-hidden">
                  <img
                    src={homeContent.aboutPhotoUrl}
                    alt={homeContent.aboutTitle}
                    className="h-full w-full object-cover"
                  />
                </div>
              ) : (
                <EditorialFrame
                  label="Ruang Gagasan & Literasi"
                  caption="Dokumentasi aktivitas mengajar, menulis, dan dialog publik."
                  aspect="landscape"
                  tone="ivory"
                />
              )}
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <p className="font-serif text-2xl md:text-[1.7rem] leading-snug text-[#17353C]">
                {homeContent.aboutQuote}
              </p>

              <p className="mt-5 text-base leading-relaxed text-[#4D5C5F]">
                {homeContent.aboutBody}
              </p>

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-[#DDD5C7]">
                {homeContent.stats.map((st) => (
                  <div key={st.label}>
                    <p className="font-serif text-3xl text-[#17353C]">{st.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#758B7D]">
                      {st.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 03. FEATURED BOOKS */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeader
            number="02"
            eyebrow="Featured Books"
            title="Karya yang Menemukan Pembacanya"
            description="Etalase karya kepenulisan yang membahas pengembangan diri, pendidikan, refleksi spiritual, keluarga, dan kemanusiaan."
            actionLabel="Explore All Books"
            actionTo="/books"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredBooks.map((book) => (
              <Link
                key={book.slug}
                to={`/books/${book.slug}`}
                className="group flex flex-col"
              >
                <BookCoverMock
                  title={book.title}
                  subtitle={book.subtitle}
                  category={book.category}
                  tone={book.tone}
                />
                <div className="mt-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                    <span>{book.category}</span>
                    <span>{book.year}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-medium text-[#17353C] group-hover:text-[#758B7D] transition-colors">
                    {book.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A696C] line-clamp-2">
                    {book.synopsis[0]}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#E6DFD2] flex items-center justify-between">
                    <span className="text-sm font-medium text-[#17353C]">
                      {book.price}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#17353C]">
                      Detail <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 04. IDEAS & REFLECTIONS */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeader
            number="03"
            eyebrow="Ideas & Reflections"
            title="Membaca Kehidupan, Menyuarakan Gagasan"
            description="Esai, opini, dan refleksi tentang pendidikan, komunikasi, literasi, pengembangan diri, dan perubahan sosial."
            actionLabel="Read The Articles"
            actionTo="/ideas"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestArticles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-[#DDD5C7] bg-[#FAF8F4] p-7 transition-colors hover:border-[#17353C]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-[#17353C]">
                    <Link
                      to={`/ideas/${article.slug}`}
                      className="hover:text-[#758B7D] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A696C]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6DFD2] flex items-center justify-between">
                  <span className="text-xs text-[#758B7D]">{article.date}</span>
                  <Link
                    to={`/ideas/${article.slug}`}
                    className="editorial-link text-xs font-medium uppercase tracking-[0.14em] text-[#17353C]"
                  >
                    <span>Baca</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05. ACADEMY — LEARNING & GROWTH */}
      <section className="paper-grain relative overflow-hidden border-b border-[#DDD5C7] bg-[#17353C] text-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24 relative z-10">
          <SectionHeader
            number="04"
            eyebrow="Learning & Growth"
            title="Belajar, Bertumbuh, dan Berbagi Pengetahuan"
            description="Ade Suhandi Academy menghadirkan kelas daring, workshop, webinar, dan mentoring di bidang kepenulisan, komunikasi, penyiaran, dan pendidikan digital."
            actionLabel="Explore Academy"
            actionTo="/academy"
            dark
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {academy.map((prog, idx) => (
              <div
                key={prog.slug}
                className="border border-[#2A4B53] bg-[#132C32] p-7 flex flex-col justify-between transition-colors hover:border-[#C5A46D]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C5A46D]">
                    <span>0{idx + 1}</span>
                    <span>{prog.format}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#F5F0E6]">
                    {prog.shortTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#C7D0CE]">
                    {prog.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#25454C] flex items-center justify-between text-xs text-[#A9B9B6]">
                  <span>{prog.duration}</span>
                  <Link
                    to="/academy"
                    className="uppercase tracking-[0.14em] text-[#C5A46D] hover:text-[#F5F0E6]"
                  >
                    Detail →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. ECOSYSTEM & PROJECTS */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeader
            number="05"
            eyebrow="Ecosystem & Projects"
            title="Dari Gagasan Menjadi Gerakan"
            description="ADESUHANDI.COM menjadi penghubung berbagai inisiatif pendidikan, literasi, penerbitan, dan jaringan kreatif yang saling menguatkan."
            actionLabel="Explore All Projects"
            actionTo="/projects"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group border border-[#DDD5C7] bg-[#F5F0E6] p-8 flex flex-col justify-between transition-colors hover:border-[#17353C]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#758B7D]">
                    <span>0{index + 1} — {project.focus}</span>
                    <span className="text-[#C5A46D]">{project.status}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#17353C] group-hover:text-[#758B7D] transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2 font-serif text-sm italic text-[#5A696C]">
                    {project.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#4D5C5F]">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#DDD5C7] flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#17353C]">
                  <span>Pelajari Inisiatif</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07. MEDIA & ACTIVITIES */}
      <section className="border-b border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <SectionHeader
            number="06"
            eyebrow="Media & Broadcast"
            title="Percakapan, Podcast, dan Dokumentasi"
            description="Cuplikan program Enjoy the Talk, Suara dari Halaman Buku, wawancara, serta aktivitas penyiaran dan literasi."
            actionLabel="Watch & Listen"
            actionTo="/media"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredMedia.map((item) => (
              <div
                key={item.id}
                className="border border-[#DDD5C7] bg-[#FAF8F4] flex flex-col"
              >
                <div className="relative bg-[#17353C] text-[#F5F0E6] aspect-[16/10] p-6 flex flex-col justify-between border-b border-[#DDD5C7]">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    <span>{item.program}</span>
                    <span>{item.duration}</span>
                  </div>
                  <div className="my-auto flex items-center justify-center">
                    <div className="h-12 w-12 border border-[#C5A46D] flex items-center justify-center text-[#F5F0E6]">
                      <Play className="h-4 w-4 ml-0.5" />
                    </div>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#B8C5C3]">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-medium leading-snug text-[#17353C]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5A696C]">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#E6DFD2] text-xs text-[#758B7D]">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08. COLLABORATION CTA */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="mb-12">
            <EditorialDivider label="The Ideas & Impact Platform" />
          </div>
          <div className="paper-grain relative overflow-hidden border border-[#17353C] bg-[#F5F0E6] p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <MonolineBookWatermark
              tone="teal"
              className="hidden md:block absolute -right-6 -bottom-6 w-56 opacity-[0.07]"
            />
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-medium tracking-[0.2em] text-[#C5A46D]">
                  07
                </span>
                <span className="h-px w-6 bg-[#C5A46D]" />
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#758B7D]">
                  Collaboration
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#17353C] leading-tight">
                Mari Membangun Sesuatu yang Bermakna
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4D5C5F] max-w-2xl">
                Terbuka untuk undangan berbicara, pelatihan lembaga, kemitraan
                pendidikan, kolaborasi brand, sponsorship program, dan inisiatif
                CSR/TJSL di bidang literasi serta pemberdayaan masyarakat.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/collaboration"
                className="inline-flex items-center justify-center gap-2 border border-[#17353C] bg-[#17353C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] transition-colors w-full sm:w-auto lg:w-full"
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 border border-[#17353C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6] transition-colors w-full sm:w-auto lg:w-full"
              >
                <span>Lihat Layanan Profesional</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 09. NEWSLETTER */}
      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center justify-center h-10 w-10 border border-[#C5A46D] text-[#17353C] mb-5">
              <Mail className="h-4 w-4" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D]">
              Newsletter Berkala
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#17353C]">
              Catatan Gagasan Langsung ke Kotak Masuk Anda
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#5A696C] leading-relaxed">
              Dapatkan esai pilihan, rekomendasi bacaan, kabar peluncuran buku,
              dan jadwal kelas terbaru dari ADESUHANDI.COM.
            </p>

            {subscribed ? (
              <div className="mt-7 inline-flex items-center gap-2 border border-[#758B7D] bg-[#FAF8F4] px-5 py-3 text-sm text-[#17353C]">
                <CheckCircle2 className="h-4 w-4 text-[#758B7D]" />
                <span>Terima kasih telah bergabung dengan Newsletter Ade Suhandi.</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="mt-7 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Masukkan alamat email Anda..."
                  className="flex-1 border border-[#CFC6B4] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1C2628] placeholder:text-[#869294] focus:border-[#17353C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="border border-[#17353C] bg-[#17353C] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A] transition-colors cursor-pointer"
                >
                  Berlangganan
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
