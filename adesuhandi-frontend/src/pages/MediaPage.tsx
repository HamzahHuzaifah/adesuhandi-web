import React, { useState, useMemo } from 'react';
import { Play, Radio } from 'lucide-react';
import { MEDIA_ITEMS } from '../data/seed';
import { PageHero } from '../components/EditorialPrimitives';

const MEDIA_CATEGORIES = [
  'Semua',
  'Podcast',
  'Video Inspirasi',
  'Interview',
  'Broadcasting',
  'Dokumentasi',
  'Behind the Book',
];

export const MediaPage: React.FC = () => {
  const [selected, setSelected] = useState('Semua');

  const filtered = useMemo(() => {
    if (selected === 'Semua') return MEDIA_ITEMS;
    return MEDIA_ITEMS.filter((m) => m.category === selected);
  }, [selected]);

  return (
    <div>
      <PageHero
        eyebrow="Media — Podcast, Video & Broadcasting"
        title="Ruang Siaran, Percakapan, dan Publikasi Multimedia"
        subtitle="Menampilkan aktivitas Ade Suhandi di dunia media, penyiaran, podcast, wawancara narasumber, dan dokumentasi kegiatan komunikasi publik."
        meta="Enjoy the Talk • Suara dari Halaman Buku • Ruang Cerita • YouTube Embed Ready"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pb-8 mb-12 border-b border-[#DDD5C7]">
            {MEDIA_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                  selected === cat
                    ? 'border-[#17353C] bg-[#17353C] text-[#F5F0E6]'
                    : 'border-[#D5CCB9] bg-[#FAF8F4] text-[#49575A] hover:border-[#17353C]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="border border-[#DDD5C7] bg-[#FAF8F4] flex flex-col"
              >
                <div className="relative bg-[#17353C] text-[#F5F0E6] aspect-[16/10] p-6 flex flex-col justify-between border-b border-[#DDD5C7]">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
                    <span className="inline-flex items-center gap-1.5">
                      <Radio className="h-3 w-3" />
                      {item.program}
                    </span>
                    <span>{item.duration}</span>
                  </div>
                  <div className="my-auto flex flex-col items-center justify-center gap-2">
                    <div className="h-12 w-12 border border-[#C5A46D] flex items-center justify-center text-[#F5F0E6]">
                      <Play className="h-4 w-4 ml-0.5" />
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#A8B9B6]">
                      YouTube / Audio Embed
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#C7D0CE]">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-medium leading-snug text-[#17353C]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A696C]">
                      {item.summary}
                    </p>
                  </div>
                  <p className="mt-5 pt-3 border-t border-[#E6DFD2] text-xs text-[#758B7D]">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border border-[#DDD5C7] bg-[#FAF8F4] p-6 text-xs leading-relaxed text-[#5A696C]">
            <strong className="text-[#17353C]">Catatan Editorial &amp; Hak Publikasi:</strong>{' '}
            Seluruh video dan podcast menggunakan embed YouTube agar website tetap
            ringan. Materi, logo, dan dokumentasi institusi atau media mitra
            ditampilkan sesuai izin publikasi yang berlaku.
          </div>
        </div>
      </section>
    </div>
  );
};
