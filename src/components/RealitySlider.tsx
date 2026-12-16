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
    <section className="py-20 md:py-32 bg-[#0A0507]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-10 reveal-up">
          <span className="inline-block rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
            Interactive Multiverse Reset
          </span>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.6rem)] leading-[1.02] text-white mb-3">
            Drag to Reset the Multiverse
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            Slide left or right to compare God Emperor Doom’s fractured{' '}
            <strong className="text-white">Battleworld</strong> against the unified{' '}
            <strong className="text-[#F0B90B]">Sacred Dawn</strong> at the end of{' '}
            <em>Secret Wars</em>.
          </p>
        </div>

        <div className="bezel-outer reveal-up">
          <div className="bezel-inner overflow-hidden">
            <div
              ref={containerRef}
              onMouseMove={(e) => {
                if (e.buttons === 1) updateFromClientX(e.clientX);
              }}
              onClick={(e) => updateFromClientX(e.clientX)}
              onTouchMove={(e) => {
                if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
              }}
              className="relative h-64 sm:h-80 md:h-[460px] select-none cursor-ew-resize overflow-hidden touch-pan-y"
            >
              {/* After Image: The Sacred Dawn */}
              <img
                src="/avengers-secret-wars/images/sacred-dawn.jpg"
                alt="The Reborn Prime Earth"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <span className="absolute top-4 right-4 rounded-full px-3 py-1 bg-black/70 border border-[#F0B90B]/50 text-[11px] font-semibold text-[#F0B90B]">
                AFTER · THE SACRED DAWN
              </span>

              {/* Before Image: Battleworld War (Clipped) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src="/avengers-secret-wars/images/doomstadt-war.jpg"
                  alt="Battleworld Under Doom"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full px-3 py-1 bg-[#ED1D24] text-[11px] font-bold text-white">
                  BEFORE · BATTLEWORLD
                </span>
              </div>

              {/* Divider Line & Handle */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_20px_rgba(255,255,255,0.8)] pointer-events-none"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#ED1D24] border-2 border-white flex items-center justify-center shadow-[0_8px_25px_rgba(0,0,0,0.6)]">
                  <MoveHorizontal className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
