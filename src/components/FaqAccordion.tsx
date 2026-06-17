import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { FAQS } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<number | null>(1); // Leave first item open by default

  const toggleFaq = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-white relative z-10 border-t border-black/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-100 border border-neutral-200 rounded-full text-xs font-mono font-bold tracking-wider text-neutral-500 uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-neutral-400" />
            <span>Pusat Informasi &amp; Jawaban</span>
          </div>
          <h2 id="faq-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p id="faq-subtitle" className="text-neutral-500 text-sm max-w-lg mx-auto font-normal leading-relaxed">
            Menghilangkan keraguan Anda secara transparan. Temukan jawaban cepat mengenai garansi, platform hosting, dan serah terima koding.
          </p>
        </div>

        {/* FAQs Accordion Block */}
        <div className="space-y-4" id="faq-accordion-group">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                id={`faq-row-${faq.id}`}
                className="bg-neutral-50 rounded-2xl border border-neutral-150/80 overflow-hidden transition-all duration-200"
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 sm:px-6 py-5 flex items-center justify-between gap-4 font-bold text-neutral-900 transition-colors cursor-pointer select-none focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base pr-2">{faq.question}</span>
                  <span className="shrink-0 p-1.5 rounded-lg bg-white border border-neutral-200 text-neutral-600 transition-transform duration-200">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {/* Accordion Content Block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed border-t border-neutral-100 font-sans">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
