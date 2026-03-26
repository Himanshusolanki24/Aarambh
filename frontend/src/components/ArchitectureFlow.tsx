import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const PIPELINE_NODES = [
  {
    id: 'sources',
    label: 'DATA SOURCES',
    icon: '◉',
    detail: '50+ feeds: GDELT, PIB, World Bank, ACLED, NASA FIRMS, arXiv, RBI...',
    color: 'accent-cyan',
    metrics: '12K+ events/hr',
  },
  {
    id: 'ingestion',
    label: 'INGESTION',
    icon: '⟁',
    detail: 'Async connectors → Kafka pipeline → Redis dedup → Airflow orchestration',
    color: 'accent-blue',
    metrics: '<200ms latency',
  },
  {
    id: 'nlp',
    label: 'NLP ENGINE',
    icon: '⬡',
    detail: 'spaCy NER → Language detection → Domain classification → Sentiment → Entity resolution',
    color: 'accent-green',
    metrics: 'F1 > 0.94',
  },
  {
    id: 'graph',
    label: 'KNOWLEDGE GRAPH',
    icon: '◈',
    detail: 'Neo4j 5 Enterprise → APOC + GDS → Temporal relationships → Entity merge',
    color: 'accent-orange',
    metrics: '2.4M+ nodes',
  },
  {
    id: 'query',
    label: 'QUERY INTELLIGENCE',
    icon: '⟐',
    detail: 'NL → Query planner → Cypher generation → LLM synthesis → Cited answers',
    color: 'accent-cyan',
    metrics: 'P95 < 8s',
  },
  {
    id: 'alerts',
    label: 'ALERTING',
    icon: '⚡',
    detail: 'Rule engine → Threshold monitoring → Email + Webhook delivery → History',
    color: 'accent-red',
    metrics: 'Real-time',
  },
];

const colorClassMap: Record<string, { border: string; text: string; bg: string; glow: string }> = {
  'accent-cyan': { border: 'border-accent-cyan/30', text: 'text-accent-cyan', bg: 'bg-accent-cyan/10', glow: 'shadow-[0_0_20px_rgba(0,229,255,0.15)]' },
  'accent-blue': { border: 'border-accent-blue/30', text: 'text-accent-blue', bg: 'bg-accent-blue/10', glow: 'shadow-[0_0_20px_rgba(27,110,243,0.15)]' },
  'accent-green': { border: 'border-accent-green/30', text: 'text-accent-green', bg: 'bg-accent-green/10', glow: 'shadow-[0_0_20px_rgba(0,255,136,0.15)]' },
  'accent-orange': { border: 'border-accent-orange/30', text: 'text-accent-orange', bg: 'bg-accent-orange/10', glow: 'shadow-[0_0_20px_rgba(255,107,53,0.15)]' },
  'accent-red': { border: 'border-accent-red/30', text: 'text-accent-red', bg: 'bg-accent-red/10', glow: 'shadow-[0_0_20px_rgba(255,45,85,0.15)]' },
};

export default function ArchitectureFlow() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="architecture" className="w-full bg-black py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-hud opacity-10 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-[1px] bg-accent-cyan/30" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-text-secondary">SYSTEM ARCHITECTURE</span>
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-6xl text-white leading-tight">
              End-to-End<br />
              <span className="text-accent-cyan text-glow">Intelligence Pipeline</span>
            </h2>
          </div>
          <p className="font-body text-text-secondary text-base max-w-md lg:text-right">
            From raw planetary data to actionable intelligence — six modular stages processing 12,000+ events per hour.
          </p>
        </div>

        {/* Pipeline */}
        <div ref={ref} className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[1px] bg-white/[0.04] -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 relative z-10">
            {PIPELINE_NODES.map((node, idx) => {
              const colors = colorClassMap[node.color];
              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className={`group relative flex flex-col items-center text-center p-6 border ${colors.border} bg-[#030609] hover:${colors.bg} transition-all duration-500 cursor-none ${colors.glow}`}
                >
                  {/* Arrow connector for desktop */}
                  {idx < PIPELINE_NODES.length - 1 && (
                    <div className="hidden lg:block absolute -right-[10px] top-1/2 -translate-y-1/2 z-20">
                      <motion.div
                        animate={{ x: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: idx * 0.2 }}
                        className={`text-[10px] ${colors.text}`}
                      >
                        →
                      </motion.div>
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`text-2xl mb-3 ${colors.text} group-hover:scale-110 transition-transform duration-300`}>
                    {node.icon}
                  </div>

                  {/* Label */}
                  <h3 className="font-mono text-[10px] tracking-[0.15em] text-white mb-2 font-bold">
                    {node.label}
                  </h3>

                  {/* Detail */}
                  <p className="font-body text-[11px] text-text-secondary leading-relaxed mb-4 min-h-[60px]">
                    {node.detail}
                  </p>

                  {/* Metric */}
                  <div className={`mt-auto font-mono text-[10px] tracking-widest ${colors.text} border-t border-white/[0.04] pt-3 w-full`}>
                    {node.metrics}
                  </div>

                  {/* Animated data particle */}
                  <motion.div
                    className={`absolute -top-1 left-1/2 w-1 h-1 rounded-full ${colors.text === 'text-accent-cyan' ? 'bg-accent-cyan' : colors.text === 'text-accent-blue' ? 'bg-accent-blue' : colors.text === 'text-accent-green' ? 'bg-accent-green' : colors.text === 'text-accent-orange' ? 'bg-accent-orange' : 'bg-accent-red'}`}
                    animate={{ opacity: [0, 1, 0], y: [0, 20, 0] }}
                    transition={{ repeat: Infinity, duration: 2, delay: idx * 0.3 }}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </section>
  );
}
