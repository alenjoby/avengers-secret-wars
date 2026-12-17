import { useState } from 'react';
import { Cpu, Crown, Eye, Hammer, Shield } from 'lucide-react';

const ARTIFACTS = [
  {
    id: 'world-heart',
    name: 'The World Heart',
    owner: 'God Emperor Doom',
    icon: Crown,
    color: 'text-[#2ECC71]',
    bg: 'bg-[#2ECC71]/12 border-[#2ECC71]/35',
    summary:
      'The cosmic engine Doom seized at Doomstadt Tower in Doomsday. It binds Battleworld’s 14 domains together—and becomes the exact core Reed Richards and the Stark Variant reprogram to create one unified MCU Earth.',
  },
  {
    id: 'life-raft',
    name: 'Life-Raft Arc Core',
    owner: 'Tony Stark (Escape Ship Variant)',
    icon: Cpu,
    color: 'text-[#38BDF8]',
    bg: 'bg-[#38BDF8]/12 border-[#38BDF8]/35',
    summary:
      'Built before the Incursions destroyed his home reality, this pre-collapse Stark Solutions arc core cannot be tracked by Doom’s sensors and powers the weapon Tony uses inside Castle Doom.',
  },
  {
    id: 'gladiator-shield',
    name: 'Gladiator Steve’s Shield',
    owner: 'Steve Rogers',
    icon: Shield,
    color: 'text-[#ED1D24]',
    bg: 'bg-[#ED1D24]/15 border-[#ED1D24]/40',
    summary:
      'When Doom wiped Steve’s memories, his vibranium shield was stamped with Doom’s iron crest. Breaking free of Doom’s arena means reclaiming the shield—and the Avengers’ rallying symbol.',
  },
  {
    id: 'stormbreaker',
    name: 'Valhalla-Forged Stormbreaker',
    owner: 'Thor Odinson',
    icon: Hammer,
    color: 'text-[#F0B90B]',
    bg: 'bg-[#F0B90B]/15 border-[#F0B90B]/40',
    summary:
      'Channeling the Odinforce energy that evaporated in Doomsday, Stormbreaker answers Thor’s return from Valhalla—shattering the Thor Corps’ belief that Doom is their savior.',
  },
  {
    id: 'agamotto',
    name: 'Eye of Agamotto Temporal Shard',
    owner: 'Sheriff Stephen Strange',
    icon: Eye,
    color: 'text-[#D8B4FE]',
    bg: 'bg-[#A855F7]/15 border-[#A855F7]/40',
    summary:
      'Secretly hidden by Sheriff Strange under Doom’s nose, this fractured time relic gives Reed Richards the 90-second window needed to stabilize reality while Battleworld collapses.',
  },
];

export function ArtifactVault() {
  const [selectedId, setSelectedId] = useState(ARTIFACTS[0].id);
  const active = ARTIFACTS.find((a) => a.id === selectedId) ?? ARTIFACTS[0];
  const ActiveIcon = active.icon;

  return (
    <section className="py-16 sm:py-24 bg-[#0A0507]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-10 reveal-up">
          <span className="inline-block rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
            Battleworld Relics &amp; Weapons
          </span>
          <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] text-white mb-3">
            The 5 Objects That Decide Secret Wars
          </h2>
          <p className="text-sm sm:text-base text-white/75">
            Select any relic below to see who holds it and why it decides the fate of Battleworld.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2.5 reveal-up">
            {ARTIFACTS.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-center gap-3.5 text-left rounded-2xl p-4 border transition-all cursor-pointer min-h-[52px] ${
                    isSelected
                      ? 'bg-[#140A0E] border-[#F0B90B] shadow-[0_0_24px_rgba(240,185,11,0.15)]'
                      : 'bg-[#140A0E]/60 border-white/10 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.bg}`}
                  >
                    <Icon className={`w-4 h-4 ${item.color}`} />
                  </span>
                  <div>
                    <div className="font-display font-bold text-base text-white">{item.name}</div>
                    <div className="text-xs text-white/55">{item.owner}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bezel-outer reveal-up">
            <div className="bezel-inner p-7 sm:p-9">
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl border mb-5 ${active.bg}`}
              >
                <ActiveIcon className={`w-6 h-6 ${active.color}`} />
              </div>
              <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#F0B90B] mb-2">
                Held By · {active.owner}
              </div>
              <h3 className="font-display font-bold text-3xl text-white mb-4">{active.name}</h3>
              <p className="font-editorial italic text-xl sm:text-2xl text-white/90 leading-relaxed">
                {active.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
