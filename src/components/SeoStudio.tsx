import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "motion/react";
import { 
  Search, Sparkles, CheckCircle2, AlertCircle, Eye, 
  Globe, Share2, Smartphone, Laptop, Send, RefreshCw, 
  Settings, HelpCircle, ArrowRight, ExternalLink
} from "lucide-react";

interface SeoPreset {
  id: string;
  name: string;
  title: string;
  description: string;
  keyword: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robots: "index, follow" | "noindex, nofollow";
}

const SEO_PRESETS: SeoPreset[] = [
  {
    id: "home",
    name: "Beranda Utama (Homepage)",
    title: "Elvara Company | Agensi Pembuatan Website Berkonversi Tinggi",
    description: "Agensi rekayasa koding kustom & desainer website konversi maksimum di Indonesia. Membantu digitalisasi operasional UMKM hingga korporasi besar secara cepat.",
    keyword: "pembuatan website",
    ogTitle: "Ubah Pengunjung Jadi Pelanggan Setia | Elvara Company",
    ogDescription: "Website super cepat, bebas bug, dan ramah SEO dari Elvara Company. Dapatkan konsultasi gratis & penyesuaian anggaran sekarang secara transparan.",
    ogImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
    robots: "index, follow"
  },
  {
    id: "essential",
    name: "Jasa Landing Page (Essential Pack)",
    title: "Jasa Pembuatan Landing Page Murah & Cepat | Elvara Company",
    description: "Paket Essential Landing Page kustom berefisiensi ekstrim untuk meningkatkan transaksi produk UMKM. Gratis domain, hosting kelas prima, dan WhatsApp pintar.",
    keyword: "pembuatan landing page",
    ogTitle: "Landing Page Spek Dewa, Konversi Maksimal - Elvara Company",
    ogDescription: "Halaman penjualan satu-lembar instan kurang dari 1 detik. Didesain manual murni tanpa template agar konversi jualan Anda meljit naik teratur.",
    ogImage: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop",
    robots: "index, follow"
  },
  {
    id: "professional",
    name: "Jasa Company Profile (Professional Pack)",
    title: "Jasa Company Profile & Website Bisnis Jakarta | Elvara Company",
    description: "Membangun kredibilitas korporat dengan website Multi-page elegan dari Elvara Company. Dilengkapi menu rekam jejak, CMS admin, dan SEO tingkat lanjut.",
    keyword: "company profile",
    ogTitle: "Reputasi Bisnis Anda Dimulai Sini - Elvara Company",
    ogDescription: "Corporate profile modern, responsif mobile-first, dan dioptimasi secara mendalam untuk menarik perhatian klien & investor utama Indonesia.",
    ogImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
    robots: "index, follow"
  },
  {
    id: "enterprise",
    name: "Enterprise Custom Solution (Premium Custom)",
    title: "Pembuatan Website Custom, PWA & E-commerce Premium | Elvara",
    description: "Platform website enterprise kustom berskala besar dengan integrasi API, booking engine, dan VPS Dedicated. Solusi andalan korporasi & startup Indonesia.",
    keyword: "website custom",
    ogTitle: "Platform Enterprise Tanpa Batas Ruang - Elvara Company",
    ogDescription: "Arsitektur modern, microservice, performa puncak, dan gratis dedicated VPS hosting 1 tahun bersama tim engineering terbaik dari Elvara Company.",
    ogImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    robots: "index, follow"
  },
];

export default function SeoStudio() {
  const [selectedPreset, setSelectedPreset] = useState<string>("home");
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  
  // SEO Meta state
  const [metaTitle, setMetaTitle] = useState<string>("");
  const [metaDesc, setMetaDesc] = useState<string>("");
  const [focusKeyword, setFocusKeyword] = useState<string>("");
  const [ogTitle, setOgTitle] = useState<string>("");
  const [ogDesc, setOgDesc] = useState<string>("");
  const [ogImage, setOgImage] = useState<string>("");
  const [robots, setRobots] = useState<"index, follow" | "noindex, nofollow">("index, follow");

  // App Preview Modes
  const [previewTab, setPreviewTab] = useState<"google" | "social" | "whatsapp">("google");
  const [googleDevice, setGoogleDevice] = useState<"mobile" | "desktop">("mobile");

  // Notifications
  const [showNotification, setShowNotification] = useState<boolean>(false);
  const [notificationMsg, setNotificationMsg] = useState<string>("");

  // Sync state whenever preset changes (unless in custom editing mode, or let it load)
  useEffect(() => {
    const preset = SEO_PRESETS.find(p => p.id === selectedPreset);
    if (preset) {
      setMetaTitle(preset.title);
      setMetaDesc(preset.description);
      setFocusKeyword(preset.keyword);
      setOgTitle(preset.ogTitle);
      setOgDesc(preset.ogDescription);
      setOgImage(preset.ogImage);
      setRobots(preset.robots);
    }
  }, [selectedPreset]);

  // Handle Manual Custom Mode Toggles
  const handlePresetSelect = (presetId: string) => {
    setSelectedPreset(presetId);
    setIsCustomMode(false);
    triggerAlert("Memuat preset SEO: " + SEO_PRESETS.find(p => p.id === presetId)?.name);
  };

  const triggerAlert = (message: string) => {
    setNotificationMsg(message);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  // Calculate Real-time SEO scores & rules
  const titleLength = metaTitle.length;
  const descLength = metaDesc.length;
  
  // Verification rules
  const isTitleIdeal = titleLength >= 50 && titleLength <= 65;
  const isDescIdeal = descLength >= 120 && descLength <= 165;
  
  const hasKeywordInTitle = focusKeyword.trim() !== "" && 
    metaTitle.toLowerCase().includes(focusKeyword.toLowerCase());
  
  const hasKeywordInDesc = focusKeyword.trim() !== "" && 
    metaDesc.toLowerCase().includes(focusKeyword.toLowerCase());
  
  const hasBrandInTitle = metaTitle.includes("Elvara");

  const isOgTitleMatch = ogTitle.trim().length > 10;
  const isOgDescMatch = ogDesc.trim().length > 30;

  // Compute percentage score
  let scorePoints = 0;
  const maxPoints = 7;
  
  if (titleLength >= 40 && titleLength <= 70) scorePoints++;
  if (descLength >= 100 && descLength <= 180) scorePoints++;
  if (hasKeywordInTitle) scorePoints++;
  if (hasKeywordInDesc) scorePoints++;
  if (hasBrandInTitle) scorePoints++;
  if (isOgTitleMatch) scorePoints++;
  if (isOgDescMatch) scorePoints++;

  const totalScorePercent = Math.round((scorePoints / maxPoints) * 100);

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (score >= 50) return "text-amber-600 bg-amber-50 border-amber-200";
    return "text-rose-600 bg-rose-50 border-rose-200";
  };

  const getScoreBarColor = (score: number) => {
    if (score >= 80) return "bg-emerald-500";
    if (score >= 50) return "bg-amber-500";
    return "bg-rose-500";
  };

  // Pre-configured list of mock images for custom selection
  const SEO_MOCK_IMAGES = [
    { name: "Desain Dashboard Web", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop" },
    { name: "Tim Pemrograman Profesional", url: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=600&auto=format&fit=crop" },
    { name: "Diskusi Desain Kreatif", url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop" },
    { name: "Pertumbuhan UMKM Digital", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" }
  ];

  return (
    <section id="seo-studio" className="py-20 bg-slate-900 text-slate-100 relative overflow-hidden">
      
      {/* React Helmet dynamic integration */}
      <Helmet>
        <title>{metaTitle || "Elvara Company"}</title>
        <meta name="description" content={metaDesc || "Agensi rekayasa koding kustom & desainer website konversi maksimum di Indonesia."} />
        {focusKeyword && <meta name="keywords" content={`${focusKeyword}, elvara company, jasa pembuatan website, web developer indonesia`} />}
        <meta name="robots" content={robots} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={ogTitle || metaTitle} />
        <meta property="og:description" content={ogDesc || metaDesc} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:site_name" content="Elvara Company" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle || metaTitle} />
        <meta name="twitter:description" content={ogDesc || metaDesc} />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      {/* Background decorations conforming to premium dark theme */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none translate-y-1/2 -translate-x-1/2" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block with Premium Typography */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 uppercase tracking-widest font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive SEO Studio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Optimasi SEO Instan Dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Dynamic Meta Tags</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">
            Halaman ini terintegrasi langsung dengan <strong>React Helmet Async</strong>. 
            Coba edit data formulir SEO di bawah ini untuk melihat bagaimana browser memuat metadata dinamis, lalu simulasikan tampilannya di mesin pencarian &amp; media sosial secara real-time!
          </p>
        </div>

        {/* Dynamic Preset Selector Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
          {SEO_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handlePresetSelect(preset.id)}
              className={`p-3.5 rounded-xl text-xs font-bold text-center border transition-all duration-200 cursor-pointer flex flex-col justify-center items-center gap-1 ${
                selectedPreset === preset.id && !isCustomMode
                  ? "bg-indigo-600 text-white border-transparent shadow-xl shadow-indigo-900/30 font-extrabold scale-[1.02]"
                  : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 border-slate-700/60 hover:text-white"
              }`}
            >
              <span>{preset.name}</span>
              <span className={`text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 mt-1 rounded-full ${
                selectedPreset === preset.id && !isCustomMode ? "bg-indigo-500 text-white" : "bg-slate-700 text-slate-400"
              }`}>
                {preset.keyword}
              </span>
            </button>
          ))}
        </div>

        {/* 2-Column Split Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Column A: Meta Tags Configurator Form (5 Columns) */}
          <div className="lg:col-span-6 bg-slate-800/50 rounded-2xl p-6 border border-slate-700/80 backdrop-blur-sm space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700">
              <div className="flex items-center gap-2">
                <Settings className="w-4.5 h-4.5 text-indigo-400" />
                <h3 className="text-sm font-semibold tracking-wide uppercase font-mono text-slate-200">SEO Meta Configurator</h3>
              </div>
              <button 
                onClick={() => {
                  setIsCustomMode(true);
                  triggerAlert("Masuk ke mode edit manual kustom!");
                }}
                className={`text-[10px] uppercase tracking-wider font-mono font-bold px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  isCustomMode 
                    ? "bg-emerald-500 text-white" 
                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                }`}
              >
                {isCustomMode ? "⚡ Mode Kustom Aktif" : "✍️ Edit Bebas"}
              </button>
            </div>

            <div className="space-y-4">
              {/* Focus Keyword Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300 flex items-center gap-1">
                    <span>Kata Kunci Fokus (Focus Keyword)</span>
                    <HelpCircle className="w-3.5 h-3.5 text-slate-400" title="Kata yang ditargetkan untuk dirating oleh user di Google" />
                  </label>
                  <span className="text-[10px] font-mono text-slate-400">Penting untuk analisis</span>
                </div>
                <input 
                  type="text"
                  value={focusKeyword}
                  onChange={(e) => {
                    setFocusKeyword(e.target.value);
                    setIsCustomMode(true);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Misal: pembuatan website"
                />
              </div>

              {/* Title Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    Tag Judul Halaman (&lt;title&gt;)
                  </label>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${isTitleIdeal ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 bg-slate-700/50"}`}>
                    {titleLength} / 60 Karakter
                  </span>
                </div>
                <input 
                  type="text"
                  value={metaTitle}
                  onChange={(e) => {
                    setMetaTitle(e.target.value);
                    setIsCustomMode(true);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors font-semibold"
                  placeholder="Masukkan judul halaman..."
                />
              </div>

              {/* Meta Description Input */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300">
                    Huraian Ringkas (Meta Description)
                  </label>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${isDescIdeal ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 bg-slate-700/50"}`}>
                    {descLength} / 160 Karakter
                  </span>
                </div>
                <textarea 
                  rows={3}
                  value={metaDesc}
                  onChange={(e) => {
                    setMetaDesc(e.target.value);
                    setIsCustomMode(true);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors leading-relaxed"
                  placeholder="Masukkan deskripsi ringkas halaman..."
                />
              </div>

              {/* Open Graph Title Detail */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 block">
                  Judul Sosial Media (og:title)
                </label>
                <input 
                  type="text"
                  value={ogTitle}
                  onChange={(e) => {
                    setOgTitle(e.target.value);
                    setIsCustomMode(true);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Judul saat dibagikan..."
                />
              </div>

              {/* Open Graph Description Detail */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 block">
                  Deskripsi Sosial Media (og:description)
                </label>
                <input 
                  type="text"
                  value={ogDesc}
                  onChange={(e) => {
                    setOgDesc(e.target.value);
                    setIsCustomMode(true);
                  }}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                  placeholder="Deskripsi saat dibagikan..."
                />
              </div>

              {/* Open Graph Image Multi-Choice */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300 block">
                  Visual Banner Sosial (og:image)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {SEO_MOCK_IMAGES.map((img, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => {
                        setOgImage(img.url);
                        setIsCustomMode(true);
                        triggerAlert("Gambar OG disetel ke: " + img.name);
                      }}
                      className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer group ${
                        ogImage === img.url 
                          ? "border-indigo-500 ring-2 ring-indigo-500/20" 
                          : "border-slate-700"
                      }`}
                    >
                      <img 
                        src={img.url} 
                        alt={img.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="text-[8px] font-mono text-white text-center font-bold px-1 py-0.5 leading-tight select-none">
                          {img.name.split(" ")[0]}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Indexing Bot Behavior */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-slate-300 block">
                  Instruksi Robot Google (robots meta)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRobots("index, follow");
                      setIsCustomMode(true);
                    }}
                    className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      robots === "index, follow"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/50"
                        : "bg-slate-900 text-slate-400 border-slate-700"
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Lacak &amp; Index (Recommended)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRobots("noindex, nofollow");
                      setIsCustomMode(true);
                      triggerAlert("Peringatan: noindex mencegah robot Google mendeteksi halaman Anda!");
                    }}
                    className={`flex items-center justify-center gap-2 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      robots === "noindex, nofollow"
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/50"
                        : "bg-slate-900 text-slate-400 border-slate-700"
                    }`}
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>Sembunyikan (noindex)</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Column B: Real-time Live Simulator & SEO Rating Dashboard (7 Columns) */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Live SEO Score Gauge */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/80 backdrop-blur-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-700">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Seo Tag Performance Rating</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold text-white">Analisis Kualitas Tag</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      totalScorePercent > 80 ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                    }`}>
                      {totalScorePercent > 80 ? "Sangat Ramah SEO" : "Butuh Sedikit Tambahan"}
                    </span>
                  </div>
                </div>
                
                {/* Score Circle display */}
                <div className="flex items-center gap-3">
                  <div className="relative w-14 h-14 rounded-full bg-slate-900 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 60 60">
                      <circle cx="30" cy="30" r="26" className="stroke-slate-750 fill-none" strokeWidth="4" />
                      <circle 
                        cx="30" 
                        cy="30" 
                        r="26" 
                        className={`fill-none stroke-indigo-400 transition-all duration-500`} 
                        strokeWidth="4" 
                        strokeDasharray="163.3"
                        strokeDashoffset={163.3 - (163.3 * totalScorePercent) / 100}
                      />
                    </svg>
                    <span className="text-sm font-extrabold text-indigo-400 z-10">{totalScorePercent}%</span>
                  </div>
                </div>
              </div>

              {/* Multi-point checklist evaluation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 text-xs">
                
                {/* Rule 1: Title Length */}
                <div className="flex items-center gap-2">
                  {isTitleIdeal ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={isTitleIdeal ? "text-slate-300" : "text-slate-400 font-normal"}>
                    Panjang Judul Ideal (50-65)
                  </span>
                </div>

                {/* Rule 2: Description Length */}
                <div className="flex items-center gap-2">
                  {isDescIdeal ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={isDescIdeal ? "text-slate-300" : "text-slate-400 font-normal"}>
                    Panjang Huraian Ideal (120-165)
                  </span>
                </div>

                {/* Rule 3: Keyword in Title */}
                <div className="flex items-center gap-2">
                  {hasKeywordInTitle ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={hasKeywordInTitle ? "text-slate-300" : "text-slate-400 font-normal"}>
                    Kata Kunci di Judul
                  </span>
                </div>

                {/* Rule 4: Keyword in Description */}
                <div className="flex items-center gap-2">
                  {hasKeywordInDesc ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={hasKeywordInDesc ? "text-slate-300" : "text-slate-400 font-normal"}>
                    Kata Kunci di Huraian
                  </span>
                </div>

                {/* Rule 5: Brand Presence */}
                <div className="flex items-center gap-2 font-normal">
                  {hasBrandInTitle ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={hasBrandInTitle ? "text-slate-300" : "text-slate-400"}>
                    Mengandung Merek "Elvara"
                  </span>
                </div>

                {/* Rule 6: Open Graph Card Setup */}
                <div className="flex items-center gap-2 font-normal">
                  {isOgTitleMatch && isOgDescMatch ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                  <span className={isOgTitleMatch && isOgDescMatch ? "text-slate-300" : "text-slate-400"}>
                    Atribut Sosial Media Lengkap
                  </span>
                </div>

              </div>
            </div>

            {/* Simulated Live Previews with modern tabs */}
            <div className="bg-slate-800/50 rounded-2xl border border-slate-700/80 overflow-hidden backdrop-blur-sm">
              
              {/* Tab controller header */}
              <div className="bg-slate-800 px-4 py-3 flex items-center justify-between border-b border-slate-700">
                <div className="flex gap-2">
                  <button 
                    onClick={() => setPreviewTab("google")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                      previewTab === "google" 
                        ? "bg-slate-900 text-white shadow-md border border-slate-700/60" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Search className="w-3.5 h-3.5 text-blue-400" />
                    <span>Google Snippet</span>
                  </button>
                  <button 
                    onClick={() => setPreviewTab("social")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                      previewTab === "social" 
                        ? "bg-slate-900 text-white shadow-md border border-slate-700/60" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Share2 className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Social Share Card</span>
                  </button>
                  <button 
                    onClick={() => setPreviewTab("whatsapp")}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                      previewTab === "whatsapp" 
                        ? "bg-slate-900 text-white shadow-md border border-slate-700/60" 
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Send className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp Block</span>
                  </button>
                </div>

                {/* Sub controls specific to Tab */}
                {previewTab === "google" && (
                  <div className="hidden sm:flex border border-slate-700 rounded-lg p-0.5 bg-slate-900">
                    <button 
                      onClick={() => setGoogleDevice("mobile")}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${googleDevice === "mobile" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => setGoogleDevice("desktop")}
                      className={`p-1 rounded-md transition-colors cursor-pointer ${googleDevice === "desktop" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      <Laptop className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Preview Body Container */}
              <div className="p-6 bg-slate-900/60 min-h-[220px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  
                  {/* GOOGLE PREVIEW */}
                  {previewTab === "google" && (
                    <motion.div 
                      key="google"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full space-y-2 text-left"
                    >
                      {googleDevice === "mobile" ? (
                        /* Mobile Google View */
                        <div className="bg-white text-slate-800 p-4 rounded-xl shadow-md border border-slate-200">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center font-extrabold text-[10px] text-indigo-600 border border-slate-200">E</span>
                            <div className="flex flex-col text-[10px] leading-tight">
                              <span className="text-slate-700 font-bold block">Elvara Company</span>
                              <span className="text-slate-400 text-[9px] block font-mono">https://elvara.co</span>
                            </div>
                          </div>
                          
                          {/* Search Result Title */}
                          <p className="text-blue-800 hover:underline text-[15px] sm:text-[16px] font-medium leading-snug cursor-pointer line-clamp-2">
                            {metaTitle || "Elvara Company | Agensi Pembuatan Website"}
                          </p>
                          
                          {/* Search description snippet */}
                          <p className="text-slate-600 text-xs mt-1 leading-relaxed line-clamp-3">
                            <span className="text-slate-400 text-[10px] mr-1 block sm:inline font-bold font-mono">17 Jun 2026 —</span>
                            {metaDesc || "Agensi rekayasa koding kustom & desainer website konversi maksimum di Indonesia..."}
                          </p>
                        </div>
                      ) : (
                        /* Desktop Google View */
                        <div className="bg-white text-slate-800 p-5 rounded-xl shadow-lg border border-slate-200 w-full max-w-xl">
                          <div className="flex flex-col mb-1 leading-tight text-xs">
                            <div className="flex items-center gap-1.5 text-slate-500">
                              <span className="text-slate-700 text-xs">https://elvara.co</span>
                              <span className="text-[10px] font-normal font-mono">› brand</span>
                            </div>
                          </div>
                          
                          {/* Search Result Title */}
                          <p className="text-[#1a0dab] hover:underline text-[19px] py-0.5 leading-snug cursor-pointer font-sans block">
                            {metaTitle || "Elvara Company | Agensi Pembuatan Website"}
                          </p>
                          
                          {/* Search description snippet */}
                          <p className="text-slate-600 text-sm mt-0.5 leading-relaxed font-sans font-normal line-clamp-2">
                            <span className="text-slate-400 font-mono text-[11px] mr-1">17 Jun 2026 —</span>
                            {metaDesc || "Agensi rekayasa koding kustom & desainer website konversi maksimum di Indonesia..."}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* SOCIAL SHARE CARD PREVIEW */}
                  {previewTab === "social" && (
                    <motion.div 
                      key="social"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full max-w-md bg-[#242526] rounded-xl overflow-hidden border border-slate-700/60 text-slate-200 text-left shadow-lg"
                    >
                      {/* Social Image banner */}
                      <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                        {ogImage ? (
                          <img 
                            src={ogImage} 
                            alt="Social Open Graph Artwork" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-indigo-950 text-indigo-400 p-4">
                            <Share2 className="w-10 h-10 mb-2 opacity-40" />
                            <span className="text-xs">Tidak ada visual terset pas</span>
                          </div>
                        )}
                        <span className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-[9px] font-mono text-slate-350 px-2 py-0.5 rounded-md">
                          Dynamic Banner
                        </span>
                      </div>

                      {/* OG Text box */}
                      <div className="p-4 bg-[#2f3031] border-t border-slate-700/50">
                        <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase block mb-1">
                          ELVARA.CO
                        </span>
                        <h4 className="text-sm font-bold text-white line-clamp-1">
                          {ogTitle || metaTitle || "Ubah Pengunjung Jadi Pelanggan Setia | Elvara"}
                        </h4>
                        <p className="text-xs text-slate-300 mt-1 line-clamp-2 leading-relaxed">
                          {ogDesc || metaDesc || "Website super cepat, bebas bug, dan ramah SEO dari Elvara Company."}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* WHATSAPP CONTAINER PREVIEW */}
                  {previewTab === "whatsapp" && (
                    <motion.div 
                      key="whatsapp"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full max-w-sm"
                    >
                      {/* Mock WA Phone Chat screen bubble */}
                      <div className="bg-[#efeae2]/10 p-4 rounded-2xl border border-slate-700/60 relative space-y-2 text-left">
                        <div className="inline-block bg-[#056162] text-white text-xs max-w-[85%] rounded-t-xl rounded-r-xl rounded-bl-sm p-2 shadow-sm font-sans">
                          
                          {/* WA Link Card embed */}
                          <div className="bg-[#025152] rounded-lg p-2 mb-1 border-l-4 border-emerald-400 text-left space-y-1 block">
                            <span className="block text-[8px] font-bold text-slate-300 tracking-wider font-mono">Elvara Company</span>
                            <span className="block text-[11px] font-bold text-white leading-snug line-clamp-1">
                              {ogTitle || metaTitle}
                            </span>
                            <span className="block text-[9.5px] text-slate-200 line-clamp-2 leading-tight">
                              {ogDesc || metaDesc}
                            </span>
                            
                            {/* Inner Visual */}
                            <div className="aspect-[16/8] rounded bg-slate-900 mt-1.5 overflow-hidden">
                              <img 
                                src={ogImage} 
                                alt="WhatsApp thumbnail embed" 
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover" 
                              />
                            </div>
                            
                            <span className="block text-[9px] text-[#efeae2]/50 font-mono mt-1 select-none">https://elvara.co</span>
                          </div>

                          <div className="flex items-center justify-between gap-4 mt-1">
                            <span className="text-xs text-[#efeae2]/90 block font-normal leading-normal">Yuk silakan buka penawaran optimasi website tepercaya kami!</span>
                            <span className="text-[9px] text-[#efeae2]/50 font-mono shrink-0 pt-1.5 select-none text-right">00:15 ✔✔</span>
                          </div>

                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* Call-to-action details under preview */}
              <div className="bg-slate-800 p-4 border-t border-slate-700 text-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 font-normal">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span>React Helmet Sync is running on live server.</span>
                </div>
                <div className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer" onClick={() => triggerAlert("Sistem dynamic SEO diposisikan di head DOM!")}>
                  <span>Deteksi otomatis aktif</span>
                  <ExternalLink className="w-3 h-3" />
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Floating Interactive Toast Alert */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-indigo-600 text-white font-semibold rounded-2xl px-5 py-3 shadow-2xl border border-indigo-400 max-w-sm z-50 text-xs flex items-center gap-2.5 font-sans"
          >
            <Sparkles className="w-4 h-4 text-emerald-300 animate-pulse" />
            <span>{notificationMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
