import { useState } from "react";
import { Star, Quote, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { INDONESIAN_TESTIMONIALS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState<"all" | "Essential" | "Professional" | "Enterprise">("all");

  const filteredQuotes = INDONESIAN_TESTIMONIALS.filter((t) => {
    if (activeFilter === "all") return true;
    return t.tierUsed.toLowerCase().includes(activeFilter.toLowerCase());
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-3.5 h-3.5 shrink-0 ${
          i < rating ? "fill-amber-400 text-amber-400" : "text-neutral-200"
        }`}
      />
    ));
  };

  const filterTabs = [
    { value: "all", label: "Semua Klien" },
    { value: "Essential", label: "Landing Page (Essential)" },
    { value: "Professional", label: "Profil Perusahaan (Professional)" },
    { value: "Enterprise", label: "Custom Website (Enterprise)" },
  ];

  return (
    <section id="testimonials" className="py-24 bg-neutral-50 relative z-10 border-t border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-200/50 border border-neutral-300 rounded-full text-xs font-mono font-bold tracking-wider text-neutral-600 uppercase">
            <span>Testimoni Cerita Sukses</span>
          </div>
          <h2 id="testimonials-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
            Bagaimana Mitra Kami Bertransformasi
          </h2>
          <p id="testimonials-subtitle" className="text-neutral-500 text-sm sm:text-base max-w-xl mx-auto font-normal leading-relaxed">
            Dari retail FnB berskala grup hingga pengembang perumahan mewah, baca langsung pengalaman konversi mereka bersama Elvara.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12" id="testimonial-filter-tabs">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              id={`filter-tab-${tab.value.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveFilter(tab.value as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-full border transition-all cursor-pointer ${
                activeFilter === tab.value
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                  : "bg-white border-neutral-200 text-neutral-600 hover:border-neutral-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Quotes Grid container */}
        <div id="testimonial-quotes-grid" className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch justify-center max-w-5xl mx-auto">
          <AnimatePresence>
            {filteredQuotes.map((t) => (
              <motion.div
                key={t.id}
                id={`testimonial-card-${t.id}`}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200/80 shadow-xs flex flex-col justify-between space-y-6 relative group"
              >
                {/* Quote details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1.5">
                      {renderStars(t.rating)}
                    </div>
                    <Quote className="w-8 h-8 text-neutral-200/80 shrink-0" />
                  </div>
                  
                  <p className="text-neutral-600 text-sm sm:text-base leading-relaxed italic font-normal">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                {/* Sender Avatar & metadata */}
                <div className="flex items-center gap-4 pt-5 border-t border-neutral-100">
                  <img
                    src={t.image}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover shrink-0 bg-neutral-100 border border-neutral-200"
                    id={`testimonial-avatar-${t.id}`}
                  />
                  <div>
                    <span className="block text-sm font-bold text-neutral-900">{t.name}</span>
                    <span className="block text-[11px] text-neutral-400 font-mono font-medium leading-none mt-0.5">{t.role}</span>
                    <span className="inline-block mt-2 px-2.5 py-0.5 bg-indigo-50 border border-indigo-100/60 rounded-lg text-[9px] font-mono font-bold text-indigo-600 uppercase leading-none">
                      PAKET: {t.tierUsed}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredQuotes.length === 0 && (
            <div className="col-span-full text-center py-12 text-neutral-400 text-sm font-normal">
              Tidak ada testimoni untuk kategori ini.
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
