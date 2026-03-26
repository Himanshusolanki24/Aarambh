import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DATA_DOMAINS = [
  {
    name: 'GLOBAL INTELLIGENCE',
    icon: '◈',
    sources: ['GDELT', 'ACLED', 'SIPRI', 'MEA', 'WHO'],
    color: 'from-accent-cyan/10 to-transparent',
    borderColor: 'border-accent-cyan/20',
    textColor: 'text-accent-cyan',
  },
  {
    name: 'FINANCIAL',
    icon: '◰',
    sources: ['World Bank', 'IMF', 'FRED', 'RBI', 'SEBI'],
    color: 'from-accent-blue/10 to-transparent',
    borderColor: 'border-accent-blue/20',
    textColor: 'text-accent-blue',
  },
  {
    name: 'GOVERNMENT',
    icon: '▣',
    sources: ['data.gov.in', 'MOSPI', 'ECI', 'POSOCO', 'CPCB'],
    color: 'from-accent-green/10 to-transparent',
    borderColor: 'border-accent-green/20',
    textColor: 'text-accent-green',
  },
  {
    name: 'SATELLITE & SIGINT',
    icon: '◫',
    sources: ['NASA FIRMS', 'USGS', 'ESA', 'ISRO'],
    color: 'from-accent-orange/10 to-transparent',
    borderColor: 'border-accent-orange/20',
    textColor: 'text-accent-orange',
  },
  {
    name: 'OSINT & MEDIA',
    icon: '◶',
    sources: ['PIB RSS', 'Social Graph', 'News DB'],
    color: 'from-accent-red/10 to-transparent',
    borderColor: 'border-accent-red/20',
    textColor: 'text-accent-red',
  },
];

export default function WhiteStatement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo('.data-reveal',
      { opacity: 0, scale: 0.95, filter: 'blur(5px)' },
      {
        opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1, stagger: 0.15,
        scrollTrigger: { trigger: ref.current, start: 'top 60%' },
      }
    );

    // Animate domain cards with matrix-like drop-in
    gsap.fromTo('.domain-card',
      { opacity: 0, y: 30, rotationX: 10 },
      {
        opacity: 1, y: 0, rotationX: 0, duration: 0.6, stagger: 0.08, ease: 'back.out(1.4)',
        scrollTrigger: { trigger: ref.current, start: 'top 55%' },
      }
    );

    gsap.fromTo('.source-chip',
      { opacity: 0, x: -5 },
      {
        opacity: 1, x: 0, duration: 0.3, stagger: 0.02, ease: 'power2.out',
        scrollTrigger: { trigger: ref.current, start: 'top 50%' },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={ref} id="data" className="relative w-full min-h-[100vh] bg-black overflow-hidden py-32 flex flex-col items-center">
      {/* Intense Tactical Backgrounds */}
      <div className="absolute inset-0 grid-overlay-fine opacity-20 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] pointer-events-none z-10" />

      <div className="relative z-20 w-full px-6 lg:px-[10%] flex flex-col items-center">
        
        {/* Header Block */}
        <div className="mb-20 text-center flex flex-col items-center w-full max-w-4xl data-reveal">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 border border-accent-cyan/20 bg-accent-cyan/5 rounded-[2px]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#00e5ff] animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.3em] text-accent-cyan uppercase">
              Unified Ingestion Pipeline
            </span>
          </div>

          <h2 className="text-massive text-[clamp(40px,7vw,110px)] text-white font-black leading-[0.85] tracking-tighter uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            Planetary Scale.
          </h2>
          <h2 className="text-massive text-[clamp(40px,7vw,110px)] text-white/30 font-black leading-[0.85] tracking-tighter uppercase">
            Millisecond Sync.
          </h2>

          <div className="mt-8 border-l border-r border-white/10 px-6 py-2">
            <p className="font-mono text-white/50 text-[11px] tracking-[0.2em] uppercase max-w-2xl mx-auto leading-relaxed">
              [ INGESTING ] Continuous harmonization across 50+ global intelligence nodes.
              <br/>
              Executing structured parsing, vectorization, and deterministic graph alignment.
            </p>
          </div>
        </div>

        {/* Tactical Domain Grid */}
        <div className="w-full flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl w-full">
            {DATA_DOMAINS.map((domain) => (
              <div
                key={domain.name}
                className={`domain-card group relative p-6 rounded-sm border ${domain.borderColor} bg-gradient-to-br ${domain.color} bg-[#020508]/60 backdrop-blur-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] cursor-crosshair`}
              >
                {/* Advanced Corner Brackets */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/20 group-hover:border-white/60 transition-colors" />
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/20 group-hover:border-white/60 transition-colors" />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/20 group-hover:border-white/60 transition-colors" />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/20 group-hover:border-white/60 transition-colors" />

                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <span className={`text-[12px] ${domain.textColor} drop-shadow-[0_0_5px_currentColor]`}>{domain.icon}</span>
                    <h3 className="font-mono text-[10px] tracking-[0.25em] text-white/80 uppercase">
                      {domain.name}
                    </h3>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-white/10 group-hover:bg-accent-green transition-colors shadow-[0_0_10px_rgba(0,255,136,0.3)]" />
                </div>

                {/* Source chips */}
                <div className="flex flex-wrap gap-2">
                  {domain.sources.map((source) => (
                    <span
                      key={source}
                      className="source-chip font-mono text-[9px] tracking-[0.15em] text-white/50 bg-black/40 border border-white/10 px-3 py-1.5 rounded-sm transition-all duration-200 group-hover:border-white/30 group-hover:text-white group-hover:bg-white/5 whitespace-nowrap overflow-hidden relative"
                    >
                      <span className="relative z-10">{source}</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[ticker-scroll_1.5s_linear_infinite]" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="mt-20 pt-10 border-t border-white/10 data-reveal w-full max-w-4xl mx-auto flex justify-center">
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-24">
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-bold text-accent-cyan text-glow drop-shadow-[0_0_15px_#00e5ff]">2.4B+</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase mt-2">Data Nodes</span>
            </div>
            <div className="h-12 border-l border-white/10 hidden md:block" />
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-bold text-accent-green text-glow drop-shadow-[0_0_15px_#00ff88]">14ms</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase mt-2">Ingest Latency</span>
            </div>
            <div className="h-12 border-l border-white/10 hidden md:block" />
            <div className="flex flex-col items-center">
              <span className="font-mono text-3xl font-bold text-accent-orange text-glow drop-shadow-[0_0_15px_#ff6b35]">99.9%</span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-white/40 uppercase mt-2">Signal Fidelity</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
