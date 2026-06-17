import { useState, useEffect, useRef, FormEvent } from "react";
import { Send, FileText, Sparkles, Calculator, CheckCircle2, User, Mail, Phone, Building2, MessageSquare, History, Check } from "lucide-react";
import { ProposalInquiry, AIRecommendation } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface InquiryFormProps {
  importedAiRecomm: { recomm: AIRecommendation; desc: string } | null;
  importedCalcConfig: { addons: string[]; totalEstimate: string; tierName: string } | null;
  onClearImports: () => void;
}

export default function InquiryForm({ importedAiRecomm, importedCalcConfig, onClearImports }: InquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [selectedTier, setSelectedTier] = useState("essential");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);
  const [successInquiry, setSuccessInquiry] = useState<ProposalInquiry | null>(null);
  const [pastInquiries, setPastInquiries] = useState<ProposalInquiry[]>([]);

  const formRef = useRef<HTMLDivElement>(null);

  // Load past inquiries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("elvara_inquiries");
    if (saved) {
      try {
        setPastInquiries(JSON.parse(saved));
      } catch (e) {
        console.error("Error parsing saved inquiries", e);
      }
    }
  }, []);

  // Watch for imported configs and auto-fill or scroll
  useEffect(() => {
    if (importedAiRecomm) {
      const tier = importedAiRecomm.recomm.recommendedTier.toLowerCase();
      if (tier.includes("essential")) setSelectedTier("essential");
      else if (tier.includes("professional")) setSelectedTier("professional");
      else if (tier.includes("enterprise") || tier.includes("business")) setSelectedTier("enterprise");
      
      setMessage(`Halo Elvara. Saya ingin berkonsultasi mengenai rekomendasi AI yang saya dapatkan.\n\nDeskripsi Kebutuhan Bisnis: ${importedAiRecomm.desc}\n\nTier Usulan: ${importedAiRecomm.recomm.recommendedTier}\nEst. Budget: ${importedAiRecomm.recomm.estimatedPriceRange}\nEst. Pengerjaan: ${importedAiRecomm.recomm.estimatedTimeline}`);
      
      // Smooth scroll to form
      scrollToForm();
    }
  }, [importedAiRecomm]);

  useEffect(() => {
    if (importedCalcConfig) {
      const tier = importedCalcConfig.tierName.toLowerCase();
      if (tier.includes("essential")) setSelectedTier("essential");
      else if (tier.includes("professional")) setSelectedTier("professional");
      else if (tier.includes("enterprise") || tier.includes("business")) setSelectedTier("enterprise");

      setMessage(`Halo Elvara. Saya telah menghitung estimasi kustom menggunakan Kalkulator Fitur.\n\nPaket Dasar: ${importedCalcConfig.tierName}\nFitur Tambahan: ${importedCalcConfig.addons.join(", ") || "Tidak ada"}\nTotal Estimasi Anggaran: ${importedCalcConfig.totalEstimate}`);
      
      scrollToForm();
    }
  }, [importedCalcConfig]);

  const scrollToForm = () => {
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 150);
  };

  const cleanInputs = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setBusinessName("");
    setMessage("");
    onClearImports();
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    setIsSubmitting(true);
    setSubmitStep(0);

    // Simulate submission progress
    const steps = [
      "Mengamankan data proposal Anda...",
      "Menyinkronkan estimasi/sitemap...",
      "Mengantrekan ke database CS Elvara..."
    ];

    const timer1 = setTimeout(() => setSubmitStep(1), 1000);
    const timer2 = setTimeout(() => setSubmitStep(2), 2000);

    const timer3 = setTimeout(() => {
      const newInquiry: ProposalInquiry = {
        id: "ELV-" + Math.floor(Math.random() * 900000 + 100000),
        fullName,
        email,
        phone,
        businessName: businessName || "Badan Usaha Personal",
        selectedTier,
        message,
        submittedAt: new Date().toLocaleString("id-ID", { hourCycle: "h23" }),
        aiConsultationDetails: importedAiRecomm ? {
          desc: importedAiRecomm.desc,
          recomm: importedAiRecomm.recomm
        } : undefined,
        customCalculatorConfig: importedCalcConfig ? {
          addons: importedCalcConfig.addons,
          totalEstimate: importedCalcConfig.totalEstimate
        } : undefined
      };

      const updated = [newInquiry, ...pastInquiries];
      setPastInquiries(updated);
      localStorage.setItem("elvara_inquiries", JSON.stringify(updated));
      
      setSuccessInquiry(newInquiry);
      setIsSubmitting(false);
      cleanInputs();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  const getWaLink = (inq: ProposalInquiry) => {
    const textStr = `Halo Tim Elvara! Saya telah merancang draft proposal di website Anda dengan kode reference: *${inq.id}*.\n\nNama: ${inq.fullName}\nBisnis: ${inq.businessName}\nPaket: ${inq.selectedTier.toUpperCase()}\n\nCatatan: ${inq.message}`;
    return `https://wa.me/62881037179417?text=${encodeURIComponent(textStr)}`;
  };

  return (
    <section id="contact" ref={formRef} className="py-24 bg-neutral-50 relative z-10 border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Informational Column Left Side - 5 columns */}
          <div className="lg:col-span-15 lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-indigo-600 uppercase block">Hubungi Tim Elvara</span>
              <h2 id="contact-main-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
                Mari Diskusikan Proyek Website Impian Anda
              </h2>
              <p id="contact-description" className="text-neutral-500 text-sm sm:text-base leading-relaxed font-normal">
                Kirim spesifikasi Anda untuk mendapatkan penawaran proposal harga detail (RFP), sitemap, estimasi tanggal deliverable, dan garansi kontrak bebas-khawatir.
              </p>
            </div>

            {/* Micro FAQ seals inside form context */}
            <div className="space-y-4 border-t border-neutral-200 pt-6 font-sans">
              <div className="flex gap-3.5 items-start">
                <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-neutral-900">Ulasan Proposal 100% Gratis</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed font-normal">Kami menganalisis rancangan Anda dan memberikan skema rujukan koding tanpa dipungut biaya sepeser pun.</p>
                </div>
              </div>

              <div className="flex gap-3.5 items-start">
                <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600 shrink-0">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-neutral-900">Hubungi Langsung via WhatsApp</h4>
                  <p className="text-xs text-neutral-550 text-neutral-500 leading-relaxed font-normal">Setelah mengisi form, sistem langsung mengemas kode referensi agar Anda bisa berdiskusi instan bersama Head Programmer kami.</p>
                </div>
              </div>
            </div>

            {/* List of past inquiries entered locally */}
            {pastInquiries.length > 0 && (
              <div className="border-t border-neutral-200 pt-6 space-y-3" id="past-inquiries-box">
                <div className="flex items-center gap-2 text-neutral-500">
                  <History className="w-4 h-4 text-neutral-400" />
                  <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider uppercase">Daftar Riwayat Penawaran Anda ({pastInquiries.length})</span>
                </div>
                <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                  {pastInquiries.map((inq) => (
                    <div key={inq.id} id={`past-inquiry-row-${inq.id}`} className="bg-white border border-neutral-205 border-neutral-200/80 rounded-xl p-3 sm:p-4 text-xs space-y-2 shadow-xs transition-hover hover:border-neutral-300">
                      <div className="flex justify-between items-center gap-2">
                        <span className="font-mono font-bold text-neutral-700">{inq.id}</span>
                        <span className="text-[10px] text-neutral-400 font-mono">{inq.submittedAt}</span>
                      </div>
                      <div className="flex items-baseline justify-between gap-1.5">
                        <span className="text-neutral-500 truncate font-semibold font-sans">Bisnis: {inq.businessName}</span>
                        <span className="text-[9px] bg-indigo-50 text-indigo-600 border border-indigo-100 rounded px-2 py-0.5 uppercase tracking-wide font-extrabold font-mono text-right">{inq.selectedTier}</span>
                      </div>
                      <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                        <span className="text-[10px] text-emerald-600 font-semibold font-mono flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>TERKIRIM</span>
                        </span>
                        <a
                          href={getWaLink(inq)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 hover:underline font-bold text-[10px] block"
                        >
                          Lanjut Diskusi WhatsApp &rarr;
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Form / Lead Capture Core side - 7 columns */}
          <div className="lg:col-span-7">
            
            <AnimatePresence mode="wait">
              {isSubmitting ? (
                <motion.div
                  key="form-submitting"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-neutral-200 rounded-3xl p-8 text-center min-h-[450px] flex flex-col items-center justify-center space-y-6 shadow-sm"
                  id="form-pending-state"
                >
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-neutral-100" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-indigo-600 animate-spin" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-extrabold text-neutral-400 tracking-wider">ELVARA SUBMIT GATEWAY</span>
                    <h4 className="text-base font-semibold text-neutral-800">
                      {[
                        "Mengamankan data proposal Anda...",
                        "Menyinkronkan estimasi/sitemap...",
                        "Mengantrekan ke database CS Elvara..."
                      ][submitStep]}
                    </h4>
                  </div>
                </motion.div>
              ) : successInquiry ? (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-neutral-200 rounded-3xl p-7 sm:p-8 space-y-6 shadow-md text-center max-w-xl mx-auto"
                  id="form-success-state"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-xs">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs text-neutral-400 font-mono font-bold uppercase tracking-wider block">REFF: {successInquiry.id}</span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-neutral-900">Proposal Anda Berhasil Disimpan</h3>
                    <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed max-w-sm mx-auto font-sans">
                      Terima kasih <span className="font-semibold text-neutral-900">{successInquiry.fullName}</span>, proposal kustomisasi Anda telah kami catat dalam antrean prioritas Elvara.
                    </p>
                  </div>

                  {/* Summary card inside success box */}
                  <div className="bg-neutral-50 rounded-2xl p-4 text-left border border-neutral-150 text-xs sm:text-sm space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-150">
                      <span className="font-semibold text-neutral-700">Ref ID: {successInquiry.id}</span>
                      <span className="px-2 py-0.5 bg-emerald-105 bg-emerald-100 text-emerald-800 rounded font-mono font-extrabold text-[10px] leading-none">QUEUED</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-500">Nama Bisnis:</span>
                      <span className="font-bold text-neutral-900">{successInquiry.businessName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-500">Tier Pilihan:</span>
                      <span className="font-semibold text-indigo-600 uppercase">{successInquiry.selectedTier}</span>
                    </div>
                  </div>

                  {/* Action Link Button */}
                  <div className="space-y-3 pt-2">
                    <a
                      href={getWaLink(successInquiry)}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-green-600 hover:bg-green-500 text-white w-full py-4 rounded-2xl block text-center font-bold tracking-tight shadow-md flex items-center justify-center gap-2.5 hover:shadow-green-500/10"
                      id="success-wa-action-btn"
                    >
                      <span>Lanjut Diskusi WhatsApp Instan</span>
                      <Send className="w-5 h-5 text-white animate-pulse" />
                    </a>
                    
                    <button
                      type="button"
                      onClick={() => setSuccessInquiry(null)}
                      className="text-neutral-500 hover:text-neutral-800 text-xs font-semibold cursor-pointer py-1 block mx-auto underline"
                    >
                      Buka Form Baru
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="primary-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-white border border-neutral-200 rounded-3xl p-6 sm:p-8 shadow-xs border-b-4 border-b-neutral-900/10 space-y-6"
                  id="rfp-input-form-box"
                >
                  {/* Notifications for imported configurations */}
                  {importedAiRecomm && (
                    <div className="bg-indigo-50 border border-indigo-150 border-indigo-100 text-indigo-600 rounded-2xl px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3 animate-pulse" id="imported-ai-banner">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        <span className="font-bold font-sans">Analisis Konsultan AI Ditautkan!</span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearImports}
                        className="text-[10px] underline font-bold cursor-pointer font-sans"
                      >
                        Batal
                      </button>
                    </div>
                  )}

                  {importedCalcConfig && (
                    <div className="bg-amber-500/5 border border-amber-500/20 text-amber-700 rounded-2xl px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3 animate-pulse" id="imported-calc-banner">
                      <div className="flex items-center gap-2">
                        <Calculator className="w-4 h-4 text-amber-500" />
                        <span className="font-bold">Konfigurasi Kalkulator Ditautkan ({importedCalcConfig.totalEstimate})</span>
                      </div>
                      <button
                        type="button"
                        onClick={onClearImports}
                        className="text-[10px] underline font-bold cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  )}

                  {/* Form Title */}
                  <div className="pb-4 border-b border-neutral-100 flex items-center justify-between">
                    <h3 className="font-bold text-lg text-neutral-900 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-indigo-600" />
                      <span>Formulir Pengajuan Proposal</span>
                    </h3>
                    <span className="text-[9px] font-mono font-bold tracking-wider text-neutral-400 uppercase">STEP 3 OF 3</span>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-4 font-sans">
                    
                    {/* Grid Inputs row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="fullname-input" className="block text-xs font-mono font-bold text-slate-400 uppercase">Nama Lengkap *</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="fullname-input"
                            type="text"
                            required
                            placeholder="Contoh: Aditya Wijaya"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors font-sans"
                          />
                        </div>
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label htmlFor="email-input" className="block text-xs font-mono font-bold text-slate-400 uppercase">Email Bisnis *</label>
                        <div className="relative">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="email-input"
                            type="email"
                            required
                            placeholder="aditya@brandku.id"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors font-sans"
                          />
                        </div>
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone-input" className="block text-xs font-mono font-bold text-slate-400 uppercase">No. WhatsApp *</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="phone-input"
                            type="tel"
                            required
                            placeholder="Contoh: 08123456789"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors font-sans"
                          />
                        </div>
                      </div>

                      {/* Business Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="compname-input" className="block text-xs font-mono font-bold text-slate-400 uppercase">Nama Usaha / Brand</label>
                        <div className="relative">
                          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-slate-400" />
                          <input
                            id="compname-input"
                            type="text"
                            placeholder="Contoh: Kopi Senja Group"
                            value={businessName}
                            onChange={(e) => setBusinessName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors font-sans"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Tier Option dropdowm */}
                    <div className="space-y-1.5">
                      <label htmlFor="tier-select-input" className="block text-xs font-mono font-bold text-slate-400 uppercase">Paket Jasa Utama yang Dipilih</label>
                      <select
                        id="tier-select-input"
                        value={selectedTier}
                        onChange={(e) => setSelectedTier(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-700 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors cursor-pointer font-sans"
                      >
                        <option value="essential">Essential - Landing Page (Mulai IDR 1.45 Juta)</option>
                        <option value="professional">Professional - Corporate Multi-page (Mulai IDR 3.5 Juta)</option>
                        <option value="enterprise">Enterprise - Custom Website Complex (Mulai IDR 9.5 Juta)</option>
                      </select>
                    </div>

                    {/* Message / detailed needs */}
                    <div className="space-y-1.5">
                      <label htmlFor="message-textarea" className="block text-xs font-mono font-bold text-slate-400 uppercase">Deskripsi Pesanan &amp; Kustomisasi *</label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
                        <textarea
                          id="message-textarea"
                          required
                          rows={4}
                          placeholder="Mohon ceritakan detil fungsional tambahan Anda, sitemap pendukung, skema warna brand yang diinginkan, atau tautan website referensi bisnis..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-600 focus:bg-white transition-colors resize-none font-sans"
                        />
                      </div>
                    </div>

                    {/* Form submit button */}
                    <button
                      id="rfp-form-submit-btn"
                      type="submit"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-[#FAF9F6] py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md select-none group text-sm"
                    >
                      <Send className="w-4 h-4 text-[#FAF9F6] group-hover:translate-x-1 transition-transform" />
                      <span>Kirim Pengajuan Proposal Sekarang</span>
                    </button>

                  </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
