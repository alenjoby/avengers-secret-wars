import { useState } from 'react';
import { BATTLEWORLD_DOMAINS } from '../data/secretWarsData';
import { Compass, MapPin, ShieldAlert } from 'lucide-react';

export function BattleworldAtlas() {
  const [activeId, setActiveId] = useState(BATTLEWORLD_DOMAINS[0].id);
  const active =
    BATTLEWORLD_DOMAINS.find((d) => d.id === activeId) ?? BATTLEWORLD_DOMAINS[0];

  return (
    <section
      id="battleworld-atlas"
      className="relative py-24 md:py-32 bg-[#070709] border-b border-[#F2EFE9]/10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="mb-12">
          <div className="font-mono-tech text-xs tracking-[0.22em] text-[#D4AF37] mb-3 flex items-center gap-2">
            <Compass className="w-4 h-4" />
            PATCHWORK PLANET TOPOLOGY // BATTLEWORLD ATLAS
          </div>
          <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] text-[#F2EFE9]">
            THE DOMAINS OF BATTLEWORLD
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Domain Selector Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {BATTLEWORLD_DOMAINS.map((domain) => {
              const isActive = domain.id === activeId;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveId(domain.id)}
                  className={`text-left p-5 border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#111115] border-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.12)]'
                      : 'bg-[#0B0B0F] border-[#F2EFE9]/12 hover:border-[#F2EFE9]/35'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#D4AF37]">
                      {domain.code}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#E23636]">
                      {domain.threatLevel}
                    </span>
                  </div>
                  <div className="font-display text-2xl text-[#F2EFE9]">{domain.name}</div>
                  <div className="text-xs text-[#F2EFE9]/60 mt-1">Baron: {domain.baron}</div>
                </button>
              );
            })}
          </div>

          {/* Active Domain Showcase */}
          <div className="lg:col-span-8 bg-[#111115] hairline-border overflow-hidden flex flex-col">
            <div className="relative h-64 md:h-96 overflow-hidden">
              <img
                src={active.image}
                alt={active.name}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-[#070709]/85 hairline-gold font-mono-tech text-[11px] tracking-[0.16em] text-[#D4AF37] flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                {active.climate}
              </div>
            </div>

            <div className="p-7 md:p-9 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
                  <h3 className="font-display text-4xl md:text-5xl text-[#F2EFE9] leading-none">
                    {active.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E23636]/15 border border-[#E23636]/40 font-mono-tech text-xs text-[#E23636]">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {active.threatLevel}
                  </span>
                </div>
                <p className="text-base text-[#F2EFE9]/85 leading-relaxed mb-6">
                  {active.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#F2EFE9]/10">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F2EFE9]/50">
                    GOVERNING BARON
                  </div>
                  <div className="text-sm font-semibold text-[#D4AF37] mt-1">{active.baron}</div>
                </div>
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F2EFE9]/50">
                    STRATEGIC ASSET
                  </div>
                  <div className="text-sm font-semibold text-[#32C46D] mt-1">
                    {active.keyAsset}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
