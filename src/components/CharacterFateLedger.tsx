import { useState } from 'react';
import { CHARACTER_FATE_LEDGER, type CharacterFate } from '../data/secretWarsData';
import { Brain, CheckCircle2, Lock, Shield, Skull, Sparkles, Users } from 'lucide-react';

type FilterType = 'ALL' | CharacterFate['statusAfterDoomsday'];

export function CharacterFateLedger() {
  const [filter, setFilter] = useState<FilterType>('ALL');

  const controlledCount = CHARACTER_FATE_LEDGER.filter(
    (c) => c.statusAfterDoomsday === 'CONTROLLED'
  ).length;
  const fallenCount = CHARACTER_FATE_LEDGER.filter(
    (c) => c.statusAfterDoomsday === 'FALLEN'
  ).length;
  const aliveCount = CHARACTER_FATE_LEDGER.filter(
    (c) => c.statusAfterDoomsday === 'ALIVE'
  ).length;
  const trappedCount = CHARACTER_FATE_LEDGER.filter(
    (c) => c.statusAfterDoomsday === 'TRAPPED'
  ).length;

  const visible =
    filter === 'ALL'
      ? CHARACTER_FATE_LEDGER
      : CHARACTER_FATE_LEDGER.filter((c) => c.statusAfterDoomsday === filter);

  const getTheme = (status: CharacterFate['statusAfterDoomsday']) => {
    if (status === 'CONTROLLED') {
      return {
        accentBorder: 'border-t-[#A855F7]',
        badge: 'bg-[#A855F7]/18 border-[#A855F7]/45 text-[#D8B4FE]',
        roleBg: 'bg-[#A855F7]/10 border-[#A855F7]/25',
        roleLabel: 'text-[#D8B4FE]',
        icon: <Brain className="w-3.5 h-3.5" />,
        label: 'UNDER DOOM’S CONTROL',
      };
    }
    if (status === 'FALLEN') {
      return {
        accentBorder: 'border-t-[#ED1D24]',
        badge: 'bg-[#ED1D24]/18 border-[#ED1D24]/45 text-[#ED1D24]',
        roleBg: 'bg-[#ED1D24]/10 border-[#ED1D24]/25',
        roleLabel: 'text-[#ED1D24]',
        icon: <Skull className="w-3.5 h-3.5" />,
        label: 'FALLEN IN DOOMSDAY',
      };
    }
    if (status === 'TRAPPED') {
      return {
        accentBorder: 'border-t-[#F0B90B]',
        badge: 'bg-[#F0B90B]/15 border-[#F0B90B]/45 text-[#F0B90B]',
        roleBg: 'bg-[#F0B90B]/10 border-[#F0B90B]/25',
        roleLabel: 'text-[#F0B90B]',
        icon: <Lock className="w-3.5 h-3.5" />,
        label: 'TRAPPED ON BATTLEWORLD',
      };
    }
    return {
      accentBorder: 'border-t-[#2ECC71]',
      badge: 'bg-[#2ECC71]/15 border-[#2ECC71]/45 text-[#2ECC71]',
      roleBg: 'bg-[#2ECC71]/10 border-[#2ECC71]/25',
      roleLabel: 'text-[#2ECC71]',
      icon: <CheckCircle2 className="w-3.5 h-3.5" />,
      label: 'FREE / RESISTANCE',
    };
  };

  return (
    <section id="fate-ledger" className="py-20 sm:py-28 md:py-36 bg-[#10070B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-up">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
              <Users className="w-3.5 h-3.5 stroke-[1.75]" />
              Part 02 · Current Hero Statuses
            </span>
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-3">
              Where Every Hero Stands Right Now
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Before the war begins, see who fell in <em>Doomsday</em>, who is brainwashed or
              forced into Battleworld roles under Doom (like <strong>Gladiator Steve Rogers</strong>),
              and who is still free.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'ALL', label: `All (${CHARACTER_FATE_LEDGER.length})` },
                { key: 'CONTROLLED', label: `Controlled (${controlledCount})` },
                { key: 'ALIVE', label: `Free (${aliveCount})` },
                { key: 'FALLEN', label: `Fallen (${fallenCount})` },
                { key: 'TRAPPED', label: `Trapped (${trappedCount})` },
              ] as const
            ).map((btn) => (
              <button
                key={btn.key}
                onClick={() => setFilter(btn.key)}
                className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer min-h-[44px] ${
                  filter === btn.key
                    ? 'bg-[#ED1D24] border-[#ED1D24] text-white shadow-[0_8px_24px_rgba(237,29,36,0.35)]'
                    : 'bg-[#140A0E] border-white/15 text-white/75 hover:border-white/35'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visible.map((char) => {
            const theme = getTheme(char.statusAfterDoomsday);
            return (
              <article
                id={`fate-${char.id}`}
                key={char.id}
                className="bezel-outer reveal-up scroll-mt-28"
              >
                <div
                  className={`bezel-inner p-6 sm:p-8 h-full flex flex-col justify-between gap-6 border-t-2 ${theme.accentBorder}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
                      <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#F0B90B]">
                        {char.universe}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 border text-[10px] font-bold tracking-wider ${theme.badge}`}
                      >
                        {theme.icon}
                        {theme.label}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white leading-tight mb-1">
                      {char.name}
                    </h3>
                    <div className="text-xs sm:text-sm font-semibold text-[#F0B90B] mb-5">
                      Current Situation: {char.battleworldIdentity}
                    </div>

                    <div className={`rounded-2xl p-4 border mb-5 ${theme.roleBg}`}>
                      <div
                        className={`flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-bold mb-1 ${theme.roleLabel}`}
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Role in Secret Wars
                      </div>
                      <p className="font-editorial italic text-lg sm:text-xl text-white leading-snug">
                        {char.roleInSecretWars}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="rounded-xl p-4 bg-[#0A0507]/80 border border-white/8">
                        <div className="text-[10px] uppercase tracking-[0.16em] font-bold text-white/50 mb-1.5">
                          What Happened in Doomsday
                        </div>
                        <p className="text-sm text-white/80 leading-relaxed">
                          {char.whatHappenedInDoomsday}
                        </p>
                      </div>

                      <div className="rounded-xl p-4 bg-white/[0.03] border border-[#F0B90B]/25">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-bold text-[#F0B90B] mb-1.5">
                          <Shield className="w-3.5 h-3.5" />
                          Comic &amp; MCU Return Logic
                        </div>
                        <p className="text-sm text-white/90 leading-relaxed">
                          {char.mcuLogicForSecretWars}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
