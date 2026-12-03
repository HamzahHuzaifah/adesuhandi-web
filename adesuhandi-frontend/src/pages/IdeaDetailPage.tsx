import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Share2, Check } from 'lucide-react';
import { ARTICLES } from '../data/seed';
import { EditorialDivider } from '../components/EditorialPrimitives';

export const IdeaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#17353C]">
          Artikel tidak ditemukan
        </h1>
        <Link
          to="/ideas"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17353C] underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke Ruang Gagasan
        </Link>
      </div>
    );
  }

  const related = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="paper-grain bg-[#FAF8F4]">
      {/* 2px Soft Gold reading progress hairline */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#C5A46D] transition-[width] duration-75"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="mx-auto max-w-3xl px-6 py-14 md:py-20 relative z-10">
        <Link
          to="/ideas"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#758B7D] hover:text-[#17353C] mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Ideas</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#758B7D]">
          <span className="text-[#C5A46D]">{article.category}</span>
          <span>&middot;</span>
          <span>{article.date}</span>
          <span>&middot;</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.16] text-[#17353C]">
          {article.title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-[#5A696C]">
          {article.excerpt}
        </p>

        <div className="mt-8 pt-5 border-t border-[#DDD5C7] flex items-center justify-between text-xs text-[#5A696C]">
          <span>Ditulis oleh <strong className="text-[#17353C]">Ade Suhandi</strong></span>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 border border-[#D5CCB9] px-3 py-1.5 uppercase tracking-[0.14em] text-[#17353C] hover:border-[#17353C] cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#758B7D]" />
                <span>Tautan Disalin</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5" />
                <span>Bagikan</span>
              </>
            )}
          </button>
        </div>

        <blockquote className="my-10 border-l-2 border-[#C5A46D] bg-[#F5F0E6] p-6 md:p-8 font-serif text-xl md:text-2xl italic leading-relaxed text-[#17353C]">
          &ldquo;{article.pullQuote}&rdquo;
        </blockquote>

        <div className="space-y-6 text-base md:text-[1.06rem] leading-[1.85] text-[#283538]">
          {article.body.map((paragraph, i) => (
            <p key={i} className={i === 0 ? 'editorial-dropcap' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-14">
          <EditorialDivider label="Finis" />
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-[#DDD5C7] bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D] mb-6">
            Artikel Terkait
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/ideas/${item.slug}`}
                className="border border-[#DDD5C7] bg-[#FAF8F4] p-6 hover:border-[#17353C] transition-colors"
              >
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                  {item.category}
                </p>
                <h2 className="mt-2 font-serif text-lg font-medium text-[#17353C] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs text-[#758B7D]">{item.date}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
