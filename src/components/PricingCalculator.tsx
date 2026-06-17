import { useState, useMemo, useEffect } from "react";
import { Calculator, Check, ArrowRight, HelpCircle, ShieldAlert, CreditCard, Languages, Smartphone, BarChart3, HelpCircleIcon } from "lucide-react";
import { SERVICE_TIERS, CALCULATOR_ADDONS } from "../data";
import { CalculatorItem } from "../types";
import { motion } from "motion/react";

interface PricingCalculatorProps {
  initialTierId?: string;
  onApplyCalcConfig: (addons: string[], totalEstimate: string, tierName: string) => void;
}

export default function PricingCalculator({ initialTierId = "essential", onApplyCalcConfig }: PricingCalculatorProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>(initialTierId);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  // Update selected base tier if parent components trigger a change
  useEffect(() => {
    if (initialTierId) {
      setSelectedTierId(initialTierId);
    }
  }, [initialTierId]);

  const activeTier = useMemo(() => {
    return SERVICE_TIERS.find((t) => t.id === selectedTierId) || SERVICE_TIERS[0];
  }, [selectedTierId]);

  const isAddonDisabled = (id: string) => {
    return selectedTierId === "essential" && id !== "payment";
  };

  const toggleAddon = (id: string) => {
    if (isAddonDisabled(id)) return;
    setSelectedAddons((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
  };

  const calculations = useMemo(() => {
    const basePrice = activeTier.priceValue;
    const addonsCost = selectedAddons.reduce((sum, addonId) => {
      const add = CALCULATOR_ADDONS.find((a) => a.id === addonId);
      return sum + (add ? add.extraPrice : 0);
    }, 0);

    const total = basePrice + addonsCost;
    
    // Calculate adaptive buffer timeline
    let baseDaysStr = activeTier.duration; // e.g., "5-7 Hari", "2-3 Minggu", "4-8 Minggu"
    let adjustedTimeline = baseDaysStr;
    
    if (selectedAddons.length > 0) {
      if (selectedTierId === "essential") {
        adjustedTimeline = `${5 + selectedAddons.length * 2}-${7 + selectedAddons.length * 3} Hari`;
      } else if (selectedTierId === "professional") {
        adjustedTimeline = `${2 + Math.floor(selectedAddons.length / 2)}-${3 + selectedAddons.length} Minggu`;
      } else {
        adjustedTimeline = `${activeTier.duration} (+${selectedAddons.length * 3} Hari Penyesuaian)`;
      }
    }

    return {
      basePrice: basePrice.toLocaleString("id-ID"),
      addonsCost: addonsCost.toLocaleString("id-ID"),
      totalPrice: total.toLocaleString("id-ID"),
      timeline: adjustedTimeline,
      addonsCount: selectedAddons.length
    };
  }, [activeTier, selectedAddons, selectedTierId]);

  const getAddonIcon = (id: string) => {
    switch (id) {
      case "auth":
        return <ShieldAlert className="w-5 h-5 text-indigo-600" />;
      case "payment":
        return <CreditCard className="w-5 h-5 text-amber-500" />;
      case "multilang":
        return <Languages className="w-5 h-5 text-indigo-550 text-indigo-500" />;
      case "pwa":
        return <Smartphone className="w-5 h-5 text-emerald-500" />;
      case "analytics":
        return <BarChart3 className="w-5 h-5 text-purple-600" />;
      default:
        return <HelpCircle className="w-5 h-5 text-neutral-500" />;
    }
  };

  const handleApplyConfig = () => {
    const addonNames = selectedAddons.map((id) => {
      const add = CALCULATOR_ADDONS.find((a) => a.id === id);
      return add ? add.name : id;
    });

    const configSummary = `IDR ${calculations.totalPrice} (Termasuk ${calculations.addonsCount} Fitur Tambahan)`;
    onApplyCalcConfig(addonNames, configSummary, activeTier.name);
  };

  return (
    <section id="calculator" className="py-24 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-mono font-bold tracking-wider text-indigo-700 uppercase">
            <Calculator className="w-4 h-4 text-indigo-600" />
            <span>Estimasi Anggaran Custom</span>
          </div>
          <h2 id="calculator-title" className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Kalkulator Simulasi Fitur Website
          </h2>
          <p id="calculator-subtitle" className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto font-normal leading-relaxed">
            Atur dan sesuaikan sendiri fitur integrasi digital Anda secara interaktif. Transparan, hemat anggaran, dan bebas lara biaya tersembunyi.
          </p>
        </div>

        {/* Dual Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Options Selection Side - 7 columns */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Base Tier selection */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-mono font-bold flex items-center justify-center">1</span>
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">Pilih Paket Rujukan Dasar</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {SERVICE_TIERS.map((tier) => (
                  <button
                    key={tier.id}
                    id={`calc-tier-${tier.id}`}
                    type="button"
                    onClick={() => {
                      setSelectedTierId(tier.id);
                      if (tier.id === "essential") {
                        setSelectedAddons((prev) => prev.includes("payment") ? ["payment"] : []);
                      }
                    }}
                    className={`p-4 text-left rounded-2xl border transition-all cursor-pointer select-none max-w-full ${
                      selectedTierId === tier.id
                        ? "bg-indigo-50 border-indigo-600 shadow-sm"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="block text-xs font-mono font-bold text-slate-400 uppercase mb-1">
                      Mulai {tier.basePrice}
                    </span>
                    <span className={`block text-base font-bold truncate ${selectedTierId === tier.id ? "text-indigo-600" : "text-slate-800"}`}>
                      {tier.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Custom Add-ons checklist */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-mono font-bold flex items-center justify-center">2</span>
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest block">Tambahkan Komponen Fungsional</span>
              </div>

              <div className="space-y-4">
                {selectedTierId === "essential" && (
                  <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl flex items-start gap-2.5 text-xs text-indigo-900" id="calc-essential-info">
                    <span className="text-indigo-600 font-bold select-none">💡 Catatan:</span>
                    <p className="leading-relaxed">
                      Khusus <span className="font-semibold text-indigo-700">Paket Essential</span> (Landing Page), Anda hanya dapat mengintegrasikan tambahan modul <span className="font-bold text-indigo-700">Payment Gateway</span>. Modul kompleks lainnya memerlukan arsitektur multi-halaman pada paket Professional ke atas.
                    </p>
                  </div>
                )}

                <div className="space-y-3" id="calc-addons-checklist">
                  {CALCULATOR_ADDONS.map((addon) => {
                    const disabled = isAddonDisabled(addon.id);
                    return (
                      <div
                        key={addon.id}
                        id={`addon-row-${addon.id}`}
                        onClick={() => toggleAddon(addon.id)}
                        className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 select-none ${
                          disabled
                            ? "bg-slate-50/50 border-slate-100 opacity-60 cursor-not-allowed"
                            : selectedAddons.includes(addon.id)
                              ? "bg-slate-50 border-slate-900 shadow-xs cursor-pointer"
                              : "bg-white border-slate-200 hover:border-slate-300 cursor-pointer"
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 shrink-0 mt-0.5">
                            {getAddonIcon(addon.id)}
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center flex-wrap gap-2">
                              <span>{addon.name}</span>
                              {disabled && (
                                <span className="text-[9px] bg-slate-100 text-slate-500 font-mono font-bold px-2 py-0.5 rounded-full uppercase leading-none">
                                  Hanya Paket Pro / Enterprise
                                </span>
                              )}
                            </h4>
                            <p className="text-[10px] sm:text-xs text-slate-550 leading-relaxed font-normal mt-0.5 max-w-md">
                              {addon.description}
                            </p>
                          </div>
                        </div>

                        <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                          <span className="block text-[10px] font-mono tracking-wider font-bold text-slate-400 uppercase">Investasi</span>
                          <span className="block text-xs font-bold text-slate-850 text-slate-800 font-sans">
                            +IDR {addon.extraPrice.toLocaleString("id-ID")}
                          </span>
                          
                          {/* Custom checkbox visual */}
                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            disabled
                              ? "bg-slate-100 border-slate-200 text-slate-400"
                              : selectedAddons.includes(addon.id)
                                ? "bg-indigo-650 bg-indigo-600 border-indigo-600 text-white"
                                : "border-slate-300 bg-white"
                          }`}>
                            {selectedAddons.includes(addon.id) && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

          {/* Estimates recap side - 5 columns */}
          <div className="lg:col-span-5 bg-neutral-900 rounded-3xl p-6 sm:p-8 text-[#FAF9F6] border border-neutral-850 shadow-xl space-y-6">
            <div className="pb-4 border-b border-neutral-800 flex items-center justify-between">
              <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 font-sans">REKAP INVESTASI PROYEK</span>
              <span className="text-[10px] font-mono bg-neutral-800 text-neutral-300 px-2 py-0.5 rounded-full uppercase">Est. Rangkuman</span>
            </div>

            {/* Selected package review */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-neutral-400">Paket Dasar Rujukan</span>
                <span className="font-bold text-[#FAF9F6]">{activeTier.name} Jasa</span>
              </div>
              <div className="flex justify-between items-center text-xs text-neutral-400 pl-4 border-l border-neutral-800">
                <span>Nilai Investasi Awal</span>
                <span>IDR {calculations.basePrice}</span>
              </div>

              {selectedAddons.length > 0 && (
                <>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-neutral-400">Modul Tambahan ({calculations.addonsCount})</span>
                    <span className="font-semibold text-amber-500">+IDR {calculations.addonsCost}</span>
                  </div>
                  {/* List out selected addons */}
                  <ul className="space-y-1.5 pl-4 ml-1 border-l border-neutral-800 max-h-[120px] overflow-y-auto font-sans">
                    {selectedAddons.map((addId) => {
                      const addon = CALCULATOR_ADDONS.find((a) => a.id === addId);
                      return addon ? (
                        <li key={addId} className="text-[11px] text-neutral-400 truncate flex items-center gap-1.5">
                          <Check className="w-3 h-3 text-emerald-500" />
                          <span>{addon.name}</span>
                        </li>
                      ) : null;
                    })}
                  </ul>
                </>
              )}
            </div>

            {/* Pricing total section */}
            <div className="bg-black/40 border border-neutral-800 rounded-2xl p-5 space-y-4 pt-4">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-neutral-500 block uppercase mb-1">Total Estimasi Investasi</span>
                <span className="text-3xl font-extrabold tracking-tight text-white font-sans block">
                  IDR {calculations.totalPrice}
                </span>
                <span className="text-[10px] text-neutral-500 block mt-1 font-normal select-none">Investasidiri sekali, bebas biaya lisensi tersembunyi.</span>
              </div>

              <div className="h-px bg-neutral-800" />

              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-400">Pengerjaan &amp; Pengujian</span>
                <span className="font-bold text-[#FAF9F6]">{calculations.timeline}</span>
              </div>
            </div>

            {/* Interactive Apply / submit trigger Button */}
            <button
              id="calc-apply-conversion-btn"
              onClick={handleApplyConfig}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-md select-none hover:shadow-indigo-500/20 active:scale-[0.99] text-sm"
            >
              <span>Gunakan Spesifikasi &amp; Buat Penawaran</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* High-conversion reassuring bottom notes */}
            <p className="text-[10px] text-neutral-500 leading-relaxed font-normal text-center max-w-xs mx-auto">
              *Taksiran harga kalkulator ini bersifat estimasi awal. Konsultasikan proposal akhir gratis dengan spesialis desainer & programmer kami.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
