import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function RealitySlider() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <section className="py-20 sm:py-28 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-2">
              Interactive Multiverse Reset
            </div>
            <h2 className="font-poster text-[clamp(2.8rem,6.5vw,5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              Battleworld to Sacred Dawn
            </h2>
          </div>
          <p className="text-sm text-white/65 max-w-md">
            Drag the divider left or right to wipe away Doom’s fractured Battleworld and reveal the
            reborn Prime Earth.
          </p>
        </div>

        <div
          ref={containerRef}
          onMouseMove={(e) => {
            if (e.buttons === 1) updateFromClientX(e.clientX);
          }}
          onClick={(e) => updateFromClientX(e.clientX)}
          onTouchMove={(e) => {
            if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
          }}
          className="relative h-64 sm:h-96 md:h-[480px] border border-white/15 select-none cursor-ew-resize overflow-hidden touch-pan-y reveal-up"
        >
          <img
            src="/avengers-secret-wars/images/sacred-dawn.jpg"
            alt="The Reborn Prime Earth"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <span className="absolute top-4 right-4 px-3 py-1 bg-[#060608]/85 border border-[#D4AF37]/50 text-[11px] uppercase tracking-[0.18em] font-bold text-[#D4AF37]">
            After · Sacred Dawn
          </span>

          <div
            className="absolute inset-0 overflow-hidden pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src="/avengers-secret-wars/images/doomstadt-war.jpg"
              alt="Battleworld Under Doom"
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 px-3 py-1 bg-[#E62429] text-[11px] uppercase tracking-[0.18em] font-bold text-white">
              Before · Battleworld
            </span>
          </div>

          <div
            className="absolute top-0 bottom-0 w-px bg-white pointer-events-none"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#E62429] border border-white flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
