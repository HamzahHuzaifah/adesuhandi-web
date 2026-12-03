import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, BookOpen, Check } from 'lucide-react';
import { BOOKS, SITE_INFO } from '../data/seed';
import { BookCoverMock } from '../components/EditorialPrimitives';

export const BookDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const book = BOOKS.find((b) => b.slug === slug);

  if (!book) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#17353C]">
          Buku tidak ditemukan
        </h1>
        <Link
          to="/books"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17353C] underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Katalog Buku
        </Link>
      </div>
    );
  }

  const waOrderUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Halo Pustaka Ade, saya ingin memesan buku "${book.title}" (${book.price}).`
  )}`;

  const otherBooks = BOOKS.filter((b) => b.slug !== book.slug).slice(0, 3);

  return (
    <div className="bg-[#F5F0E6]">
      <div className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <Link
            to="/books"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5A696C] hover:text-[#17353C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Katalog Books</span>
          </Link>
        </div>
      </div>

      {/* Book Hero */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 max-w-xs mx-auto lg:mx-0 w-full">
            <BookCoverMock
              title={book.title}
              subtitle={book.subtitle}
              category={book.category}
              tone={book.tone}
              size="lg"
            />
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#758B7D]">
              <span>{book.category}</span>
              <span className="text-[#C5A46D]">&middot;</span>
              <span>{book.year}</span>
            </div>

            <h1 className="mt-3 font-serif text-3xl md:text-5xl font-medium text-[#17353C] leading-tight">
              {book.title}
            </h1>
            <p className="mt-3 font-serif text-lg md:text-xl italic text-[#5A696C]">
              {book.subtitle}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#455457]">
              {book.synopsis.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Publication Specs */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5 border-y border-[#DDD5C7] py-5 text-xs">
              <div>
                <p className="uppercase tracking-[0.15em] text-[#758B7D]">Penerbit</p>
                <p className="mt-1 font-medium text-[#17353C]">{book.publisher}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.15em] text-[#758B7D]">ISBN</p>
                <p className="mt-1 font-medium text-[#17353C]">{book.isbn}</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.15em] text-[#758B7D]">Tebal / Format</p>
                <p className="mt-1 font-medium text-[#17353C]">
                  {book.pages} hlm &middot; {book.format}
                </p>
              </div>
              <div>
                <p className="uppercase tracking-[0.15em] text-[#758B7D]">Harga</p>
                <p className="mt-1 font-serif text-lg font-medium text-[#17353C]">
                  {book.price}
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={waOrderUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order via WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[#17353C] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:bg-[#17353C] hover:text-[#F5F0E6]"
              >
                <BookOpen className="h-4 w-4" />
                <span>Pemesanan Lembaga / Bedah Buku</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Inside the Book + TOC */}
      <section className="border-b border-[#DDD5C7]">
        <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 border border-[#DDD5C7] bg-[#FAF8F4] p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D]">
              Inside the Book — Kutipan Pilihan
            </p>
            <div className="mt-6 space-y-6">
              {book.excerpts.map((quote, idx) => (
                <blockquote
                  key={idx}
                  className="border-l-2 border-[#C5A46D] pl-5 font-serif text-lg italic leading-relaxed text-[#17353C]"
                >
                  &ldquo;{quote}&rdquo;
                </blockquote>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 border border-[#DDD5C7] bg-[#FAF8F4] p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D]">
              Daftar Isi Ringkas
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#3E4C4F]">
              {book.toc.map((chapter, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 pb-3 border-b border-[#EAE2D3] last:border-b-0"
                >
                  <Check className="h-4 w-4 text-[#758B7D] shrink-0 mt-0.5" />
                  <span>{chapter}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {book.testimonials.length > 0 && (
        <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#758B7D] mb-6">
              Testimoni Pembaca
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {book.testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="border border-[#DDD5C7] bg-[#F5F0E6] p-7"
                >
                  <p className="font-serif text-lg italic text-[#17353C] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.15em] text-[#758B7D]">
                    {t.author} &mdash; {t.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Books */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#758B7D] mb-6">
          Karya Buku Lainnya
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {otherBooks.map((b) => (
            <Link
              key={b.slug}
              to={`/books/${b.slug}`}
              className="group border border-[#DDD5C7] bg-[#FAF8F4] p-6 hover:border-[#17353C] transition-colors"
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                {b.category}
              </p>
              <h3 className="mt-2 font-serif text-lg font-medium text-[#17353C] group-hover:text-[#758B7D]">
                {b.title}
              </h3>
              <p className="mt-2 text-xs text-[#5A696C]">{b.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
