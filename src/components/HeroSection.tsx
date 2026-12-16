import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, Play } from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
  onReplayIntro: () => void;
}

export function HeroSection({ onStart, onReplayIntro }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleWrapperRef = useRef<HTMLDivElement>(null);
  const frontTitleRef = useRef<HTMLHeadingElement>(null);
  const backTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 40,
        opacity: 0,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power4.out',
      });
    }, heroRef);

    // Only attach pointer magnetic effect on non-touch fine pointers
    if (window.matchMedia('(pointer: coarse)').matches) {
      return () => ctx.revert();
    }

    const wrapper = titleWrapperRef.current;
    const front = frontTitleRef.current;
    const back = backTitleRef.current;
    if (!wrapper || !front || !back) return () => ctx.revert();

    const xFront = gsap.quickTo(front, 'x', { duration: 0.65, ease: 'power3.out' });
    const yFront = gsap.quickTo(front, 'y', { duration: 0.65, ease: 'power3.out' });
    const xBack = gsap.quickTo(back, 'x', { duration: 0.9, ease: 'power3.out' });
    const yBack = gsap.quickTo(back, 'y', { duration: 0.9, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      xFront(dx * 20);
      yFront(dy * 12);
      xBack(dx * -10);
      yBack(dy * -6);
    };

    const onLeave = () => {
      gsap.to([front, back], { x: 0, y: 0, duration: 1.0, ease: 'elastic.out(1, 0.35)' });
    };

    wrapper.addEventListener('mousemove', onMove);
    wrapper.addEventListener('mouseleave', onLeave);

    return () => {
      ctx.revert();
      wrapper.removeEventListener('mousemove', onMove);
      wrapper.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-end pb-14 sm:pb-20 md:pb-24 pt-28 overflow-hidden bg-[#0A0507]"
    >
      {/* Background Cinematic Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          src="/avengers-secret-wars/images/hero-battleworld.jpg"
          alt="God Emperor Doom overlooking Battleworld"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0507] via-[#0A0507]/65 to-[#3D0408]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0507]/95 via-[#0A0507]/45 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Authentic Marvel Studios Lockup */}
        <div className="hero-reveal flex flex-wrap items-center gap-3 mb-5">
          <span className="marvel-box px-3.5 py-1 text-xs sm:text-sm rounded-sm">
            MARVEL
          </span>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-bold text-[#F0B90B]">
            STUDIOS · FAN CHRONICLE
          </span>
        </div>

        {/* Magnetic Dual-Layer Title (Mobile-safe clamp) */}
        <div ref={titleWrapperRef} className="hero-reveal relative mb-6 sm:mb-8 select-none">
          <h1
            ref={backTitleRef}
            aria-hidden="true"
            className="font-display font-extrabold text-[clamp(2.5rem,11vw,7.8rem)] leading-[0.88] uppercase text-[#ED1D24]/30 pointer-events-none"
          >
            AVENGERS:
            <br />
            SECRET WARS
          </h1>
          <h1
            ref={frontTitleRef}
            className="font-display font-extrabold text-[clamp(2.5rem,11vw,7.8rem)] leading-[0.88] uppercase text-white absolute inset-0"
          >
            <span className="text-[#ED1D24]">AVENGERS:</span>
            <br />
            SECRET WARS
          </h1>
        </div>

        {/* Subtitle & CTAs */}
        <div className="hero-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-7">
          <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-white/85 max-w-2xl leading-relaxed">
            Continuing straight from{' '}
            <span className="text-white not-italic font-semibold">Avengers: Doomsday</span>. Explore
            Doom’s Control Tree, read the complete 5-chapter story, and reset the multiverse.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-all cursor-pointer min-h-[44px]"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Replay Marvel Intro
            </button>

            <button
              onClick={onStart}
              className="group inline-flex items-center gap-3 rounded-full bg-[#ED1D24] hover:bg-[#d1171d] pl-6 pr-2 py-2 text-sm font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] cursor-pointer shadow-[0_12px_40px_rgba(237,29,36,0.4)] min-h-[44px]"
            >
              <span>Start the Journey</span>
              <span className="w-9 h-9 rounded-full bg-black/25 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowDownRight className="w-4 h-4 stroke-[2]" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
