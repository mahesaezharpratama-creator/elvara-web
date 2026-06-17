import { useState, useEffect } from "react";
import { Check, ArrowRight, X, Sparkles, Terminal, Smartphone, LayoutGrid, MonitorDot } from "lucide-react";
import { SERVICE_TIERS } from "../data";
import { ServiceTier } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ServiceExplorerProps {
  onSelectTier: (tierId: string) => void;
}

export default function ServiceExplorer({ onSelectTier }: ServiceExplorerProps) {
  const [selectedDetails, setSelectedDetails] = useState<ServiceTier | null>(null);

  useEffect(() => {
    if (selectedDetails) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedDetails]);

  const getTierIconAndBg = (id: string) => {
    switch (id) {
      case "essential":
        return {
          icon: <MonitorDot className="w-5 h-5 text-blue-600" />,
          bg: "bg-blue-50 border-blue-100/60"
        };
      case "professional":
        return {
          icon: <LayoutGrid className="w-5 h-5 text-indigo-600" />,
          bg: "bg-indigo-50 border-indigo-100/60"
        };
      case "enterprise":
        return {
          icon: <Sparkles className="w-5 h-5 text-purple-600" />,
          bg: "bg-purple-50 border-purple-100/60"
        };
      default:
        return {
          icon: <MonitorDot className="w-5 h-5 text-neutral-600" />,
          bg: "bg-neutral-50 border-neutral-150"
        };
    }
  };

  return (
    <section id="services" className="py-24 bg-slate-50 relative z-10 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-mono font-bold tracking-wider text-indigo-700 uppercase">
            <span>Daftar Paket Jasa Kami</span>
          </div>
          <h2 id="services-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Pilih Paket Keunggulan Bisnis Anda
          </h2>
          <p id="services-subtitle" className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Dari landing page minimalis berkecepatan ekstrim hingga aplikasi web multi-page dengan performa visual premium untuk bisnis Anda.
          </p>
        </div>

        {/* The Bento-style Grid of Services (3 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SERVICE_TIERS.map((tier) => {
            const { icon, bg } = getTierIconAndBg(tier.id);
            return (
              <motion.div
                key={tier.id}
                id={`service-card-${tier.id}`}
                onClick={() => setSelectedDetails(tier)}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 hover:border-indigo-300 transition-colors shadow-sm flex flex-col justify-between cursor-pointer relative overflow-hidden group"
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className={`p-3 border rounded-xl ${bg}`}>
                      {icon}
                    </div>
                    <span className="text-[9px] bg-slate-100 font-bold tracking-wider px-2.5 py-1 rounded-full text-slate-500 uppercase font-mono">
                      {tier.id.replace("-", " ")}
                    </span>
                  </div>

                  {/* Badge text */}
                  <span className="text-[10px] text-indigo-600 font-bold font-mono block tracking-wide uppercase mb-1">
                    {tier.badge}
                  </span>

                  {/* Name */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2 font-sans">
                    {tier.name}
                  </h3>

                  {/* Short Desc */}
                  <p className="text-xs text-slate-500 mb-6 font-normal leading-relaxed line-clamp-3 font-sans">
                    {tier.shortDesc}
                  </p>

                  {/* Highlight Banner */}
                  {tier.highlight && (
                    <div className="mb-6 p-4 bg-emerald-50/40 border border-emerald-100 rounded-xl flex items-start gap-2.5 text-emerald-800">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <p className="text-[10px] sm:text-xs leading-relaxed font-semibold font-sans">
                        <span className="uppercase text-[9px] font-mono tracking-widest block text-emerald-700 font-bold mb-1">Keunggulan Spesial:</span>
                        {tier.highlight}
                      </p>
                    </div>
                  )}

                  {/* Key Bullet List */}
                  <ul className="space-y-3 mb-8 border-t border-slate-100 pt-5">
                    {tier.keyFeatures.slice(0, 4).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-slate-600 font-normal">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom footer & pricing */}
                <div>
                  <div className="pb-4 border-b border-slate-100 mb-4 flex items-baseline justify-between gap-2">
                    <span className="text-slate-400 text-[10px] font-mono tracking-widest uppercase block">Investasi Mulai</span>
                    <span className="text-lg font-bold text-slate-900">{tier.basePrice}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-indigo-600 font-bold group-hover:translate-x-1 transition-transform">
                    <span>Lihat Selengkapnya</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Sheet Modal - Rendered on click */}
        <AnimatePresence>
          {selectedDetails && (
            <div 
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm cursor-pointer"
              onClick={() => setSelectedDetails(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl border border-neutral-200 cursor-default"
                id="service-detail-modal"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedDetails(null)}
                  className="absolute right-4 top-4 p-2 rounded-xl bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
                  id="close-modal-btn"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Title Block */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 border rounded-xl ${getTierIconAndBg(selectedDetails.id).bg}`}>
                    {getTierIconAndBg(selectedDetails.id).icon}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold tracking-widest text-indigo-600 uppercase block">KOMPREHENSIF DETAILS</span>
                    <h3 className="text-2xl font-bold text-slate-900">{selectedDetails.name} Jasa</h3>
                  </div>
                </div>

                {/* Inner Body Content */}
                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 mt-4 font-sans">
                  
                  {/* Detailed Description */}
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase">PROPOSISI LAYANAN:</span>
                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      {selectedDetails.featuresDetail.description}
                    </p>
                  </div>

                  {/* Ideal Business Demographic */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-1">
                    <span className="text-[10px] font-mono font-bold text-indigo-600 block uppercase tracking-wider">SASARAN BISNIS TERBAIK:</span>
                    <p className="text-xs text-slate-705 text-slate-700 leading-relaxed font-normal">
                      {selectedDetails.idealFor}
                    </p>
                  </div>

                  {/* Highlight box in modal */}
                  {selectedDetails.highlight && (
                    <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100 space-y-1">
                      <span className="text-[10px] font-mono font-bold text-emerald-700 block uppercase tracking-wider">BONUS INVESTASI TERMASUK:</span>
                      <p className="text-xs text-emerald-800 leading-relaxed font-semibold">
                        {selectedDetails.highlight}
                      </p>
                    </div>
                  )}

                  {/* Complete features ticklist */}
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase block">SEMUA FITUR YANG DIPEROLEH:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedDetails.keyFeatures.map((feat, i) => (
                        <div key={i} className="flex gap-2.5 items-start text-xs text-neutral-600">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100">
                    {/* Tech stack tags */}
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase block">TEKNOLOGI STACK DIGITAL:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDetails.featuresDetail.techStack.map((tech, i) => (
                          <span key={i} className="px-2.5 py-1 bg-neutral-100 border border-neutral-205/60 text-[10px] font-mono font-bold rounded-lg text-neutral-600">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Proposed sitemap outline */}
                    <div className="space-y-2">
                      <span className="text-xs font-mono font-bold tracking-wider text-neutral-400 uppercase block">DAFTAR CONTOH HALAMAN / FORM:</span>
                      <ul className="space-y-1.5">
                        {selectedDetails.featuresDetail.pages.map((p, i) => (
                          <li key={i} className="text-neutral-600 text-xs flex gap-1.5 items-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 shrink-0" />
                            <span className="truncate">{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Estimates banner card */}
                  <div className="grid grid-cols-3 gap-2 bg-indigo-50/50 border border-indigo-100 rounded-xl p-4 text-center">
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block">INVESTASI</span>
                      <span className="font-bold text-slate-850 text-slate-800 text-sm truncate block">{selectedDetails.basePrice}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block">TIMELINE</span>
                      <span className="font-bold text-slate-850 text-slate-800 text-sm truncate block">{selectedDetails.duration}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-400 uppercase block">SUPPORT</span>
                      <span className="font-bold text-emerald-600 text-sm block">Premium</span>
                    </div>
                  </div>

                </div>

                {/* Modal Footer Select Hook */}
                <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedDetails(null)}
                    className="px-5 py-3 hover:bg-slate-100 text-slate-500 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    Kembali
                  </button>
                  <button
                    id={`select-and-book-btn-${selectedDetails.id}`}
                    type="button"
                    onClick={() => {
                      onSelectTier(selectedDetails.id);
                      setSelectedDetails(null);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md hover:shadow-indigo-100 transition-all cursor-pointer flex items-center gap-2 select-none"
                  >
                    <span>Pilih Paket Ini</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
