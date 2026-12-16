import { BATTLEWORLD_REGIONS } from '../data/secretWarsData';
import { Compass } from 'lucide-react';

export function BattleworldShowcase() {
  return (
    <section id="battleworld" className="py-24 md:py-36 bg-[#07070A]">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        <div className="max-w-3xl mb-14 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#E5B94C]/12 border border-[#E5B94C]/30 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E5B94C] mb-4">
            <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
            Part 04 · The Patchwork Planet
          </span>
          <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] text-[#F5F2EB] mb-4">
            Key Locations of Battleworld
          </h2>
          <p className="text-base md:text-lg text-[#F5F2EB]/70 leading-relaxed">
            Every region of Battleworld is a piece of a dead universe stitched together by God
            Emperor Doom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BATTLEWORLD_REGIONS.map((region) => (
            <div key={region.id} className="bezel-outer reveal-up group">
              <div className="bezel-inner overflow-hidden h-full flex flex-col">
                <div className="relative h-56 md:h-64 overflow-hidden">
                  <img
                    src={region.image}
                    alt={region.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C10] via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 rounded-full px-3 py-1 bg-[#050507]/80 border border-white/15 text-[11px] font-medium text-[#E5B94C]">
                    {region.ruler}
                  </span>
                </div>
                <div className="p-6 md:p-7 flex-1">
                  <h3 className="font-display font-bold text-2xl text-[#F5F2EB] mb-2">
                    {region.name}
                  </h3>
                  <p className="text-sm md:text-base text-[#F5F2EB]/75 leading-relaxed">
                    {region.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
