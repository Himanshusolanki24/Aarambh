import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

import ScrollProgress from './components/ScrollProgress';
import SectionIndicator from './components/SectionIndicator';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatementSection from './components/StatementSection';
import VideoSection from './components/VideoSection';
import PipelineSection from './components/PipelineSection';
import GraphSection from './components/GraphSection';
import WhiteStatement from './components/WhiteStatement';
import QuerySection from './components/QuerySection';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.7,
      touchMultiplier: 1.5,
    });

    // Synchronize Lenis with GSAP's native ticker for buttery smooth ScrollTriggers
    lenis.on('scroll', ScrollTrigger.update);

    function update(time: number) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    // Smooth fade-in
    document.body.style.opacity = '0';
    const timer = setTimeout(() => {
      document.body.style.transition = 'opacity 0.8s ease';
      document.body.style.opacity = '1';
    }, 100);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <ScrollProgress />
      <SectionIndicator />
      <Navbar />

      <main>
        {/* Section 01: Full-screen hero with Source Board panel */}
        <HeroSection />
        
        {/* Section 02: Bold statement — "Your data is the weapons system" */}
        <StatementSection />
        
        {/* Section 02.5: Platform Video Demonstration */}
        <VideoSection />
        
        {/* Section 03: Tactical pipeline with dual side panels */}
        <PipelineSection />
        
        {/* Section 04: Knowledge graph showcase with entity registry */}
        <GraphSection />
        
        {/* Section 05: White inversion — data sources */}
        <WhiteStatement />
        
        {/* Section 06: Query intelligence terminal demo */}
        <QuerySection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
