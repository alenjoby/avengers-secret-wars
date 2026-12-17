import { useState } from 'react';
import { BATTLEWORLD_REGIONS } from '../data/secretWarsData';

export function BattleworldShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BATTLEWORLD_REGIONS[activeIndex];

  return (
    <section id="battleworld" className="py-20 sm:py-28 md:py-36 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#D4AF37] mb-3">
              Part 04 · The Patchwork Planet
            </div>
            <h2 className="font-poster text-[clamp(3rem,7vw,5.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              Domains of Battleworld
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {BATTLEWORLD_REGIONS.map((region, idx) => (
              <button
                key={region.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2.5 text-xs uppercase tracking-[0.16em] font-bold border transition-colors cursor-pointer min-h-[44px] ${
                  idx === activeIndex
                    ? 'bg-[#E62429] border-[#E62429] text-white'
                    : 'bg-transparent border-white/15 text-white/65 hover:border-white/40'
                }`}
              >
                0{idx + 1} · {region.name.split(' ')[1] ?? region.name}
              </button>
            ))}
          </div>
        </div>

        {/* 2.39:1 Widescreen Cinema Showcase */}
        <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full overflow-hidden border border-white/15 reveal-up">
          <img
            src={current.image}
            alt={current.name}
            className="w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/45 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] font-bold text-[#D4AF37] mb-2">
                Ruler · {current.ruler}
              </div>
              <h3 className="font-poster text-4xl sm:text-6xl leading-none text-white">
                {current.name}
              </h3>
            </div>
            <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
              {current.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
