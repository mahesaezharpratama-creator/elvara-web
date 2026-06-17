import { useState, FormEvent } from "react";
import { Sparkles, ArrowRight, BrainCircuit, Check, Terminal, Coins, Clock, CheckCircle2, ListCollapse } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AIRecommendation } from "../types";

interface AiConsultantProps {
  onApplyRecommendation: (recomm: AIRecommendation, desc: string) => void;
}

export default function AiConsultant({ onApplyRecommendation }: AiConsultantProps) {
  const [businessDesc, setBusinessDesc] = useState("");
  const [budgetRange, setBudgetRange] = useState("Menyesuaikan Kebutuhan");
  const [targetAudience, setTargetAudience] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const loadingMessages = [
    "Menganalisis jenis bisnis dan model operasional Anda...",
    "Menentukan arsitektur sistem web berkinerja tinggi...",
    "Menyusun daftar halaman (sitemap) teroptimasi konversi...",
    "Memetakan fitur teknis krusial (Security, Integrasi API)...",
    "Mengkalkulasikan estimasi anggaran dan timeline Elvara..."
  ];

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!businessDesc.trim()) return;

    setIsLoading(true);
    setLoadingStep(0);
    setErrorMsg("");
    setRecommendation(null);

    // Dynamic messaging interval to simulate true consultation analysis
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < loadingMessages.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessDesc,
          budgetRange,
          targetAudience,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal mengambil respon konsultasi AI.");
      }

      const data = await response.json();
      setRecommendation(data.recommendation);
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Koneksi bermasalah atau server sibuk. Mohon ulangi beberapa saat lagi.");
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (recommendation) {
      onApplyRecommendation(recommendation, businessDesc);
    }
  };

  const sampleIdeas = [
    { label: "Laundry", desc: "Aplikasi kasir laundry kiloan dengan system input status pakaian, tracking karyawan, dan otomatisasi WhatsApp notifikasi selesai laundry ke pelanggan." },
    { label: "Company Profile", desc: "Situs profil perusahaan energi ramah lingkungan dengan portfolio proyek besar, halaman investor-deck untuk diunduh, dan form perekrutan karir." },
    { label: "Landing Page Event", desc: "Satu halaman promosi produk skincare retinol terbaru dengan form pemesanan COD, testimoni bergeser, dan konter waktu diskon habis." }
  ];

  return (
    <section id="ai-consultant" className="py-24 bg-neutral-900 text-[#FAF9F6] relative z-10 overflow-hidden">
      {/* Design Flourishes */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-indigo-505 bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-xs font-mono font-bold tracking-wider text-indigo-400 uppercase">
            <BrainCircuit className="w-4 h-4 animate-pulse" />
            <span>AI Consultation Engine</span>
          </div>
          <h2 id="ai-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Konsultasikan Kebutuhan Web Anda Secara Instan
          </h2>
          <p id="ai-subtitle" className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Gunakan keahlian Gemini 3.5 secara instan untuk memetakan arsitektur, sitemap, fitur teknis, sasis rujukan anggaran, dan timeline dalam 30 detik.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Form Side - Column width 5 */}
          <div className="lg:col-span-5 bg-black/40 border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-800 font-mono">
              <Terminal className="w-5 h-5 text-indigo-500" />
              <span className="text-sm font-bold text-neutral-300">INPUT SPESIFIKASI BISNIS</span>
            </div>

            <form onSubmit={handleGenerate} className="space-y-5">
              
              {/* Description Input */}
              <div className="space-y-2 font-sans">
                <label htmlFor="business-desc-input" className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                  Deskripsi Bisnis / Ide Website *
                </label>
                <textarea
                  id="business-desc-input"
                  required
                  rows={4}
                  placeholder="Contoh: Saya memiliki ruko roti artisanal dan ingin website katalog yang menyajikan menu harian, form pemesanan custom kue ulang tahun, serta peta lokasi toko..."
                  value={businessDesc}
                  onChange={(e) => setBusinessDesc(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-indigo-500 rounded-2xl p-4 text-sm text-[#FAF9F6] placeholder-neutral-500 focus:outline-none transition-colors duration-200 resize-none font-sans"
                />
              </div>

              {/* Preset suggestion templates */}
              <div className="space-y-1.5 font-sans">
                <span className="block text-[10px] font-mono tracking-wider text-neutral-500 uppercase font-semibold">Gunakan Contoh Cepat:</span>
                <div className="flex flex-wrap gap-2">
                  {sampleIdeas.map((idea, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setBusinessDesc(idea.desc)}
                      className="px-3 py-1.5 bg-neutral-800/60 hover:bg-neutral-800 border border-neutral-700/50 hover:border-neutral-600 rounded-xl text-xs text-neutral-300 transition-all cursor-pointer font-medium"
                    >
                      {idea.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Audience Input */}
              <div className="space-y-2 font-sans">
                <label htmlFor="target-audience" className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                  Target Audiens / Pengguna
                </label>
                <input
                  id="target-audience"
                  type="text"
                  placeholder="Contoh: Ibu-ibu muda, corporate partner, anak milenial..."
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-neutral-850 border-neutral-800 focus:border-indigo-500 rounded-2xl px-4 py-3 text-sm text-[#FAF9F6] placeholder-neutral-500 focus:outline-none transition-colors duration-200"
                />
              </div>

              {/* Budget Option Select */}
              <div className="space-y-2 font-sans">
                <label htmlFor="budget-select" className="block text-xs font-mono font-bold text-neutral-400 uppercase tracking-wider">
                  Estimasi Anggaran yang Diinginkan
                </label>
                <select
                  id="budget-select"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-neutral-800 focus:border-indigo-500 rounded-2xl px-4 py-3 text-sm text-[#FAF9F6] focus:outline-none transition-colors duration-200 font-sans cursor-pointer"
                >
                  <option value="Menyesuaikan Kebutuhan">Menyesuaikan Kebutuhan Jasa</option>
                  <option value="Di bawah IDR 3.5 Juta">Di bawah IDR 3.5 Juta (Mulai Essential)</option>
                  <option value="IDR 3.5 Juta - IDR 9.5 Juta">IDR 3.5 Juta - IDR 9.5 Juta (Mulai Professional)</option>
                  <option value="Di atas IDR 9.5 Juta">Di atas IDR 9.5 Juta (Mulai Enterprise)</option>
                </select>
              </div>

              {/* Submit CTA button */}
              <button
                id="ai-generate-submit-btn"
                type="submit"
                disabled={isLoading}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-neutral-500 text-white py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-500/15 hover:shadow-indigo-500/25 active:scale-[0.99] select-none text-sm"
              >
                <Sparkles className="w-5 h-5 text-white animate-spin-slow" />
                <span>{isLoading ? "Memproses Analisis Jasa..." : "Dapatkan Rekomendasi Jasa"}</span>
              </button>

            </form>
          </div>

          {/* Output / Result Side - Column width 7 */}
          <div className="lg:col-span-7 h-full flex flex-col justify-center min-h-[450px]">
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-black/20 border border-neutral-800 rounded-3xl p-8 text-center flex flex-col items-center justify-center space-y-6 h-full"
                  id="ai-loading-state"
                >
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-4 border-neutral-800" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-[#2563EB] animate-spin" />
                    <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-[#2563EB] animate-pulse" />
                  </div>

                  <div className="space-y-3 max-w-md">
                    <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-400">ELVARA ALGORITHM ACTIVE</h4>
                    <div className="text-sm text-[#FAF9F6] font-medium min-h-[40px] px-4">
                      {loadingMessages[loadingStep]}
                    </div>
                  </div>

                  <div className="w-full max-w-xs bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-[#2563EB] h-full transition-all duration-700 ease-out"
                      style={{ width: `${((loadingStep + 1) / loadingMessages.length) * 100}%` }}
                    />
                  </div>
                </motion.div>
              ) : errorMsg ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-red-500/10 border border-red-500/20 text-red-200 rounded-3xl p-8 text-center space-y-4"
                  id="ai-error-state"
                >
                  <span className="text-4xl">⚠️</span>
                  <h4 className="font-bold text-lg text-white">Oops, Sesi Konsultasi Terhambat</h4>
                  <p className="text-sm text-neutral-400 max-w-sm mx-auto">{errorMsg}</p>
                  <button
                    type="button"
                    onClick={() => { setErrorMsg(""); setRecommendation(null); }}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-xl text-neutral-200 text-xs transition-colors"
                  >
                    Atur Ulang Form
                  </button>
                </motion.div>
              ) : recommendation ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#1C1C1D] border border-neutral-800 rounded-3xl p-6 sm:p-8 space-y-6"
                  id="ai-result-box"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-800">
                    <div className="flex items-center gap-2">
                      <div className="p-1 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/30 text-[#2563EB]">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-bold uppercase text-neutral-400">REKOMENDASI PERSONAL JASA</span>
                    </div>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-bold leading-none uppercase tracking-wider">
                      <span>Tier: {recommendation.recommendedTier}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-xl text-white">Analisis Model Bisnis</h4>
                    <p className="text-sm text-neutral-300 leading-relaxed font-sans font-normal">
                      {recommendation.tierReasoning}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    
                    <div className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold font-mono text-neutral-400 uppercase tracking-wider">
                        <ListCollapse className="w-4 h-4 text-[#2563EB]" />
                        <span>Usulan Sitemap ({recommendation.suggestedSitemap?.length || 0})</span>
                      </div>
                      <ul className="space-y-2">
                        {recommendation.suggestedSitemap?.map((page, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 block shrink-0" />
                            <span>{page}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold font-mono text-neutral-400 uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Fitur Integrasi Utama</span>
                      </div>
                      <ul className="space-y-2">
                        {recommendation.technicalFeatures?.map((feat, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-neutral-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 block shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>

                  <div className="bg-indigo-950/20 border border-indigo-500/10 rounded-2xl p-4 space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-400 uppercase">Tujuan Akhir Bisnis (High-Conversion ROI):</span>
                    <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                      {recommendation.businessOutcome}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 bg-neutral-900 rounded-2xl p-4 border border-neutral-800">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400 uppercase">
                        <Coins className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Estimasi Pagu</span>
                      </div>
                      <span className="text-base font-bold text-white uppercase block">{recommendation.estimatedPriceRange}</span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-neutral-400 uppercase">
                        <Clock className="w-3.5 h-3.5 text-amber-500" />
                        <span>Lama Pengerjaan</span>
                      </div>
                      <span className="text-base font-bold text-white uppercase block">{recommendation.estimatedTimeline}</span>
                    </div>
                  </div>

                  <button
                    id="ai-apply-conversion-btn"
                    onClick={handleApply}
                    className="w-full bg-[#FAF9F6] hover:bg-neutral-100 text-neutral-900 py-4 rounded-2xl font-bold transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer shadow-md select-none group border border-neutral-200"
                  >
                    <span>Impor Hasil Analisis & Minta Proposal Rinci</span>
                    <ArrowRight className="w-4 h-4 text-neutral-900 transition-transform group-hover:translate-x-1" />
                  </button>

                </motion.div>
              ) : (
                <motion.div
                  key="initial"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center p-8 border border-dashed border-neutral-800 rounded-3xl bg-neutral-950/30 flex flex-col items-center justify-center space-y-4 h-full"
                  id="ai-initial-state"
                >
                  <BrainCircuit className="w-16 h-16 text-neutral-600 animate-pulse" />
                  <div className="space-y-1 max-w-sm">
                    <h4 className="font-semibold text-lg text-white">Konsultan AI Siap Membantu</h4>
                    <p className="text-xs text-neutral-400">
                      Tuliskan ide awal, jenis produk, dan fitur yang ingin Anda wujudkan di kolom kiri untuk melihat rekomendasi terperinci dari spesialis Elvara.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
