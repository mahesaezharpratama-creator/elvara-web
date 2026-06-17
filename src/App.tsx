import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AiConsultant from "./components/AiConsultant";
import ServiceExplorer from "./components/ServiceExplorer";
import PricingCalculator from "./components/PricingCalculator";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import FaqAccordion from "./components/FaqAccordion";
import InquiryForm from "./components/InquiryForm";
import SeoStudio from "./components/SeoStudio";
import { AIRecommendation } from "./types";
import { Sparkles, Phone, Mail, MapPin, ShieldCheck, HelpCircle } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");

  // Interaction integration states
  const [importedAiRecomm, setImportedAiRecomm] = useState<{ recomm: AIRecommendation; desc: string } | null>(null);
  const [importedCalcConfig, setImportedCalcConfig] = useState<{ addons: string[]; totalEstimate: string; tierName: string } | null>(null);
  
  // Track currently selected package to coordinate with the pricing calculator
  const [selectedTierForCalc, setSelectedTierForCalc] = useState<string>("essential");

  // Multi-section scroll observer to synchronize floating navbar focus pointers
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "ai-consultant", "services", "calculator", "seo-studio", "why-choose-us", "faq", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Callback when user wants to apply the Smart AI Web Planner recommendation to RFP
  const handleApplyAiRecommendation = (recomm: AIRecommendation, desc: string) => {
    setImportedCalcConfig(null); // Clear concurrent configuration
    setImportedAiRecomm({ recomm, desc });
    handleScrollToSection("contact");
  };

  // Callback when user wants to lock in Pricing Calculator config to RFP
  const handleApplyCalcConfig = (addons: string[], totalEstimate: string, tierName: string) => {
    setImportedAiRecomm(null); // Clear concurrent AI recommendation
    setImportedCalcConfig({ addons, totalEstimate, tierName });
    handleScrollToSection("contact");
  };

  // Select tier from explore section and pass straight into the calculator
  const handleSelectTierForCalculator = (tierId: string) => {
    setSelectedTierForCalc(tierId);
    handleScrollToSection("calculator");
  };

  const handleClearImports = () => {
    setImportedAiRecomm(null);
    setImportedCalcConfig(null);
  };

  return (
    <div className="bg-[#FAF9F6] text-neutral-900 min-h-screen flex flex-col justify-between selection:bg-indigo-500/20 selection:text-indigo-600">
      
      {/* Floating Header Navbar */}
      <Navbar onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* Main Flow Sections Wrapper */}
      <main className="flex-grow">
        
        {/* 1. Hero Fold */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* 2. Intelligent AI Consultancy Fold */}
        <AiConsultant onApplyRecommendation={handleApplyAiRecommendation} />

        {/* 3. Package Offerings Bento Grid */}
        <ServiceExplorer onSelectTier={handleSelectTierForCalculator} />

        {/* 4. Interactive Budget/Feature Calculator */}
        <PricingCalculator initialTierId={selectedTierForCalc} onApplyCalcConfig={handleApplyCalcConfig} />

        {/* Dynamic Interactive SEO Studio */}
        <SeoStudio />

        {/* 5. Key Differentiators fold & Lighthouse Speed Simulator */}
        <WhyChooseUs />

        {/* 6. Authentic Social Proof/Testimonials */}
        <Testimonials />

        {/* 7. Accordion FAQs */}
        <FaqAccordion />

        {/* 8. Conversion RFP form & Inquiry History log */}
        <InquiryForm
          importedAiRecomm={importedAiRecomm}
          importedCalcConfig={importedCalcConfig}
          onClearImports={handleClearImports}
        />

      </main>

      {/* Elegant Minimalist Footer */}
      <footer className="bg-neutral-950 text-neutral-400 py-16 border-t border-neutral-850 font-sans relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            
            {/* Branding Column - 5 Cols */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollToSection("hero")}>
                <div className="w-10 h-10 rounded-xl bg-white text-neutral-950 flex items-center justify-center font-bold tracking-tighter text-xl shadow-md">
                  E
                </div>
                <div>
                  <span className="text-xl font-bold tracking-tight text-white block">Elvara Company</span>
                  <span className="block text-[9px] font-mono tracking-widest text-indigo-500 uppercase font-bold">Premium Web Engineering</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed font-normal pt-2">
                Agensi rekayasa koding kustom & desainer website konversi maksimum di Indonesia. Membantu digitalisasi operasional UMKM hingga korporasi besar secara transparan, bebas bug, dan super cepat.
              </p>
            </div>

            {/* Hyperlink Column 1 - Services - 3 Cols */}
            <div className="md:col-span-3 space-y-3.5">
              <span className="block text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">Solusi Jasa Kami</span>
              <ul className="space-y-2 text-xs">
                <li>
                  <button onClick={() => handleSelectTierForCalculator("essential")} className="hover:text-white transition-colors cursor-pointer text-left block">
                    Essential: Landing Page Tinggi Konversi
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSelectTierForCalculator("professional")} className="hover:text-white transition-colors cursor-pointer text-left block">
                    Professional: Company Profile Multi-page
                  </button>
                </li>
                <li>
                  <button onClick={() => handleSelectTierForCalculator("enterprise")} className="hover:text-white transition-colors cursor-pointer text-left block">
                    Enterprise: Website Premium Kustom
                  </button>
                </li>
              </ul>
            </div>

            {/* Direct Contact Points - 4 Cols */}
            <div className="md:col-span-4 space-y-3.5">
              <span className="block text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">Kontak &amp; Kehadiran</span>
              <ul className="space-y-3 text-xs">
                <li className="flex gap-2.5 items-start">
                  <MapPin className="w-4.5 h-4.5 text-indigo-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-neutral-400 font-normal">Sudirman Central Business District (SCBD), Tower 11A, DKI Jakarta, Indonesia</span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Phone className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                  <a href="https://wa.me/62881037179417" target="_blank" rel="noreferrer" className="hover:text-white transition-colors block">
                    0881037179417 (Diskusi WhatsApp)
                  </a>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Mail className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                  <a href="mailto:project@elvara.co" className="hover:text-white transition-colors block">
                    project@elvara.co
                  </a>
                </li>
              </ul>
            </div>

          </div>

          <div className="h-px bg-neutral-800" />

          {/* Underlay legal footnotes */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 font-normal">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-indigo-500" />
              <span>&copy; {new Date().getFullYear()} Elvara Company. Hak Cipta Dilindungi Undang-Undang.</span>
            </div>
            <div className="flex gap-4">
              <span>Jakarta, Indonesia</span>
              <span>&bull;</span>
              <span>React &amp; High-Speed PWA Systems</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
