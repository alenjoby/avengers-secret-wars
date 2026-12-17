import { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';

interface HeroPick {
  id: string;
  name: string;
  specialty: string;
  roleTag: string;
}

const STRIKE_ROSTER: HeroPick[] = [
  { id: 'tony', name: 'Tony Stark Variant', specialty: 'Biometric Castle Breach', roleTag: 'Tech' },
  { id: 'steve', name: 'Nomad Steve Rogers', specialty: 'Arena Breakout & Command', roleTag: 'Leader' },
  { id: 'thor', name: 'Thor (Valhalla)', specialty: 'Odinforce Lightning', roleTag: 'Cosmic' },
  { id: 'reed', name: 'Reed Richards', specialty: 'World Heart Rewrite', roleTag: 'Genius' },
  { id: 'wanda', name: 'Wanda Maximoff', specialty: 'Break Mind-Wipes & Witches', roleTag: 'Chaos' },
  { id: 'spidey', name: 'Tom’s Spider-Man', specialty: 'Vault Rescue & Agility', roleTag: 'Agility' },
  { id: 'logan', name: 'Wolverine & Deadpool', specialty: 'Red Hulk Cavalry', roleTag: 'Brawler' },
  { id: 'strange', name: 'Doctor Strange', specialty: 'Portal & Sanctum Breach', roleTag: 'Mystic' },
];

export function AssembleTeam() {
  const [selected, setSelected] = useState<string[]>(['tony', 'steve', 'thor', 'reed']);

  const toggleHero = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) setSelected(selected.filter((x) => x !== id));
      return;
    }
    if (selected.length < 4) {
      setSelected([...selected, id]);
    } else {
      setSelected([...selected.slice(1), id]);
    }
  };

  const chosen = STRIKE_ROSTER.filter((h) => selected.includes(h.id));

  const getSynergyVerdict = () => {
    const has = (id: string) => selected.includes(id);
    if (has('tony') && has('reed') && has('thor') && has('steve')) {
      return 'Canon Endgame Squad: Tony bypasses Doom’s biometrics, Steve & Thor shatter the Thor Corps, and Reed rewrites the World Heart.';
    }
    if (has('wanda') && has('logan') && has('spidey')) {
      return 'Assault & Rescue Squad: Wanda breaks Doom’s mind-wipe on the Fantastic Four while Wolverine leads the Red Hulk charge and Spider-Man clears the vaults.';
    }
    return `Custom Strike Team (${chosen
      .map((c) => c.roleTag)
      .join(' + ')}): Combines ${chosen.map((c) => c.specialty).join(', ')} to breach Doomstadt.`;
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0D0D11] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-2">
              Interactive Mission Builder
            </div>
            <h2 className="font-poster text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              Assemble Your 4-Hero Squad
            </h2>
          </div>
          <p className="text-sm text-white/60">
            Select up to 4 heroes to storm Castle Doom.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-white/12 mb-8 reveal-up">
          {STRIKE_ROSTER.map((hero) => {
            const active = selected.includes(hero.id);
            return (
              <button
                key={hero.id}
                onClick={() => toggleHero(hero.id)}
                className={`text-left p-4 sm:p-5 border-r border-b border-white/12 transition-colors cursor-pointer min-h-[82px] ${
                  active ? 'bg-[#E62429]/20 text-white' : 'bg-[#060608] text-white/70 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#D4AF37]">
                    {hero.roleTag}
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[#19A958]" />}
                </div>
                <div className="font-poster text-xl sm:text-2xl leading-none text-white">
                  {hero.name}
                </div>
                <div className="text-[11px] text-white/50 mt-1">{hero.specialty}</div>
              </button>
            );
          })}
        </div>

        <div className="p-6 sm:p-8 bg-[#060608] border-l-4 border-[#19A958] flex items-start gap-4 reveal-up">
          <ShieldCheck className="w-5 h-5 text-[#19A958] shrink-0 mt-1" />
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#19A958] mb-1">
              Active Strike Strategy ({selected.length}/4 Selected)
            </div>
            <p className="text-base text-white/90 leading-relaxed">{getSynergyVerdict()}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
