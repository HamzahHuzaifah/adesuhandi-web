import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const ECOSYSTEM_LINKS = [
  { label: 'Media', to: '/media', desc: 'Podcast, video, dan penyiaran' },
  { label: 'Projects', to: '/projects', desc: 'Pustaka Ade, Cahaya Institute, dll.' },
  { label: 'Services', to: '/services', desc: 'Layanan profesional & konsultasi' },
  { label: 'Journal', to: '/journal', desc: 'Catatan perjalanan & aktivitas' },
];

const NAV_GROUPS = [
  {
    group: 'Identity',
    caption: 'Mengenal siapa Ade Suhandi',
    items: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
    ],
  },
  {
    group: 'Intellectual Works',
    caption: 'Menjelajahi karya dan pemikiran',
    items: [
      { label: 'Books', to: '/books' },
      { label: 'Ideas', to: '/ideas' },
      { label: 'Journal', to: '/journal' },
    ],
  },
  {
    group: 'Development & Media',
    caption: 'Mengembangkan pengetahuan dan komunikasi',
    items: [
      { label: 'Academy', to: '/academy' },
      { label: 'Media', to: '/media' },
    ],
  },
  {
    group: 'Ecosystem & Opportunity',
    caption: 'Mengenal inisiatif dan peluang profesional',
    items: [
      { label: 'Projects', to: '/projects' },
      { label: 'Services', to: '/services' },
      { label: 'Collaboration', to: '/collaboration' },
    ],
  },
  {
    group: 'Connection',
    caption: 'Membangun komunikasi',
    items: [{ label: 'Contact', to: '/contact' }],
  },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isEcosystemActive = ECOSYSTEM_LINKS.some((item) =>
    location.pathname.startsWith(item.to)
  );

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] font-medium tracking-[0.04em] transition-colors py-1 border-b ${
      isActive
        ? 'text-[#17353C] border-[#C5A46D]'
        : 'text-[#4B5A5D] border-transparent hover:text-[#17353C]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#DDD5C7] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand */}
        <Link to="/" className="group flex flex-col">
          <span className="font-serif text-xl md:text-2xl font-semibold tracking-[0.06em] text-[#17353C]">
            ADE SUHANDI<span className="text-[#C5A46D]">.</span>
          </span>
          <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#758B7D]">
            The Ideas &amp; Impact Platform
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
          <NavLink to="/books" className={navClass}>
            Books
          </NavLink>
          <NavLink to="/ideas" className={navClass}>
            Ideas
          </NavLink>
          <NavLink to="/academy" className={navClass}>
            Academy
          </NavLink>

          {/* Grouped Ecosystem Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              className={`inline-flex items-center gap-1 text-[13px] font-medium tracking-[0.04em] transition-colors py-1 border-b cursor-pointer ${
                isEcosystemActive || dropdownOpen
                  ? 'text-[#17353C] border-[#C5A46D]'
                  : 'text-[#4B5A5D] border-transparent hover:text-[#17353C]'
              }`}
              aria-expanded={dropdownOpen}
            >
              <span>Ecosystem</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-4 w-72 border border-[#DDD5C7] bg-[#FAF8F4] p-2 shadow-sm">
                <div className="px-3 py-2 border-b border-[#E7E0D3] mb-1">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#758B7D]">
                    Media, Projects &amp; Practice
                  </p>
                </div>
                {ECOSYSTEM_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3 py-2.5 transition-colors hover:bg-[#F0EAE0]"
                  >
                    <p className="text-sm font-medium text-[#17353C]">
                      {item.label}
                    </p>
                    <p className="text-xs text-[#5A696C] mt-0.5">{item.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/contact" className={navClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link
            to="/collaboration"
            className="hidden sm:inline-flex items-center border border-[#17353C] bg-[#17353C] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F0E6] transition-colors hover:bg-[#0F252A]"
          >
            Let&apos;s Collaborate
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex lg:hidden items-center justify-center border border-[#DDD5C7] p-2 text-[#17353C] hover:bg-[#EFE9DD] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Full Grouped Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDD5C7] bg-[#FAF8F4] max-h-[82vh] overflow-y-auto">
          <div className="mx-auto max-w-6xl px-6 py-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {NAV_GROUPS.map((group) => (
              <div key={group.group} className="border-t border-[#E6DFD2] pt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C5A46D]">
                  {group.group}
                </p>
                <p className="text-xs text-[#5A696C] mt-0.5 mb-3">
                  {group.caption}
                </p>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="block font-serif text-lg text-[#17353C] hover:text-[#758B7D]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
