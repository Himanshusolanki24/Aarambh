import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GlobeCanvas from './GlobeCanvas';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero section — exact match to Palantir Gotham hero:
 * - Full viewport globe as CENTER background
 * - LEFT: tactical "TARGET BOARD" panel with search + list items
 * - BOTTOM: massive "AaRambh" text BLEEDING OFF the bottom edge
 * - BOTTOM BAR: info items separated by borders
 */

const TARGET_ITEMS = [
  { id: 'OP RADIANT FALCON', code: 'F.K.', meta: 'MT5/RC5/ST9/OC/ONF', status: 'green' },
  { id: 'Vestal', code: '', meta: 'No Target Location', status: 'amber' },
  { id: 'OP RADIANT FALCON', code: 'F.K.', meta: 'MT5/RC5/ST9/OC/ONF', status: 'green' },
  { id: 'OBJ0810 / SA-5', code: 'IADS', meta: '', status: 'red' },
  { id: 'OP RADIANT FALCON', code: 'ENGAGE', meta: 'MT5/RC5/ST5/OC/ONF', status: 'green' },
  { id: 'KJ1 / Target 1 Coordinates', code: '', meta: '', status: 'idle' },
  { id: 'AF7 / HQ-2', code: '', meta: 'MTS', status: 'amber' },
  { id: 'SA5(U) / SA-5', code: 'PMD', meta: '', status: 'red' },
  { id: 'OP RADIANT FALCON', code: '', meta: '', status: 'green' },
  { id: 'D41 / HQ-2', code: '', meta: 'No Listed Intelligence', status: 'idle' },
  { id: 'OP RADIANT FALCON', code: 'ENGAGE', meta: 'MT5/RC5/ST5/OC/ONF', status: 'green' },
  { id: 'IADS', code: '', meta: '', status: 'red' },
  { id: 'OBJ / HQ-2', code: '', meta: '', status: 'amber' },
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState('Stage');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Panel slide in
      gsap.fromTo('.hero-panel',
        { x: -280, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 }
      );

      // Massive text rise from bottom
      gsap.fromTo('.hero-massive-text',
        { y: 150, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: 'power4.out', delay: 0.8 }
      );

      // Bottom bar
      gsap.fromTo('.hero-bottom-bar',
        { opacity: 0 },
        { opacity: 1, duration: 0.8, delay: 1.5 }
      );

      // Globe
      gsap.fromTo('.hero-globe',
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2, ease: 'power2.out', delay: 0.2 }
      );

      // Parallax on scroll — text only, globe stays visible
      if (sectionRef.current) {
        gsap.fromTo('.hero-massive-text',
          { y: 0, opacity: 1 },
          {
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
            y: -200,
            opacity: 0,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="section-full" style={{ alignItems: 'stretch' }}>
      {/* Globe — full viewport, centered */}
      <div className="hero-globe absolute inset-0 flex items-center justify-center z-[1] opacity-0" style={{ pointerEvents: 'none' }}>
        <div style={{ width: '110%', height: '110%', position: 'relative', left: '5%', top: '-5%' }}>
          <GlobeCanvas />
        </div>
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-overlay z-[2]" style={{ pointerEvents: 'none' }} />
      <div className="absolute inset-0 scanline-overlay z-[3]" style={{ pointerEvents: 'none' }} />

      {/* LEFT: TARGET BOARD panel */}
      <div className="hero-panel hidden lg:flex flex-col w-[240px] shrink-0 tactical-panel z-20 opacity-0">
        {/* Header */}
        <div className="panel-header">
          <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '9px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.5)' }}>
            TARGET BOARD
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '8px', color: 'rgba(255,255,255,0.2)' }}>1 found</span>
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>⋯</span>
          </div>
        </div>

        {/* Active target highlight */}
        <div style={{ padding: '8px 16px', background: 'rgba(0,229,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
          <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '10px', color: '#00E5FF', letterSpacing: '0.08em' }}>
            OP RADIANT FALCON
          </span>
        </div>

        {/* Tabs */}
        <div className="panel-tabs">
          {['Stage', 'Target Status', 'Battlespace'].map(tab => (
            <button
              key={tab}
              className={`panel-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Recommend Taskings */}
        <div style={{ padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '9px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
            ⊕ Recommend Taskings
          </span>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.15)' }}>→</span>
        </div>

        {/* Search */}
        <div className="panel-search">
          <input
            className="panel-search-input"
            placeholder="Search targets..."
            readOnly
          />
        </div>

        {/* Target list */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {TARGET_ITEMS.map((item, idx) => (
            <div key={idx} className={`panel-item ${idx === 0 ? 'active' : ''}`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                <span className="panel-item-title" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.id}
                </span>
                {item.meta && (
                  <span className="panel-item-subtitle">{item.meta}</span>
                )}
              </div>
              <div className="panel-item-right">
                <span className={`status-dot ${item.status}`} />
                {item.code && (
                  <span style={{ fontFamily: '"JetBrains Mono"', fontSize: '8px', color: 'rgba(255,255,255,0.2)' }}>{item.code}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MASSIVE TEXT — bottom of viewport, bleeding off */}
      <div className="hero-massive-text absolute bottom-[-5vh] left-0 w-full z-10 opacity-0" style={{ pointerEvents: 'none' }}>
        <h1
          className="text-massive"
          style={{
            fontSize: 'clamp(100px, 18vw, 280px)',
            color: 'rgba(255,255,255,0.92)',
            paddingLeft: '3vw',
            lineHeight: 0.85,
            letterSpacing: '-0.04em',
          }}
        >
          Aarambh
        </h1>
      </div>

      {/* BOTTOM INFO BAR — matches Palantir exactly */}
      <div className="hero-bottom-bar bottom-info-bar opacity-0">
        <div className="bottom-info-item" style={{ borderLeft: '3px solid var(--accent-cyan)', maxWidth: '200px' }}>
          <span className="bottom-info-label">
            YOU ARE<br />NOW<br />ENTERING
          </span>
        </div>
        <div className="bottom-info-item">
          <span className="bottom-info-label">
            TIME: 3 MNS<br />SCROLL<br />TO EXPLORE
          </span>
        </div>
        <div className="bottom-info-item">
          <span className="bottom-info-label">
            THE OPERATING<br />SYSTEM FOR GLOBAL<br />DECISION MAKING
          </span>
        </div>
        <div className="bottom-info-item">
          <span className="bottom-info-label">
            COPYRIGHT ©2026<br />AARAMBH<br />INTELLIGENCE SYSTEMS
          </span>
        </div>
      </div>
    </section>
  );
}
