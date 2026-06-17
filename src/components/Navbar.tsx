import { useState, useEffect } from "react";
import { Menu, X, Sparkles, ArrowRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onScrollToSection, activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "hero", label: "Beranda" },
    { id: "ai-consultant", label: "Konsultan AI", badge: "Smart" },
    { id: "services", label: "Paket Jasa" },
    { id: "calculator", label: "Kalkulator Harga" },
    { id: "seo-studio", label: "Studio SEO", badge: "Live" },
    { id: "why-choose-us", label: "Keunggulan" },
    { id: "faq", label: "FAQ" },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#FAF9F6]/90 backdrop-blur-md py-4 shadow-sm border-b border-black/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => handleLinkClick("hero")}
            >
              <div id="nav-logo-icon" className="w-10 h-10 rounded-xl bg-black text-[#FAF9F6] flex items-center justify-center font-bold tracking-tighter text-xl shadow-md transition-transform group-hover:scale-105">
                E
              </div>
              <div>
                <span id="nav-logo-text-brand" className="text-xl font-bold tracking-tight text-neutral-900">
                  Elvara
                </span>
                <span id="nav-logo-text-sub" className="block text-[10px] font-mono tracking-widest text-indigo-600 uppercase font-bold">
                  Company
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer ${
                    activeSection === link.id
                      ? "text-indigo-600 bg-indigo-50 font-semibold border border-indigo-100/40"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100/50"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    {link.label}
                    {link.badge && (
                      <span id={`nav-badge-${link.id}`} className="px-1.5 py-0.5 text-[9px] font-bold bg-indigo-105 bg-indigo-100 text-indigo-700 rounded-full animate-pulse">
                        {link.badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/62881037179417"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-neutral-600 hover:text-indigo-600 text-sm font-semibold transition-colors"
                id="nav-wa-fast"
              >
                <Phone className="w-4 h-4 text-indigo-600" />
                <span>Diskusi Cepat</span>
              </a>
              <button
                id="nav-cta-btn"
                onClick={() => handleLinkClick("contact")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold tracking-tight shadow-md shadow-indigo-100 hover:shadow-indigo-200 transition-all duration-200 flex items-center gap-2 cursor-pointer hover:translate-y-[-1px] active:translate-y-[0px]"
              >
                <span>Minta Proposal</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors focus:outline-none"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden bg-[#FAF9F6] border-b border-black/10 shadow-lg px-4 py-6"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    activeSection === link.id
                      ? "text-indigo-600 bg-indigo-50 font-semibold"
                      : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-100 text-indigo-700 rounded-full">
                        {link.badge}
                      </span>
                    )}
                  </div>
                </button>
              ))}
              <div className="h-px bg-neutral-200 my-2" />
              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href="https://wa.me/62881037179417"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-neutral-300 text-neutral-700 font-medium text-sm"
                  id="mobile-wa-fast"
                >
                  <Phone className="w-4 h-4 text-green-600" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => handleLinkClick("contact")}
                  className="bg-neutral-900 text-[#FAF9F6] py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-1"
                  id="mobile-cta-proposal"
                >
                  <span>Minta Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
