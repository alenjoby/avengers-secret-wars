import { useState } from 'react';
import { Cpu, Crown, Eye, Hammer, Shield } from 'lucide-react';

const ARTIFACTS = [
  {
    id: 'world-heart',
    name: 'The World Heart',
    owner: 'God Emperor Doom',
    icon: Crown,
    summary:
      'The cosmic engine Doom seized at Doomstadt Tower in Doomsday. It binds Battleworld’s 14 domains together—and becomes the exact core Reed Richards and the Stark Variant reprogram to create one unified MCU Earth.',
  },
  {
    id: 'life-raft',
    name: 'Life-Raft Arc Core',
    owner: 'Tony Stark (Escape Ship Variant)',
    icon: Cpu,
    summary:
      'Built before the Incursions destroyed his home reality, this pre-collapse Stark Solutions arc core cannot be tracked by Doom’s sensors and powers the weapon Tony uses inside Castle Doom.',
  },
  {
    id: 'gladiator-shield',
    name: 'Gladiator Steve’s Shield',
    owner: 'Steve Rogers',
    icon: Shield,
    summary:
      'When Doom wiped Steve’s memories, his vibranium shield was stamped with Doom’s iron crest. Breaking free of Doom’s arena means reclaiming the shield—and the Avengers’ rallying symbol.',
  },
  {
    id: 'stormbreaker',
    name: 'Valhalla-Forged Stormbreaker',
    owner: 'Thor Odinson',
    icon: Hammer,
    summary:
      'Channeling the Odinforce energy that evaporated in Doomsday, Stormbreaker answers Thor’s return from Valhalla—shattering the Thor Corps’ belief that Doom is their savior.',
  },
  {
    id: 'agamotto',
    name: 'Eye of Agamotto Temporal Shard',
    owner: 'Sheriff Stephen Strange',
    icon: Eye,
    summary:
      'Secretly hidden by Sheriff Strange under Doom’s nose, this fractured time relic gives Reed Richards the 90-second window needed to stabilize reality while Battleworld collapses.',
  },
];

export function ArtifactVault() {
  const [selectedId, setSelectedId] = useState(ARTIFACTS[0].id);
  const active = ARTIFACTS.find((a) => a.id === selectedId) ?? ARTIFACTS[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-16 sm:py-24 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 reveal-up">
          <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-2">
            Relics &amp; Power Weapons
          </div>
          <h2 className="font-poster text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
            The 5 Objects That Decide Secret Wars
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 divide-y divide-white/10 border-t border-b border-white/10 reveal-up">
            {ARTIFACTS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full flex items-center gap-4 text-left py-4 px-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#E62429]' : 'text-white/45'}`} />
                  <div>
                    <div className="font-poster text-2xl leading-none text-white">{item.name}</div>
                    <div className="text-xs text-white/50 mt-0.5">{item.owner}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 p-8 sm:p-10 bg-[#0D0D11] border-l-4 border-[#D4AF37] reveal-up">
            <ActiveIcon className="w-7 h-7 text-[#D4AF37] mb-4" />
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#D4AF37] mb-2">
              Held By · {active.owner}
            </div>
            <h3 className="font-poster text-4xl sm:text-5xl text-white mb-4">{active.name}</h3>
            <p className="font-editorial italic text-2xl text-white/90 leading-relaxed">
              {active.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
