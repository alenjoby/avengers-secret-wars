import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Play } from 'lucide-react';
import { MarvelLogo } from './MarvelLogo';

interface HeroSectionProps {
  onStart: () => void;
  onReplayIntro: () => void;
}

export function HeroSection({ onStart, onReplayIntro }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-end pb-14 sm:pb-20 pt-24 overflow-hidden bg-[#060608]"
    >
      {/* Full-Bleed Cinema Frame */}
      <div className="absolute inset-0 z-0">
        <img
          src="/avengers-secret-wars/images/hero-battleworld.jpg"
          alt="God Emperor Doom overlooking Battleworld"
          className="w-full h-full object-cover object-center opacity-50 scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/55 to-[#060608]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/45 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8">
        <div className="hero-reveal mb-5">
          <MarvelLogo size="sm" showStudios />
        </div>

        {/* Giant Condensed Cinema Poster Typography */}
        <h1 className="hero-reveal font-poster leading-[0.84] uppercase text-[#F4F1EA] mb-6 sm:mb-8">
          <span className="block text-[clamp(3rem,10vw,6.8rem)] text-[#E62429]">
            AVENGERS:
          </span>
          <span className="block text-[clamp(4rem,13vw,9.5rem)]">
            SECRET WARS
          </span>
        </h1>

        {/* Clean Editorial Footer Strip */}
        <div className="hero-reveal pt-6 border-t border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <p className="font-editorial italic text-xl sm:text-2xl text-[#F4F1EA]/85 max-w-2xl leading-snug">
            The direct sequel to <span className="not-italic text-white font-semibold">Avengers: Doomsday</span>.
            Explore Battleworld, every hero’s fate under Doom, and the complete 5-chapter story.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2.5 px-5 py-3 border border-white/25 hover:border-white text-xs uppercase tracking-[0.2em] font-semibold text-white transition-colors cursor-pointer min-h-[44px]"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Replay Intro
            </button>

            <button
              onClick={onStart}
              className="inline-flex items-center gap-3 px-7 py-3 bg-[#E62429] hover:bg-[#c91c21] text-xs uppercase tracking-[0.2em] font-bold text-white transition-colors cursor-pointer min-h-[44px]"
            >
              Begin Reading
              <ArrowDownRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
