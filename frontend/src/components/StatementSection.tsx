import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Section 2 — Full viewport statement section.
 * Palantir style: one massive bold statement per screen, diagonal transition.
 */
export default function StatementSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo('.statement-text',
      { clipPath: 'inset(100% 0 0 0)', y: 80 },
      {
        clipPath: 'inset(0% 0 0 0)', y: 0, duration: 1,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    gsap.fromTo('.statement-sub',
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 0.8, delay: 0.3,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={ref} className="section-full diagonal-clip relative bg-[#020408]">
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-30" />
      
      {/* Massive statement */}
      <div className="relative z-10 w-full px-6 lg:px-[10%] flex flex-col justify-center">
        <h2 className="text-massive text-[clamp(36px,7vw,100px)] text-white leading-[0.95] max-w-[900px] statement-text">
          Your data is the
          <br />
          <span className="text-accent-cyan text-glow">weapons system.</span>
        </h2>
        <p className="font-body text-white/40 text-lg mt-8 max-w-lg leading-relaxed statement-sub">
          50+ live data sources. 6 intelligence domains. One unified knowledge graph 
          connecting every entity, event, and relationship on the planet.
        </p>
      </div>

      {/* Diagonal bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
    </section>
  );
}
