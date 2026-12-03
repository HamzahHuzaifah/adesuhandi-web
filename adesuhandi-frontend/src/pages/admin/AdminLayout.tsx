import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  BookOpen,
  Feather,
  NotebookPen,
  GraduationCap,
  Radio,
  Layers,
  Briefcase,
  Handshake,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import {
  TOKEN_KEY,
  clearAuthStorage,
  getStoredUser,
} from '../../lib/api';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Pages (Home & About)', to: '/admin/pages', icon: FileText },
  { label: 'Books', to: '/admin/collections/books', icon: BookOpen },
  { label: 'Ideas (Articles)', to: '/admin/collections/articles', icon: Feather },
  { label: 'Journal', to: '/admin/collections/journal', icon: NotebookPen },
  { label: 'Academy', to: '/admin/collections/academy', icon: GraduationCap },
  { label: 'Media', to: '/admin/collections/media', icon: Radio },
  { label: 'Projects', to: '/admin/collections/projects', icon: Layers },
  { label: 'Services', to: '/admin/collections/services', icon: Briefcase },
  { label: 'Collaborations', to: '/admin/inbox/collaborations', icon: Handshake },
  { label: 'Messages & Leads', to: '/admin/inbox/messages', icon: Mail },
  { label: 'Settings & Users', to: '/admin/settings', icon: Settings },
];

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const user = getStoredUser();

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  const handleLogout = () => {
    clearAuthStorage();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#1C2628] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#17353C] text-[#F5F0E6] border-r border-[#264A52] flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-[#264A52] flex items-center justify-between">
          <div>
            <p className="font-serif text-lg font-semibold tracking-[0.06em]">
              ADE SUHANDI<span className="text-[#C5A46D]">.</span>
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A46D]">
              CMS Panel
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-[#F5F0E6] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? 'bg-[#FAF8F4] text-[#17353C]'
                      : 'text-[#D0DBD9] hover:bg-[#1E434C] hover:text-[#F5F0E6]'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#264A52] space-y-3">
          {user && (
            <div className="px-2">
              <p className="text-xs font-medium text-[#F5F0E6] truncate">
                {user.name}
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#C5A46D]">
                {user.role.replace('_', ' ')}
              </p>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#2D555E] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[#D8DFDD] hover:bg-[#1E434C]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Lihat Web</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center border border-[#2D555E] p-2 text-[#D8DFDD] hover:bg-[#4C2A2A] cursor-pointer"
              title="Keluar"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-[#FAF8F4] border-b border-[#DDD5C7] px-6 py-4 flex items-center justify-between lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#17353C] cursor-pointer"
          >
            <Menu className="h-5 w-5" />
            <span>Menu CMS</span>
          </button>
          <span className="font-serif text-base text-[#17353C]">
            ADESUHANDI.COM
          </span>
        </header>

        <main className="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
