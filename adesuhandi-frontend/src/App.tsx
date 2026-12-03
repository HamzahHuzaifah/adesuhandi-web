import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { BooksPage } from './pages/BooksPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { IdeasPage } from './pages/IdeasPage';
import { IdeaDetailPage } from './pages/IdeaDetailPage';
import { AcademyPage } from './pages/AcademyPage';
import { MediaPage } from './pages/MediaPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CollaborationPage } from './pages/CollaborationPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminPagesEditor } from './pages/admin/AdminPagesEditor';
import { AdminCollectionsPage } from './pages/admin/AdminCollectionsPage';
import { AdminInboxPage } from './pages/admin/AdminInboxPage';
import { AdminSettingsUsersPage } from './pages/admin/AdminSettingsUsersPage';

export const App: React.FC = () => {
  return (
    <SiteProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          {/* Public Editorial Website */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="books" element={<BooksPage />} />
            <Route path="books/:slug" element={<BookDetailPage />} />
            <Route path="ideas" element={<IdeasPage />} />
            <Route path="ideas/:slug" element={<IdeaDetailPage />} />
            <Route path="academy" element={<AcademyPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetailPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="services/:slug" element={<ServiceDetailPage />} />
            <Route path="collaboration" element={<CollaborationPage />} />
            <Route path="journal" element={<JournalPage />} />
            <Route path="contact" element={<ContactPage />} />
          </Route>

          {/* Admin CMS Panel */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="pages" element={<AdminPagesEditor />} />
            <Route path="collections/:type" element={<AdminCollectionsPage />} />
            <Route path="inbox/:tab" element={<AdminInboxPage />} />
            <Route path="settings" element={<AdminSettingsUsersPage />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </SiteProvider>
  );
};

export default App;
