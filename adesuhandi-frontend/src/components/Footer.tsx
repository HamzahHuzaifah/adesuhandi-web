import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { ExLibrisStamp } from './EditorialPrimitives';

export const Footer: React.FC = () => {
  const { siteInfo } = useSite();
  return (
    <footer className="paper-grain relative overflow-hidden bg-[#17353C] text-[#F5F0E6] border-t border-[#264A52]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20 relative z-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 pb-14 border-b border-[#294B53]">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Link to="/" className="inline-block">
                  <span className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#F5F0E6]">
                    ADE SUHANDI<span className="text-[#C5A46D]">.</span>
                  </span>
                </Link>
                <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#C5A46D]">
                  {siteInfo.descriptor}
                </p>
              </div>
              <ExLibrisStamp size="sm" tone="gold" className="opacity-75 shrink-0" />
            </div>
            <p className="mt-5 font-serif text-lg italic text-[#EAE3D5]">
              &ldquo;{siteInfo.tagline}&rdquo;
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C7D0CE]">
              {siteInfo.footerAbout}
            </p>
          </div>

          {/* Works & Learning */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D] mb-4">
              Works
            </p>
            <ul className="space-y-2.5 text-sm text-[#D8DFDD]">
              <li><Link to="/about" className="hover:text-[#F5F0E6]">About</Link></li>
              <li><Link to="/books" className="hover:text-[#F5F0E6]">Books</Link></li>
              <li><Link to="/ideas" className="hover:text-[#F5F0E6]">Ideas</Link></li>
              <li><Link to="/journal" className="hover:text-[#F5F0E6]">Journal</Link></li>
            </ul>
          </div>

          {/* Ecosystem */}
          <div className="md:col-span-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D] mb-4">
              Ecosystem
            </p>
            <ul className="space-y-2.5 text-sm text-[#D8DFDD]">
              <li><Link to="/academy" className="hover:text-[#F5F0E6]">Academy</Link></li>
              <li><Link to="/media" className="hover:text-[#F5F0E6]">Media</Link></li>
              <li><Link to="/projects" className="hover:text-[#F5F0E6]">Projects</Link></li>
              <li><Link to="/services" className="hover:text-[#F5F0E6]">Services</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C5A46D] mb-4">
              Connection
            </p>
            <ul className="space-y-2.5 text-sm text-[#D8DFDD]">
              <li><Link to="/collaboration" className="hover:text-[#F5F0E6]">Collaboration</Link></li>
              <li><Link to="/contact" className="hover:text-[#F5F0E6]">Contact</Link></li>
              <li className="pt-2 text-xs text-[#A8B9B6]">{siteInfo.email}</li>
              <li>
                <a
                  href={`https://wa.me/${siteInfo.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#C5A46D] hover:text-[#F5F0E6]"
                >
                  <span>WhatsApp Official</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A8B9B6]">
          <p>&copy; {new Date().getFullYear()} {siteInfo.brand}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {siteInfo.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="uppercase tracking-[0.14em] hover:text-[#F5F0E6]"
              >
                {s.label}
              </a>
            ))}
            <Link
              to="/admin"
              className="uppercase tracking-[0.14em] text-[#C5A46D]/80 hover:text-[#F5F0E6]"
            >
              CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
