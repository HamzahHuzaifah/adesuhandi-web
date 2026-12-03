import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api';
import {
  SITE_INFO,
  BOOKS,
  ARTICLES,
  JOURNAL_ENTRIES,
  ACADEMY_PROGRAMS,
  MEDIA_ITEMS,
  PROJECTS,
  SERVICES,
  ABOUT_JOURNEY,
  ABOUT_VALUES,
  COLLABORATION_TYPES,
  Book,
  Article,
  JournalEntry,
  AcademyProgram,
  MediaItem,
  ProjectItem,
  ServiceItem,
} from '../data/seed';

export interface HomePageContent {
  heroHeadline: string;
  heroHeadlineItalic: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroPhotoUrl: string;
  pillars: string[];
  aboutTitle: string;
  aboutQuote: string;
  aboutBody: string;
  aboutPhotoUrl: string;
  stats: { value: string; label: string }[];
  collabTitle: string;
  collabBody: string;
  newsletterTitle: string;
  newsletterBody: string;
}

export interface AboutPageContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  profilePhotoUrl: string;
  profileHeadline: string;
  profileParagraphs: string[];
  visionQuote: string;
  missions: string[];
  journey: { period: string; title: string; description: string }[];
  values: { title: string; desc: string }[];
  mediaKitBio: string;
  speakingTopics: string[];
}

export interface SiteContextValue {
  siteInfo: typeof SITE_INFO & { footerAbout: string };
  homeContent: HomePageContent;
  aboutContent: AboutPageContent;
  collabTypes: { title: string; desc: string }[];
  contactCategories: string[];
  books: (Book & { cover_image?: string | null })[];
  articles: (Article & { cover_image?: string | null })[];
  journal: (JournalEntry & { cover_image?: string | null })[];
  academy: AcademyProgram[];
  media: (MediaItem & { youtube_url?: string | null })[];
  projects: (ProjectItem & { cover_image?: string | null })[];
  services: ServiceItem[];
  isLiveBackend: boolean;
  refreshSite: () => Promise<void>;
}

const DEFAULT_HOME: HomePageContent = {
  heroHeadline: 'Gagasan yang Menyalakan.',
  heroHeadlineItalic: 'Karya yang Menggerakkan.',
  heroSubheadline:
    'Saya percaya bahwa setiap gagasan memiliki kekuatan untuk membuka cara pandang, mengubah kehidupan, dan menghadirkan perubahan. Melalui buku, pendidikan, komunikasi, literasi, dan kolaborasi, saya berupaya membangun ruang bertumbuh yang menghadirkan manfaat lebih luas bagi masyarakat.',
  heroPrimaryCta: 'Jelajahi Karya',
  heroSecondaryCta: "Let's Collaborate",
  heroPhotoUrl: '',
  pillars: ['Ideas', 'Books', 'Education', 'Media', 'Impact'],
  aboutTitle: 'Tentang Sebuah Perjalanan dan Gagasan',
  aboutQuote:
    'Pengetahuan tidak seharusnya berhenti sebagai gagasan, tetapi perlu diterjemahkan menjadi karya, gerakan, dan kontribusi nyata bagi masyarakat.',
  aboutBody:
    'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, penggerak literasi, dan pengembang ekosistem pendidikan. Melalui buku, ruang kelas, penyiaran, dan inisiatif kolaboratif, ia menghubungkan dunia gagasan dengan perubahan nyata.',
  aboutPhotoUrl: '',
  stats: [
    { value: '7+', label: 'Judul Buku' },
    { value: '4', label: 'Ekosistem Inisiatif' },
    { value: '6', label: 'Program Academy' },
  ],
  collabTitle: 'Mari Membangun Sesuatu yang Bermakna',
  collabBody:
    'Terbuka untuk undangan berbicara, pelatihan lembaga, kemitraan pendidikan, kolaborasi brand, sponsorship program, dan inisiatif CSR/TJSL di bidang literasi serta pemberdayaan masyarakat.',
  newsletterTitle: 'Catatan Gagasan Langsung ke Kotak Masuk Anda',
  newsletterBody:
    'Dapatkan esai pilihan, rekomendasi bacaan, kabar peluncuran buku, dan jadwal kelas terbaru dari ADESUHANDI.COM.',
};

const DEFAULT_ABOUT: AboutPageContent = {
  heroEyebrow: 'About — Tentang Ade Suhandi',
  heroTitle: 'Menerjemahkan Gagasan Menjadi Karya dan Gerakan',
  heroSubtitle:
    'Bukan sekadar biodata profesional, melainkan narasi perjalanan intelektual, nilai-nilai, pengalaman mengajar, kepenulisan, komunikasi, dan visi membangun ruang bertumbuh bagi masyarakat.',
  profilePhotoUrl: '',
  profileHeadline: 'Menulis untuk Menginspirasi, Berkarya untuk Menggerakkan Perubahan.',
  profileParagraphs: [
    'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, dan penggerak literasi yang aktif mengembangkan gagasan melalui buku, pendidikan, media, dan berbagai inisiatif kolaboratif.',
    'Dalam perjalanan profesionalnya, ia terlibat dalam pengembangan program penyiaran, pendidikan digital, pelatihan komunikasi, penguatan literasi, serta pendampingan ekosistem kreatif.',
    'Ia percaya bahwa pengetahuan tidak seharusnya berhenti menjadi gagasan di atas kertas, tetapi perlu diterjemahkan menjadi karya, ruang belajar, dan gerakan yang memberi manfaat nyata bagi kehidupan.',
  ],
  visionQuote:
    'Membangun rumah gagasan dan ekosistem kolaboratif yang menyalakan kesadaran, memperluas literasi, dan menggerakkan perubahan positif bagi masyarakat.',
  missions: [
    'Menghadirkan karya tulis dan buku yang relevan lintas generasi.',
    'Mengembangkan ruang belajar melalui Academy dan pelatihan.',
    'Menghubungkan pendidik, kreator, dan institusi dalam kolaborasi.',
  ],
  journey: ABOUT_JOURNEY,
  values: ABOUT_VALUES,
  mediaKitBio:
    'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, dan penggerak literasi. Ia menggagas Pustaka Ade, Cahaya Institute, Creator Connect Indonesia, dan Istimewa Academy untuk menghadirkan dampak nyata melalui gagasan dan kolaborasi.',
  speakingTopics: [
    'Pendidikan Digital & Masa Depan Guru',
    'Komunikasi Efektif & Public Speaking',
    'Literasi & Menulis Buku dari Pengalaman',
    'Broadcasting, Media & Personal Branding',
  ],
};

const DEFAULT_CONTACT_CATEGORIES = [
  'General Inquiry',
  'Book Purchase',
  'Speaking Invitation',
  'Training & Workshop',
  'Writing & Publishing Services',
  'Partnership & Sponsorship',
  'Media & Interview',
  'Other Inquiry',
];

const SiteContext = createContext<SiteContextValue>({
  siteInfo: {
    ...SITE_INFO,
    footerAbout:
      'Rumah digital bagi gagasan, karya buku, pendidikan, literasi, media, dan kolaborasi strategis Ade Suhandi.',
  },
  homeContent: DEFAULT_HOME,
  aboutContent: DEFAULT_ABOUT,
  collabTypes: COLLABORATION_TYPES,
  contactCategories: DEFAULT_CONTACT_CATEGORIES,
  books: BOOKS,
  articles: ARTICLES,
  journal: JOURNAL_ENTRIES,
  academy: ACADEMY_PROGRAMS,
  media: MEDIA_ITEMS,
  projects: PROJECTS,
  services: SERVICES,
  isLiveBackend: false,
  refreshSite: async () => {},
});

export const SiteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Omit<SiteContextValue, 'refreshSite'>>({
    siteInfo: {
      ...SITE_INFO,
      footerAbout:
        'Rumah digital bagi gagasan, karya buku, pendidikan, literasi, media, dan kolaborasi strategis Ade Suhandi.',
    },
    homeContent: DEFAULT_HOME,
    aboutContent: DEFAULT_ABOUT,
    collabTypes: COLLABORATION_TYPES,
    contactCategories: DEFAULT_CONTACT_CATEGORIES,
    books: BOOKS,
    articles: ARTICLES,
    journal: JOURNAL_ENTRIES,
    academy: ACADEMY_PROGRAMS,
    media: MEDIA_ITEMS,
    projects: PROJECTS,
    services: SERVICES,
    isLiveBackend: false,
  });

  const refreshSite = async () => {
    try {
      const [bootRes, booksRes, articlesRes, journalRes, academyRes, mediaRes, projectsRes, servicesRes] =
        await Promise.all([
          api.get('/public/bootstrap'),
          api.get('/public/books'),
          api.get('/public/articles'),
          api.get('/public/journal'),
          api.get('/public/academy'),
          api.get('/public/media'),
          api.get('/public/projects'),
          api.get('/public/services'),
        ]);

      const { settings = {}, socials = [], pages = {} } = bootRes.data || {};

      setState((prev) => ({
        siteInfo: {
          brand: settings.brand_name || prev.siteInfo.brand,
          domain: settings.domain || prev.siteInfo.domain,
          descriptor: settings.descriptor || prev.siteInfo.descriptor,
          tagline: settings.tagline || prev.siteInfo.tagline,
          roles: settings.roles_line || prev.siteInfo.roles,
          email: settings.email || prev.siteInfo.email,
          whatsappNumber: settings.whatsapp_number || prev.siteInfo.whatsappNumber,
          location: settings.location || prev.siteInfo.location,
          socials: Array.isArray(socials) && socials.length > 0 ? socials : prev.siteInfo.socials,
          footerAbout: settings.footer_about || prev.siteInfo.footerAbout,
        },
        homeContent: { ...DEFAULT_HOME, ...(pages.home || {}) },
        aboutContent: { ...DEFAULT_ABOUT, ...(pages.about || {}) },
        collabTypes:
          Array.isArray(pages.collaboration?.types) && pages.collaboration.types.length > 0
            ? pages.collaboration.types
            : prev.collabTypes,
        contactCategories:
          Array.isArray(pages.contact?.categories) && pages.contact.categories.length > 0
            ? pages.contact.categories
            : prev.contactCategories,
        books:
          Array.isArray(booksRes.data) && booksRes.data.length > 0
            ? (booksRes.data.map((b: Record<string, unknown>) => ({
                ...b,
                tone: (b.cover_tone || 'teal') as Book['tone'],
              })) as (Book & { cover_image?: string | null })[])
            : prev.books,
        articles: Array.isArray(articlesRes.data) && articlesRes.data.length > 0 ? articlesRes.data : prev.articles,
        journal: Array.isArray(journalRes.data) && journalRes.data.length > 0 ? journalRes.data : prev.journal,
        academy: Array.isArray(academyRes.data) && academyRes.data.length > 0 ? academyRes.data : prev.academy,
        media: Array.isArray(mediaRes.data) && mediaRes.data.length > 0 ? mediaRes.data : prev.media,
        projects: Array.isArray(projectsRes.data) && projectsRes.data.length > 0 ? projectsRes.data : prev.projects,
        services: Array.isArray(servicesRes.data) && servicesRes.data.length > 0 ? servicesRes.data : prev.services,
        isLiveBackend: true,
      }));
    } catch {
      // Graceful fallback to seed data when running frontend-only preview
    }
  };

  useEffect(() => {
    refreshSite();
  }, []);

  return (
    <SiteContext.Provider value={{ ...state, refreshSite }}>
      {children}
    </SiteContext.Provider>
  );
};

export function useSite() {
  return useContext(SiteContext);
}
