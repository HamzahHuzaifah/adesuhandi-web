import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { BOOKS } from '../data/seed';
import { PageHero, BookCoverMock } from '../components/EditorialPrimitives';

export const BooksPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BOOKS.map((b) => b.category)));
    return ['Semua', ...unique];
  }, []);

  const filteredBooks = useMemo(() => {
    return BOOKS.filter((b) => {
      const matchCat =
        selectedCategory === 'Semua' || b.category === selectedCategory;
      const matchQuery =
        !query.trim() ||
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.subtitle.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      <PageHero
        eyebrow="Books — Katalog Karya Kepenulisan"
        title="Perpustakaan Karya Ade Suhandi"
        subtitle="Etalase digital seluruh karya buku yang membahas pengembangan diri, pendidikan, refleksi spiritual, keluarga, dan kemanusiaan."
        meta={`${BOOKS.length} Judul Tersedia • Cetak & E-Book • Pemesanan Personal & Lembaga`}
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-8 mb-12 border-b border-[#DDD5C7]">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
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
                placeholder="Cari judul buku..."
                className="w-full border border-[#D5CCB9] bg-[#FAF8F4] pl-10 pr-4 py-2.5 text-sm text-[#1C2628] placeholder:text-[#869294] focus:border-[#17353C] focus:outline-none"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredBooks.map((book) => (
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
                  <h2 className="mt-2 font-serif text-xl font-medium text-[#17353C] group-hover:text-[#758B7D] transition-colors">
                    {book.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A696C] line-clamp-2">
                    {book.synopsis[0]}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#DDD5C7] flex items-center justify-between">
                    <span className="text-sm font-medium text-[#17353C]">
                      {book.price}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#17353C]">
                      Lihat Detail <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
