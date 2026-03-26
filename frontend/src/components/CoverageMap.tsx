import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const DATA_SOURCES = [
  { 
    category: 'GOVERNMENT', 
    color: 'accent-cyan',
    sources: ['PIB RSS', 'MEA India', 'data.gov.in', 'RBI DBIE', 'ECI', 'SEBI', 'MOSPI'],
    count: 17,
  },
  { 
    category: 'ECONOMICS', 
    color: 'accent-green',
    sources: ['World Bank', 'FRED API', 'IMF', 'RBI', 'MOSPI', 'Agmarknet'],
    count: 12,
  },
  { 
    category: 'CONFLICT', 
    color: 'accent-red',
    sources: ['ACLED', 'GDELT', 'SIPRI', 'Uppsala UCDP'],
    count: 6,
  },
  { 
    category: 'CLIMATE', 
    color: 'accent-orange',
    sources: ['NASA FIRMS', 'USGS', 'WHO', 'CPCB', 'POSOCO'],
    count: 8,
  },
  { 
    category: 'TECHNOLOGY', 
    color: 'accent-blue',
    sources: ['arXiv', 'PubMed', 'USPTO', 'Crunchbase'],
    count: 5,
  },
  { 
    category: 'SOCIAL', 
    color: 'accent-cyan',
    sources: ['NewsAPI', 'X/Twitter', 'Reddit', 'Telegram'],
    count: 4,
  },
];

const colorClasses: Record<string, { text: string; border: string; dot: string }> = {
  'accent-cyan': { text: 'text-accent-cyan', border: 'border-accent-cyan/20', dot: 'bg-accent-cyan' },
  'accent-green': { text: 'text-accent-green', border: 'border-accent-green/20', dot: 'bg-accent-green' },
  'accent-red': { text: 'text-accent-red', border: 'border-accent-red/20', dot: 'bg-accent-red' },
  'accent-orange': { text: 'text-accent-orange', border: 'border-accent-orange/20', dot: 'bg-accent-orange' },
  'accent-blue': { text: 'text-accent-blue', border: 'border-accent-blue/20', dot: 'bg-accent-blue' },
};

export default function CoverageMap() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="data" className="w-full bg-black py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-hud opacity-5 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-accent-cyan/30" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-text-secondary">DATA COVERAGE</span>
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-6xl text-white leading-tight">
              50+ Sources<br />
              <span className="text-accent-cyan text-glow">6 Domains</span>
            </h2>
          </div>
          <p className="font-body text-text-secondary text-base max-w-md lg:text-right">
            Continuously ingesting from government portals, financial APIs, conflict databases, satellite feeds, academic repositories, and social platforms.
          </p>
        </div>

        {/* Source Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DATA_SOURCES.map((category, idx) => {
            const colors = colorClasses[category.color];
            return (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group bg-[#030609] border ${colors.border} p-6 hover:border-white/[0.12] transition-all duration-500 cursor-none relative overflow-hidden`}
              >
                {/* Hover glow */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Header */}
                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 ${colors.dot} animate-pulse`} />
                    <span className={`font-mono text-[11px] tracking-[0.2em] font-bold ${colors.text}`}>
                      {category.category}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-text-dim">
                    {category.count} sources
                  </span>
                </div>

                {/* Sources */}
                <div className="flex flex-wrap gap-2">
                  {category.sources.map((source, sIdx) => (
                    <span
                      key={sIdx}
                      className="font-mono text-[9px] tracking-widest text-text-secondary border border-white/[0.06] px-2 py-1 hover:border-white/20 hover:text-white transition-all duration-300"
                    >
                      {source}
                    </span>
                  ))}
                </div>

                {/* Bottom metrics */}
                <div className="mt-5 pt-4 border-t border-white/[0.04] flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
                  <span className="font-mono text-[9px] text-accent-green tracking-widest">ACTIVE</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </section>
  );
}
