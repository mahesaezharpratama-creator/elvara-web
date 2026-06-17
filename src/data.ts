import { ServiceTier, CalculatorItem } from "./types";

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: "essential",
    name: "Essential",
    badge: "Kecepatan & Konversi Tinggi",
    shortDesc: "Media promosi satu-halaman (landing page) berkonversi tinggi untuk peluncuran produk cepat.",
    basePrice: "IDR 1.45 Juta",
    priceValue: 1450000,
    duration: "5-7 Hari",
    idealFor: "Produk tunggal, promo/campaign, UMKM, pre-order event, dan lead generation cepat.",
    keyFeatures: [
      "Satu Halaman Penjualan Teroptimasi",
      "Kecepatan Akses Super Cepat (<1 Detik)",
      "Formulir Kontak / Whatsapp Kontak Pintar",
      "Responsif Menyeluruh di Android & iPhone",
      "Gratis Integrasi Analytics & Pixel Ads",
      "Desain Kustom Eksklusif (Tanpa Template)"
    ],
    featuresDetail: {
      description: "Paket landing page satu halaman yang dirancang untuk mempersempit opsi pengguna dan mengarahkan mereka langsung ke tindakan utama (WhatsApp atau Google Form). Memiliki performa di atas 95% pada Google PageSpeed Insights.",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Motion Dev"],
      pages: ["Beranda Utama (dengan dynamic anchor section seperti Keunggulan, Harga, Formulir)"]
    },
    highlight: "🎁 PROMO TERBATAS: Gratis Domain (.com/.id) & Hosting kualitas prima selama 1 tahun penuh senilai IDR 500 Ribu!"
  },
  {
    id: "professional",
    name: "Professional",
    badge: "Kombinasi Kredibilitas & Informasi",
    shortDesc: "Corporate website Multi-page yang menceritakan visi misi & portofolio bisnis secara elegan.",
    basePrice: "IDR 3.5 Juta",
    priceValue: 3500000,
    duration: "2-3 Minggu",
    idealFor: "Sektor Jasa, B2B, Lembaga, Restoran, dan UKM yang ingin tampil tepercaya di hadapan investor atau klien.",
    keyFeatures: [
      "Website Multi-page Terstruktur",
      "Navigasi Navigasi Intuitif Mobile-First",
      "Halaman Galeri / Portofolio Eksklusif",
      "Optimalisasi SEO On-Page Tingkat Lanjut",
      "Arsitektur Struktur URL Friendly",
      "Keamanan Enkripsi SSL & Perlindungan Spam"
    ],
    featuresDetail: {
      description: "Solusi profil perusahaan komprehensif yang dirancang untuk menyampaikan reputasi bisnis. Membantu mengomunikasikan layanan jasa Anda, rekam jejak tim, portofolio proyek terdahulu, dan memberikan navigasi cepat bagi pengunjung ponsel.",
      techStack: ["React Routing", "TypeScript", "Tailwind CSS", "Vite", "Motion Modules"],
      pages: ["Beranda Utama", "Tentang Kami & Tim", "Daftar Portofolio / Studi Kasus", "Katalog Detail Jasa", "Hubungi Kami (dengan peta lokasi & form)"]
    },
    highlight: "💎 LEVEL UP BISNIS: Gratis Domain (.com/.id), Hosting kualitas prima selama 1 tahun penuh senilai IDR 500 Ribu & Setup Email Bisnis Resmi (hello@yourwebsite.com) GRATIS!"
  },
  {
    id: "enterprise",
    name: "Enterprise",
    badge: "Kustomisasi Bisnis Tanpa Batas",
    shortDesc: "Platform website kustom berskala besar dengan microservice, integrasi dalam, dan performa puncak.",
    basePrice: "IDR 9.5 Juta",
    priceValue: 9500000,
    duration: "3-5 Minggu",
    idealFor: "Perusahaan Menengah-Besar, E-commerce custom, portal booking khusus, atau layanan pendaftaran digital.",
    keyFeatures: [
      "Sistem Katalog Terintergrasi & Filter Dinamis",
      "Arsitektur Headless CMS Terintegrasi",
      "Animasi Mikro Premium & Storytelling Visual",
      "Optimalisasi Core Web Vitals Skala Corporate",
      "Handoff Source-Code Bersih Terstruktur",
      "Dukungan Skalabilitas Tinggi (Puluhan Ribu Kunjungan)"
    ],
    featuresDetail: {
      description: "Platform web yang dibuat khusus dari nol tanpa batasan framework template standar. Sangat fleksibel, cocok jika Anda memerlukan CMS tanpa kepala untuk mempermudah operasional konten harian dan integrasi API yang kompleks.",
      techStack: ["React SPA", "TypeScript", "Tailwind Flow", "Decoupled Server Support", "Vite Optimization"],
      pages: ["Homepage Eksklusif", "Sistem Katalog / Booking Kompleks", "Portal Informasi / Hub", "Pusat Media & Karir", "Syarat Ketentuan / Legalitas"]
    },
    highlight: "🚀 MAKSIMALKAN SKALA: Gratis Domain (.com/.id), GRATIS Dedicated VPS Hosting selama 1 tahun (Senilai IDR 2,5 Juta), & Setup Email Bisnis Resmi (hello@yourwebsite.com) GRATIS!"
  }
];

export const CALCULATOR_ADDONS: CalculatorItem[] = [
  {
    id: "auth",
    name: "Sistem Multi-User & Otentikasi (Secure Login)",
    description: "Sistem keamanan login multi-role untuk membatasi akses admin, staf, dan pelanggan umum.",
    extraPrice: 1500000,
    icon: "ShieldAlert"
  },
  {
    id: "payment",
    name: "Integrasi Payment Gateway Indonesia",
    description: "Otomatisasi pembayaran QRIS, Virtual Account, kartu kredit, dan gerai retail melalui Midtrans / Xendit.",
    extraPrice: 2500000,
    icon: "CreditCard"
  },
  {
    id: "multilang",
    name: "Dukungan Multi-bahasa (Multi-Language)",
    description: "Sistem pelokalan bahasa yang mempermudah pergantian bahasa situs (Indonesia, Inggris, Mandarin, Jerman).",
    extraPrice: 1000000,
    icon: "Languages"
  },
  {
    id: "pwa",
    name: "Instalasi Aplikasi di Hp (Progressive Web App)",
    description: "Mengizinkan situs web diinstal di homescreen Hp pengguna layaknya aplikasi App Store/Play Store asli.",
    extraPrice: 2000000,
    icon: "Smartphone"
  },
  {
    id: "analytics",
    name: "Dashboard Analytics & Laporan Kustom",
    description: "Dapatkan bagan statistik interaktif visual (menggunakan recharts/D3) di dalam modul internal admin Anda.",
    extraPrice: 3000000,
    icon: "BarChart3"
  }
];

export const INDONESIAN_TESTIMONIALS = [
  {
    id: 1,
    name: "Aditya Pratama",
    role: "CEO & Founder of KopiSenja Group",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "Kami memesan paket Enterprise untuk mendesain ulang portal kustom kami bagi 14 cabang. Hasilnya luar biasa, integrasi visual dan kecepatan website mereka menghemat waktu operasional kami secara masif!",
    tierUsed: "Enterprise Custom Site",
    rating: 5
  },
  {
    id: 2,
    name: "Citra Dewi",
    role: "Marketing Director at Elera Estate",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    quote: "Landing page promosi properti baru kami dari Elvara (Paket Essential) sukses meraup ribuan leads WhatsApp hanya dalam 2 minggu. Kecepatan loading websitenya kurang dari satu detik!",
    tierUsed: "Essential landing page",
    rating: 5
  },
  {
    id: 3,
    name: "Hendra Wijaya",
    role: "Operational Lead at IndoLogistic B2B",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Membuat Company Profile Multi-page bersama Elvara sangat mulus. Tim sangat detail merapikan UX mobile sehingga calon partner logistik asing kami sangat terkesan.",
    tierUsed: "Professional Company Profile",
    rating: 5
  },
  {
    id: 4,
    name: "Rania Amanda",
    role: "Founder of GlowUp Cosmetic Indonesia",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    quote: "Desain visual kustom yang disuguhkan di paket Enterprise benar-benar menakjubkan. Animasi transisi yang halus namun responsif membuat brand skincare kami terlihat ultra-premium.",
    tierUsed: "Enterprise Custom Site",
    rating: 5
  }
];

export const FAQS = [
  {
    id: 1,
    question: "Berapa lama proses pengerjaan pembuatan website?",
    answer: "Durasi sangat tergantung paket yang Anda pilih. Paket Essential selesai dalam 5-7 hari, Professional berkisar 2-3 minggu, dan paket Enterprise membutuhkan waktu sekitar 3-5 minggu."
  },
  {
    id: 2,
    question: "Apakah Elvara menyediakan hosting dan domain sekalian?",
    answer: "Ya, betul! Semua paket kami sudah termasuk setup gratis, optimasi server cloud berkecepatan tinggi, integrasi SSL HTTPS gratis, serta pemilihan domain standar (.com, .id, atau .co.id) selama 1 tahun pertama."
  },
  {
    id: 3,
    question: "Apakah website buatan Elvara didukung optimalisasi SEO?",
    answer: "Tentu saja. Sejak baris kode pertama, kami menyusun tag HTML semantik, peta situs XML, optimasi tag alt gambar, kecepatan memuat (Core Web Vitals), dan responsivitas seluler tingkat tinggi agar ranking Google Anda maksimal."
  },
  {
    id: 4,
    question: "Bagaimana jika kami ingin memodifikasi konten di kemudian hari?",
    answer: "Kami menggunakan arsitektur modular yang gampang disesuaikan, serta kami menyediakan sesi panduan video (video serah terima). Untuk paket Professional ke atas, kami mengintegrasikan dashboard admin interaktif untuk mengedit teks/gambar secara mandiri."
  },
  {
    id: 5,
    question: "Bagaimana sistem garansi dan pemeliharaan (maintenance) Elvara?",
    answer: "Elvara memberikan garansi bebas bug & eror koding selama 6 bulan penuh. Kami juga menawarkan paket pemeliharaan bulanan mencakup pencadangan data otomatis, pemantauan server, dan pembaruan sistem keamanan berkala."
  }
];
