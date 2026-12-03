import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/seed';
import { PageHero, EditorialFrame } from '../components/EditorialPrimitives';

export const ProjectsPage: React.FC = () => {
  return (
    <div>
      <PageHero
        eyebrow="Projects — Proyek & Ekosistem"
        title="Dari Gagasan Menjadi Gerakan Nyata"
        subtitle="Berbagai inisiatif, gerakan literasi, lembaga pembelajaran, dan jaringan kreatif yang dirintis atau dikembangkan oleh Ade Suhandi. ADESUHANDI.COM hadir sebagai penghubung antar-ekosistem."
        meta="4 Ekosistem Utama • Pustaka Ade • Cahaya Institute • Creator Connect Indonesia • Istimewa Academy"
      />

      <section className="bg-[#F5F0E6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 space-y-10">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.slug}
              className="border border-[#DDD5C7] bg-[#FAF8F4] grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-[#DDD5C7] flex flex-col justify-center">
                <EditorialFrame
                  label={project.name}
                  caption={project.tagline}
                  aspect="landscape"
                  tone={idx % 2 === 0 ? 'teal' : 'ivory'}
                />
              </div>

              <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#758B7D]">
                    <span>0{idx + 1} — {project.focus}</span>
                    <span className="text-[#C5A46D]">{project.status}</span>
                  </div>

                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#17353C]">
                    {project.name}
                  </h2>
                  <p className="mt-2 font-serif text-base italic text-[#5A696C]">
                    {project.tagline}
                  </p>
                  <p className="mt-4 text-sm md:text-base leading-relaxed text-[#455457]">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.programs.map((prog) => (
                      <span
                        key={prog}
                        className="border border-[#DDD5C7] bg-[#F5F0E6] px-3 py-1 text-xs text-[#49575A]"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#E6DFD2] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 border border-[#17353C] bg-[#17353C] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#0F252A]"
                  >
                    <span>Lihat Profil Proyek</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    to="/collaboration"
                    className="editorial-link text-xs font-medium uppercase tracking-[0.14em] text-[#17353C]"
                  >
                    <span>Become a Partner</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
