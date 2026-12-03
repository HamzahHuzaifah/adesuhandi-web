import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, MessageCircle, ArrowRight } from 'lucide-react';
import { SERVICES, SITE_INFO } from '../data/seed';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#17353C]">
          Layanan tidak ditemukan
        </h1>
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17353C] underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Layanan
        </Link>
      </div>
    );
  }

  const waUrl = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Halo Admin ADESUHANDI.COM, saya ingin berkonsultasi mengenai layanan ${service.title}.`
  )}`;

  return (
    <div className="bg-[#F5F0E6]">
      <div className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-5xl px-6 py-6">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5A696C] hover:text-[#17353C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Services</span>
          </Link>
        </div>
      </div>

      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D]">
            Layanan Profesional &middot; {service.format}
          </p>
          <h1 className="mt-3 font-serif text-4xl md:text-5xl font-medium text-[#17353C]">
            {service.title}
          </h1>
          <p className="mt-4 text-base md:text-lg leading-relaxed text-[#49575A] max-w-3xl">
            {service.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.15em] text-[#758B7D]">
            Sasaran Pengguna: {service.audience}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] mb-4">
            Manfaat Utama
          </p>
          <ul className="space-y-3 text-sm text-[#455457]">
            {service.benefits.map((b) => (
              <li key={b} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#758B7D] shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] mb-4">
            Alur Kerja
          </p>
          <ol className="space-y-3 text-sm text-[#1C2628]">
            {service.workflow.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="text-xs font-medium text-[#C5A46D] pt-0.5">
                  0{i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-7">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D] mb-4">
            Hasil yang Diperoleh
          </p>
          <ul className="space-y-3 text-sm text-[#455457]">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#758B7D] shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-8 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Request a Service
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium">
              Tertarik Menggunakan Layanan {service.title}?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#17353C] hover:bg-[#F5F0E6] hover:border-[#F5F0E6]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Konsultasi WhatsApp</span>
            </a>
            <Link
              to="/collaboration"
              className="inline-flex items-center gap-2 border border-[#F5F0E6] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] hover:bg-[#F5F0E6] hover:text-[#17353C]"
            >
              <span>Ajukan Permintaan</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
