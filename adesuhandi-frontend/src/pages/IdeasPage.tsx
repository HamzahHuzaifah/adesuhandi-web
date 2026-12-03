import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { ARTICLES, IDEA_CATEGORIES } from '../data/seed';
import { PageHero } from '../components/EditorialPrimitives';

export const IdeasPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return ARTICLES.filter((a) => {
      const matchCat =
        selectedCategory === 'Semua' || a.category === selectedCategory;
      const matchQuery =
        !query.trim() ||
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <PageHero
        eyebrow="Ideas — Gagasan & Pemikiran"
        title="Ruang Esai, Opini, dan Refleksi"
        subtitle="Jika Books adalah kumpulan gagasan yang dibukukan, maka Ideas adalah ruang tempat pemikiran terus bertumbuh dan berdialog dengan pembaca."
        meta="6 Pilar Editorial • Education • Communication • Literacy • Self Development • Social • Spiritual"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          {/* Category Filter & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-12 border-b border-[#DDD5C7]">
            <div className="flex flex-wrap gap-2">
              {['Semua', ...IDEA_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'border-[#17353C] bg-[#17353C] text-[#F5F0E6]'
                      : 'border-[#D5CCB9] bg-[#FAF8F4] text-[#49575A] hover:border-[#17353C]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-[#758B7D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari artikel..."
                className="w-full border border-[#D5CCB9] bg-[#FAF8F4] pl-10 pr-4 py-2.5 text-sm text-[#1C2628] placeholder:text-[#869294] focus:border-[#17353C] focus:outline-none"
              />
            </div>
          </div>

          {/* Editorial Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between border border-[#DDD5C7] bg-[#FAF8F4] p-7 hover:border-[#17353C] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                    <span>{article.category}</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#17353C]">
                    <Link
                      to={`/ideas/${article.slug}`}
                      className="hover:text-[#758B7D] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>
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
                    <span>Baca Artikel</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
