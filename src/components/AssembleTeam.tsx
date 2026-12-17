import { useState } from 'react';
import { Check, ShieldCheck, Swords } from 'lucide-react';

interface HeroPick {
  id: string;
  name: string;
  specialty: string;
  roleTag: string;
}

const STRIKE_ROSTER: HeroPick[] = [
  { id: 'tony', name: 'Tony Stark Variant', specialty: 'Biometric Castle Breach', roleTag: 'Tech' },
  { id: 'steve', name: 'Gladiator Steve', specialty: 'Frontline Command', roleTag: 'Leader' },
  { id: 'thor', name: 'Thor (Valhalla)', specialty: 'Thor Corps Fracture', roleTag: 'Cosmic' },
  { id: 'reed', name: 'Reed Richards', specialty: 'World Heart Rewrite', roleTag: 'Genius' },
  { id: 'sue', name: 'Sue Storm', specialty: 'Sentry Mind Rescue', roleTag: 'Shield' },
  { id: 'spidey', name: 'Three Spider-Men', specialty: 'Stealth & Web Grid', roleTag: 'Agility' },
  { id: 'logan', name: 'Wolverine', specialty: 'Savage Land Stampede', roleTag: 'Brawler' },
  { id: 'scott', name: 'Scott Lang', specialty: 'Pym-Particle Infiltration', roleTag: 'Stealth' },
];

export function AssembleTeam() {
  const [selected, setSelected] = useState<string[]>(['tony', 'steve', 'thor', 'reed']);

  const toggleHero = (id: string) => {
    if (selected.includes(id)) {
      if (selected.length > 1) {
        setSelected(selected.filter((x) => x !== id));
      }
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
    if (has('sue') && has('logan') && has('spidey')) {
      return 'Assault & Rescue Squad: Wolverine leads the Savage Land charge while Sue frees The Sentry and the Spider-Men secure Castle Doom’s vaults.';
    }
    return `Custom Battleworld Strike Team (${chosen
      .map((c) => c.roleTag)
      .join(' + ')}): Combines ${chosen.map((c) => c.specialty).join(', ')} to breach Doomstadt.`;
  };

  return (
    <section className="py-16 sm:py-24 bg-[#10070B] border-y border-white/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-10 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
            <Swords className="w-3.5 h-3.5 stroke-[1.75]" />
            Interactive Fan Mission
          </span>
          <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] text-white mb-3">
            Assemble Your 4-Hero Doomstadt Squad
          </h2>
          <p className="text-sm sm:text-base text-white/75">
            Pick up to 4 heroes to storm Castle Doom and see how their powers combine against God
            Emperor Doom.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7 reveal-up">
          {STRIKE_ROSTER.map((hero) => {
            const active = selected.includes(hero.id);
            return (
              <button
                key={hero.id}
                onClick={() => toggleHero(hero.id)}
                className={`text-left rounded-2xl p-4 border transition-all cursor-pointer min-h-[64px] ${
                  active
                    ? 'bg-[#ED1D24]/20 border-[#ED1D24] text-white shadow-[0_0_24px_rgba(237,29,36,0.22)]'
                    : 'bg-[#140A0E] border-white/10 text-white/75 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#F0B90B]">
                    {hero.roleTag}
                  </span>
                  {active && <Check className="w-3.5 h-3.5 text-[#2ECC71]" />}
                </div>
                <div className="font-display font-bold text-sm sm:text-base text-white leading-tight">
                  {hero.name}
                </div>
                <div className="text-[11px] text-white/55 mt-1">{hero.specialty}</div>
              </button>
            );
          })}
        </div>

        <div className="bezel-outer reveal-up">
          <div className="bezel-inner p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-xl bg-[#2ECC71]/15 border border-[#2ECC71]/35 flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-5 h-5 text-[#2ECC71]" />
              </span>
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#2ECC71] mb-1">
                  Active Strike Strategy ({selected.length}/4 Selected)
                </div>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {getSynergyVerdict()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
