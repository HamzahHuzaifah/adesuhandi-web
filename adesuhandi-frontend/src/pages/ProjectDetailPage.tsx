import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/seed';
import { EditorialFrame } from '../components/EditorialPrimitives';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl text-[#17353C]">
          Proyek tidak ditemukan
        </h1>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#17353C] underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Daftar Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F0E6]">
      <div className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5A696C] hover:text-[#17353C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali ke Projects</span>
          </Link>
        </div>
      </div>

      {/* Header */}
      <section className="border-b border-[#DDD5C7] bg-[#FAF8F4]">
        <div className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D]">
              {project.focus} &middot; {project.status}
            </p>
            <h1 className="mt-3 font-serif text-4xl md:text-5xl font-medium text-[#17353C]">
              {project.name}
            </h1>
            <p className="mt-3 font-serif text-xl italic text-[#5A696C]">
              {project.tagline}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#455457]">
              {project.background}
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialFrame
              label={project.name}
              caption="Identitas visual & dokumentasi kegiatan inisiatif."
              aspect="landscape"
              tone="teal"
            />
          </div>
        </div>
      </section>

      {/* Details Grid */}
      <section className="mx-auto max-w-6xl px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D]">
            Visi &amp; Misi
          </p>
          <p className="mt-4 font-serif text-xl italic text-[#17353C] leading-snug">
            &ldquo;{project.vision}&rdquo;
          </p>
          <ul className="mt-6 space-y-3 text-sm text-[#455457]">
            {project.mission.map((m) => (
              <li key={m} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#758B7D] shrink-0 mt-0.5" />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#DDD5C7] bg-[#FAF8F4] p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#C5A46D]">
            Program Utama &amp; Capaian
          </p>
          <ul className="mt-4 space-y-2.5 text-sm text-[#1C2628]">
            {project.programs.map((p) => (
              <li key={p} className="pb-2.5 border-b border-[#EAE2D3] last:border-b-0">
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[#758B7D]">
            Dampak &amp; Jejak Aktivitas
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#455457]">
            {project.impact.map((imp) => (
              <li key={imp}>• {imp}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Collaboration Strip */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="border border-[#17353C] bg-[#17353C] text-[#F5F0E6] p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
              Peluang Kemitraan — {project.name}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#D8DFDD]">
              {project.collaborationOpportunities.map((op) => (
                <li key={op}>• {op}</li>
              ))}
            </ul>
          </div>
          <Link
            to="/collaboration"
            className="inline-flex items-center justify-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#17353C] hover:bg-[#F5F0E6] hover:border-[#F5F0E6] shrink-0"
          >
            <span>Ajukan Kemitraan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
