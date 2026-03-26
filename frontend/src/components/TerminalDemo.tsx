import { useState, useEffect } from 'react';

const SCRIPT = [
  { text: '> QUERY: "What is India\'s current trade relationship with BRICS nations?"', speed: 30, delay: 600 },
  { text: '> PLANNING... classifying query type: RELATIONSHIP_ANALYSIS', speed: 15, delay: 400 },
  { text: '> EXTRACTING ENTITIES: [India, BRICS, trade]', speed: 25, delay: 300 },
  { text: '> GENERATING CYPHER:', speed: 40, delay: 200 },
  { text: '  MATCH (c:Country {name:"India"})-[r:TRADES_WITH]->(b:Country)', speed: 15, delay: 100 },
  { text: '  WHERE b.name IN ["China","Russia","Brazil","South Africa","UAE"]', speed: 15, delay: 100 },
  { text: '  RETURN c, r, b ORDER BY r.volume DESC', speed: 15, delay: 400 },
  { text: '> EXECUTING... ████████████████████ 100%', speed: 8, delay: 600 },
  { text: '> GRAPH RESULTS: 847 nodes, 2,341 relationships traversed', speed: 25, delay: 300 },
  { text: '> SYNTHESIZING ANSWER via LLM (GPT-4)...', speed: 30, delay: 800 },
  { text: '> ✓ ANSWER READY | CONFIDENCE: 0.94 | SOURCES: 12', speed: 20, delay: 400 },
  { text: '> India maintains active bilateral trade with all BRICS+ members.', speed: 20, delay: 200 },
  { text: '  Top partner: China ($118.4B), followed by UAE ($84.5B), Russia ($65.7B).', speed: 15, delay: 200 },
  { text: '  [Source: World Bank API, RBI DBIE, IMF Direction of Trade]', speed: 20, delay: 400 },
  { text: '> QUERY_ID: GOE-2026-18847 // P95 LATENCY: 3.2s', speed: 15, delay: 500 },
];

export default function TerminalDemo() {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const playScript = async () => {
      for (let i = 0; i < SCRIPT.length; i++) {
        if (isCancelled) return;
        const { text, speed, delay } = SCRIPT[i];
        
        await new Promise(r => setTimeout(r, delay));
        if (isCancelled) return;
        
        for (let j = 0; j < text.length; j++) {
          if (isCancelled) return;
          setCurrentLine(text.substring(0, j + 1));
          await new Promise(r => setTimeout(r, speed));
        }
        
        if (isCancelled) return;
        setLines(prev => [...prev, text]);
        setCurrentLine('');
      }

      if (!isCancelled) {
        timeout = setTimeout(() => {
          if (!isCancelled) {
            setLines([]);
            setCurrentLine('');
            setLineIndex(prev => prev + 1);
          }
        }, 4000);
      }
    };

    playScript();

    return () => {
      isCancelled = true;
      clearTimeout(timeout);
    };
  }, [lineIndex]);

  return (
    <section id="terminal" className="w-full bg-black py-24 pb-32 flex flex-col items-center justify-center px-6 relative">
      <div className="absolute inset-0 bg-grid-hud opacity-5 pointer-events-none" />
      
      <div className="max-w-[1400px] mx-auto w-full mb-12 relative z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-8 h-[1px] bg-accent-cyan/30" />
          <span className="font-mono text-[11px] tracking-[0.3em] text-text-secondary">LIVE DEMO</span>
        </div>
        <h2 className="font-display font-bold text-4xl lg:text-5xl text-white mb-2">
          Query <span className="text-accent-cyan text-glow">Intelligence</span>
        </h2>
        <p className="font-body text-text-secondary text-base max-w-lg">
          Natural language questions → Knowledge graph traversal → LLM-synthesized answers with source citations.
        </p>
      </div>

      <div className="w-full max-w-4xl bg-[#020508] overflow-hidden border border-white/[0.06] relative z-10 cursor-none group">
        
        {/* Chrome bar */}
        <div className="h-10 bg-[#060A0F] border-b border-white/[0.06] flex items-center px-4 justify-between select-none">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-accent-red/60 hover:bg-accent-red transition-colors" />
            <div className="w-3 h-3 rounded-full bg-accent-orange/60 hover:bg-accent-orange transition-colors" />
            <div className="w-3 h-3 rounded-full bg-accent-green/60 hover:bg-accent-green transition-colors" />
          </div>
          <div className="font-mono text-[10px] text-text-dim tracking-[0.2em] text-center flex-1 pr-6">
            AARAMBH_QUERY v1.0 // SECURE SESSION
          </div>
        </div>
        
        {/* Terminal body */}
        <div className="p-6 md:p-8 font-mono text-sm text-accent-green min-h-[350px] flex flex-col gap-2 relative z-10">
          {lines.map((line, i) => (
            <div 
              key={i} 
              className={
                line.startsWith('> ✓') ? 'text-accent-cyan font-bold' :
                line.startsWith('  [Source') ? 'text-text-dim text-xs' :
                line.startsWith('  ') ? 'text-accent-green/70' :
                line.includes('QUERY:') ? 'text-white' :
                line.includes('ERROR') ? 'text-accent-red' :
                ''
              }
            >
              {line}
            </div>
          ))}
          
          <div>
            {currentLine}
            <span className="inline-block w-2 h-4 bg-accent-green ml-1 animate-pulse align-middle" />
          </div>
        </div>
        
        {/* Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none scanline-overlay opacity-50 z-20" />
        
        {/* Hover glow */}
        <div className="absolute inset-0 border border-accent-green opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none z-30 shadow-[inset_0_0_30px_rgba(0,255,136,0.1)]" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </section>
  );
}
