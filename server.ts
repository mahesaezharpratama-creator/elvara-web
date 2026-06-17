import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini consulting / recommendations
  app.post("/api/recommend", async (req, res) => {
    try {
      const { businessDesc, budgetRange, targetAudience } = req.body;

      if (!businessDesc) {
        return res.status(400).json({ error: "Deskripsi bisnis wajib diisi." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "" || apiKey === "PLACEHOLDER") {
        console.warn("GEMINI_API_KEY is not set. Using built-in advisor fallback.");
        const recommendation = generateFallbackRecommendation(businessDesc, budgetRange);
        return res.json({ recommendation, source: "fallback" });
      }

      try {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });

        const prompt = `Anda adalah Consultant Business & Tech Senior dari Elvara Company, sebuah agensi pembuatan website dan aplikasi web terkemuka di Indonesia.
Analisis deskripsi bisnis berikut dan buatkan rekomendasi solusi website terbaik dengan SANGAT MEMPERHATIKAN budget estimasi yang dipilih pengguna agar rekomendasinya selaras.

DESKRIPSI BISNIS / IDE APLIKASI: "${businessDesc}"
TARGET AUDIENCE: "${targetAudience || 'Umum'}"
BUDGET ESTIMASI (IDR): "${budgetRange || 'Menyesuaikan Kebutuhan'}"

PENTING UNTUK PEMILIHAN TIER DAN BUDGET HARGA KONSISTEN:
1. Jika Budget Estimasi "Di atas IDR 9.5 Juta" (Mulai Enterprise) atau nominal budget premium di atas 9.5 Juta dipilih:
   - "recommendedTier" WAJIB diisi "Enterprise".
   - "estimatedPriceRange" WAJIB di rentang IDR 9.500.000 ke atas (contoh IDR 9.500.000 - IDR 18.000.000).
2. Jika Budget Estimasi "IDR 3.5 Juta - IDR 9.5 Juta" (Mulai Professional) dipilih:
   - "recommendedTier" WAJIB diisi "Professional" (kecuali jika deskripsinya sangat rumit seperti ada kata admin, dashboard, kasir, aplikasi multi-role, di mana Anda boleh menaikkannya ke "Enterprise" dengan memberikan penjelasan).
   - "estimatedPriceRange" WAJIB di rentang IDR 3.500.000 - IDR 9.500.000.
3. Jika Budget Estimasi "Di bawah IDR 3.5 Juta" (Mulai Essential) dipilih:
   - "recommendedTier" WAJIB diisi "Essential" (atau "Professional" dengan penjelasan ketersediaan anggaran jika memerlukan halaman terpisah).
   - "estimatedPriceRange" WAJIB sesuai tier yang Anda pilih (Essential: IDR 1.450.000 - IDR 2.200.000, Professional: IDR 3.500.000 - IDR 7.500.000).

Berdasarkan deskripsi tersebut, berikan analisis komprehensif dalam format JSON. Objek JSON harus memiliki key-key persis berikut (tanpa Markdown wrapper):
{
  "recommendedTier": "Essential / Professional / Enterprise",
  "tierReasoning": "(Penjelasan detail bersemangat tinggi mengapa tier ini adalah yang paling tepat untuk model bisnis dan anggaran mereka)",
  "suggestedSitemap": ["Key Page 1", "Key Page 2", "Key Page 3", "Key Page 4"],
  "technicalFeatures": ["Fitur Teknis 1", "Fitur Teknis 2", "Fitur Teknis 3", "Fitur Teknis 4"],
  "businessOutcome": "(Hasil bisnis nyata yang akan dicapai oleh klien setelah website dideploy)",
  "estimatedTimeline": "(Estimasi lama pengerjaan, contoh: 2-3 Minggu, 1 Bulan, dll)",
  "estimatedPriceRange": "(Rentang harga sesuai tier dalam Rupiah, contoh IDR 1.45M - 3.5M atau IDR 9.5M, dst)"
}

Ingat: Berikan output dalam raw JSON yang dapat langsung diparse dengan JSON.parse(). Jangan menambahkan karakter backticks atau markdown seperti \`\`\`json di awal dan di akhir.`;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            responseMimeType: "application/json"
          }
        });

        const responseText = response.text || "";
        let parsedData;
        try {
          parsedData = JSON.parse(responseText.trim());
        } catch (parseError) {
          let cleaned = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
          parsedData = JSON.parse(cleaned);
        }

        return res.json({ recommendation: parsedData, source: "gemini" });
      } catch (geminiError: any) {
        console.error("Gemini API call failed, falling back to local recommendation generator:", geminiError);
        const recommendation = generateFallbackRecommendation(businessDesc, budgetRange);
        return res.json({ recommendation, source: "fallback", apiError: geminiError.message || "Unknown API error" });
      }
    } catch (error: any) {
      console.error("Critical server error in recommend API:", error);
      res.status(500).json({ error: error.message || "Gagal memproses rekomendasi AI." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

interface BusinessCategory {
  title: string;
  sitemapProfessional: string[];
  sitemapEnterprise: string[];
  sitemapEssential: string[];
  featuresProfessional: string[];
  featuresEnterprise: string[];
  featuresEssential: string[];
  businessOutcome: string;
}

const CATEGORIES: Record<string, BusinessCategory> = {
  creative: {
    title: "Agensi Kreatif & Studio Multimedia (Video, 3D, Desain)",
    sitemapProfessional: ["Beranda Utama Showreel", "Portfolio Kreatif (Grid dengan Filter)", "Layanan Produksi (Video, 3D, Animasi)", "Tentang Studio & Tim Kreatif", "Form Hubungi & Kolaborasi"],
    sitemapEnterprise: ["Homepage Eksklusif Video Background", "Custom Client Portal & Delivery Panel", "Katalog Detail Portfolio Project", "Sistem Estimasi Harga Interaktif", "Formulir Onboarding Klien Baru"],
    sitemapEssential: ["Satu Halaman Hub (Hero Showreel, Layanan Unggulan, Portfolio Pilihan, Testimoni Klien, WhatsApp CTA)"],
    featuresProfessional: ["Grid Portfolio Kustom Ultra Rendah Latensi untuk Load Video/Gambar", "Optimasi Gallery Media Mobile-First", "Integrasi Link Youtube/Vimeo & Cloud Storage", "Sistem Kontak Cepat & Anti-Spam"],
    featuresEnterprise: ["Sistem Delivery File Klien Terintegrasi", "Showcase Interaktif 3D Model / WebGL Viewer", "Custom Dashboard Pemantau Progres Project", "Cloud Media Optimization & CDN Global"],
    featuresEssential: ["Load Speed Kurang dari 1 Detik untuk Konversi Maksimal", "Satu Halaman Mobile-Responsive Presisi Tinggi", "Sistem Formulir Kontak Instan Terintegrasi", "Animasi Micro-interaksi Elegan"],
    businessOutcome: "Menampilkan portofolio karya kreatif berkualitas dunia secara interaktif dan profesional untuk memukau calon klien internasional."
  },
  laundry: {
    title: "Bisnis Jasa Laundry & Wet Cleaning",
    sitemapProfessional: ["Beranda & Promo Paket", "Daftar Harga & Menu Jasa", "Layanan Laundry Sepatu & Tas", "Area Jangkauan Antar-Jemput", "Hubungi Kami (WhatsApp Integration)"],
    sitemapEnterprise: ["Homepage Premium Berbasis App-Feel", "Sistem Booking Jadwal Antar-Jemput", "Sistem Cek Status Order (Tracking)", "Sistem Langganan Membership", "Panduan Layanan & Layanan Komplain"],
    sitemapEssential: ["Satu Halaman Utama (Hero Banner, Price List Jasa, Form Order/WhatsApp, Testimoni Pelanggan, Peta Lokasi)"],
    featuresProfessional: ["Form Order Instan Berbasis Pilihan Paket", "Optimasi Tampilan Daftar Harga Interaktif", "Integrasi Maps Jangkauan Pengiriman", "Formulir Ulasan & Testimoni Pelanggan"],
    featuresEnterprise: ["Sistem Autentikasi Pengguna & History Pesanan", "Integrasi Payment Gateway Real-time", "Sistem Kalkulator Ongkos Kirim Otomatis", "Sistem Tracking Proses Cuci via API"],
    featuresEssential: ["Sistem Klik Langsung Order ke WhatsApp Admin", "Tabel Harga Responsif & Jelas di Mobile", "Kecepatan Akses Super Cepat Untuk Menangkap Lead", "Widget Chat Langsung Terbuka"],
    businessOutcome: "Memudahkan pelanggan memesan jasa cuci, meningkatkan volume pesanan harian, dan memperluas jangkauan antar-jemput laundry Anda."
  },
  legal: {
    title: "Kantor Konsultan & Jasa Legalitas/Perizinan",
    sitemapProfessional: ["Beranda Utama Kredibel", "Layanan Pengurusan (PT, CV, KITAS)", "Tentang Konsultan & Partner", "Pusat Edukasi & Artikel Hukum", "Formulir Konsultasi Resmi"],
    sitemapEnterprise: ["Eksklusif Homepage Corporate", "Sistem Portal Klien & Pengunggahan Dokumen", "Katalog Jasa & Estimasi Biaya", "Sistem Booking Jadwal Meeting", "Panduan Regulasi & FAQ Interaktif"],
    sitemapEssential: ["Satu Halaman Utama (Hero Solusi, Jasa Unggulan, Profil Singkat, Testimoni Sukses, Form Kontak WhatsApp)"],
    featuresProfessional: ["Multi-page Smooth Routing & Mobile Responsif Maksimal", "Optimasi Lokal SEO (Search Engine Optimization)", "Sistem Formulir Konsultasi Anti-Spam", "Integrasi Maps & Legalitas Resmi Terpajang"],
    featuresEnterprise: ["Sistem Otentikasi Multi-role & Portal Klien Aman", "Integrasi Database Log Aktivitas Berkas", "Enkripsi Unggah Dokumen Klien SSL Tingkat Tinggi", "Sistem Notifikasi Email & WhatsApp Progres Berkas"],
    featuresEssential: ["Akses Ultra Cepat Kurang dari 1 Detik", "Formulir Konsultasi Instan Sederhana", "Desain Corporate & Clean Menonjolkan Rasa Aman", "Optimasi Tombol Call-to-Action WhatsApp Samping"],
    businessOutcome: "Membangun rasa aman dan kepercayaan tinggi demi memenangkan calon klien korporasi, mempermudah perolehan prospek berkualitas tinggi."
  },
  ecommerce: {
    title: "Toko Online & E-Commerce Catalog",
    sitemapProfessional: ["Beranda Produk Unggulan", "Katalog Produk Kategori", "Detail Produk & Deskripsi", "Keranjang Belanja Minimalis", "Halaman Cara Menghubungi"],
    sitemapEnterprise: ["Homepage Premium Brand Experience", "Sistem Checkout & Kalkulasi Ongkir", "Sistem Login Pengguna & Riwayat Transaksi", "Panel Manajemen Produk Admin", "Gerbang Pembayaran Otomatis"],
    sitemapEssential: ["Satu Halaman Katalog Cepat (Hero Banner, Grid Produk, Testimoni, Form Pesan WhatsApp)"],
    featuresProfessional: ["Katalog Produk Grid dengan Filter Cepat", "Sistem Kontak WhatsApp Multi-Admin", "Optimasi Gambar Ringan & Cepat Diakses", "Fitur Berbagi Produk ke Media Sosial"],
    featuresEnterprise: ["Integrasi Payment Gateway (Midtrans/Xendit) Otomatis", "Integrasi API Ekspedisi RajaOngkir untuk Hitung Ongkir", "Sistem Login Pelanggan & Lacak Paket", "Sistem Manajemen Stok & Varian Produk Terpusat"],
    featuresEssential: ["Satu Klik Langsung Hubungi WhatsApp Pembelian", "Geleri Produk Sederhana Layaknya Instagram", "Kecepatan Akses Optimal di Jaringan Seluler Lemah", "Tombol Beli Sekarang yang Menempel (Sticky Checkout)"],
    businessOutcome: "Meningkatkan penjualan harian, mempermudah pengelolaan daftar barang, serta memberikan pengalaman belanja yang modern bagi pelanggan."
  },
  kuliner: {
    title: "Bisnis Kuliner, Cafe, & Restoran",
    sitemapProfessional: ["Beranda Nuansa Visual Lezat", "Menu Makanan & Minuman Lengkap", "Tentang Konsep Kuliner Kami", "Galeri Suasana Tempat", "Halaman Lokasi, Reservasi & Kontak"],
    sitemapEnterprise: ["Homepage Premium Interaktif", "Sistem Reservasi Meja Real-time", "Sistem Order Online Mandiri (QR Menu)", "Sistem Loyalitas & Voucher Diskon", "Formulir Feedback Pelanggan Otomatis"],
    sitemapEssential: ["Satu Halaman Utama Menu (Hero Suasana, Daftar Menu Andalan, Lokasi Google Maps, Jam Buka, Hubungi Reservasi)"],
    featuresProfessional: ["Daftar Menu Berbasis Grouping Cantik", "Tampilan Gambar Menu Retinal & Teroptimasi", "Integrasi Google Maps Interaktif & Rute", "Form Reservasi Meja Sederhana"],
    featuresEnterprise: ["Sistem Pembayaran Pemesanan Makanan QRIS Mandiri", "Sistem Reservasi Meja dengan Validasi Ketersediaan Otomatis", "Sistem Manajemen Stok Bahan Terhubung", "Custom Admin Dashboard untuk Kelola Pesanan Dapur"],
    featuresEssential: ["Tampilan Menu Teroptimasi Ringan untuk Mobile", "Tombol Hubungi via WhatsApp / Telpon untuk Reservasi", "Info Lokasi & Jam Operasional yang Jelas", "Sistem Navigasi Google Maps Instan"],
    businessOutcome: "Menarik lebih banyak kunjungan fisik (dine-in) serta mempermudah pelanggan memesan tempat maupun hidangan secara praktis."
  },
  generic: {
    title: "Layanan Profil Bisnis & Company Jasa",
    sitemapProfessional: ["Beranda Utama Profesional", "Tentang Perusahaan & Visi-Misi", "Daftar Jasa/Produk Unggulan", "Studi Kasus / Portofolio Keberhasilan", "Hubungi Kami (Kontak Resmi)"],
    sitemapEnterprise: ["Homepage Eksklusif Premium", "Custom Database & Sistem Integrasi", "Client Portal Area (Secure Login)", "Pusat Media, Karir & Legalitas Resmi", "Formulir Onboarding Klien Terautomasi"],
    sitemapEssential: ["Satu Halaman Utama Komprehensif (Hero Section, Keunggulan Jasa, Portofolio Singkat, Testimoni Klien, Kontak Hubungi)"],
    featuresProfessional: ["Multi-page Smooth Routing & Mobile Responsif Maksimal", "Optimasi SEO Tingkat Tinggi", "Sistem Formulir Konsultasi Anti-Spam", "Integrasi Maps & Galeri Interaktif"],
    featuresEnterprise: ["Sistem Database Integrasi Aman (Firestore/SQL)", "Custom CMS Headless / API Integrations", "Optimasi Core Web Vitals Lolos Google Insights", "Arsitektur Modular & Keamanan Enkripsi SSL tingkat tinggi"],
    featuresEssential: ["Kecepatan Akses Super Cepat (< 1 Detik)", "Formulir Kontak Responsif Terintegrasi", "Optimasi Kecepatan Mobile-First", "Animasi Micro-interaksi Elegant & Seamless"],
    businessOutcome: "Meningkatkan kredibilitas digital bisnis Anda hingga 200%, mendatangkan prospek berkualitas secara otomatis, dan memperluas jangkauan pasar."
  }
};

function detectCategory(desc: string): string {
  const lowercaseDesc = desc.toLowerCase();
  
  if (
    lowercaseDesc.includes("video") || 
    lowercaseDesc.includes("edit") || 
    lowercaseDesc.includes("animasi") || 
    lowercaseDesc.includes("animation") || 
    lowercaseDesc.includes("modeling") || 
    lowercaseDesc.includes("modelling") || 
    lowercaseDesc.includes("creative") ||
    lowercaseDesc.includes("mudia") ||
    lowercaseDesc.includes("multimedia") ||
    lowercaseDesc.includes("desain") ||
    lowercaseDesc.includes("design") ||
    lowercaseDesc.includes("3d") ||
    lowercaseDesc.includes("production") ||
    lowercaseDesc.includes("rendering") ||
    lowercaseDesc.includes("visual")
  ) {
    return "creative";
  }
  
  if (
    lowercaseDesc.includes("laundry") || 
    lowercaseDesc.includes("baju") || 
    lowercaseDesc.includes("cuci") ||
    lowercaseDesc.includes("sepatu") ||
    lowercaseDesc.includes("setrika")
  ) {
    return "laundry";
  }
  
  if (
    lowercaseDesc.includes("law") || 
    lowercaseDesc.includes("hukum") || 
    lowercaseDesc.includes("legal") || 
    lowercaseDesc.includes("konsultan") || 
    lowercaseDesc.includes("consultant") || 
    lowercaseDesc.includes("kitas") || 
    lowercaseDesc.includes("visa") ||
    lowercaseDesc.includes("pajak") ||
    lowercaseDesc.includes("izin") ||
    lowercaseDesc.includes("perizinan") ||
    lowercaseDesc.includes("pendirian") ||
    lowercaseDesc.includes("pt") ||
    lowercaseDesc.includes("cv")
  ) {
    return "legal";
  }
  
  if (
    lowercaseDesc.includes("toko") || 
    lowercaseDesc.includes("shop") || 
    lowercaseDesc.includes("e-commerce") || 
    lowercaseDesc.includes("ecommerce") || 
    lowercaseDesc.includes("jual") || 
    lowercaseDesc.includes("beli") || 
    lowercaseDesc.includes("dagang") ||
    lowercaseDesc.includes("catalog") ||
    lowercaseDesc.includes("katalog") ||
    lowercaseDesc.includes("produk") ||
    lowercaseDesc.includes("barang")
  ) {
    return "ecommerce";
  }
  
  if (
    lowercaseDesc.includes("makanan") || 
    lowercaseDesc.includes("minuman") || 
    lowercaseDesc.includes("kuliner") || 
    lowercaseDesc.includes("resto") || 
    lowercaseDesc.includes("restoran") || 
    lowercaseDesc.includes("restaurant") || 
    lowercaseDesc.includes("cafe") || 
    lowercaseDesc.includes("kafe") || 
    lowercaseDesc.includes("kopi") || 
    lowercaseDesc.includes("coffee") ||
    lowercaseDesc.includes("dapur")
  ) {
    return "kuliner";
  }
  
  return "generic";
}

function generateFallbackRecommendation(desc: string, budget: string) {
  const lowercaseDesc = desc.toLowerCase();
  const selectedBudget = budget || "";
  
  // Decide target tier based on selected budget range first, or fall back to keyword analysis
  let targetTier = "";
  
  if (selectedBudget === "Di atas IDR 9.5 Juta") {
    targetTier = "Enterprise";
  } else if (selectedBudget === "IDR 3.5 Juta - IDR 9.5 Juta") {
    targetTier = "Professional";
  } else if (selectedBudget === "Di bawah IDR 3.5 Juta") {
    targetTier = "Essential";
  } else {
    // If "Menyesuaikan Kebutuhan Jasa", derive from description keywords
    if (
      lowercaseDesc.includes("admin") || 
      lowercaseDesc.includes("kasir") || 
      lowercaseDesc.includes("inventory") || 
      lowercaseDesc.includes("karyawan") || 
      lowercaseDesc.includes("otomatisasi") || 
      lowercaseDesc.includes("aplikasi") || 
      lowercaseDesc.includes("sistim") ||
      lowercaseDesc.includes("sistem") || 
      lowercaseDesc.includes("dashboard") ||
      lowercaseDesc.includes("pwa") ||
      lowercaseDesc.includes("web app") ||
      lowercaseDesc.includes("software") ||
      lowercaseDesc.includes("enterprise") || 
      lowercaseDesc.includes("custom website") || 
      lowercaseDesc.includes("skala besar") || 
      lowercaseDesc.includes("integrasi") || 
      lowercaseDesc.includes("e-commerce") || 
      lowercaseDesc.includes("toko online") || 
      lowercaseDesc.includes("ecommerce")
    ) {
      targetTier = "Enterprise";
    } else if (
      lowercaseDesc.includes("toko") || 
      lowercaseDesc.includes("produk") || 
      lowercaseDesc.includes("jual") || 
      lowercaseDesc.includes("porto") || 
      lowercaseDesc.includes("portofolio") || 
      lowercaseDesc.includes("perusahaan") || 
      lowercaseDesc.includes("profile") || 
      lowercaseDesc.includes("company") ||
      lowercaseDesc.includes("konsultan") ||
      lowercaseDesc.includes("consultant") ||
      lowercaseDesc.includes("hukum") ||
      lowercaseDesc.includes("legalitas")
    ) {
      targetTier = "Professional";
    } else {
      targetTier = "Essential";
    }
  }

  const categoryKey = detectCategory(desc);
  const category = CATEGORIES[categoryKey];

  // Truncate or use clean description string in the text response
  const displayDesc = desc.length > 70 ? desc.substring(0, 67) + "..." : desc;

  if (targetTier === "Enterprise") {
    return {
      recommendedTier: "Enterprise",
      tierReasoning: `Deskripsi bisnis Anda ("${displayDesc}") menuntut kustomisasi spesifik berskala besar, otomatisasi digital, atau integrasi database terstruktur. Selaras dengan estimasi anggaran premium Anda (${selectedBudget || 'Di atas IDR 9.5 Juta'}), Layanan Enterprise menyajikan kapasitas performa maksimal dengan arsitektur multi-page termutakhir, terintegrasi database aman (Firestore/Cloud SQL), dan Dedicated VPS Hosting gratis selama 1 tahun penuh. Ini solusi terlengkap untuk menghadirkan integrasi modular yang andal & prestisius.`,
      suggestedSitemap: category.sitemapEnterprise,
      technicalFeatures: category.featuresEnterprise,
      businessOutcome: category.businessOutcome,
      estimatedTimeline: "3 - 5 Minggu",
      estimatedPriceRange: "IDR 9.500.000 - IDR 18.000.000"
    };
  } else if (targetTier === "Professional") {
    return {
      recommendedTier: "Professional",
      tierReasoning: `Berdasarkan estimasi anggaran Anda (${selectedBudget || 'IDR 3.5 Juta - IDR 9.5 Juta'}), Paket Professional adalah pilihan paling klop dan ideal untuk mewadahi kebutuhan Anda ("${displayDesc}"). Kami menyajikan desain kustom multi-halaman berestetika tinggi yang responsif penuh di perangkat seluler. Memiliki ruang luas untuk menyusun profil komprehensif, daftar sub-keahlian secara terstruktur, portofolio karya terpajang, dan formulir konsultasi terlindungi anti-spam demi konversi tinggi.`,
      suggestedSitemap: category.sitemapProfessional,
      technicalFeatures: category.featuresProfessional,
      businessOutcome: category.businessOutcome,
      estimatedTimeline: "2 - 3 Minggu",
      estimatedPriceRange: "IDR 3.500.000 - IDR 7.500.000"
    };
  } else {
    return {
      recommendedTier: "Essential",
      tierReasoning: `Sesuai estimasi anggaran Anda (${selectedBudget || 'Di bawah IDR 3.5 Juta'}), kami merekomendasikan paket Essential untuk mewadahi ide Anda ("${displayDesc}"). Solusi taktis berupa landing page satu halaman (one-page scroll) berkecepatan tinggi yang dirancang khusus untuk memadatkan informasi promo/kontak instan. Sangat tangguh untuk meluncurkan kampanye cepat dengan mengarahkan audiens langsung menuju tombol aksi Call-to-Action (WhatsApp / Google Form).`,
      suggestedSitemap: category.sitemapEssential,
      technicalFeatures: category.featuresEssential,
      businessOutcome: category.businessOutcome,
      estimatedTimeline: "5 - 7 Hari",
      estimatedPriceRange: "IDR 1.450.000 - IDR 2.200.000"
    };
  }
}

startServer();
