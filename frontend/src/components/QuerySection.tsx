import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SCRIPT = [
  { text: '> INITIALIZING QUERY INTELLIGENCE ENGINE...', speed: 20, delay: 500, type: 'system' },
  { text: '> goe query "What is India\'s trade relationship with BRICS nations?"', speed: 25, delay: 400, type: 'user' },
  { text: '', speed: 0, delay: 200, type: 'system' },
  { text: '[NLP] Parsing intent... type=RELATIONSHIP_ANALYSIS entities=[India, BRICS, trade]', speed: 10, delay: 200, type: 'process' },
  { text: '[GRAPH] Generating Cypher projection...', speed: 20, delay: 150, type: 'process' },
  { text: '   MATCH (c:Country {name:"India"})-[r:TRADES_WITH]->(b:Country)', speed: 10, delay: 50, type: 'code' },
  { text: '   WHERE b.name IN ["China","Russia","Brazil","South Africa","UAE"]', speed: 10, delay: 50, type: 'code' },
  { text: '   RETURN c, r, b ORDER BY r.volume DESC', speed: 10, delay: 200, type: 'code' },
  { text: '', speed: 0, delay: 100, type: 'system' },
  { text: '[EXECUTE] Traversing 2.4 million nodes... ████████████████████ 100%', speed: 5, delay: 400, type: 'success' },
  { text: '[SYNTHESIS] Routing subgraph to Gemini via OSDK...', speed: 20, delay: 300, type: 'process' },
  { text: '', speed: 0, delay: 200, type: 'system' },
  { text: '╔════════════════════════════════════════════════════════════════════════╗', speed: 5, delay: 50, type: 'result' },
  { text: '║ INTELLIGENCE BRIEF: BRICS TRADE DYNAMICS                               ║', speed: 5, delay: 50, type: 'result' },
  { text: '╠════════════════════════════════════════════════════════════════════════╣', speed: 5, delay: 50, type: 'result' },
  { text: '║ India maintains active bilateral trade with all BRICS+ members.        ║', speed: 5, delay: 50, type: 'result' },
  { text: '║ Top partners by volume:                                                ║', speed: 5, delay: 50, type: 'result' },
  { text: '║ 1. China: $118.4B (Tech, Manufacturing)                                ║', speed: 5, delay: 50, type: 'result' },
  { text: '║ 2. UAE:   $84.5B  (Energy, Commodities)                                ║', speed: 5, delay: 50, type: 'result' },
  { text: '║ 3. Russia:$65.7B  (Energy, Defense Components)                         ║', speed: 5, delay: 50, type: 'result' },
  { text: '╚════════════════════════════════════════════════════════════════════════╝', speed: 5, delay: 50, type: 'result' },
  { text: '', speed: 0, delay: 100, type: 'system' },
  { text: 'SOURCES: World Bank API, RBI DBIE, IMF Direction of Trade', speed: 10, delay: 100, type: 'meta' },
  { text: 'CONFIDENCE: 0.94 | LATENCY: 3.2s | ID: GOE-2026-18847', speed: 10, delay: 300, type: 'meta' },
  { text: '> AWAITING NEXT DIRECTIVE...', speed: 20, delay: 500, type: 'system' },
];

export default function QuerySection() {
  const ref = useRef<HTMLElement>(null);
  const [lines, setLines] = useState<{ text: string; type: string }[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [currentType, setCurrentType] = useState('system');
  const [lineIndex, setLineIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo('.query-terminal-container',
      { opacity: 0, scale: 0.9, rotateX: 10 },
      {
        opacity: 1, scale: 1, rotateX: 0, duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 50%',
          onEnter: () => setIsVisible(true),
          toggleActions: 'play none none reverse',
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let isCancelled = false;
    let timeout: ReturnType<typeof setTimeout>;

    const play = async () => {
      for (let i = 0; i < SCRIPT.length; i++) {
        if (isCancelled) return;
        const { text, speed, delay, type } = SCRIPT[i];
        setCurrentType(type);
        
        await new Promise(r => setTimeout(r, delay));
        if (isCancelled) return;
        
        if (text === '') {
          setLines(prev => [...prev, { text: '', type }]);
          continue;
        }

        for (let j = 0; j < text.length; j++) {
          if (isCancelled) return;
          setCurrentLine(text.substring(0, j + 1));
          await new Promise(r => setTimeout(r, speed));
        }
        if (isCancelled) return;
        setLines(prev => [...prev, { text, type }]);
        setCurrentLine('');
      }

      if (!isCancelled) {
        timeout = setTimeout(() => {
          if (!isCancelled) {
            setLines([]);
            setCurrentLine('');
            setLineIndex(prev => prev + 1);
          }
        }, 8000);
      }
    };
    play();
    return () => { isCancelled = true; clearTimeout(timeout); };
  }, [lineIndex, isVisible]);

  // Auto-scroll to bottom as new text streams in
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, currentLine]);

  return (
    <section ref={ref} id="terminal" className="section-full relative bg-void flex items-center justify-center py-20 lg:py-0">
      {/* Background Matrix/Grid effect */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] pointer-events-none z-10" />

      {/* Massive Full-Screen Terminal */}
      <div className="query-terminal-container relative z-20 w-full max-w-[1400px] h-[85vh] px-4 lg:px-10 flex flex-col" style={{ perspective: '1000px' }}>
        
        {/* Top Floating Header */}
        <div className="text-center mb-8">
          <h2 className="text-massive text-[clamp(40px,8vw,120px)] text-white leading-none text-glow">
            Ask anything.
          </h2>
          <div className="font-mono text-[11px] tracking-[0.4em] text-accent-cyan/80 uppercase mt-4">
            AARAMBH QUERY INTELLIGENCE SYSTEM
          </div>
        </div>

        {/* The Terminal Window */}
        <div className="flex-1 bg-[#020508]/80 backdrop-blur-xl border border-accent-cyan/20 shadow-[0_0_100px_rgba(0,229,255,0.05)] rounded-md overflow-hidden flex flex-col relative">
          
          {/* Terminal Chrome Bar */}
          <div className="h-10 bg-[#060A0F] border-b border-white/[0.05] flex items-center justify-between px-6 select-none relative z-20">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-accent-red/60 shadow-[0_0_8px_rgba(255,45,85,0.4)]" />
              <div className="w-3 h-3 rounded-full bg-accent-orange/60 shadow-[0_0_8px_rgba(255,107,53,0.4)]" />
              <div className="w-3 h-3 rounded-full bg-accent-green/60 shadow-[0_0_8px_rgba(0,255,136,0.4)]" />
            </div>
            <span className="font-mono text-[10px] text-white/30 tracking-[0.2em] font-bold">AARAMBH_CLI_v2.0 :: AUTH_VALID</span>
            <div className="flex gap-4 font-mono text-[9px] text-white/20">
              <span>LAT: 28.6139° N</span>
              <span>LNG: 77.2090° E</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div ref={scrollRef} className="flex-1 p-6 md:p-10 font-mono text-[13px] md:text-[15px] leading-[1.6] overflow-y-auto scrollbar-hide relative z-20">
            <div className="flex flex-col gap-1 w-full max-w-4xl mx-auto">
              {lines.map((line, i) => (
                <div key={i} className={`
                  ${line.type === 'system' ? 'text-white/40' : ''}
                  ${line.type === 'user' ? 'text-white font-bold' : ''}
                  ${line.type === 'process' ? 'text-accent-cyan/70' : ''}
                  ${line.type === 'code' ? 'text-accent-blue/80' : ''}
                  ${line.type === 'success' ? 'text-accent-green' : ''}
                  ${line.type === 'result' ? 'text-accent-cyan text-glow' : ''}
                  ${line.type === 'meta' ? 'text-white/20 text-[11px]' : ''}
                  ${line.text === '' ? 'h-3' : ''}
                `}>
                  {line.text}
                </div>
              ))}
              <div className={`
                  ${currentType === 'system' ? 'text-white/40' : ''}
                  ${currentType === 'user' ? 'text-white font-bold' : ''}
                  ${currentType === 'process' ? 'text-accent-cyan/70' : ''}
                  ${currentType === 'code' ? 'text-accent-blue/80' : ''}
                  ${currentType === 'success' ? 'text-accent-green' : ''}
                  ${currentType === 'result' ? 'text-accent-cyan text-glow' : ''}
                  ${currentType === 'meta' ? 'text-white/20 text-[11px]' : ''}
              `}>
                {currentLine}
                <span className="inline-block w-2.5 h-4 bg-accent-cyan/80 ml-1 align-middle shadow-[0_0_8px_rgba(0,229,255,0.8)]" style={{ animation: 'blink 1s ease infinite' }} />
              </div>
            </div>
          </div>

          {/* High-tech overlays */}
          <div className="absolute inset-0 scanline-overlay z-30 pointer-events-none opacity-50" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[rgba(0,229,255,0.03)] to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </section>
  );
}
