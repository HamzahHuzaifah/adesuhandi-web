"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.runInitialSeedIfNeeded = runInitialSeedIfNeeded;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const db_1 = require("../config/db");
const DEFAULT_SETTINGS = [
    { key: 'brand_name', group: 'identity', label: 'Nama Brand', value: 'Ade Suhandi' },
    { key: 'domain', group: 'identity', label: 'Domain Utama', value: 'adesuhandi.com' },
    { key: 'descriptor', group: 'identity', label: 'Descriptor', value: 'The Ideas & Impact Platform' },
    { key: 'tagline', group: 'identity', label: 'Tagline Utama', value: 'Menyalakan Gagasan, Menggerakkan Perubahan.' },
    { key: 'roles_line', group: 'identity', label: 'Baris Peran', value: 'Writer • Educator • Communication Practitioner' },
    { key: 'email', group: 'contact', label: 'Email Resmi', value: 'hello@adesuhandi.com' },
    { key: 'whatsapp_number', group: 'contact', label: 'Nomor WhatsApp (62...)', value: '6281234567890' },
    { key: 'location', group: 'contact', label: 'Lokasi / Alamat', value: 'Jakarta, Indonesia' },
    {
        key: 'socials_json',
        group: 'social',
        label: 'Tautan Media Sosial (JSON)',
        value: JSON.stringify([
            { label: 'Instagram', url: 'https://instagram.com' },
            { label: 'YouTube', url: 'https://youtube.com' },
            { label: 'LinkedIn', url: 'https://linkedin.com' },
            { label: 'TikTok', url: 'https://tiktok.com' },
        ]),
    },
    {
        key: 'footer_about',
        group: 'footer',
        label: 'Deskripsi Singkat Footer',
        value: 'Rumah digital bagi gagasan, karya buku, pendidikan, literasi, media, dan kolaborasi strategis Ade Suhandi.',
    },
    {
        key: 'seo_title',
        group: 'seo',
        label: 'Default SEO Title',
        value: 'Ade Suhandi — The Ideas & Impact Platform',
    },
    {
        key: 'seo_description',
        group: 'seo',
        label: 'Default SEO Meta Description',
        value: 'Menyalakan Gagasan, Menggerakkan Perubahan. Rumah digital bagi buku, gagasan, pendidikan, literasi, media, dan kolaborasi Ade Suhandi.',
    },
    { key: 'ga4_measurement_id', group: 'seo', label: 'Google Analytics 4 ID', value: '' },
];
const DEFAULT_PAGES = [
    {
        page_key: 'home',
        title: 'Beranda (Home)',
        content: {
            heroHeadline: 'Gagasan yang Menyalakan.',
            heroHeadlineItalic: 'Karya yang Menggerakkan.',
            heroSubheadline: 'Saya percaya bahwa setiap gagasan memiliki kekuatan untuk membuka cara pandang, mengubah kehidupan, dan menghadirkan perubahan. Melalui buku, pendidikan, komunikasi, literasi, dan kolaborasi, saya berupaya membangun ruang bertumbuh yang menghadirkan manfaat lebih luas bagi masyarakat.',
            heroPrimaryCta: 'Jelajahi Karya',
            heroSecondaryCta: "Let's Collaborate",
            heroPhotoUrl: '',
            pillars: ['Ideas', 'Books', 'Education', 'Media', 'Impact'],
            aboutTitle: 'Tentang Sebuah Perjalanan dan Gagasan',
            aboutQuote: 'Pengetahuan tidak seharusnya berhenti sebagai gagasan, tetapi perlu diterjemahkan menjadi karya, gerakan, dan kontribusi nyata bagi masyarakat.',
            aboutBody: 'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, penggerak literasi, dan pengembang ekosistem pendidikan. Melalui buku, ruang kelas, penyiaran, dan inisiatif kolaboratif, ia menghubungkan dunia gagasan dengan perubahan nyata.',
            aboutPhotoUrl: '',
            stats: [
                { value: '7+', label: 'Judul Buku' },
                { value: '4', label: 'Ekosistem Inisiatif' },
                { value: '6', label: 'Program Academy' },
            ],
            collabTitle: 'Mari Membangun Sesuatu yang Bermakna',
            collabBody: 'Terbuka untuk undangan berbicara, pelatihan lembaga, kemitraan pendidikan, kolaborasi brand, sponsorship program, dan inisiatif CSR/TJSL di bidang literasi serta pemberdayaan masyarakat.',
            newsletterTitle: 'Catatan Gagasan Langsung ke Kotak Masuk Anda',
            newsletterBody: 'Dapatkan esai pilihan, rekomendasi bacaan, kabar peluncuran buku, dan jadwal kelas terbaru dari ADESUHANDI.COM.',
        },
    },
    {
        page_key: 'about',
        title: 'Tentang Ade Suhandi (About)',
        content: {
            heroEyebrow: 'About — Tentang Ade Suhandi',
            heroTitle: 'Menerjemahkan Gagasan Menjadi Karya dan Gerakan',
            heroSubtitle: 'Bukan sekadar biodata profesional, melainkan narasi perjalanan intelektual, nilai-nilai, pengalaman mengajar, kepenulisan, komunikasi, dan visi membangun ruang bertumbuh bagi masyarakat.',
            profilePhotoUrl: '',
            profileHeadline: 'Menulis untuk Menginspirasi, Berkarya untuk Menggerakkan Perubahan.',
            profileParagraphs: [
                'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, dan penggerak literasi yang aktif mengembangkan gagasan melalui buku, pendidikan, media, dan berbagai inisiatif kolaboratif.',
                'Dalam perjalanan profesionalnya, ia terlibat dalam pengembangan program penyiaran, pendidikan digital, pelatihan komunikasi, penguatan literasi, serta pendampingan ekosistem kreatif.',
                'Ia percaya bahwa pengetahuan tidak seharusnya berhenti menjadi gagasan di atas kertas, tetapi perlu diterjemahkan menjadi karya, ruang belajar, dan gerakan yang memberi manfaat nyata bagi kehidupan.',
            ],
            visionQuote: 'Membangun rumah gagasan dan ekosistem kolaboratif yang menyalakan kesadaran, memperluas literasi, dan menggerakkan perubahan positif bagi masyarakat.',
            missions: [
                'Menghadirkan karya tulis dan buku yang relevan lintas generasi.',
                'Mengembangkan ruang belajar melalui Academy dan pelatihan.',
                'Menghubungkan pendidik, kreator, dan institusi dalam kolaborasi.',
            ],
            journey: [
                {
                    period: 'Kepenulisan & Literasi',
                    title: 'Menyalakan Gagasan Melalui Buku dan Ruang Baca',
                    description: 'Aktif menulis buku bertema pengembangan diri, pendidikan, keluarga, refleksi spiritual, dan sosial, serta merintis Pustaka Ade sebagai rumah dokumentasi karya dan gerakan literasi.',
                },
                {
                    period: 'Pendidikan & Pengajaran',
                    title: 'Mengembangkan Ruang Belajar yang Humanis',
                    description: 'Terlibat dalam kegiatan mengajar, pelatihan guru, pengembangan pendidikan digital, serta inisiatif Cahaya Institute dan Istimewa Academy untuk memperkuat kapasitas pendidik dan keluarga.',
                },
                {
                    period: 'Komunikasi & Penyiaran',
                    title: 'Praktik Media, Broadcasting, dan Dialog Publik',
                    description: 'Berkiprah sebagai praktisi komunikasi dan broadcaster, mengembangkan program percakapan seperti Enjoy the Talk dan Suara dari Halaman Buku serta mendampingi produksi program penyiaran.',
                },
                {
                    period: 'Ekosistem & Kolaborasi',
                    title: 'Menghubungkan Kreator, Lembaga, dan Gerakan Sosial',
                    description: 'Membangun Creator Connect Indonesia dan berbagai kemitraan lintas sektor agar gagasan intelektual bertumbuh menjadi program kolaboratif yang memberi manfaat nyata.',
                },
            ],
            values: [
                {
                    title: 'Gagasan yang Membumi',
                    desc: 'Pengetahuan tidak berhenti di menara gading, tetapi diterjemahkan menjadi karya dan langkah nyata.',
                },
                {
                    title: 'Pendidikan yang Humanis',
                    desc: 'Teknologi adalah alat bantu; inti pendidikan tetap pada empati, karakter, dan keteladanan.',
                },
                {
                    title: 'Komunikasi yang Jernih',
                    desc: 'Berbicara dengan integritas, mendengar dengan utuh, dan menghadirkan dialog yang mencerahkan.',
                },
                {
                    title: 'Kolaborasi Berdampak',
                    desc: 'Perubahan besar tumbuh ketika individu, komunitas, dan institusi berjalan bersama.',
                },
            ],
            mediaKitBio: 'Ade Suhandi adalah penulis, educator, praktisi komunikasi, broadcaster, dan penggerak literasi. Ia menggagas Pustaka Ade, Cahaya Institute, Creator Connect Indonesia, dan Istimewa Academy untuk menghadirkan dampak nyata melalui gagasan dan kolaborasi.',
            speakingTopics: [
                'Pendidikan Digital & Masa Depan Guru',
                'Komunikasi Efektif & Public Speaking',
                'Literasi & Menulis Buku dari Pengalaman',
                'Broadcasting, Media & Personal Branding',
            ],
        },
    },
    {
        page_key: 'collaboration',
        title: 'Kolaborasi & Kemitraan',
        content: {
            heroEyebrow: 'Collaboration — Kerja Sama & Kemitraan',
            heroTitle: 'Setiap Perubahan Besar Dimulai dari Pertemuan Dua Gagasan',
            heroSubtitle: 'Saya terbuka untuk membangun kolaborasi bersama individu, komunitas, institusi pendidikan, media, perusahaan, dan organisasi yang memiliki semangat menghadirkan dampak positif melalui pendidikan, literasi, komunikasi, dan kreativitas.',
            types: [
                { title: 'Speaking Invitation', desc: 'Undangan sebagai pembicara seminar, keynote speaker, moderator, atau narasumber forum publik.' },
                { title: 'Training Partnership', desc: 'Kerja sama pelatihan komunikasi, kepenulisan, broadcasting, dan pengembangan kapasitas tim.' },
                { title: 'Education Partnership', desc: 'Kolaborasi strategis bersama sekolah, kampus, yayasan, dan lembaga pendidikan.' },
                { title: 'Brand Partnership', desc: 'Kerja sama kampanye bermakna, aktivasi brand, dan kolaborasi konten yang selaras dengan nilai.' },
                { title: 'Sponsorship', desc: 'Dukungan sponsorship untuk program literasi, peluncuran buku, podcast, dan kegiatan edukasi.' },
                { title: 'CSR & Social Impact', desc: 'Kolaborasi program tanggung jawab sosial (CSR/TJSL) di bidang literasi, pendidikan, dan pemberdayaan.' },
                { title: 'Media Partnership', desc: 'Kolaborasi produksi konten, wawancara, liputan, dan publikasi lintas platform media.' },
                { title: 'Community Partnership', desc: 'Pengembangan komunitas pembaca, penulis, pendidik, dan gerakan sosial yang berkelanjutan.' },
            ],
        },
    },
    {
        page_key: 'contact',
        title: 'Hubungi Ade Suhandi (Contact)',
        content: {
            heroEyebrow: 'Contact — Hubungi Ade Suhandi',
            heroTitle: 'Mulai Percakapan dan Peluang Baru',
            heroSubtitle: 'Terima kasih telah berkunjung. Setiap pesan, pertanyaan, gagasan, dan peluang kolaborasi adalah bagian dari pertemuan yang mungkin melahirkan sesuatu yang lebih besar.',
            categories: [
                'General Inquiry',
                'Book Purchase',
                'Speaking Invitation',
                'Training & Workshop',
                'Writing & Publishing Services',
                'Partnership & Sponsorship',
                'Media & Interview',
                'Other Inquiry',
            ],
        },
    },
];
async function runInitialSeedIfNeeded() {
    try {
        // 1. Ensure default Super Admin exists
        const [users] = await db_1.pool.query('SELECT COUNT(*) AS cnt FROM users');
        if (Number(users[0]?.cnt || 0) === 0) {
            const hash = await bcryptjs_1.default.hash('Admin123!', 10);
            await db_1.pool.query('INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)', ['Ade Suhandi (Super Admin)', 'admin@adesuhandi.com', hash, 'super_admin']);
            console.log('[Seed] Default Super Admin created: admin@adesuhandi.com / Admin123!');
        }
        // 2. Seed site_settings if empty
        const [settings] = await db_1.pool.query('SELECT COUNT(*) AS cnt FROM site_settings');
        if (Number(settings[0]?.cnt || 0) === 0) {
            for (const s of DEFAULT_SETTINGS) {
                await db_1.pool.query('INSERT IGNORE INTO site_settings (setting_key, setting_group, label, setting_value) VALUES (?, ?, ?, ?)', [s.key, s.group, s.label, s.value]);
            }
            console.log('[Seed] Default site_settings inserted.');
        }
        // 3. Seed page_contents if empty
        const [pages] = await db_1.pool.query('SELECT COUNT(*) AS cnt FROM page_contents');
        if (Number(pages[0]?.cnt || 0) === 0) {
            for (const p of DEFAULT_PAGES) {
                await db_1.pool.query('INSERT IGNORE INTO page_contents (page_key, title, content_json) VALUES (?, ?, ?)', [p.page_key, p.title, JSON.stringify(p.content)]);
            }
            console.log('[Seed] Default page_contents inserted.');
        }
        // 4. Seed initial books if empty
        const [books] = await db_1.pool.query('SELECT COUNT(*) AS cnt FROM books');
        if (Number(books[0]?.cnt || 0) === 0) {
            const initialBooks = [
                ['nyalakan-mimpimu', 'Nyalakan Mimpimu', 'Merawat Keberanian untuk Bertumbuh di Tengah Perubahan', 'Self-Development', '2024', 'Pustaka Ade', '978-623-0000-01-1', 216, 'Softcover & E-Book', 'Rp89.000', 'teal', 1, 1],
                ['kelas-tanpa-dinding', 'Kelas Tanpa Dinding', 'Membaca Masa Depan Pendidikan, Guru, dan Pembelajaran Digital', 'Pendidikan', '2024', 'Pustaka Ade', '978-623-0000-02-8', 248, 'Softcover & E-Book', 'Rp95.000', 'ivory', 1, 2],
                ['lelah-menjadi-manusia-tenang-menjadi-hamba', 'Lelah Menjadi Manusia, Tenang Menjadi Hamba', 'Catatan Refleksi Menemukan Jeda di Tengah Bisingnya Kehidupan', 'Refleksi Spiritual', '2025', 'Pustaka Ade', '978-623-0000-03-5', 204, 'Softcover & E-Book', 'Rp92.000', 'sage', 1, 3],
                ['hidup-tenang-di-usia-50-tahun', 'Hidup Tenang di Usia 50 Tahun', 'Menata Makna, Kesehatan Jiwa, dan Warisan Karya di Paruh Kedua Hidup', 'Pengembangan Diri', '2025', 'Pustaka Ade', '978-623-0000-04-2', 224, 'Softcover', 'Rp98.000', 'charcoal', 0, 4],
                ['cahaya-di-ujung-lelah-ayah', 'Cahaya di Ujung Lelah Ayah', 'Kisah Sunyi, Pengorbanan, dan Cinta yang Jarang Terucap', 'Keluarga', '2024', 'Pustaka Ade', '978-623-0000-05-9', 192, 'Softcover', 'Rp85.000', 'burgundy', 0, 5],
                ['ibu-pintu-surga-yang-terlupa', 'Ibu, Pintu Surga yang Terlupa', 'Mengingat Kembali Kasih Paling Tulus di Tengah Kesibukan Dunia', 'Keluarga', '2024', 'Pustaka Ade', '978-623-0000-06-6', 196, 'Softcover', 'Rp85.000', 'ivory', 0, 6],
                ['negeri-dalam-angka-rakyat-dalam-cerita', 'Negeri Dalam Angka, Rakyat Dalam Cerita', 'Esai Kemanusiaan, Literasi Publik, dan Refleksi Kebangsaan', 'Refleksi Sosial', '2025', 'Pustaka Ade', '978-623-0000-07-3', 260, 'Softcover & E-Book', 'Rp99.000', 'teal', 0, 7],
            ];
            for (const b of initialBooks) {
                await db_1.pool.query(`INSERT INTO books
           (slug, title, subtitle, category, year, publisher, isbn, pages, format, price, cover_tone, featured, sort_order, synopsis_json, excerpts_json, toc_json, testimonials_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
                    ...b,
                    JSON.stringify(['Sinopsis lengkap buku ini dapat diperbarui langsung melalui Admin Dashboard ADESUHANDI.COM.']),
                    JSON.stringify(['Setiap gagasan yang dirawat dengan ketekunan akan menemukan jalannya menuju perubahan nyata.']),
                    JSON.stringify(['Bab 1 — Pendahuluan', 'Bab 2 — Inti Gagasan', 'Bab 3 — Refleksi & Aksi']),
                    JSON.stringify([{ quote: 'Bacaan yang hangat, jernih, dan menggugah.', author: 'Pembaca', role: 'Komunitas Literasi' }]),
                ]);
            }
            console.log('[Seed] 7 initial books inserted.');
        }
        // 5. Seed initial projects if empty
        const [projects] = await db_1.pool.query('SELECT COUNT(*) AS cnt FROM projects');
        if (Number(projects[0]?.cnt || 0) === 0) {
            const initialProjects = [
                ['pustaka-ade', 'Pustaka Ade', 'Ruang Literasi, Dokumentasi Karya, dan Warisan Intelektual', 'Literasi & Penerbitan', 'Aktif', 'Rumah karya, katalog buku, pengembangan e-book, perpustakaan gagasan, dan inisiatif penerbitan.', 1],
                ['cahaya-institute', 'Cahaya Institute', 'Ekosistem Pendidikan, Literasi, Komunikasi, dan Pemberdayaan Masyarakat', 'Pendidikan & Pemberdayaan', 'Aktif', 'Inisiatif pengembangan kapasitas guru, pelatihan komunikasi, penguatan literasi, dan pemberdayaan komunitas.', 2],
                ['creator-connect-indonesia', 'Creator Connect Indonesia', 'Jaringan Kreator, Kolaborasi Brand, dan Ekosistem Ekonomi Kreatif', 'Jaringan Kreator & Kolaborasi', 'Aktif', 'Ruang temu kreator konten, penulis, affiliate, dan brand untuk kolaborasi kreatif berkelanjutan.', 3],
                ['istimewa-academy', 'Istimewa Academy', 'Ruang Edukasi, Pendampingan, dan Penguatan Pendidikan Inklusif', 'Pendidikan Inklusif & Keluarga', 'Aktif', 'Inisiatif pembelajaran, pendampingan orang tua, dan penguatan kapasitas pendidik pendidikan inklusif.', 4],
            ];
            for (const p of initialProjects) {
                await db_1.pool.query(`INSERT INTO projects
           (slug, name, tagline, focus, status_label, summary, sort_order, background, vision, mission_json, programs_json, impact_json, collaboration_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
                    ...p,
                    'Latar belakang inisiatif ini dapat dikelola penuh melalui Admin Dashboard.',
                    'Menghadirkan dampak nyata melalui pendidikan, literasi, komunikasi, dan kolaborasi.',
                    JSON.stringify(['Mengembangkan program terstruktur', 'Memperluas kolaborasi lintas pihak']),
                    JSON.stringify(['Program Utama 1', 'Program Utama 2']),
                    JSON.stringify(['Capaian terverifikasi diperbarui melalui CMS']),
                    JSON.stringify(['Kemitraan program', 'Sponsorship & CSR/TJSL']),
                ]);
            }
            console.log('[Seed] 4 initial projects inserted.');
        }
    }
    catch (err) {
        console.warn('[Seed] Skipped (DB not ready or tables not imported yet):', err.message);
    }
}
