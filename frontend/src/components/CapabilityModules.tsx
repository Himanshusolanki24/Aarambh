import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TABS = [
  { id: 'INGESTION', label: 'INGESTION' },
  { id: 'NLP', label: 'NLP ENGINE' },
  { id: 'GRAPH', label: 'KNOWLEDGE GRAPH' },
  { id: 'QUERY', label: 'QUERY' },
  { id: 'ALERTS', label: 'ALERTING' },
];

const TAB_CONTENT: Record<string, { features: string[]; techStack: string[]; graphic: React.ReactNode }> = {
  INGESTION: {
    features: [
      'Async connectors for 50+ global data sources',
      'Kafka-powered event stream with guaranteed delivery',
      'Redis bloom filter deduplication at ingestion boundary',
      'Airflow DAG orchestration with 15-min refresh cycles',
    ],
    techStack: ['Kafka', 'Redis', 'Airflow', 'aiohttp'],
    graphic: (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* Data streams */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-[1px] bg-gradient-to-b from-transparent via-accent-cyan to-transparent"
            style={{ left: `${12 + i * 11}%`, height: '60%' }}
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 2 + i * 0.3, delay: i * 0.2, ease: 'linear' }}
          />
        ))}
        {/* Central hub */}
        <div className="relative z-10 w-20 h-20 border border-accent-cyan/40 bg-black/80 flex items-center justify-center">
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: 'linear' }} className="absolute w-16 h-16 border border-accent-cyan/20 rotate-45" />
          <span className="font-mono text-[10px] text-accent-cyan">KAFKA</span>
        </div>
      </div>
    ),
  },
  NLP: {
    features: [
      'spaCy transformer NER with India-domain fine-tuning',
      'Multi-language detection + machine translation pipeline',
      'Domain classifier: 6 categories, >92% accuracy',
      'Entity resolution with canonical database + fuzzy matching',
    ],
    techStack: ['spaCy', 'Transformers', 'langdetect', 'cardiffnlp'],
    graphic: (
      <div className="relative w-full h-full flex items-center justify-center p-6">
        {/* Neural network visualization */}
        <svg width="100%" height="100%" viewBox="0 0 200 200" className="absolute inset-0">
          {/* Layer 1 */}
          {[40, 80, 120, 160].map((y, i) => (
            <g key={`l1-${i}`}>
              <motion.circle cx="30" cy={y} r="4" fill="none" stroke="#00E5FF" strokeWidth="1" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.2 }} />
              {/* Connections to layer 2 */}
              {[60, 100, 140].map((y2, j) => (
                <motion.line key={`c1-${i}-${j}`} x1="34" y1={y} x2="86" y2={y2} stroke="rgba(0,229,255,0.15)" strokeWidth="0.5" animate={{ opacity: [0.1, 0.4, 0.1] }} transition={{ repeat: Infinity, duration: 3, delay: (i + j) * 0.15 }} />
              ))}
            </g>
          ))}
          {/* Layer 2 */}
          {[60, 100, 140].map((y, i) => (
            <g key={`l2-${i}`}>
              <motion.circle cx="90" cy={y} r="5" fill="none" stroke="#00FF88" strokeWidth="1" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 + 0.5 }} />
              {[80, 120].map((y2, j) => (
                <motion.line key={`c2-${i}-${j}`} x1="95" y1={y} x2="146" y2={y2} stroke="rgba(0,255,136,0.15)" strokeWidth="0.5" animate={{ opacity: [0.1, 0.4, 0.1] }} transition={{ repeat: Infinity, duration: 3, delay: (i + j) * 0.2 }} />
              ))}
            </g>
          ))}
          {/* Layer 3 */}
          {[80, 120].map((y, i) => (
            <motion.circle key={`l3-${i}`} cx="150" cy={y} r="6" fill="none" stroke="#FF6B35" strokeWidth="1.5" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 2, delay: i * 0.4 + 1 }} />
          ))}
          {/* Output */}
          <motion.circle cx="180" cy="100" r="8" fill="none" stroke="#00E5FF" strokeWidth="2" animate={{ r: [8, 10, 8], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 2 }} />
        </svg>
      </div>
    ),
  },
  GRAPH: {
    features: [
      'Neo4j 5 Enterprise with APOC + Graph Data Science',
      'Temporal relationships preserving historical state',
      'Entity merge with canonical resolution database',
      'Full-text search + CYPHER query optimization',
    ],
    techStack: ['Neo4j', 'APOC', 'GDS', 'Cypher'],
    graphic: (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* Graph nodes */}
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 30, ease: 'linear' }} className="absolute w-[200px] h-[200px]">
          {[0, 60, 120, 180, 240, 300].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const x = 90 * Math.cos(rad);
            const y = 90 * Math.sin(rad);
            const colors = ['bg-accent-cyan', 'bg-accent-green', 'bg-accent-red', 'bg-accent-blue', 'bg-accent-orange', 'bg-accent-cyan'];
            return (
              <motion.div
                key={i}
                className={`absolute w-3 h-3 rounded-full ${colors[i]} shadow-[0_0_10px_currentColor]`}
                style={{ left: `calc(50% + ${x}px - 6px)`, top: `calc(50% + ${y}px - 6px)` }}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              />
            );
          })}
        </motion.div>
        {/* Central node */}
        <div className="relative z-10 w-12 h-12 border-2 border-accent-cyan bg-black flex items-center justify-center">
          <span className="font-mono text-[8px] text-accent-cyan">GOE</span>
        </div>
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <circle cx="50%" cy="50%" r="90" fill="none" stroke="rgba(0,229,255,0.1)" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="50%" cy="50%" r="45" fill="none" stroke="rgba(0,229,255,0.06)" strokeWidth="1" />
        </svg>
      </div>
    ),
  },
  QUERY: {
    features: [
      'Natural language → Query planner → Cypher generation',
      'LLM-powered answer synthesis (GPT-4 / Claude fallback)',
      'Source citation system with confidence scoring',
      'Redis query response caching for sub-second repeats',
    ],
    techStack: ['FastAPI', 'GPT-4/Claude', 'Redis', 'Cypher'],
    graphic: (
      <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 p-6">
        {/* Query flow */}
        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="w-full border border-accent-cyan/20 bg-black/80 p-3 font-mono text-[10px] text-accent-cyan">
          "What is India's trade relationship with BRICS nations?"
        </motion.div>
        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} className="text-accent-cyan text-lg">↓</motion.div>
        <div className="w-full border border-accent-green/20 bg-black/80 p-3 font-mono text-[10px] text-accent-green">
          MATCH (c:Country)-[r:TRADES_WITH]-&gt;(b:Country)...
        </div>
        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }} className="text-accent-green text-lg">↓</motion.div>
        <div className="w-full border border-white/10 bg-black/80 p-3 font-mono text-[10px] text-white/80">
          ✓ Cited answer with 12 sources, confidence: 0.94
        </div>
      </div>
    ),
  },
  ALERTS: {
    features: [
      'Custom rule engine with threshold-based triggers',
      'Email + Webhook delivery channels',
      'Alert history with full audit trail',
      'Anomaly detection on entity graph changes',
    ],
    techStack: ['Celery', 'SMTP', 'Webhooks', 'Redis'],
    graphic: (
      <div className="relative w-full h-full flex items-center justify-center gap-6 p-6">
        {[
          { label: 'CONFLICT SPIKE', color: 'border-accent-red/40 text-accent-red' },
          { label: 'POLICY CHANGE', color: 'border-accent-orange/40 text-accent-orange' },
          { label: 'ENTITY UPDATE', color: 'border-accent-cyan/40 text-accent-cyan' },
        ].map((alert, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.5 }}
            className={`flex-1 border ${alert.color} bg-black/80 p-4 flex flex-col items-center gap-2`}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-current"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
            />
            <span className="font-mono text-[8px] tracking-wider text-center">{alert.label}</span>
          </motion.div>
        ))}
      </div>
    ),
  },
};

export default function CapabilityModules() {
  const [activeTab, setActiveTab] = useState(TABS[0].id);

  return (
    <section id="platform" className="w-full bg-black py-24 relative">
      <div className="absolute inset-0 bg-grid-hud opacity-5 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left heading */}
          <div className="lg:w-1/3 flex flex-col pt-4">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-[1px] bg-accent-cyan/30" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-text-secondary">MODULES</span>
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-white leading-tight mb-6">
              Platform<br />
              <span className="text-accent-cyan text-glow">Capabilities</span>
            </h2>
            <p className="font-body text-text-secondary text-base leading-relaxed">
              Five modular processing stages convert raw planetary data into structured intelligence, cited answers, and real-time alerts.
            </p>
          </div>

          {/* Right content */}
          <div className="lg:w-2/3 flex flex-col">
            
            {/* Tabs */}
            <div className="flex flex-wrap gap-1 border-b border-white/[0.04] mb-6 pb-3">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-mono text-[10px] tracking-[0.15em] px-4 py-3 relative transition-all duration-300 cursor-none ${
                    activeTab === tab.id
                      ? 'text-accent-cyan bg-accent-cyan/5'
                      : 'text-text-secondary hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeModuleTab"
                      className="absolute bottom-[-13px] left-0 w-full h-[1px] bg-accent-cyan shadow-[0_0_8px_rgba(0,229,255,0.4)]"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="relative min-h-[400px] w-full bg-[#030609] border border-white/[0.04] flex flex-col md:flex-row overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col md:flex-row gap-6 w-full p-8 items-stretch"
                >
                  {/* Features */}
                  <div className="flex-1 flex flex-col gap-6">
                    <ul className="flex flex-col gap-4">
                      {TAB_CONTENT[activeTab].features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-accent-cyan mt-2 shrink-0" />
                          <span className="font-body text-text-primary text-sm leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Tech stack */}
                    <div className="mt-auto pt-4 border-t border-white/[0.04] flex flex-wrap gap-2">
                      {TAB_CONTENT[activeTab].techStack.map((tech, idx) => (
                        <span key={idx} className="font-mono text-[9px] tracking-widest text-text-dim border border-white/[0.06] px-2 py-1">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Graphic */}
                  <div className="flex-1 w-full h-[280px] md:h-auto bg-black border border-white/[0.04] relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-fine pointer-events-none" />
                    {TAB_CONTENT[activeTab].graphic}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
