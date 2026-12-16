import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DoomsdayRecap } from './components/DoomsdayRecap';
import { DoomControlTree } from './components/DoomControlTree';
import { ResistanceMatrix } from './components/ResistanceMatrix';
import { BattleworldAtlas } from './components/BattleworldAtlas';
import { ChronicleActs } from './components/ChronicleActs';
import { PostCreditsSection } from './components/PostCreditsSection';
import { DedicationFooter } from './components/DedicationFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F2EFE9]">
      <Navbar onNavigate={scrollToSection} />
      <main>
        <HeroSection onExplore={scrollToSection} />
        <DoomsdayRecap />
        <DoomControlTree />
        <ResistanceMatrix />
        <BattleworldAtlas />
        <ChronicleActs />
        <PostCreditsSection />
      </main>
      <DedicationFooter />
    </div>
  );
}

export default App;
