import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function VideoSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo('.video-container',
      { opacity: 0, y: 100, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section ref={ref} id="video-overview" className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center py-20 lg:py-32">
      {/* Background grid */}
      <div className="absolute inset-0 grid-overlay-fine pointer-events-none opacity-30" />
      
      {/* Header section */}
      <div className="relative z-20 w-full px-6 lg:px-[8%] mb-12 text-center">
        <span className="font-mono text-[10px] tracking-[0.3em] text-accent-cyan/60 uppercase mb-4 block">
          PLATFORM CAPABILITY OVERVIEW
        </span>
        <h2 className="text-[clamp(32px,5vw,60px)] font-bold text-white leading-tight">
          Operational Intelligence.
        </h2>
      </div>

      {/* Video Player Container */}
      <div className="video-container relative z-10 w-full max-w-6xl px-4 lg:px-8 mx-auto">
        <div className="relative w-full aspect-video bg-void rounded-sm overflow-hidden border border-white/10 shadow-[0_0_80px_rgba(0,229,255,0.05)]">
          
          {/* Top terminal-like bar */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-white/[0.03] border-b border-white/[0.05] flex items-center px-4 z-20 backdrop-blur-sm">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-accent-red/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-orange/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-green/80" />
            </div>
            <span className="ml-4 font-mono text-[9px] text-white/50 tracking-[0.15em] uppercase">
              AARAMBH_DEMO.MP4
            </span>
          </div>

          <video 
            src="/videos/output_video.mp4" 
            controls
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover pt-8"
          />
        </div>
      </div>
    </section>
  );
}
