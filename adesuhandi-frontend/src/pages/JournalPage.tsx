import React, { useState } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { JOURNAL_ENTRIES } from '../data/seed';
import { PageHero, EditorialFrame } from '../components/EditorialPrimitives';

export const JournalPage: React.FC = () => {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    JOURNAL_ENTRIES[0].slug
  );

  return (
    <div>
      <PageHero
        eyebrow="Journal — Catatan Perjalanan & Aktivitas"
        title="Merekam Proses, Pertemuan, dan Cerita di Balik Karya"
        subtitle="Berbeda dengan menu Ideas yang memuat esai dan opini, Journal mendokumentasikan aktivitas mengajar, bedah buku, pertemuan komunitas, gerakan literasi, dan cerita perjalanan Ade Suhandi."
        meta="Dokumentasi Kegiatan • Cerita di Balik Layar • Timeline Aktivitas"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-5xl px-6 py-16 md:py-20 space-y-12">
          {JOURNAL_ENTRIES.map((entry, idx) => {
            const isExpanded = expandedSlug === entry.slug;
            return (
              <article
                key={entry.slug}
                className="border border-[#DDD5C7] bg-[#FAF8F4] grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-[#DDD5C7] flex flex-col justify-between">
                  <EditorialFrame
                    label={entry.category}
                    caption={entry.caption}
                    aspect="landscape"
                    tone={idx % 2 === 0 ? 'ivory' : 'teal'}
                  />
                  <p className="mt-3 text-xs italic text-[#5A696C]">
                    {entry.caption}
                  </p>
                </div>

                <div className="lg:col-span-7 p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.16em] text-[#758B7D]">
                      <span className="text-[#C5A46D] font-medium">
                        {entry.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {entry.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {entry.location}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl md:text-3xl font-medium text-[#17353C] leading-snug">
                      {entry.title}
                    </h2>
                    <p className="mt-3 text-sm md:text-base leading-relaxed text-[#49575A]">
                      {entry.summary}
                    </p>

                    {isExpanded && (
                      <div className="mt-5 pt-5 border-t border-[#E6DFD2] space-y-4 text-sm md:text-base leading-relaxed text-[#3B494C]">
                        {entry.story.map((p, i) => (
                          <p
                            key={i}
                            className={i === 0 ? 'editorial-dropcap' : undefined}
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E6DFD2]">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSlug(isExpanded ? null : entry.slug)
                      }
                      className="text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:text-[#758B7D] cursor-pointer"
                    >
                      {isExpanded ? 'Tutup Catatan ↑' : 'Baca Cerita Lengkap ↓'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
