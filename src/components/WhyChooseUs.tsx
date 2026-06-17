import { useState } from "react";
import { Zap, ShieldAlert, KeyRound, Smartphone, Gauge, CheckCircle2, Play, RefreshCw, BarChart4 } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const [isTesting, setIsTesting] = useState(false);
  const [testScore, setTestScore] = useState<number | null>(null);
  const [testMetrics, setTestMetrics] = useState<{ fcp: string; lcp: string; cls: string; clsScore: string } | null>(null);

  const runSpeedTestSimulator = () => {
    setIsTesting(true);
    setTestScore(null);
    setTestMetrics(null);

    // Simulate step by step testing framework
    setTimeout(() => {
      setTestScore(99);
      setTestMetrics({
        fcp: "0.25s (Sangat Cepat)",
        lcp: "0.62s (Kurang dari 1 Detik)",
        cls: "0.01s (Ultra Stabil)",
        clsScore: "Perfect (Excellent)"
      });
      setIsTesting(false);
    }, 2200);
  };

  const keyDifferentiators = [
    {
      icon: <Zap className="w-5 h-5 text-indigo-400" />,
      title: "Kecepatan Akses Ekstrim < 1 Detik",
      desc: "Menghindari drop-off visitor. Website yang cepat meningkatkan ranking SEO Google Anda secara drastis serta meningkatkan conversion rate hingga 400%."
    },
    {
      icon: <KeyRound className="w-5 h-5 text-emerald-600" />,
      title: "Bebas Template Lambat (Clean Code)",
      desc: "Kami tidak menggunakan WordPress berat / Elementor penuh plugin merugikan. Kami mengkode manual memakai arsitektur React modern yang rapih, ultra tipis, dan kuat."
    },
    {
      icon: <Smartphone className="w-5 h-5 text-indigo-600" />,
      title: "Desain Mobile-First 100% Intuitif",
      desc: "Hampir 85% pengunjung Indonesia mengakses dari ponsel Android & iPhone. Kami mendesain navigasi jempol yang nyaman, layout responsif, dan font yang tebal-jelas."
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-purple-600" />,
      title: "Garansi 6 Bulan & Serah Terima Lancar",
      desc: "Semua source-code diserahterimakan seutuhnya. Bebas vendor-lock. Ditambah garansi penanganan bug gratis selama setengah tahun penuh untuk menjaga kedamaian Anda."
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-neutral-900 border-t border-neutral-800 text-[#FAF9F6] relative z-10 overflow-hidden">
      
      {/* Decors */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Informative Pitching Side - 7 Columns */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase block">Mengapa Memilih Kami</span>
              <h2 id="why-main-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Rekayasa Web Kelas Dunia yang Berfokus pada Hasil Nyata Business Anda
              </h2>
              <p id="why-description" className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Kami percaya landing page yang indah tidak ada gunanya jika membebani browser calon konsumen Anda. Elvara memadukan kemegahan visual minimalis dengan performa koding ekstrem.
              </p>
            </div>

            {/* List of differentiators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="why-grid-differentiators">
              {keyDifferentiators.map((diff, index) => (
                <div key={index} className="space-y-2.5">
                  <div className="p-3 bg-neutral-800/80 border border-neutral-700/50 rounded-2xl w-fit">
                    {diff.icon}
                  </div>
                  <h4 className="text-base font-bold text-white leading-snug">{diff.title}</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal">{diff.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Speed simulator Widget - 5 Columns */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="bg-neutral-950/80 border border-neutral-800 rounded-3xl p-6 sm:p-7 w-full max-w-sm space-y-6 shadow-2xl relative" id="speed-test-panel">
              
              {/* Box header */}
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                  <Gauge className="w-4 h-4 text-indigo-400" />
                  <span className="text-[10px] font-mono tracking-wider text-neutral-400 uppercase font-bold">Simulator Kecepatan Elvara</span>
                </div>
                <span className="text-[9px] font-mono font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase">Lighthouse API</span>
              </div>

              {/* Central speed dial block */}
              <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                
                {isTesting ? (
                  <div className="w-32 h-32 flex flex-col items-center justify-center space-y-3">
                    <RefreshCw className="w-12 h-12 text-indigo-400 animate-spin" />
                    <span className="text-[10px] font-mono text-neutral-400 uppercase animate-pulse">Mengaudit Server...</span>
                  </div>
                ) : testScore ? (
                  <div className="space-y-4 animate-scale-up">
                    <div className="relative w-32 h-32 rounded-full border-4 border-emerald-500/30 flex items-center justify-center bg-emerald-500/5 shadow-lg shadow-emerald-500/5">
                      <div className="text-center">
                        <span className="text-4xl sm:text-5xl font-extrabold text-[#FAF9F6] block leading-none">{testScore}</span>
                        <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-500 uppercase block mt-1.5">SUPER OK</span>
                      </div>
                    </div>
                    <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-bold inline-block">Score Kecepatan Maksimal</span>
                  </div>
                ) : (
                  <div className="space-y-3 py-4">
                    <div className="w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-full flex items-center justify-center mx-auto text-neutral-500">
                      <Gauge className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-sm font-semibold text-white block">Uji Kecepatan Akses</span>
                      <p className="text-[10px] text-neutral-400 max-w-[200px] leading-relaxed mx-auto">Klik tombol audit di bawah untuk memproses simulasi metrik Lighthouse digital Elvara.</p>
                    </div>
                  </div>
                )}

              </div>

              {/* Simulated Metrics list block */}
              {testMetrics && (
                <div className="bg-neutral-900/60 border border-neutral-800 rounded-2xl p-4 gap-3 grid grid-cols-2 text-left" id="speed-test-results">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">First Contentful Paint</span>
                    <span className="text-xs font-bold text-white block truncate">{testMetrics.fcp}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-neutral-500 block uppercase font-bold">Largest Contentful Paint</span>
                    <span className="text-xs font-bold text-white block truncate">{testMetrics.lcp}</span>
                  </div>
                  <div className="space-y-1 col-span-2 border-t border-neutral-800 pt-2 flex justify-between items-center text-xs">
                    <span className="text-neutral-400">Cumulative Layout Shift</span>
                    <span className="font-bold text-emerald-400 font-mono text-[10px] uppercase">{testMetrics.clsScore}</span>
                  </div>
                </div>
              )}

              {/* Action test button */}
              <button
                id="speed-test-run-btn"
                onClick={runSpeedTestSimulator}
                disabled={isTesting}
                className="w-full bg-white hover:bg-neutral-100 disabled:bg-neutral-800 disabled:text-[#FAF9F6]/30 text-neutral-900 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer select-none border border-neutral-200"
              >
                {isTesting ? (
                  <>
                    <RefreshCw className="w-4 h-4 text-neutral-400 animate-spin" />
                    <span>Mengevaluasi Koding...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-neutral-900" />
                    <span>{testScore ? "Mulai Uji Ulang" : "Jalankan Tes Kecepatan Web"}</span>
                  </>
                )}
              </button>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
