import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  onStart: () => void;
}

export function HeroSection({ onStart }: HeroSectionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleWrapperRef = useRef<HTMLDivElement>(null);
  const frontTitleRef = useRef<HTMLHeadingElement>(null);
  const backTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 48,
        opacity: 0,
        duration: 1.1,
        stagger: 0.14,
        ease: 'power4.out',
      });
    }, heroRef);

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
      xFront(dx * 22);
      yFront(dy * 14);
      xBack(dx * -12);
      yBack(dy * -8);
    };

    const onLeave = () => {
      gsap.to([front, back], {
        x: 0,
        y: 0,
        duration: 1.1,
        ease: 'elastic.out(1, 0.35)',
      });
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
      className="relative min-h-[100dvh] flex items-end pb-16 md:pb-24 pt-32 overflow-hidden bg-[#050507]"
    >
      {/* Background Cinematic Artwork */}
      <div className="absolute inset-0 z-0">
        <img
          src="/avengers-secret-wars/images/hero-battleworld.jpg"
          alt="God Emperor Doom overlooking Battleworld"
          className="w-full h-full object-cover object-center opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-[#050507]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/90 via-[#050507]/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 md:px-10">
        {/* Eyebrow Pill */}
        <div className="hero-reveal mb-6">
          <span className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 bg-white/6 border border-white/15 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E5B94C]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E23636]" />
            A Marvel Fan Chronicle · Continuing From Avengers: Doomsday
          </span>
        </div>

        {/* Magnetic Dual-Layer Title */}
        <div ref={titleWrapperRef} className="hero-reveal relative mb-8 select-none">
          <h1
            ref={backTitleRef}
            aria-hidden="true"
            className="font-display font-extrabold text-[clamp(3.2rem,9.5vw,8.2rem)] leading-[0.88] uppercase text-[#E23636]/25 pointer-events-none select-none"
          >
            AVENGERS:
            <br />
            SECRET WARS
          </h1>
          <h1
            ref={frontTitleRef}
            className="font-display font-extrabold text-[clamp(3.2rem,9.5vw,8.2rem)] leading-[0.88] uppercase text-[#F5F2EB] absolute inset-0"
          >
            <span className="text-[#E23636]">AVENGERS:</span>
            <br />
            SECRET WARS
          </h1>
        </div>

        {/* Clear Guide & Button-in-Button CTA */}
        <div className="hero-reveal flex flex-col md:flex-row md:items-end justify-between gap-8">
          <p className="font-editorial italic text-xl md:text-2xl text-[#F5F2EB]/85 max-w-2xl leading-relaxed">
            Scroll down to follow the complete journey: what happened in{' '}
            <span className="text-[#F5F2EB] not-italic font-semibold">Avengers: Doomsday</span>,
            who God Emperor Doom controls across Battleworld, and the full 5-chapter story of how
            the Avengers fight back.
          </p>

          <button
            onClick={onStart}
            className="group self-start md:self-auto inline-flex items-center gap-4 rounded-full bg-[#E23636] hover:bg-[#cc2929] pl-6 pr-2 py-2 text-sm font-semibold text-[#F5F2EB] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] cursor-pointer shadow-[0_12px_40px_rgba(226,54,54,0.35)]"
          >
            <span>Start the Journey</span>
            <span className="w-9 h-9 rounded-full bg-black/25 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              <ArrowDownRight className="w-4 h-4 stroke-[1.75]" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
