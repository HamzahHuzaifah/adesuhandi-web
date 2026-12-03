import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/seed';
import { PageHero } from '../components/EditorialPrimitives';

export const ServicesPage: React.FC = () => {
  return (
    <div>
      <PageHero
        eyebrow="Services — Layanan Profesional"
        title="Pendampingan, Pelatihan, dan Konsultasi Strategis"
        subtitle="Layanan profesional bagi individu, lembaga pendidikan, komunitas, perusahaan, dan organisasi dalam bidang penulisan buku, penyuntingan, pelatihan, public speaking, penyiaran, dan pengembangan program."
        meta="7 Bidang Layanan • Pendekatan Terukur & Humanis • Personal & Institusional"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, idx) => (
              <div
                key={service.slug}
                className="border border-[#DDD5C7] bg-[#FAF8F4] p-8 flex flex-col justify-between transition-colors hover:border-[#17353C]"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#758B7D]">
                    <span className="text-[#C5A46D]">0{idx + 1}</span>
                    <span>{service.format}</span>
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-medium text-[#17353C]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4D5C5F]">
                    {service.shortDesc}
                  </p>
                  <p className="mt-4 text-xs text-[#758B7D]">
                    Sasaran: <span className="text-[#1C2628]">{service.audience}</span>
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E6DFD2] flex items-center justify-between">
                  <Link
                    to={`/services/${service.slug}`}
                    className="editorial-link text-xs font-medium uppercase tracking-[0.15em] text-[#17353C]"
                  >
                    <span>Detail &amp; Alur Kerja</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="text-xs uppercase tracking-[0.14em] text-[#758B7D] hover:text-[#17353C]"
                  >
                    Request →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
