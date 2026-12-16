import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ShieldAlert, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onExplore: (id: string) => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 42,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power4.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-end pb-16 md:pb-24 pt-28 overflow-hidden bg-[#070709]"
    >
      {/* Background Bespoke Battleworld Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          src="/avengers-secret-wars/images/hero-battleworld.jpg"
          alt="God Emperor Doom on the Yggdrasil Throne overlooking Battleworld"
          className="w-full h-full object-cover object-center opacity-60 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709]/95 via-[#070709]/50 to-transparent" />
        <div className="absolute inset-0 film-grain pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 w-full">
        <div className="flex flex-wrap items-center gap-3 mb-6 hero-stagger">
          <span className="pill-angled-neg inline-flex items-center gap-2 px-3.5 py-1 bg-[#E23636] text-[#F2EFE9] font-mono-tech text-xs tracking-[0.2em] font-bold">
            <ShieldAlert className="w-3.5 h-3.5" />
            SEQUEL TO AVENGERS: DOOMSDAY
          </span>
          <span className="pill-angled-pos inline-flex items-center gap-2 px-3.5 py-1 bg-[#111115]/90 hairline-emerald text-[#32C46D] font-mono-tech text-xs tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            GOD EMPEROR DOOM REIGNS
          </span>
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D4AF37]/90">
            REALITY STATUS // FRACTURED
          </span>
        </div>

        <h1 className="hero-stagger font-display leading-[0.86] tracking-tight text-[#F2EFE9] uppercase mb-6">
          <span className="block text-[clamp(2.8rem,7vw,5.5rem)] text-[#E23636]">
            AVENGERS:
          </span>
          <span className="block text-[clamp(4.4rem,13vw,11.5rem)]">
            SECRET WARS
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end hero-stagger">
          <div className="lg:col-span-7">
            <p className="font-editorial italic text-xl md:text-3xl text-[#F2EFE9]/90 leading-snug max-w-2xl">
              “The multiverse is dead. Loki’s heart is cold. Thor fell to a familiar face.
              Now, one stolen Stark Life-Raft crashes onto Battleworld—and the final war for
              existence begins.”
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <button
              onClick={() => onExplore('doom-tree')}
              className="group inline-flex items-center gap-3 px-6 py-3.5 bg-[#111115] hover:bg-[#1a1a22] hairline-emerald text-[#32C46D] font-mono-tech text-xs tracking-[0.18em] transition-all cursor-pointer"
            >
              INSPECT DOOM TREE
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => onExplore('chronicle')}
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#E23636] hover:bg-[#c82828] text-[#F2EFE9] font-mono-tech text-xs tracking-[0.18em] font-bold transition-all cursor-pointer"
            >
              ENTER THE 5-ACT CHRONICLE
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
