export interface Book {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  publisher: string;
  isbn: string;
  pages: number;
  format: string;
  price: string;
  featured: boolean;
  tone: 'teal' | 'ivory' | 'sage' | 'charcoal' | 'burgundy';
  synopsis: string[];
  excerpts: string[];
  toc: string[];
  testimonials: { quote: string; author: string; role: string }[];
}

export interface Article {
  slug: string;
  title: string;
  category:
    | 'Education'
    | 'Communication'
    | 'Literacy'
    | 'Self Development'
    | 'Social Reflection'
    | 'Spiritual Reflection';
  date: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  body: string[];
  pullQuote: string;
}

export interface AcademyProgram {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  format: string;
  duration: string;
  schedule: string;
  level: string;
  summary: string;
  outcomes: string[];
  syllabus: string[];
}

export interface MediaItem {
  id: string;
  title: string;
  program: string;
  category:
    | 'Podcast'
    | 'Video Inspirasi'
    | 'Interview'
    | 'Broadcasting'
    | 'Dokumentasi'
    | 'Behind the Book';
  date: string;
  duration: string;
  summary: string;
  youtubeId?: string;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  focus: string;
  status: string;
  summary: string;
  background: string;
  vision: string;
  mission: string[];
  programs: string[];
  impact: string[];
  collaborationOpportunities: string[];
  websiteUrl?: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  audience: string;
  format: string;
  description: string;
  benefits: string[];
  workflow: string[];
  deliverables: string[];
}

export interface JournalEntry {
  slug: string;
  title: string;
  category: string;
  date: string;
  location: string;
  summary: string;
  story: string[];
  caption: string;
}

export const SITE_INFO = {
  brand: 'Ade Suhandi',
  domain: 'adesuhandi.com',
  descriptor: 'The Ideas & Impact Platform',
  tagline: 'Menyalakan Gagasan, Menggerakkan Perubahan.',
  roles: 'Writer • Educator • Communication Practitioner',
  email: 'hello@adesuhandi.com',
  whatsappNumber: '6281234567890',
  location: 'Jakarta, Indonesia',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com' },
    { label: 'YouTube', url: 'https://youtube.com' },
    { label: 'LinkedIn', url: 'https://linkedin.com' },
    { label: 'TikTok', url: 'https://tiktok.com' },
  ],
};

export const BOOKS: Book[] = [
  {
    slug: 'nyalakan-mimpimu',
    title: 'Nyalakan Mimpimu',
    subtitle: 'Merawat Keberanian untuk Bertumbuh di Tengah Perubahan',
    category: 'Self-Development',
    year: '2024',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-01-1',
    pages: 216,
    format: 'Softcover & E-Book',
    price: 'Rp89.000',
    featured: true,
    tone: 'teal',
    synopsis: [
      'Banyak orang berhenti bermimpi bukan karena tidak mampu, melainkan karena terlalu lama membiarkan keraguan mengambil alih arah hidupnya.',
      'Nyalakan Mimpimu mengajak pembaca menata ulang cara pandang terhadap potensi diri, disiplin berkarya, dan keberanian memulai langkah kecil yang konsisten.',
    ],
    excerpts: [
      'Mimpi tidak pernah menuntut kita menjadi sempurna hari ini; ia hanya meminta kita setia menyalakan cahaya kecil setiap hari.',
      'Perubahan besar dalam hidup hampir selalu dimulai dari keputusan sunyi yang kita jaga saat tidak ada siapa pun yang melihat.',
    ],
    toc: [
      'Bab 1 — Mengapa Mimpi Sering Padam Sebelum Tumbuh',
      'Bab 2 — Mengenali Panggilan dan Kekuatan Diri',
      'Bab 3 — Disiplin Harian yang Mengubah Arah Hidup',
      'Bab 4 — Bertumbuh Bersama Lingkungan yang Sehat',
      'Bab 5 — Dari Gagasan Menjadi Karya Nyata',
    ],
    testimonials: [
      {
        quote: 'Bahasanya hangat, reflektif, dan langsung menggerakkan. Buku ini seperti teman diskusi yang jujur.',
        author: 'Rina Kusuma',
        role: 'Pendidik & Pembaca',
      },
      {
        quote: 'Cocok untuk mahasiswa maupun profesional muda yang sedang mencari arah dan semangat berkarya.',
        author: 'Fajar Pratama',
        role: 'Komunitas Literasi Jakarta',
      },
    ],
  },
  {
    slug: 'kelas-tanpa-dinding',
    title: 'Kelas Tanpa Dinding',
    subtitle: 'Membaca Masa Depan Pendidikan, Guru, dan Pembelajaran Digital',
    category: 'Pendidikan',
    year: '2024',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-02-8',
    pages: 248,
    format: 'Softcover & E-Book',
    price: 'Rp95.000',
    featured: true,
    tone: 'ivory',
    synopsis: [
      'Ruang belajar tidak lagi dibatasi empat dinding dan papan tulis. Era digital membuka cakrawala baru sekaligus menghadirkan tantangan kemanusiaan bagi para pendidik.',
      'Kelas Tanpa Dinding membedah bagaimana guru, sekolah, dan ekosistem pendidikan dapat memadukan teknologi dengan empati, literasi, dan karakter.',
    ],
    excerpts: [
      'Teknologi dapat mempercepat akses informasi, tetapi hanya kehadiran pendidik yang mampu menyalakan makna belajar.',
      'Sekolah terbaik adalah sekolah yang membuat muridnya rindu bertanya, bukan sekadar takut salah.',
    ],
    toc: [
      'Bab 1 — Runtuhnya Batas Ruang Kelas Tradisional',
      'Bab 2 — Peran Guru di Era Kecerdasan Buatan',
      'Bab 3 — Literasi sebagai Fondasi Pembelajaran Sepanjang Hayat',
      'Bab 4 — Membangun Ekosistem Belajar yang Humanis',
    ],
    testimonials: [
      {
        quote: 'Bacaan penting bagi guru dan pengelola lembaga pendidikan yang ingin tetap relevan tanpa kehilangan ruh mendidik.',
        author: 'Dr. Hendra Wijaya',
        role: 'Praktisi Pendidikan',
      },
    ],
  },
  {
    slug: 'lelah-menjadi-manusia-tenang-menjadi-hamba',
    title: 'Lelah Menjadi Manusia, Tenang Menjadi Hamba',
    subtitle: 'Catatan Refleksi Menemukan Jeda di Tengah Bisingnya Kehidupan',
    category: 'Refleksi Spiritual',
    year: '2025',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-03-5',
    pages: 204,
    format: 'Softcover & E-Book',
    price: 'Rp92.000',
    featured: true,
    tone: 'sage',
    synopsis: [
      'Sering kali kita kelelahan bukan karena beban pekerjaan semata, melainkan karena ingin memegang kendali atas segala hal yang sejatinya bukan milik kita.',
      'Buku ini menghimpun refleksi spiritual yang membumi tentang ikhlas, sabar, syukur, dan seni menemukan ketenangan batin sebagai hamba.',
    ],
    excerpts: [
      'Ketenangan tidak datang saat semua masalah selesai, melainkan saat hati tahu kepada siapa ia bersandar.',
      'Ada lelah yang tidak sembuh oleh tidur panjang, tetapi luruh dalam sujud yang jujur.',
    ],
    toc: [
      'Bab 1 — Mengapa Hati Mudah Lelah',
      'Bab 2 — Belajar Melepaskan yang Bukan Kendali Kita',
      'Bab 3 — Menemukan Makna di Balik Jeda',
      'Bab 4 — Pulang Menuju Ketenangan',
    ],
    testimonials: [
      {
        quote: 'Setiap halamannya menenangkan. Tidak menggurui, terasa seperti percakapan batin yang dalam.',
        author: 'Siti Rahmawati',
        role: 'Pembaca',
      },
    ],
  },
  {
    slug: 'hidup-tenang-di-usia-50-tahun',
    title: 'Hidup Tenang di Usia 50 Tahun',
    subtitle: 'Menata Makna, Kesehatan Jiwa, dan Warisan Karya di Paruh Kedua Hidup',
    category: 'Pengembangan Diri',
    year: '2025',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-04-2',
    pages: 224,
    format: 'Softcover',
    price: 'Rp98.000',
    featured: false,
    tone: 'charcoal',
    synopsis: [
      'Memasuki usia 50 tahun bukan fase penurunan, melainkan momentum kejernihan: memilih apa yang sungguh penting dan melepaskan beban yang tidak perlu.',
      'Buku ini mengulas kesiapan mental, relasi keluarga, kebijaksanaan finansial, dan kontribusi sosial yang menghadirkan ketenangan jangka panjang.',
    ],
    excerpts: [
      'Di paruh kedua kehidupan, ukuran keberhasilan bergeser dari seberapa banyak yang kita kumpulkan menjadi seberapa luas manfaat yang kita tinggalkan.',
    ],
    toc: [
      'Bab 1 — Berdamai dengan Waktu',
      'Bab 2 — Menjaga Kejernihan Pikiran dan Kesehatan Jiwa',
      'Bab 3 — Merawat Relasi yang Bermakna',
      'Bab 4 — Menyiapkan Warisan Gagasan dan Kebaikan',
    ],
    testimonials: [
      {
        quote: 'Perspektifnya dewasa dan realistis. Sangat relevan bahkan bagi yang baru memasuki usia 40-an.',
        author: 'Bambang Suryono',
        role: 'Profesional & Pembaca',
      },
    ],
  },
  {
    slug: 'cahaya-di-ujung-lelah-ayah',
    title: 'Cahaya di Ujung Lelah Ayah',
    subtitle: 'Kisah Sunyi, Pengorbanan, dan Cinta yang Jarang Terucap',
    category: 'Keluarga',
    year: '2024',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-05-9',
    pages: 192,
    format: 'Softcover',
    price: 'Rp85.000',
    featured: false,
    tone: 'burgundy',
    synopsis: [
      'Di balik langkah seorang ayah yang tampak tenang, tersimpan doa panjang dan kelelahan yang jarang ia ceritakan kepada siapa pun.',
      'Cahaya di Ujung Lelah Ayah merangkai refleksi tentang peran ayah, kehangatan rumah, dan cinta yang diwujudkan dalam tanggung jawab.',
    ],
    excerpts: [
      'Seorang ayah mungkin jarang pandai merangkai kata cinta, tetapi punggungnya adalah kalimat paling jujur tentang pengabdian.',
    ],
    toc: [
      'Bab 1 — Bahasa Sunyi Seorang Ayah',
      'Bab 2 — Pulang Membawa Harapan',
      'Bab 3 — Menjadi Teladan di Ruang Keluarga',
      'Bab 4 — Doa yang Menjaga Langkah Anak-Anak',
    ],
    testimonials: [
      {
        quote: 'Membaca buku ini membuat saya segera menelepon ayah. Hangat dan menyentuh.',
        author: 'Nadia Putri',
        role: 'Pembaca',
      },
    ],
  },
  {
    slug: 'ibu-pintu-surga-yang-terlupa',
    title: 'Ibu, Pintu Surga yang Terlupa',
    subtitle: 'Mengingat Kembali Kasih Paling Tulus di Tengah Kesibukan Dunia',
    category: 'Keluarga',
    year: '2024',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-06-6',
    pages: 196,
    format: 'Softcover',
    price: 'Rp85.000',
    featured: false,
    tone: 'ivory',
    synopsis: [
      'Dalam kesibukan mengejar berbagai target hidup, kita kerap menunda waktu untuk duduk dan mendengarkan orang yang paling setia mendoakan kita.',
      'Buku ini adalah ajakan lembut untuk kembali memuliakan ibu, merawat kehadiran, dan mensyukuri kasih yang tak pernah meminta balas.',
    ],
    excerpts: [
      'Sering kali kita mencari keberkahan di tempat yang jauh, padahal pintunya sedang menunggu dengan sabar di ruang tamu rumah kita.',
    ],
    toc: [
      'Bab 1 — Doa yang Tidak Pernah Putus',
      'Bab 2 — Waktu yang Sering Kita Tunda',
      'Bab 3 — Memuliakan Selagi Masih Ada',
      'Bab 4 — Merawat Kenangan dan Pengabdian',
    ],
    testimonials: [
      {
        quote: 'Sederhana namun sangat menggetarkan hati. Pengingat berharga bagi siapa saja.',
        author: 'Dewi Lestari S.',
        role: 'Komunitas Ibu Pembaca',
      },
    ],
  },
  {
    slug: 'negeri-dalam-angka-rakyat-dalam-cerita',
    title: 'Negeri Dalam Angka, Rakyat Dalam Cerita',
    subtitle: 'Esai Kemanusiaan, Literasi Publik, dan Refleksi Kebangsaan',
    category: 'Refleksi Sosial',
    year: '2025',
    publisher: 'Pustaka Ade',
    isbn: '978-623-0000-07-3',
    pages: 260,
    format: 'Softcover & E-Book',
    price: 'Rp99.000',
    featured: false,
    tone: 'teal',
    synopsis: [
      'Statistik penting untuk membaca arah kebijakan, tetapi angka tidak pernah cukup untuk menangkap denyut harapan manusia di lapangan.',
      'Kumpulan esai ini memotret persoalan pendidikan, literasi, komunikasi publik, dan kehidupan warga dari sudut pandang humanis yang jernih.',
    ],
    excerpts: [
      'Ketika sebuah negeri hanya sibuk menghitung angka dan lupa mendengar cerita warganya, kebijakan kehilangan ruh kemanusiaannya.',
    ],
    toc: [
      'Bab 1 — Antara Laporan Statistik dan Ruang Hidup Warga',
      'Bab 2 — Literasi sebagai Jalan Keadilan Sosial',
      'Bab 3 — Komunikasi Publik yang Menumbuhkan Kepercayaan',
      'Bab 4 — Harapan dari Komunitas-Komunitas Kecil',
    ],
    testimonials: [
      {
        quote: 'Tajam sekaligus empatik. Cara Ade Suhandi memotret isu sosial terasa jernih dan berkelas.',
        author: 'Arif Rahman',
        role: 'Jurnalis & Penulis',
      },
    ],
  },
];

export const IDEA_CATEGORIES = [
  'Education',
  'Communication',
  'Literacy',
  'Self Development',
  'Social Reflection',
  'Spiritual Reflection',
] as const;

export const ARTICLES: Article[] = [
  {
    slug: 'masa-depan-guru-di-era-digital',
    title: 'Masa Depan Guru di Era Digital: Antara Teknologi dan Sentuhan Kemanusiaan',
    category: 'Education',
    date: '14 November 2026',
    readTime: '6 menit baca',
    featured: true,
    excerpt:
      'Kecerdasan buatan dapat merangkum ribuan referensi dalam hitungan detik, tetapi ia tidak pernah menggantikan keteladanan dan empati seorang guru.',
    pullQuote:
      'Guru masa depan bukan sekadar penyampai materi, melainkan arsitek ruang bertumbuh yang menuntun murid menemukan makna.',
    body: [
      'Perdebatan tentang masa depan profesi guru di era kecerdasan buatan sering kali terjebak pada ketakutan bahwa teknologi akan menggantikan manusia. Padahal, jika kita melihat lebih jernih, teknologi justru menyingkap bagian paling esensial dari pendidikan: relasi kemanusiaan.',
      'Ketika informasi bisa diakses dari mana saja, nilai seorang pendidik bergeser dari pemilik jawaban menjadi penjaga rasa ingin tahu. Murid tidak hanya membutuhkan data; mereka membutuhkan teladan, umpan balik yang empatik, dan keberanian untuk berpikir kritis.',
      'Tantangan kita hari ini adalah membekali guru dengan literasi digital yang kuat sekaligus mengembalikan ruang refleksi dalam proses mengajar. Pendidikan yang unggul lahir saat teknologi melayani tujuan kemanusiaan, bukan sebaliknya.',
    ],
  },
  {
    slug: 'seni-berbicara-dan-mendengarkan',
    title: 'Seni Berbicara dan Mendengarkan dalam Komunikasi yang Bermakna',
    category: 'Communication',
    date: '02 November 2026',
    readTime: '5 menit baca',
    featured: true,
    excerpt:
      'Banyak pelatihan komunikasi berfokus pada teknik berbicara lantang, padahal kualitas percakapan sangat ditentukan oleh kedalaman cara kita mendengar.',
    pullQuote:
      'Komunikasi yang kuat tidak dimulai dari seberapa cepat kita menjawab, melainkan seberapa utuh kita memahami lawan bicara.',
    body: [
      'Dalam dunia penyiaran maupun ruang kelas, saya belajar bahwa pesan yang paling diingat audiens jarang lahir dari kalimat yang rumit. Ia lahir dari kejernihan niat dan kemampuan menangkap konteks orang yang mendengarkan.',
      'Mendengarkan secara aktif adalah bentuk penghormatan tertinggi dalam komunikasi. Ketika seseorang merasa didengar, ruang dialog terbuka, dan gagasan dapat bertumbuh tanpa defensif.',
      'Baik sebagai pemimpin, pendidik, maupun kreator konten, melatih keheningan untuk mendengar adalah investasi komunikasi yang dampaknya terasa jangka panjang.',
    ],
  },
  {
    slug: 'mengapa-kita-perlu-terus-membaca',
    title: 'Mengapa Kita Perlu Terus Membaca di Era Arus Informasi Cepat?',
    category: 'Literacy',
    date: '19 Oktober 2026',
    readTime: '5 menit baca',
    featured: true,
    excerpt:
      'Di tengah potongan video pendek dan judul berita yang serba tergesa, membaca buku secara utuh melatih kedalaman berpikir yang kian langka.',
    pullQuote:
      'Membaca bukan sekadar mengumpulkan informasi, melainkan melatih kesabaran pikiran untuk memahami dunia secara utuh.',
    body: [
      'Kita hidup di zaman ketika informasi melimpah ruah, namun perhatian menjadi sumber daya paling langka. Pola konsumsi konten yang serba cepat perlahan mengubah cara kita menyikapi persoalan yang kompleks.',
      'Buku menawarkan sesuatu yang tidak diberikan oleh linimasa media sosial: struktur gagasan, jeda kontemplasi, dan kedalaman argumen. Membaca secara rutin membantu kita memilah mana opini sesaat dan mana prinsip yang tahan uji.',
      'Menghidupkan budaya literasi berarti merawat kualitas percakapan publik kita di masa depan.',
    ],
  },
  {
    slug: 'bertumbuh-tanpa-kehilangan-arah',
    title: 'Bertumbuh Tanpa Kehilangan Arah di Tengah Tekanan Produktivitas',
    category: 'Self Development',
    date: '05 Oktober 2026',
    readTime: '4 menit baca',
    excerpt:
      'Kesibukan sering kali menyamar sebagai kemajuan. Kita perlu sesekali berhenti untuk memastikan langkah kita masih sejajar dengan nilai hidup.',
    pullQuote:
      'Kecepatan tidak ada artinya jika kita berlari menuju tujuan yang tidak pernah benar-benar kita pilih.',
    body: [
      'Budaya kerja modern kerap mengukur nilai seseorang dari seberapa padat jadwalnya. Akibatnya, banyak orang merasa terus bergerak namun diam-diam kehilangan rasa utuh.',
      'Pengembangan diri yang sehat membutuhkan kejelasan kompas: apa yang ingin kita kontribusikan, siapa yang ingin kita layani, dan batas apa yang harus kita jaga agar tetap bertumbuh secara berkelanjutan.',
    ],
  },
  {
    slug: 'negeri-dalam-angka-rakyat-dalam-cerita-esai',
    title: 'Negeri Dalam Angka, Rakyat Dalam Cerita',
    category: 'Social Reflection',
    date: '21 September 2026',
    readTime: '7 menit baca',
    excerpt:
      'Di balik grafik pertumbuhan dan laporan tahunan, selalu ada kisah nyata warga yang berjuang menjaga harapan melalui pendidikan dan komunitas.',
    pullQuote:
      'Kemajuan sejati selalu terasa di ruang-ruang sederhana tempat warga merasa dilibatkan dan didengarkan.',
    body: [
      'Setiap kali berkunjung ke komunitas literasi atau sekolah di berbagai daerah, saya selalu pulang dengan satu keyakinan: energi perubahan bangsa ini hidup di tangan orang-orang biasa yang bekerja dengan cinta luar biasa.',
      'Merekam cerita mereka melalui tulisan dan media bukan sekadar dokumentasi, melainkan cara merawat empati kolektif kita sebagai masyarakat.',
    ],
  },
  {
    slug: 'menemukan-ketenangan-dalam-kehidupan',
    title: 'Menemukan Ketenangan di Tengah Hiruk Pikuk Tuntutan Hidup',
    category: 'Spiritual Reflection',
    date: '09 September 2026',
    readTime: '5 menit baca',
    excerpt:
      'Ketenangan bukan berarti lari dari tanggung jawab, melainkan hadir sepenuhnya dengan hati yang lapang dan bersandar pada nilai yang kekal.',
    pullQuote:
      'Ketika hati kita cukup, langkah kita menjadi lebih jernih dan karya kita lahir tanpa kegelisahan yang berlebihan.',
    body: [
      'Di tengah tuntutan peran yang beragam, jeda spiritual bukan kemewahan melainkan kebutuhan dasar. Ia membantu kita membedakan antara ambisi yang sehat dan kecemasan yang melelahkan.',
      'Dengan menata ulang niat pengabdian, setiap pekerjaan—menulis, mengajar, maupun membangun kolaborasi—berubah menjadi ruang syukur yang menenangkan.',
    ],
  },
];

export const ACADEMY_PROGRAMS: AcademyProgram[] = [
  {
    slug: 'writing-publishing-academy',
    title: 'Writing & Publishing Academy',
    shortTitle: 'Writing Academy',
    category: 'Kepenulisan & Penerbitan',
    format: 'Online Cohort & Mentoring',
    duration: '6 Minggu (6 Sesi Live)',
    schedule: 'Batch Baru Setiap Kuartal',
    level: 'Pemula hingga Penulis Buku Pertama',
    summary:
      'Program intensif menulis, menyusun kerangka gagasan, hingga menyiapkan naskah buku siap terbit bersama pendampingan langsung.',
    outcomes: [
      'Memiliki kerangka buku (outline) yang kuat dan terstruktur',
      'Menyelesaikan draf bab awal dengan standar editorial profesional',
      'Memahami alur penerbitan, ISBN, dan strategi peluncuran buku',
    ],
    syllabus: [
      'Menemukan Ide Buku & Positioning Pembaca',
      'Menyusun Arsitektur Bab dan Alur Narasi',
      'Disiplin Menulis & Mengatasi Writer’s Block',
      'Self-Editing dan Penguatan Gaya Bahasa',
      'Persiapan Penerbitan & Strategi Distribusi',
    ],
  },
  {
    slug: 'communication-public-speaking',
    title: 'Communication & Public Speaking Academy',
    shortTitle: 'Communication Academy',
    category: 'Komunikasi & Presentasi',
    format: 'Hybrid Workshop & Coaching',
    duration: '4 Minggu',
    schedule: 'Tersedia Kelas Publik & In-House',
    level: 'Semua Kalangan & Profesional',
    summary:
      'Melatih keberanian, struktur pesan, penguasaan panggung, dan komunikasi persuasif yang autentik untuk seminar, mengajar, dan kepemimpinan.',
    outcomes: [
      'Menyusun presentasi yang jernih, runtut, dan berkesan',
      'Mengelola gugup serta menguasai intonasi dan bahasa tubuh',
      'Mampu memandu diskusi atau berbicara di hadapan publik dengan percaya diri',
    ],
    syllabus: [
      'Fondasi Komunikasi Autentik',
      'Struktur Pesan dan Storytelling',
      'Vokal, Intonasi, dan Kehadiran Panggung',
      'Simulasi Presentasi & Umpan Balik Langsung',
    ],
  },
  {
    slug: 'broadcasting-academy',
    title: 'Broadcasting & Podcast Academy',
    shortTitle: 'Broadcasting Academy',
    category: 'Media & Penyiaran',
    format: 'Praktik Studio & Online',
    duration: '4 Minggu',
    schedule: 'Jadwal Fleksibel / Komunitas',
    level: 'Pemula & Pengelola Media',
    summary:
      'Belajar produksi siaran radio, televisi, dan podcast—mulai dari riset topik, teknik wawancara, penyusunan naskah siaran, hingga produksi program.',
    outcomes: [
      'Merancang konsep program siaran atau podcast yang berkarakter',
      'Menguasai teknik wawancara mendalam sebagai host',
      'Memahami alur produksi audio-visual yang rapi dan konsisten',
    ],
    syllabus: [
      'Dasar-Dasar Penyiaran & Karakter Suara',
      'Perencanaan Program & Riset Narasumber',
      'Teknik Wawancara & Pengelolaan Percakapan',
      'Produksi & Distribusi Konten Podcast',
    ],
  },
  {
    slug: 'digital-education-academy',
    title: 'Digital Education Academy',
    shortTitle: 'Digital Education',
    category: 'Pendidikan & Teknologi',
    format: 'Workshop Lembaga & Webinar',
    duration: '2–4 Sesi Intensif',
    schedule: 'Tersedia untuk Sekolah & Kampus',
    level: 'Guru, Dosen, & Pengelola Pendidikan',
    summary:
      'Pendampingan pemanfaatan teknologi digital dan AI secara etis serta humanis untuk memperkaya metode pengajaran dan literasi sekolah.',
    outcomes: [
      'Merancang bahan ajar interaktif berbasis digital',
      'Memanfaatkan AI sebagai asisten persiapan mengajar secara bijak',
      'Membangun budaya literasi digital di lingkungan sekolah',
    ],
    syllabus: [
      'Transformasi Peran Pendidik di Era Digital',
      'Desain Pembelajaran Hybrid yang Menarik',
      'Pemanfaatan AI untuk Riset & Bahan Ajar',
      'Etika Digital dan Penguatan Karakter Siswa',
    ],
  },
  {
    slug: 'creative-personal-branding',
    title: 'Creative & Personal Branding Academy',
    shortTitle: 'Personal Branding',
    category: 'Kreativitas & Strategi Digital',
    format: 'Online Class & Mentoring',
    duration: '4 Minggu',
    schedule: 'Batch Bulanan',
    level: 'Kreator, Penulis, & Profesional',
    summary:
      'Membangun identitas digital yang otentik, strategis, dan berkelanjutan berbasis karya, nilai, serta reputasi intelektual.',
    outcomes: [
      'Merumuskan positioning dan narasi personal brand yang jelas',
      'Menyusun pilar konten editorial yang konsisten',
      'Mengubah reputasi digital menjadi peluang kolaborasi profesional',
    ],
    syllabus: [
      'Menemukan Core Value & Positioning',
      'Arsitektur Konten Editorial',
      'Membangun Kredibilitas Lintas Kanal',
      'Strategi Kolaborasi dan Monetisasi Karya',
    ],
  },
  {
    slug: 'professional-development',
    title: 'Professional Development & Leadership',
    shortTitle: 'Professional Development',
    category: 'Kepemimpinan & Kapasitas',
    format: 'In-House Training & Executive Mentoring',
    duration: 'Custom sesuai Kebutuhan Lembaga',
    schedule: 'By Appointment',
    level: 'Tim Lembaga, Organisasi, & Korporasi',
    summary:
      'Penguatan kapasitas tim, komunikasi organisasi, kepemimpinan kolaboratif, dan pengembangan budaya belajar di institusi.',
    outcomes: [
      'Meningkatkan efektivitas komunikasi internal tim',
      'Membangun kepemimpinan yang komunikatif dan kolaboratif',
      'Menyusun rencana pengembangan kapasitas berkelanjutan',
    ],
    syllabus: [
      'Komunikasi Kepemimpinan & Budaya Kolaborasi',
      'Manajemen Gagasan dan Presentasi Strategis',
      'Fasilitasi Diskusi & Penyelesaian Masalah Tim',
    ],
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'enjoy-the-talk-01',
    title: 'Enjoy the Talk #12: Menjaga Nyala Literasi di Tengah Gempuran Konten Instan',
    program: 'Enjoy the Talk',
    category: 'Podcast',
    date: '10 November 2026',
    duration: '38:20',
    summary:
      'Percakapan mendalam tentang bagaimana membangun kebiasaan membaca dan menulis secara konsisten bagi generasi muda dan pendidik.',
  },
  {
    id: 'suara-halaman-buku-01',
    title: 'Suara dari Halaman Buku: Mengapa Guru Perlu Menulis Pengalamannya?',
    program: 'Suara dari Halaman Buku',
    category: 'Behind the Book',
    date: '27 Oktober 2026',
    duration: '18:45',
    summary:
      'Refleksi di balik penulisan buku Kelas Tanpa Dinding dan ajakan bagi para pendidik untuk mendokumentasikan praktik baiknya.',
  },
  {
    id: 'ruang-cerita-01',
    title: 'Ruang Cerita: Merawat Ketenangan Hati di Usia Produktif',
    program: 'Ruang Cerita',
    category: 'Video Inspirasi',
    date: '14 Oktober 2026',
    duration: '14:10',
    summary:
      'Monolog reflektif tentang jeda, keikhlasan, dan seni menjaga kewarasan batin di tengah padatnya aktivitas.',
  },
  {
    id: 'jic-broadcast-01',
    title: 'Dokumentasi Program Siaran & Komunikasi Publik',
    program: 'Broadcasting & Media',
    category: 'Broadcasting',
    date: '30 September 2026',
    duration: '26:00',
    summary:
      'Cuplikan aktivitas penyiaran, dialog publik, dan produksi konten edukatif bersama praktisi media dan komunitas.',
  },
  {
    id: 'interview-tokoh-01',
    title: 'Wawancara Khusus: Kolaborasi Ekosistem Kreatif dan Pendidikan Inklusif',
    program: 'Enjoy the Talk',
    category: 'Interview',
    date: '18 September 2026',
    duration: '42:15',
    summary:
      'Diskusi bersama penggerak komunitas tentang pentingnya jembatan antara dunia pendidikan, media, dan industri kreatif.',
  },
  {
    id: 'speaking-doc-01',
    title: 'Keynote Session: Komunikasi yang Menggerakkan di Forum Pendidik Nasional',
    program: 'Speaking Engagements',
    category: 'Dokumentasi',
    date: '04 September 2026',
    duration: '29:50',
    summary:
      'Dokumentasi sesi berbicara di hadapan ratusan pendidik dan penggerak literasi mengenai komunikasi efektif di era digital.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'pustaka-ade',
    name: 'Pustaka Ade',
    tagline: 'Ruang Literasi, Dokumentasi Karya, dan Warisan Intelektual',
    focus: 'Literasi & Penerbitan',
    status: 'Aktif',
    summary:
      'Rumah karya, katalog buku, pengembangan e-book, perpustakaan gagasan, dan inisiatif penerbitan yang merawat jejak intelektual.',
    background:
      'Pustaka Ade lahir dari keyakinan bahwa gagasan yang baik perlu didokumentasikan, diterbitkan, dan dapat diakses lintas generasi melalui buku dan ruang literasi.',
    vision:
      'Menjadi ruang literasi dan penerbitan personal yang melahirkan karya-karya bernilai guna bagi masyarakat luas.',
    mission: [
      'Mendokumentasikan karya tulis dan pemikiran secara terkurasi',
      'Mendampingi lahirnya penulis-penulis baru dari kalangan pendidik dan masyarakat',
      'Menghadirkan akses bacaan cetak maupun digital yang mudah dijangkau',
    ],
    programs: [
      'Penerbitan Buku & E-Book Terkurasi',
      'Bedah Buku & Diskusi Literasi',
      'Pendampingan Penulisan Naskah',
      'Arsip Digital Karya Intelektual',
    ],
    impact: [
      '7+ judul buku tematik pengembangan diri, pendidikan, keluarga, dan refleksi sosial',
      'Rangkaian diskusi bedah buku bersama komunitas pembaca dan kampus',
    ],
    collaborationOpportunities: [
      'Kerja sama penerbitan dan distribusi buku',
      'Penyelenggaraan bedah buku di sekolah, kampus, atau instansi',
      'Program donasi dan wakaf literasi (CSR/TJSL)',
    ],
    websiteUrl: 'https://adesuhandi.com/books',
  },
  {
    slug: 'cahaya-institute',
    name: 'Cahaya Institute',
    tagline: 'Ekosistem Pendidikan, Literasi, Komunikasi, dan Pemberdayaan Masyarakat',
    focus: 'Pendidikan & Pemberdayaan',
    status: 'Aktif',
    summary:
      'Inisiatif pengembangan kapasitas guru, pelatihan komunikasi, penguatan literasi, dan program pemberdayaan berbasis komunitas.',
    background:
      'Cahaya Institute dibangun sebagai wadah kolaboratif untuk menjembatani gagasan pendidikan dengan aksi nyata di sekolah, organisasi, dan masyarakat.',
    vision:
      'Membangun ekosistem pembelajaran yang mencerahkan, inklusif, dan berdampak nyata bagi kualitas sumber daya manusia.',
    mission: [
      'Menyelenggarakan pelatihan pendidikan, literasi, dan komunikasi berkualitas',
      'Mendorong kolaborasi antara pendidik, praktisi, dan lembaga sosial',
      'Mengembangkan modul pembelajaran yang aplikatif dan humanis',
    ],
    programs: [
      'Pelatihan Guru & Literasi Digital',
      'Workshop Komunikasi & Public Speaking',
      'Program Pemberdayaan Komunitas',
      'Riset & Pengembangan Modul Edukasi',
    ],
    impact: [
      'Kemitraan pelatihan bersama sekolah, komunitas, dan lembaga pendidikan',
      'Pengembangan modul literasi dan komunikasi praktis',
    ],
    collaborationOpportunities: [
      'In-house training untuk sekolah, kampus, dan organisasi',
      'Kemitraan program CSR pendidikan dan literasi',
      'Kolaborasi riset dan penyusunan modul pelatihan',
    ],
  },
  {
    slug: 'creator-connect-indonesia',
    name: 'Creator Connect Indonesia',
    tagline: 'Jaringan Kreator, Kolaborasi Brand, dan Ekosistem Ekonomi Kreatif',
    focus: 'Jaringan Kreator & Kolaborasi',
    status: 'Aktif',
    summary:
      'Ruang temu kreator konten, penulis, affiliate, dan brand untuk membangun kolaborasi kreatif yang sehat, profesional, dan berkelanjutan.',
    background:
      'Pertumbuhan ekonomi kreatif membutuhkan jembatan yang mempertemukan talenta kreator dengan kebutuhan komunikasi brand secara etis dan profesional.',
    vision:
      'Mewujudkan jaringan kreator Indonesia yang produktif, berintegritas, dan bertumbuh bersama mitra strategis.',
    mission: [
      'Menghubungkan kreator dengan peluang kolaborasi dan kampanye brand',
      'Meningkatkan kapasitas storytelling dan profesionalisme kreator',
      'Membangun komunitas kolaboratif lintas bidang kreatif',
    ],
    programs: [
      'Creator Networking & Sharing Session',
      'Brand Campaign & Activation Hub',
      'Pelatihan Content Storytelling & Personal Branding',
    ],
    impact: [
      'Wadah jejaring kreator, praktisi komunikasi, dan pelaku UMKM/brand',
      'Forum berbagi praktik baik produksi konten yang bernilai',
    ],
    collaborationOpportunities: [
      'Brand partnership dan kampanye kolaboratif',
      'Sponsorship event dan gathering komunitas kreator',
      'Workshop produksi konten untuk tim pemasaran',
    ],
  },
  {
    slug: 'istimewa-academy',
    name: 'Istimewa Academy',
    tagline: 'Ruang Edukasi, Pendampingan, dan Penguatan Pendidikan Inklusif',
    focus: 'Pendidikan Inklusif & Keluarga',
    status: 'Aktif',
    summary:
      'Inisiatif pembelajaran, pendampingan orang tua, dan penguatan kapasitas pendidik dalam membangun ekosistem pendidikan yang inklusif dan penuh empati.',
    background:
      'Setiap anak memiliki keistimewaan dan hak bertumbuh yang sama. Istimewa Academy hadir mendukung orang tua dan pendidik dengan pengetahuan serta ruang pendampingan yang hangat.',
    vision:
      'Menghadirkan ekosistem belajar inklusif yang memuliakan potensi setiap anak serta menguatkan peran keluarga dan pendidik.',
    mission: [
      'Menyediakan kelas dan diskusi edukatif bagi orang tua dan guru',
      'Membangun kesadaran publik mengenai pendidikan yang ramah dan inklusif',
      'Mengembangkan jejaring pendampingan yang saling menguatkan',
    ],
    programs: [
      'Kelas Parenting & Penguatan Keluarga',
      'Pelatihan Guru Pendidikan Inklusif',
      'Forum Berbagi & Pendampingan Komunitas',
    ],
    impact: [
      'Ruang belajar dan dukungan berkelanjutan bagi keluarga serta pendidik',
      'Edukasi publik berbasis empati dan literasi keluarga',
    ],
    collaborationOpportunities: [
      'Kolaborasi seminar dan webinar bersama lembaga pendidikan',
      'Dukungan sponsorship program pendampingan keluarga',
      'Kemitraan komunitas dan organisasi sosial',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: 'book-development',
    title: 'Book Development',
    shortDesc: 'Pendampingan pengembangan konsep, struktur, dan penyusunan naskah buku dari nol hingga siap edit.',
    audience: 'Individu, Tokoh, Pendidik, Pimpinan Lembaga, & Perusahaan',
    format: 'Mentoring 1-on-1 / Pendampingan Proyek',
    description:
      'Layanan pendampingan menyeluruh bagi Anda yang memiliki gagasan, pengalaman, atau kisah institusi yang ingin diwujudkan menjadi buku berkualitas.',
    benefits: [
      'Konsep dan positioning buku lebih tajam serta relevan bagi target pembaca',
      'Kerangka bab tersusun sistematis dengan jadwal penulisan yang terukur',
      'Pendampingan berkala agar naskah benar-benar tuntas',
    ],
    workflow: [
      'Sesi Discovery & Pemetaan Gagasan',
      'Penyusunan Outline & Struktur Bab',
      'Proses Penulisan & Review Berkala',
      'Finalisasi Naskah Siap Sunting',
    ],
    deliverables: [
      'Dokumen Blueprint & Outline Buku',
      'Sesi Review Terjadwal',
      'Naskah Utuh Siap Masuk Tahap Editing',
    ],
  },
  {
    slug: 'editing-publishing',
    title: 'Editing & Publishing',
    shortDesc: 'Penyuntingan naskah, penataan alur bahasa, dan persiapan penerbitan buku cetak maupun digital.',
    audience: 'Penulis Independen, Akademisi, & Penerbitan Institusi',
    format: 'Proyek Berbasis Naskah',
    description:
      'Memastikan naskah Anda enak dibaca, konsisten secara editorial, dan siap diterbitkan dengan tampilan profesional.',
    benefits: [
      'Bahasa lebih jernih, mengalir, dan bebas kesalahan teknis',
      'Arahan tata letak, sinopsis belakang, dan elemen editorial lengkap',
      'Pendampingan persiapan menuju penerbitan cetak maupun e-book',
    ],
    workflow: [
      'Evaluasi Awal Naskah',
      'Penyuntingan Substansi & Bahasa',
      'Proofreading & Penataan Akhir',
      'Persiapan Produksi & Publikasi',
    ],
    deliverables: [
      'Naskah Tersunting Rapi',
      'Sinopsis & Blurb Profesional',
      'Rekomendasi Penerbitan & Distribusi',
    ],
  },
  {
    slug: 'training-workshop',
    title: 'Training & Workshop',
    shortDesc: 'Pelatihan praktis bidang pendidikan, komunikasi, literasi, kepenulisan, dan kreativitas digital.',
    audience: 'Sekolah, Kampus, Komunitas, Instansi Pemerintah, & Korporasi',
    format: 'Tatap Muka / Hybrid / Daring',
    description:
      'Pelatihan interaktif yang dirancang khusus sesuai kebutuhan audiens, memadukan kerangka konseptual yang kuat dengan praktik langsung.',
    benefits: [
      'Materi dikurasi sesuai profil dan tantangan nyata peserta',
      'Metode penyampaian komunikatif, inspiratif, dan aplikatif',
      'Dilengkapi modul ringkas dan rencana tindak lanjut',
    ],
    workflow: [
      'Diskusi Kebutuhan & Profil Peserta',
      'Perancangan Kurikulum & Silabus',
      'Pelaksanaan Training / Workshop',
      'Evaluasi & Laporan Ringkas',
    ],
    deliverables: [
      'Slide & Modul Pelatihan',
      'Sesi Praktik & Simulasi Langsung',
      'Rekomendasi Penguatan Pasca-Pelatihan',
    ],
  },
  {
    slug: 'public-speaking',
    title: 'Public Speaking',
    shortDesc: 'Pembicara seminar, keynote speaker, moderator diskusi strategis, dan fasilitator forum publik.',
    audience: 'Event Organizer, Kampus, Sekolah, Lembaga, & Perusahaan',
    format: 'Keynote / Talkshow / Panel / Moderator',
    description:
      'Menghadirkan perspektif yang jernih, hangat, dan menggugah dalam topik pendidikan, literasi, komunikasi, pengembangan diri, dan transformasi digital.',
    benefits: [
      'Penyampaian terstruktur, komunikatif, dan mudah dicerna beragam audiens',
      'Riset konteks acara agar materi selaras dengan tema penyelenggara',
      'Interaksi hangat yang menjaga antusiasme forum',
    ],
    workflow: [
      'Briefing Tema & Tujuan Acara',
      'Penyesuaian Materi & Poin Kunci',
      'Pelaksanaan Sesi di Panggung / Daring',
    ],
    deliverables: [
      'Materi Presentasi Terkurasi',
      'Sesi Keynote / Moderasi Profesional',
      'Materi Profil & Media Kit untuk Promosi Acara',
    ],
  },
  {
    slug: 'broadcasting',
    title: 'Broadcasting',
    shortDesc: 'Konsultasi pengembangan program siaran radio, televisi, podcast institusi, dan pelatihan host.',
    audience: 'Media, Lembaga Pendidikan, Instansi, & Kreator Podcast',
    format: 'Konsultasi & Pelatihan Tim',
    description:
      'Membantu institusi maupun kreator merancang program siaran dan podcast yang memiliki karakter kuat, alur produksi efisien, serta pesan yang tepat sasaran.',
    benefits: [
      'Konsep program siaran lebih fokus dan berdaya tarik',
      'Tim penyiar atau host lebih percaya diri dan terlatih',
      'Alur produksi konten lebih tertata dan konsisten',
    ],
    workflow: [
      'Audit Program / Kebutuhan Siaran',
      'Perancangan Format & Rundown',
      'Pelatihan Host & Tim Produksi',
      'Evaluasi Episode Perdana',
    ],
    deliverables: [
      'Dokumen Konsep Program & Format Acara',
      'Panduan Produksi & Teknik Wawancara',
      'Sesi Coaching Praktis',
    ],
  },
  {
    slug: 'communication-consulting',
    title: 'Communication Consulting',
    shortDesc: 'Strategi komunikasi publik, narasi brand personal/lembaga, dan arsitektur konten editorial.',
    audience: 'Tokoh Publik, Pimpinan Institusi, Lembaga Pendidikan, & Brand',
    format: 'Retainer / Proyek Strategis',
    description:
      'Mendampingi perumusan pesan utama, strategi komunikasi, dan penguatan reputasi digital agar selaras dengan visi organisasi.',
    benefits: [
      'Pesan komunikasi lebih konsisten lintas kanal',
      'Peningkatan kredibilitas dan kepercayaan audiens',
      'Pilar konten editorial yang terarah',
    ],
    workflow: [
      'Audit Komunikasi & Positioning',
      'Perumusan Strategi & Pilar Pesan',
      'Pendampingan Implementasi Editorial',
    ],
    deliverables: [
      'Dokumen Strategi Komunikasi & Messaging',
      'Pilar Konten & Rekomendasi Kanal',
      'Sesi Review Strategis',
    ],
  },
  {
    slug: 'creative-program-development',
    title: 'Creative Program Development',
    shortDesc: 'Pengembangan konsep program edukasi, festival literasi, event tematik, dan gerakan komunitas.',
    audience: 'Institusi, Brand, Organisasi Sosial, & Pengelola Komunitas',
    format: 'Konsep hingga Pendampingan Program',
    description:
      'Merancang program dan event yang tidak sekadar ramai sesaat, tetapi meninggalkan pengalaman belajar, jejaring, dan dampak sosial yang nyata.',
    benefits: [
      'Konsep acara segar, terstruktur, dan kuat secara narasi',
      'Selaras antara tujuan lembaga, kebutuhan audiens, dan nilai kolaborasi',
      'Mudah dieksekusi oleh panitia maupun mitra',
    ],
    workflow: [
      'Pemetaan Tujuan & Target Dampak',
      'Perancangan Konsep & Alur Program',
      'Penyusunan Proposal & Pendampingan Eksekusi',
    ],
    deliverables: [
      'Deck Konsep Program & Event',
      'Struktur Acara & Strategi Aktivasi',
      'Rekomendasi Kemitraan & Publikasi',
    ],
  },
];

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: 'menemukan-inspirasi-di-ruang-kelas',
    title: 'Menemukan Inspirasi di Ruang Kelas',
    category: 'Teaching & Learning',
    date: '16 November 2026',
    location: 'Jakarta',
    caption: 'Sesi dialog interaktif bersama para pendidik membahas literasi dan pembelajaran bermakna.',
    summary:
      'Catatan singkat usai berbagi bersama puluhan guru yang masih menjaga semangat belajar meski di tengah rutinitas yang padat.',
    story: [
      'Setiap kali masuk ke ruang pelatihan guru, saya selalu datang dengan niat berbagi, tetapi hampir selalu pulang dengan pelajaran yang lebih banyak.',
      'Hari ini, seorang peserta bercerita bagaimana ia menyisihkan 15 menit sebelum pelajaran dimulai hanya untuk mendengarkan cerita murid-muridnya. Praktik sederhana itu mengubah suasana kelas secara drastis.',
      'Momen seperti ini mengingatkan saya bahwa inovasi pendidikan tidak selalu harus mahal; sering kali ia dimulai dari kehadiran yang tulus.',
    ],
  },
  {
    slug: 'dari-halaman-buku-menuju-ruang-pertemuan',
    title: 'Dari Halaman Buku Menuju Ruang Pertemuan',
    category: 'Book Events',
    date: '03 November 2026',
    location: 'Bandung',
    caption: 'Diskusi bedah buku dan pertemuan hangat bersama pembaca di akhir pekan.',
    summary:
      'Ketika tulisan yang lahir dari ruang sunyi akhirnya bertemu langsung dengan para pembaca dan memantik percakapan baru.',
    story: [
      'Salah satu kebahagiaan terbesar seorang penulis adalah mendengar bagaimana satu paragraf yang ditulis dengan sederhana ternyata menemani seseorang melewati fase sulit dalam hidupnya.',
      'Di ruang diskusi sore itu, buku tidak lagi menjadi benda mati di rak. Ia berubah menjadi jembatan perkenalan, refleksi bersama, dan lahirnya gagasan kolaborasi baru.',
    ],
  },
  {
    slug: 'di-balik-proses-lahirnya-sebuah-buku',
    title: 'Di Balik Proses Lahirnya Sebuah Buku',
    category: 'Behind the Work',
    date: '20 Oktober 2026',
    location: 'Ruang Kerja Pustaka Ade',
    caption: 'Catatan kerja, coretan kerangka bab, dan secangkir kopi pagi sebelum menulis.',
    summary:
      'Potret keseharian menyusun naskah, merevisi berulang kali, dan menjaga ritme menulis di sela agenda mengajar serta penyiaran.',
    story: [
      'Banyak orang hanya melihat buku ketika sampulnya sudah tercetak rapi. Padahal di baliknya ada puluhan halaman yang dihapus, kerangka yang dirombak, dan pagi-pagi sunyi yang diisi disiplin menulis 500 kata.',
      'Menulis mengajarkan kesabaran: bahwa karya yang bertahan lama jarang lahir dari ketergesaan.',
    ],
  },
  {
    slug: 'menghidupkan-gagasan-dalam-sebuah-gerakan',
    title: 'Menghidupkan Gagasan dalam Sebuah Gerakan',
    category: 'Community & Literacy',
    date: '08 Oktober 2026',
    location: 'Depok',
    caption: 'Pertemuan lintas komunitas membahas kolaborasi program literasi dan pendidikan inklusif.',
    summary:
      'Diskusi bersama penggerak komunitas tentang bagaimana menyatukan kekuatan kecil agar berdampak lebih luas.',
    story: [
      'Gagasan sebesar apa pun akan cepat lelah jika berjalan sendirian. Pertemuan hari ini bersama teman-teman komunitas kembali menegaskan kekuatan kolaborasi.',
      'Ketika masing-masing membawa keunggulan—ada yang kuat di konten, ada yang kuat di jaringan sekolah, ada yang kuat di pendampingan—program yang tadinya terasa berat menjadi mungkin dijalankan bersama.',
    ],
  },
  {
    slug: 'belajar-dari-orang-orang-yang-ditemui-di-perjalanan',
    title: 'Belajar dari Orang-Orang yang Ditemui di Perjalanan',
    category: 'Travel & Inspiration',
    date: '24 September 2026',
    location: 'Yogyakarta',
    caption: 'Perjalanan dinas yang berujung pada percakapan panjang tentang budaya baca dan media.',
    summary:
      'Refleksi perjalanan yang memperkaya cara pandang tentang ketekunan, kerendahan hati, dan merawat karya.',
    story: [
      'Perjalanan selalu membuka ruang perspektif baru. Di sela jadwal menjadi narasumber, saya menyempatkan mampir ke sebuah ruang baca independen dan berbincang dengan pengelolanya.',
      'Dari sana saya kembali belajar: ekosistem yang sehat dibangun oleh konsistensi, bukan sekadar sorotan sesaat.',
    ],
  },
];

export const COLLABORATION_TYPES = [
  {
    title: 'Speaking Invitation',
    desc: 'Undangan sebagai pembicara seminar, keynote speaker, moderator, atau narasumber forum publik.',
  },
  {
    title: 'Training Partnership',
    desc: 'Kerja sama pelatihan komunikasi, kepenulisan, broadcasting, dan pengembangan kapasitas tim.',
  },
  {
    title: 'Education Partnership',
    desc: 'Kolaborasi strategis bersama sekolah, kampus, yayasan, dan lembaga pendidikan.',
  },
  {
    title: 'Brand Partnership',
    desc: 'Kerja sama kampanye bermakna, aktivasi brand, dan kolaborasi konten yang selaras dengan nilai.',
  },
  {
    title: 'Sponsorship',
    desc: 'Dukungan sponsorship untuk program literasi, peluncuran buku, podcast, dan kegiatan edukasi.',
  },
  {
    title: 'CSR & Social Impact',
    desc: 'Kolaborasi program tanggung jawab sosial (CSR/TJSL) di bidang literasi, pendidikan, dan pemberdayaan.',
  },
  {
    title: 'Media Partnership',
    desc: 'Kolaborasi produksi konten, wawancara, liputan, dan publikasi lintas platform media.',
  },
  {
    title: 'Community Partnership',
    desc: 'Pengembangan komunitas pembaca, penulis, pendidik, dan gerakan sosial yang berkelanjutan.',
  },
];

export const ABOUT_JOURNEY = [
  {
    period: 'Kepenulisan & Literasi',
    title: 'Menyalakan Gagasan Melalui Buku dan Ruang Baca',
    description:
      'Aktif menulis buku bertema pengembangan diri, pendidikan, keluarga, refleksi spiritual, dan sosial, serta merintis Pustaka Ade sebagai rumah dokumentasi karya dan gerakan literasi.',
  },
  {
    period: 'Pendidikan & Pengajaran',
    title: 'Mengembangkan Ruang Belajar yang Humanis',
    description:
      'Terlibat dalam kegiatan mengajar, pelatihan guru, pengembangan pendidikan digital, serta inisiatif Cahaya Institute dan Istimewa Academy untuk memperkuat kapasitas pendidik dan keluarga.',
  },
  {
    period: 'Komunikasi & Penyiaran',
    title: 'Praktik Media, Broadcasting, dan Dialog Publik',
    description:
      'Berkiprah sebagai praktisi komunikasi dan broadcaster, mengembangkan program percakapan seperti Enjoy the Talk dan Suara dari Halaman Buku serta mendampingi produksi program penyiaran.',
  },
  {
    period: 'Ekosistem & Kolaborasi',
    title: 'Menghubungkan Kreator, Lembaga, dan Gerakan Sosial',
    description:
      'Membangun Creator Connect Indonesia dan berbagai kemitraan lintas sektor agar gagasan intelektual bertumbuh menjadi program kolaboratif yang memberi manfaat nyata.',
  },
];

export const ABOUT_VALUES = [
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
];
