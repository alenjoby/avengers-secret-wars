import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MarvelIntro } from './components/MarvelIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DoomsdayRecap } from './components/DoomsdayRecap';
import { MultiverseTimeline } from './components/MultiverseTimeline';
import { CharacterFateLedger } from './components/CharacterFateLedger';
import { DoomControlTree } from './components/DoomControlTree';
import { BattleworldShowcase } from './components/BattleworldShowcase';
import { ArtifactVault } from './components/ArtifactVault';
import { AssembleTeam } from './components/AssembleTeam';
import { StoryChronicle } from './components/StoryChronicle';
import { RealitySlider } from './components/RealitySlider';
import { EasterEggsSection } from './components/EasterEggsSection';
import { DedicationFooter } from './components/DedicationFooter';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0507] text-white">
      {showIntro && <MarvelIntro onFinish={() => setShowIntro(false)} />}
      <div className="fixed-grain" />
      <Navbar onNavigate={scrollTo} />
      <main>
        <HeroSection
          onStart={() => scrollTo('doomsday')}
          onReplayIntro={() => setShowIntro(true)}
        />
        <DoomsdayRecap />
        <MultiverseTimeline />
        <CharacterFateLedger />
        <DoomControlTree />
        <BattleworldShowcase />
        <ArtifactVault />
        <AssembleTeam />
        <StoryChronicle
          onJumpToFate={(charId) => scrollTo(charId ? `fate-${charId}` : 'fate-ledger')}
        />
        <RealitySlider />
        <EasterEggsSection />
      </main>
      <DedicationFooter />
    </div>
  );
}

export default App;
