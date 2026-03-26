import { useInView } from 'react-intersection-observer';
import { useCountUp } from '../hooks/useCountUp';

const CounterItem = ({ 
  endValue, 
  duration = 2500, 
  label, 
  prefix = '', 
  suffix = '', 
  decimals = 0,
  inView,
  subLabel
}: { 
  endValue: number;
  duration?: number;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  inView: boolean;
  subLabel?: string;
}) => {
  const rawCount = useCountUp(endValue, duration, inView);
  
  const displayValue = decimals > 0 
    ? (rawCount / Math.pow(10, decimals)).toFixed(decimals)
    : rawCount.toLocaleString();

  return (
    <div className="flex flex-col items-center justify-center py-12 px-6 text-center relative w-full group">
      <div className="font-display font-bold text-5xl md:text-7xl text-white mb-3 tracking-tight">
        {prefix}
        <span className="text-accent-cyan text-glow">{displayValue}</span>
        {suffix}
      </div>
      <div className="font-mono text-[10px] tracking-[0.25em] text-text-secondary uppercase mb-1">
        {label}
      </div>
      {subLabel && (
        <div className="font-mono text-[9px] tracking-widest text-text-dim">
          {subLabel}
        </div>
      )}
      {/* Bottom accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[1px] bg-white/[0.06] group-hover:bg-accent-cyan/40 group-hover:w-16 transition-all duration-500" />
    </div>
  );
};

export default function StatsCounter() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section ref={ref} className="w-full bg-black py-16 relative z-10">
      <div className="absolute inset-0 bg-glow-radial pointer-events-none opacity-50" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.04]">
          <CounterItem endValue={50} suffix="+" label="Data Sources" subLabel="LIVE & INGESTING" inView={inView} />
          <CounterItem endValue={6} label="Intelligence Domains" subLabel="FULL COVERAGE" inView={inView} />
          <CounterItem endValue={195} label="Nations Indexed" subLabel="GLOBAL REACH" inView={inView} />
          <CounterItem endValue={24} suffix="/7" label="Monitoring" subLabel="ALWAYS ON" inView={inView} />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent" />
    </section>
  );
}
