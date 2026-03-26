import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LIVE_LOGS = [
  '[SYS] Ontology compilation initiated...',
  '[DATA] Ingesting 4.2TB raw object definitions',
  '[NODE] Establishing secure tunnel -> Gemini OSDK',
  '[AI] Evaluating branch logic... PASS',
  '[SYS] Graph database synched at 14ms latency',
  '[AUTH] Validating active agent protocols',
  '[NODE] Active connections: 4,092',
  '[EVENT] Triggering downstream automation workflow #891',
  '[SYS] Rerouting compute resources to Region Alpha',
];

export default function PipelineSection() {
  const ref = useRef<HTMLElement>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    // Simulate live log streaming
    const interval = setInterval(() => {
      setLogs(prev => {
        const newLogs = [...prev, LIVE_LOGS[logIndex % LIVE_LOGS.length]];
        return newLogs.slice(-5); // Keep only last 5 logs for the mini terminal
      });
      setLogIndex(prev => prev + 1);
    }, 800);

    return () => clearInterval(interval);
  }, [logIndex]);

  useEffect(() => {
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      // Reveal the title with glitch effect
      gsap.fromTo('.pipeline-title',
        { opacity: 0, y: 50, filter: 'blur(10px)' },
        {
          opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power4.out',
          scrollTrigger: { trigger: ref.current, start: 'top 60%' },
        }
      );

      // Advanced diagram reveal
      gsap.fromTo('.diagram-wrapper',
        { opacity: 0, scale: 0.9, rotationX: 15 },
        {
          opacity: 1, scale: 1, rotationX: 0, duration: 1.5, ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 50%' },
        }
      );

      // Staggered legend metric reveal
      gsap.fromTo('.metric-card',
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: ref.current, start: 'top 40%' },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="intelligence" className="relative w-full min-h-[120vh] bg-black flex flex-col items-center justify-center py-32 overflow-hidden perspective-1000">
      
      {/* Dynamic Background FX */}
      <div className="absolute inset-0 grid-overlay-fine pointer-events-none opacity-40 mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vh] bg-accent-cyan/[0.02] blur-[120px] rounded-full pointer-events-none" />

      {/* High-impact Left/Right layout wrapper - FORCED side-by-side */}
      <div className="diagram-wrapper relative z-10 w-full max-w-[1600px] px-8 mx-auto flex flex-row gap-12 items-center min-h-[60vh] overflow-hidden">
        
        {/* LEFT: Massive Title & Tactical UI (50% Split) */}
        <div className="w-[50%] flex flex-col gap-10 relative z-20 shrink-0">
          
          {/* Header Block exactly like the Palantir reference */}
          <div className="pipeline-title text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-accent-cyan/20 bg-accent-cyan/5 rounded-[2px]">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              <span className="font-mono text-[9px] tracking-[0.3em] text-accent-cyan uppercase">
                ONTOLOGY LANGUAGE + TOOLCHAIN
              </span>
            </div>
            
            <h2 className="text-[clamp(50px,5vw,100px)] text-white leading-[0.9] font-black tracking-tighter uppercase drop-shadow-[0_0_30px_rgba(0,229,255,0.2)]">
              The Tool <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40">Factory</span>
            </h2>
            
            <p className="mt-6 font-body text-white/50 text-[14px] leading-relaxed max-w-md">
              Enterprise Data, Logic, and Action layer flowing through one unified pipeline. Humans and AI working in sync across the entire deployment layer.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {/* Event Log */}
            <div className="bg-black/40 border border-white/10 rounded-sm flex flex-col backdrop-blur-md h-40">
              <div className="h-8 bg-white/5 border-b border-white/10 flex items-center px-4 shrink-0">
                <span className="font-mono text-[9px] text-white/50 tracking-[0.2em] uppercase">SYSTEM EVENT LOG</span>
              </div>
              <div className="flex-1 p-4 font-mono text-[10px] leading-relaxed text-white/60 flex flex-col justify-end overflow-hidden">
                {logs.map((log, i) => (
                  <div key={i} className="mb-1.5 truncate animate-fade-in shrink-0">
                    <span className="text-white/30">{'> '}</span>
                    <span className={log.includes('[SYS]') ? 'text-accent-cyan' : log.includes('[EVENT]') ? 'text-accent-green' : ''}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* KPIs & Legends nested */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#020508]/60 border border-white/10 p-4 rounded-sm flex flex-col justify-center items-start backdrop-blur-md">
                <div className="font-mono text-[8px] text-white/40 tracking-[0.2em] mb-1 uppercase">Nodes Synched</div>
                <div className="font-mono text-xl xl:text-2xl text-accent-cyan">2.4M</div>
              </div>
              <div className="bg-[#020508]/60 border border-white/10 p-4 rounded-sm flex flex-col justify-center items-start backdrop-blur-md">
                <div className="font-mono text-[8px] text-white/40 tracking-[0.2em] mb-1 uppercase">Agent Ops/Sec</div>
                <div className="font-mono text-xl xl:text-2xl text-accent-orange">8,492</div>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT: Main Diagram (45% Split) */}
        <div className="w-[45%] relative flex items-center justify-end shrink-0">
          {/* Subtle glow behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] bg-accent-cyan/5 blur-[100px] pointer-events-none" />
          
          <img
            src="/architecture.png"
            alt="AaRambh Tool Factory Architecture"
            className="relative z-10 w-full max-w-[900px] h-auto object-contain xl:scale-110 filter drop-shadow-[0_0_20px_rgba(0,229,255,0.08)]"
          />
        </div>

      </div>
    </section>
  );
}
