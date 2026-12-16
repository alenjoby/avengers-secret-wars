import { BATTLEWORLD_REGIONS } from '../data/secretWarsData';
import { Compass } from 'lucide-react';

export function BattleworldShowcase() {
  return (
    <section id="battleworld" className="py-20 sm:py-28 md:py-36 bg-[#10070B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-12 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#F0B90B]/15 border border-[#F0B90B]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F0B90B] mb-4">
            <Compass className="w-3.5 h-3.5 stroke-[1.75]" />
            Part 04 · The Patchwork Planet
          </span>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-4">
            Key Locations of Battleworld
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed">
            Every region of Battleworld is a piece of a dead universe stitched together by God
            Emperor Doom.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {BATTLEWORLD_REGIONS.map((region) => (
            <div key={region.id} className="bezel-outer reveal-up group">
              <div className="bezel-inner overflow-hidden h-full flex flex-col">
                <div className="relative h-52 sm:h-64 overflow-hidden">
                  <img
                    src={region.image}
                    alt={region.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140A0E] via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-5 rounded-full px-3 py-1 bg-[#0A0507]/85 border border-[#F0B90B]/40 text-[11px] font-semibold text-[#F0B90B]">
                    {region.ruler}
                  </span>
                </div>
                <div className="p-6 sm:p-7 flex-1">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
                    {region.name}
                  </h3>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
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
