import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] text-[#1C2628]">
      <Header />
      <main key={pathname} className="flex-1 editorial-page-enter">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
