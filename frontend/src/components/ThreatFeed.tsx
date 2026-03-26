import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const TickerText = () => (
  <div className="flex whitespace-nowrap overflow-hidden py-3 border-y border-white/[0.04] bg-black">
    <motion.div
      className="flex gap-6 font-mono text-[10px] sm:text-xs tracking-[0.25em] text-accent-cyan/70"
      animate={{ x: ['0%', '-50%'] }}
      transition={{ ease: 'linear', duration: 40, repeat: Infinity }}
    >
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex gap-6 shrink-0">
          <span>GEOPOLITICS</span>
          <span className="text-white/10">◆</span>
          <span>ECONOMICS</span>
          <span className="text-white/10">◆</span>
          <span>DEFENSE</span>
          <span className="text-white/10">◆</span>
          <span>TECHNOLOGY</span>
          <span className="text-white/10">◆</span>
          <span>CLIMATE</span>
          <span className="text-white/10">◆</span>
          <span>SOCIETY</span>
          <span className="text-white/10">◆</span>
          <span className="text-accent-green">PROCESSING: 12,847 EVENTS/HR</span>
          <span className="text-white/10">◆</span>
          <span>NER F1: 0.94</span>
          <span className="text-white/10">◆</span>
          <span>GRAPH NODES: 2.4M</span>
          <span className="text-white/10">◆</span>
          <span className="text-accent-orange">LAST SYNC: 00:00:03 AGO</span>
          <span className="text-white/10">◆</span>
        </div>
      ))}
    </motion.div>
  </div>
);

const INTEL_DATA = [
  {
    domain: 'GEOPOLITICS',
    color: 'cyan',
    title: 'BRICS+ Summit Bilateral Outcomes',
    body: 'Entity resolution identified 47 new bilateral agreements across 12 member states. Knowledge graph updated with 234 new relationship edges.',
    source: 'MEA RSS + GDELT',
    freshness: '2 min ago',
  },
  {
    domain: 'ECONOMICS',
    color: 'green',
    title: 'RBI Policy Rate Decision Impact',
    body: 'NLP pipeline extracted 156 entities from RBI monetary policy statement. Sentiment analysis indicates dovish pivot. Cross-referenced with 23 FRED indicators.',
    source: 'RBI DBIE + FRED API',
    freshness: '8 min ago',
  },
  {
    domain: 'DEFENSE',
    color: 'red',
    title: 'ACLED Conflict Event Cluster',
    body: 'Anomaly detection flagged 340% spike in conflict events across South Asian theatre. 89 entities auto-classified as MILITARY_UNIT via fine-tuned NER.',
    source: 'ACLED API + SIPRI',
    freshness: '14 min ago',
  },
  {
    domain: 'TECHNOLOGY',
    color: 'blue',
    title: 'ArXiv AI Paper Trend Analysis',
    body: 'Domain classifier categorized 2,400 papers. Graph analysis reveals emerging cluster around autonomous systems with 67 new ORGANIZATION nodes.',
    source: 'arXiv API',
    freshness: '22 min ago',
  },
  {
    domain: 'CLIMATE',
    color: 'orange',
    title: 'NASA FIRMS Wildfire Detection',
    body: 'Real-time satellite imagery processed through ingestion pipeline. 12 active fire fronts geo-tagged and linked to 8 Country nodes in knowledge graph.',
    source: 'NASA FIRMS + USGS',
    freshness: '5 min ago',
  },
  {
    domain: 'SOCIETY',
    color: 'cyan',
    title: 'Government Scheme Monitoring',
    body: 'PIB press release pipeline extracted 34 scheme updates. Entity resolver linked PM-KISAN disbursement data to existing Scheme nodes with ₹18,000Cr allocation.',
    source: 'PIB RSS + data.gov.in',
    freshness: '31 min ago',
  },
];

const colorMap: Record<string, string> = {
  cyan: 'border-accent-cyan/30 text-accent-cyan',
  green: 'border-accent-green/30 text-accent-green',
  red: 'border-accent-red/30 text-accent-red',
  blue: 'border-accent-blue/30 text-accent-blue',
  orange: 'border-accent-orange/30 text-accent-orange',
};

const dotColorMap: Record<string, string> = {
  cyan: 'bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.5)]',
  green: 'bg-accent-green shadow-[0_0_8px_rgba(0,255,136,0.5)]',
  red: 'bg-accent-red shadow-[0_0_8px_rgba(255,45,85,0.5)]',
  blue: 'bg-accent-blue shadow-[0_0_8px_rgba(27,110,243,0.5)]',
  orange: 'bg-accent-orange shadow-[0_0_8px_rgba(255,107,53,0.5)]',
};

const IntelCard = ({ data, index }: { data: typeof INTEL_DATA[0], index: number }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative bg-[#040810] border border-white/[0.04] p-6 overflow-hidden hover:border-white/[0.12] transition-all duration-500"
    >
      {/* Top scanline on hover */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Domain badge */}
      <div className="flex justify-between items-start mb-5">
        <div className={`flex items-center gap-2 border px-2.5 py-1 ${colorMap[data.color]}`}>
          <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${dotColorMap[data.color]}`} />
          <span className="font-mono text-[10px] tracking-[0.2em]">{data.domain}</span>
        </div>
        <span className="font-mono text-[9px] text-text-dim tracking-widest">{data.freshness}</span>
      </div>

      <h3 className="font-display font-semibold text-base text-white mb-3 group-hover:text-accent-cyan/90 transition-colors duration-300">
        {data.title}
      </h3>
      
      <p className="font-body text-sm text-text-secondary leading-relaxed mb-6 line-clamp-3">
        {data.body}
      </p>

      {/* Source */}
      <div className="pt-4 border-t border-white/[0.04] flex items-center gap-2">
        <span className="font-mono text-[9px] text-text-dim tracking-widest">SOURCE:</span>
        <span className="font-mono text-[9px] text-text-secondary tracking-widest">{data.source}</span>
      </div>
    </motion.div>
  );
};

export default function ThreatFeed() {
  return (
    <section id="intelligence" className="w-full bg-black pb-24 pt-8">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mb-6 flex items-center gap-4">
        <div className="w-8 h-[1px] bg-accent-cyan/30" />
        <h2 className="font-mono text-[11px] tracking-[0.3em] text-text-secondary uppercase">
          LIVE INTELLIGENCE FEED
        </h2>
      </div>
      
      <TickerText />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTEL_DATA.map((item, idx) => (
            <IntelCard key={idx} data={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
