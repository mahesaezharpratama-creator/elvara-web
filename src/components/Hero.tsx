import { ArrowRight, Sparkles, ShieldCheck, Zap, Activity } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-36 sm:pt-44 lg:pt-48 pb-20 flex flex-col justify-start overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100"
    >
      {/* Absolute Decorative Glow Spots for Minimal Luxury Feel */}
      <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-indigo-400/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-y-1/2 translate-x-1/2 w-[400px] h-[400px] rounded-full bg-emerald-400/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Tagline & Core Pitch - 7 Columns */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Promo Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-xs font-bold text-indigo-700 uppercase tracking-wider mb-2 shadow-xs"
              id="hero-badge-container"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin-slow" />
              <span>Agensi Desain & Pembuatan Website Berkonversi Tinggi</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1]"
              id="hero-main-title"
            >
              Ubah Pengunjung Jadi <span className="text-indigo-600 font-black">Pelanggan Setia</span> Dengan Web Premium.
            </motion.h1>

            {/* Supportive Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-500 max-w-2xl font-normal leading-relaxed"
              id="hero-description"
            >
              Elvara Company merancang Landing Page, Profil Perusahaan, dan Aplikasi Web PWA kustom berkecepatan ekstrim, responsif mobile-first, dan teroptimasi untuk mengalirkan tingkat penjualan maksimum Anda.
            </motion.p>

            {/* Dynamic Interactive Call-To-Action Hooks */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              id="hero-cta-group"
            >
              {/* Primary AI Advisor CTA */}
              <button
                id="hero-ai-cta-btn"
                onClick={() => onScrollToSection("ai-consultant")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-center px-8 py-4 rounded-xl font-bold tracking-tight shadow-xl shadow-indigo-100 hover:shadow-indigo-200 transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group hover:translate-y-[-1px] select-none"
              >
                <div className="p-1 rounded-md bg-white text-indigo-600">
                  <Sparkles className="w-4 h-4 animate-pulse fill-indigo-100/10" />
                </div>
                <span>Coba Konsultan AI Gratis</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              {/* Secondary Pricing Finder */}
              <button
                id="hero-pricing-cta-btn"
                onClick={() => onScrollToSection("services")}
                className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-center px-8 py-4 rounded-xl font-bold tracking-tight shadow-sm transition-all duration-200 cursor-pointer text-sm"
              >
                Eksplor Pilihan Paket Jasa
              </button>
            </motion.div>

            {/* Conversion Bullet Seals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-slate-250 border-slate-200"
              id="hero-seals-grid"
            >
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold font-mono">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>6 BULAN GARANSI BEBAS BUG</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold font-mono">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>MEMUAT SKOR PAGESPEED &gt;95+</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold font-mono">
                <Activity className="w-4 h-4 text-amber-500" />
                <span>REKAYASA KODING KUSTOM MURNI</span>
              </div>
            </motion.div>
          </div>

          {/* Bento-styled Live Tech/Speed Simulation Cards - 5 Columns */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-md relative"
              id="hero-bento-visual-panel"
            >
              {/* Main Floating Stats Box */}
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200 relative z-10 space-y-6">
                
                {/* Visual Title Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono font-bold tracking-wider text-slate-400">ELVARA HIGH-SPEED ENGINE</span>
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full font-bold font-mono">OPTIMAL</span>
                </div>

                {/* Score Dial */}
                <div className="flex items-center justify-center py-4">
                  <div className="relative w-40 h-40 flex items-center justify-center rounded-full bg-slate-50/50 shadow-inner">
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 160 160">
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        className="stroke-slate-100 fill-transparent"
                        strokeWidth="8"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="70"
                        className="stroke-emerald-500 fill-transparent"
                        strokeWidth="8"
                        strokeDasharray="440"
                        strokeDashoffset="8" /* ~98% fill */
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="text-center z-10">
                      <span className="text-5xl font-extrabold tracking-tight text-slate-900 block">99</span>
                      <span className="text-[10px] font-mono font-bold tracking-widest text-emerald-600 uppercase">MOBILE SCORE</span>
                    </div>
                  </div>
                </div>

                {/* Metrics list */}
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/80">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 block uppercase">PAGE LOAD TIME</span>
                    <span className="text-lg font-extrabold text-slate-800">0.7 Seconds</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/80">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 block uppercase">CONVERSION ELEVATION</span>
                    <span className="text-lg font-extrabold text-indigo-600">3.2x Boost</span>
                  </div>
                </div>

                {/* Micro preview mock of website in action */}
                <div className="bg-slate-900 rounded-2xl p-3 text-slate-100 text-xs font-mono flex items-center justify-between border border-slate-800">
                  <span className="text-slate-400">Sitemap Engine:</span>
                  <span className="text-emerald-400 font-bold">100% Lightweight</span>
                </div>
              </div>

              {/* Backing decorative cards for layering - only visible on wide screens to prevent overlapping bugs */}
              <div className="absolute top-1/2 -right-12 w-44 bg-slate-50 border border-slate-200 rounded-2xl p-4 shadow-md -rotate-6 transform -translate-y-1/2 pointer-events-none hidden xl:block z-0">
                <span className="text-[9px] font-mono block text-indigo-600 font-bold">CONVERSION OPTIMIZED</span>
                <span className="text-sm font-semibold text-slate-800 block mt-1">Landing Page</span>
                <div className="flex gap-1.5 items-center mt-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[10px] text-slate-500">CTA Menjolok</span>
                </div>
              </div>

              <div className="absolute bottom-[-24px] -left-12 w-48 bg-white border border-slate-100 rounded-2xl p-4 shadow-md rotate-3 pointer-events-none hidden xl:block z-0">
                <span className="text-[9px] font-mono block text-amber-500 font-bold">PWA CAPABILITIES</span>
                <span className="text-sm font-semibold text-slate-800 block mt-1">Multi-role Admin</span>
                <div className="flex gap-1.5 items-center mt-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                  <span className="text-[10px] text-slate-500">Fully Automated</span>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
