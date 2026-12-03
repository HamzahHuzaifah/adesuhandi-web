import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  number?: string;
  eyebrow: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  eyebrow,
  title,
  description,
  actionLabel,
  actionTo,
  dark = false,
}) => {
  return (
    <div
      className={`flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b pb-6 mb-10 ${
        dark ? 'border-[#2D4D54]' : 'border-[#DDD5C7]'
      }`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3 mb-3">
          {number && (
            <span className="text-xs font-medium tracking-[0.2em] text-[#C5A46D]">
              {number}
            </span>
          )}
          {number && (
            <span
              className={`h-px w-6 ${dark ? 'bg-[#C5A46D]/60' : 'bg-[#C5A46D]'}`}
            />
          )}
          <span
            className={`text-xs font-medium uppercase tracking-[0.18em] ${
              dark ? 'text-[#C5A46D]' : 'text-[#758B7D]'
            }`}
          >
            {eyebrow}
          </span>
        </div>
        <h2
          className={`font-serif text-3xl md:text-4xl font-medium leading-[1.18] tracking-[-0.01em] ${
            dark ? 'text-[#F5F0E6]' : 'text-[#17353C]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-base leading-relaxed ${
              dark ? 'text-[#D6D0C4]' : 'text-[#5A696C]'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={`editorial-link shrink-0 text-xs font-medium uppercase tracking-[0.16em] pb-1 ${
            dark ? 'text-[#F5F0E6]' : 'text-[#17353C]'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
};

/**
 * Minimalist classical library stamp (Ex-Libris AS) in pure line-art SVG
 */
export const ExLibrisStamp: React.FC<{
  className?: string;
  size?: 'sm' | 'md';
  tone?: 'gold' | 'teal' | 'ivory';
}> = ({ className = '', size = 'md', tone = 'gold' }) => {
  const dim = size === 'sm' ? 'h-16 w-16' : 'h-22 w-22';
  const stroke =
    tone === 'teal' ? '#17353C' : tone === 'ivory' ? '#F5F0E6' : '#C5A46D';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dim} select-none ${className}`}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="56" stroke={stroke} strokeWidth="1" />
      <circle
        cx="60"
        cy="60"
        r="50"
        stroke={stroke}
        strokeWidth="0.6"
        strokeDasharray="2 3"
      />
      <circle cx="60" cy="60" r="34" stroke={stroke} strokeWidth="0.8" />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        fill={stroke}
        fontFamily="Manrope, Inter, sans-serif"
        fontSize="22"
        fontWeight="600"
        letterSpacing="2"
      >
        AS
      </text>
      <text
        x="60"
        y="21"
        textAnchor="middle"
        fill={stroke}
        fontFamily="Manrope, Inter, sans-serif"
        fontSize="6.5"
        letterSpacing="2.4"
      >
        EX LIBRIS
      </text>
      <text
        x="60"
        y="104"
        textAnchor="middle"
        fill={stroke}
        fontFamily="Manrope, Inter, sans-serif"
        fontSize="6"
        letterSpacing="1.8"
      >
        PUSTAKA ADE
      </text>
    </svg>
  );
};

/**
 * Subtle monoline architectural/open-book watermark for editorial section corners
 */
export const MonolineBookWatermark: React.FC<{
  className?: string;
  tone?: 'teal' | 'ivory' | 'gold';
}> = ({ className = '', tone = 'teal' }) => {
  const stroke =
    tone === 'ivory' ? '#F5F0E6' : tone === 'gold' ? '#C5A46D' : '#17353C';
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Minimal open book geometry */}
      <path
        d="M110 30 C85 20, 45 20, 18 32 L18 122 C45 110, 85 110, 110 122 C135 110, 175 110, 202 122 L202 32 C175 20, 135 20, 110 30 Z"
        stroke={stroke}
        strokeWidth="1"
      />
      <line x1="110" y1="30" x2="110" y2="122" stroke={stroke} strokeWidth="1" />
      <line x1="34" y1="50" x2="92" y2="50" stroke={stroke} strokeWidth="0.7" />
      <line x1="34" y1="64" x2="88" y2="64" stroke={stroke} strokeWidth="0.7" />
      <line x1="34" y1="78" x2="92" y2="78" stroke={stroke} strokeWidth="0.7" />
      <line x1="34" y1="92" x2="76" y2="92" stroke={stroke} strokeWidth="0.7" />
      <line x1="128" y1="50" x2="186" y2="50" stroke={stroke} strokeWidth="0.7" />
      <line x1="128" y1="64" x2="182" y2="64" stroke={stroke} strokeWidth="0.7" />
      <line x1="128" y1="78" x2="186" y2="78" stroke={stroke} strokeWidth="0.7" />
      <line x1="128" y1="92" x2="170" y2="92" stroke={stroke} strokeWidth="0.7" />
      <path d="M10 130 L210 130" stroke={stroke} strokeWidth="0.6" strokeDasharray="3 4" />
    </svg>
  );
};

/**
 * Print-inspired ornamental chapter divider
 */
export const EditorialDivider: React.FC<{ label?: string }> = ({ label }) => {
  return (
    <div className="flex items-center gap-4 my-2" aria-hidden="true">
      <div className="flex-1 editorial-double-rule" />
      <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C5A46D] flex items-center gap-2">
        <span>&#10022;</span>
        {label && <span className="text-[#758B7D]">{label}</span>}
        {label && <span>&#10022;</span>}
      </span>
      <div className="flex-1 editorial-double-rule" />
    </div>
  );
};

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  meta?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  meta,
}) => {
  return (
    <section className="paper-grain relative overflow-hidden border-b border-[#DDD5C7] bg-[#FAF8F4]">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-22 relative z-10">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C5A46D]" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#758B7D]">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-medium leading-[1.12] text-[#17353C] tracking-[-0.01em]">
            {title}
          </h1>
          <p className="mt-5 text-base md:text-lg leading-relaxed text-[#5A696C]">
            {subtitle}
          </p>
          {meta && (
            <p className="mt-6 text-xs uppercase tracking-[0.16em] text-[#758B7D]">
              {meta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

interface EditorialFrameProps {
  label: string;
  caption?: string;
  aspect?: 'portrait' | 'landscape' | 'square' | 'wide';
  tone?: 'teal' | 'ivory' | 'sage' | 'charcoal';
  className?: string;
}

const ASPECT_MAP = {
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[16/10]',
  square: 'aspect-square',
  wide: 'aspect-[16/9]',
};

const TONE_MAP = {
  teal: 'bg-[#17353C] text-[#F5F0E6] border-[#264A52]',
  ivory: 'bg-[#EDE6D8] text-[#17353C] border-[#D7CEBE]',
  sage: 'bg-[#758B7D] text-[#FAF8F4] border-[#64786B]',
  charcoal: 'bg-[#223033] text-[#F5F0E6] border-[#34464A]',
};

export const EditorialFrame: React.FC<EditorialFrameProps> = ({
  label,
  caption,
  aspect = 'landscape',
  tone = 'ivory',
  className = '',
}) => {
  return (
    <div
      className={`paper-grain relative overflow-hidden border ${ASPECT_MAP[aspect]} ${TONE_MAP[tone]} ${className}`}
    >
      {/* Print crop / registration corners */}
      <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#C5A46D]/60 pointer-events-none" />
      <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#C5A46D]/60 pointer-events-none" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#C5A46D]/60 pointer-events-none" />
      <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#C5A46D]/60 pointer-events-none" />

      <div className="absolute inset-5 border border-current opacity-12 pointer-events-none" />
      <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-8">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] opacity-70">
          <span>ADESUHANDI.COM</span>
          <span>EDITORIAL ARCHIVE</span>
        </div>
        <div className="my-auto text-center px-2">
          <div className="mx-auto mb-3 h-px w-8 bg-[#C5A46D]" />
          <p className="font-serif text-lg md:text-xl italic leading-snug">
            {label}
          </p>
          {caption && (
            <p className="mt-2 text-xs opacity-75 max-w-xs mx-auto leading-relaxed">
              {caption}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] opacity-60">
          <span>VISUAL PLACEHOLDER</span>
          <span>FINAL ASSET VIA CMS</span>
        </div>
      </div>
    </div>
  );
};

interface BookCoverMockProps {
  title: string;
  subtitle?: string;
  category: string;
  tone: 'teal' | 'ivory' | 'sage' | 'charcoal' | 'burgundy';
  size?: 'sm' | 'md' | 'lg';
}

const BOOK_TONES = {
  teal: 'bg-[#17353C] text-[#F5F0E6] border-[#10272D]',
  ivory: 'bg-[#FAF8F4] text-[#17353C] border-[#D5CCB9]',
  sage: 'bg-[#4E6357] text-[#F5F0E6] border-[#3F5147]',
  charcoal: 'bg-[#232D2F] text-[#F5F0E6] border-[#182022]',
  burgundy: 'bg-[#4C2A2A] text-[#F5F0E6] border-[#3A1E1E]',
};

export const BookCoverMock: React.FC<BookCoverMockProps> = ({
  title,
  subtitle,
  category,
  tone,
  size = 'md',
}) => {
  const padding =
    size === 'sm' ? 'p-5' : size === 'lg' ? 'p-8 md:p-10' : 'p-6';
  const titleSize =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl md:text-3xl'
        : 'text-xl';

  return (
    <div
      className={`paper-grain relative aspect-[2/3] w-full border ${BOOK_TONES[tone]} ${padding} flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1 shadow-[4px_6px_0px_rgba(23,53,60,0.08)]`}
    >
      {/* Tactile hardcover/softcover spine crease (flat print lines, zero gradients) */}
      <div className="absolute left-3 top-0 bottom-0 w-px bg-black/20 pointer-events-none" />
      <div className="absolute left-[13px] top-0 bottom-0 w-px bg-white/15 pointer-events-none" />
      <div className="absolute left-5 top-0 bottom-0 w-px bg-current opacity-10 pointer-events-none" />

      <div className="pl-3 relative z-10 flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5A46D]">
            {category}
          </p>
          <div className="mt-3 h-px w-8 bg-[#C5A46D]" />
        </div>
        <span className="text-[10px] text-[#C5A46D]/80 font-serif italic">
          &#10022;
        </span>
      </div>

      <div className="pl-3 my-auto py-4 relative z-10">
        <h3 className={`font-serif font-medium leading-snug ${titleSize}`}>
          {title}
        </h3>
        {subtitle && (
          <p className="mt-2 text-xs leading-relaxed opacity-75 line-clamp-2">
            {subtitle}
          </p>
        )}
      </div>

      <div className="pl-3 pt-3 border-t border-current/15 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-80 relative z-10">
        <span>ADE SUHANDI</span>
        <span>PUSTAKA ADE</span>
      </div>
    </div>
  );
};
