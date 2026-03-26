import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-viewport Knowledge Graph showcase.
 * Shows animated graph nodes with tactical side panel listing entity types.
 */

const ENTITY_TYPES = [
  { type: 'Country', count: '195', icon: '◉' },
  { type: 'Person', count: '48,291', icon: '◎' },
  { type: 'Organization', count: '12,847', icon: '◈' },
  { type: 'Event', count: '847,291', icon: '⬡' },
  { type: 'Scheme', count: '512', icon: '◇' },
  { type: 'Treaty', count: '2,341', icon: '⟐' },
];

const RELATIONSHIP_TYPES = [
  'TRADES_WITH', 'ALLIED_WITH', 'SANCTIONS', 'BORDERS', 'MEMBER_OF',
  'IMPLEMENTS', 'SIGNED', 'OPERATES_IN', 'FUNDS', 'LEADS',
];

export default function GraphSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo('.graph-reveal',
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.8, stagger: 0.12,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 55%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <section ref={ref} id="platform" className="section-full relative bg-[#020408]">
      <div className="absolute inset-0 grid-overlay pointer-events-none opacity-20" />

      <div className="relative z-10 w-full h-full flex flex-col lg:flex-row">
        {/* LEFT: Entity panel */}
        <div className="hidden lg:flex flex-col w-[280px] shrink-0 tactical-panel border-r border-white/[0.03] graph-reveal opacity-0">
          <div className="px-4 py-3 border-b border-white/5">
            <span className="font-mono text-[9px] tracking-[0.2em] text-accent-cyan">ENTITY REGISTRY</span>
          </div>
          {ENTITY_TYPES.map((ent, i) => (
            <div key={i} className="tactical-panel-item flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-accent-cyan text-[12px]">{ent.icon}</span>
                <span className="text-[9px] text-white/50">{ent.type}</span>
              </div>
              <span className="font-mono text-[9px] text-accent-cyan/60">{ent.count}</span>
            </div>
          ))}
          <div className="px-4 py-3 border-t border-white/5 mt-auto">
            <div className="font-mono text-[8px] text-white/20 mb-2">RELATIONSHIPS</div>
            <div className="flex flex-wrap gap-1">
              {RELATIONSHIP_TYPES.map((r, i) => (
                <span key={i} className="font-mono text-[7px] text-white/20 border border-white/[0.04] px-1.5 py-0.5">
                  {r}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER: Graph visualization + statement */}
        <div className="flex-1 flex flex-col items-center justify-center relative px-6 lg:px-16">
          {/* Animated graph background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-20">
              {/* Orbits */}
              <circle cx="300" cy="300" r="120" fill="none" stroke="rgba(0,229,255,0.08)" strokeWidth="0.5" strokeDasharray="4 4" />
              <circle cx="300" cy="300" r="200" fill="none" stroke="rgba(0,229,255,0.05)" strokeWidth="0.5" strokeDasharray="8 8" />
              <circle cx="300" cy="300" r="270" fill="none" stroke="rgba(0,229,255,0.03)" strokeWidth="0.5" />
              
              {/* Animated nodes on orbits */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const r = 120;
                const x = 300 + r * Math.cos(rad);
                const y = 300 + r * Math.sin(rad);
                return (
                  <g key={`inner-${i}`}>
                    <circle cx={x} cy={y} r="4" fill="rgba(0,229,255,0.4)" />
                    <line x1="300" y1="300" x2={x} y2={y} stroke="rgba(0,229,255,0.06)" strokeWidth="0.5" />
                  </g>
                );
              })}
              {[30, 90, 150, 210, 270, 330].map((angle, i) => {
                const rad = (angle * Math.PI) / 180;
                const r = 200;
                const x = 300 + r * Math.cos(rad);
                const y = 300 + r * Math.sin(rad);
                const colors = ['rgba(255,45,85,0.4)', 'rgba(0,255,136,0.4)', 'rgba(0,229,255,0.4)', 'rgba(255,107,53,0.4)', 'rgba(27,110,243,0.4)', 'rgba(255,215,0,0.4)'];
                return <circle key={`outer-${i}`} cx={x} cy={y} r="3" fill={colors[i]} />;
              })}
              {/* Center */}
              <circle cx="300" cy="300" r="12" fill="none" stroke="rgba(0,229,255,0.3)" strokeWidth="1.5" />
              <circle cx="300" cy="300" r="4" fill="rgba(0,229,255,0.6)" />
            </svg>
            {/* Slow rotation */}
            <motion.div
              className="absolute w-[600px] h-[600px]"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
              style={{ opacity: 0.15 }}
            >
              <svg width="600" height="600" viewBox="0 0 600 600">
                <circle cx="300" cy="300" r="150" fill="none" stroke="rgba(0,229,255,0.1)" strokeWidth="1" strokeDasharray="2 8" />
              </svg>
            </motion.div>
          </div>

          <div className="relative z-10 text-center">
            <h2 className="text-massive text-[clamp(32px,6vw,80px)] text-white mb-6 graph-reveal opacity-0">
              2.4 million nodes.
              <br />
              <span className="text-accent-cyan text-glow">One connected truth.</span>
            </h2>
            <p className="font-body text-white/40 text-lg max-w-lg mx-auto leading-relaxed graph-reveal opacity-0">
              Neo4j-powered knowledge graph connecting every country, person, organization, 
              event, treaty, and scheme with temporal relationships.
            </p>
            
            {/* Stats row */}
            <div className="flex items-center justify-center gap-12 mt-12 graph-reveal opacity-0">
              {[
                { value: '2.4M+', label: 'NODES' },
                { value: '<200ms', label: 'QUERY' },
                { value: '10+', label: 'REL TYPES' },
                { value: '24/7', label: 'SYNCING' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="font-display font-bold text-2xl lg:text-3xl text-white">{stat.value}</div>
                  <div className="font-mono text-[9px] tracking-[0.2em] text-white/30 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
