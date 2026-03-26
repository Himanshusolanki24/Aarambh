import { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'hero', label: '01', name: 'OVERVIEW' },
  { id: 'intelligence', label: '02', name: 'PIPELINE' },
  { id: 'platform', label: '03', name: 'GRAPH' },
  { id: 'data', label: '04', name: 'DATA' },
  { id: 'terminal', label: '05', name: 'QUERY' },
];

export default function SectionIndicator() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight / 3;

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && scrollY >= el.offsetTop) {
          setActiveIndex(i);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-0">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-white/[0.04]" />

      {SECTIONS.map((section, idx) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          className="relative flex items-center gap-3 py-4 cursor-none group"
        >
          <div
            className={`relative z-10 w-8 h-8 flex items-center justify-center border transition-all duration-500 ${
              idx === activeIndex
                ? 'border-accent-cyan/50 bg-[rgba(0,229,255,0.06)] shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                : 'border-white/[0.06] bg-black hover:border-white/15'
            }`}
          >
            <span
              className={`font-mono text-[10px] tracking-wider transition-colors duration-300 ${
                idx === activeIndex ? 'text-accent-cyan' : 'text-white/15 group-hover:text-white/30'
              }`}
            >
              {section.label}
            </span>
          </div>

          <span
            className={`absolute left-12 font-mono text-[8px] tracking-[0.2em] whitespace-nowrap transition-all duration-300 ${
              idx === activeIndex
                ? 'opacity-100 text-accent-cyan/60 translate-x-0'
                : 'opacity-0 text-white/20 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0'
            }`}
          >
            {section.name}
          </span>
        </a>
      ))}
    </div>
  );
}
