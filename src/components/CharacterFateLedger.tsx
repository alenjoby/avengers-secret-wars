import { useRef, useState } from 'react';
import { CHARACTER_FATE_LEDGER, type CharacterFate } from '../data/secretWarsData';
import { Brain, CheckCircle2, Lock, Skull } from 'lucide-react';

type FilterType = 'ALL' | CharacterFate['statusAfterDoomsday'];

export function CharacterFateLedger() {
  const [filter, setFilter] = useState<FilterType>('ALL');
  const [selectedId, setSelectedId] = useState<string>(CHARACTER_FATE_LEDGER[0].id);
  const detailRef = useRef<HTMLDivElement>(null);

  const visible =
    filter === 'ALL'
      ? CHARACTER_FATE_LEDGER
      : CHARACTER_FATE_LEDGER.filter((c) => c.statusAfterDoomsday === filter);

  const activeChar =
    visible.find((c) => c.id === selectedId) ?? visible[0] ?? CHARACTER_FATE_LEDGER[0];

  const getStatusMeta = (status: CharacterFate['statusAfterDoomsday']) => {
    switch (status) {
      case 'CONTROLLED':
        return {
          label: 'UNDER DOOM’S CONTROL',
          color: 'text-[#D8B4FE]',
          border: 'border-[#A855F7]',
          icon: Brain,
        };
      case 'FALLEN':
        return {
          label: 'FALLEN IN DOOMSDAY',
          color: 'text-[#E62429]',
          border: 'border-[#E62429]',
          icon: Skull,
        };
      case 'TRAPPED':
        return {
          label: 'TRAPPED ON BATTLEWORLD',
          color: 'text-[#D4AF37]',
          border: 'border-[#D4AF37]',
          icon: Lock,
        };
      case 'ALIVE':
        return {
          label: 'FREE / RESISTANCE',
          color: 'text-[#19A958]',
          border: 'border-[#19A958]',
          icon: CheckCircle2,
        };
    }
  };

  const activeMeta = getStatusMeta(activeChar.statusAfterDoomsday);
  const ActiveIcon = activeMeta.icon;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024 && detailRef.current) {
      setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  };

  return (
    <section id="fate-ledger" className="py-20 sm:py-28 md:py-36 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + Minimal Underline Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12 mb-12 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-3">
              Part 02 · Current Hero Statuses
            </div>
            <h2 className="font-poster text-[clamp(3rem,7vw,5.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              Where Every Hero Stands
            </h2>
          </div>

          <div className="flex flex-wrap gap-5">
            {(
              [
                { key: 'ALL', label: 'All Heroes' },
                { key: 'CONTROLLED', label: 'Under Doom’s Control' },
                { key: 'ALIVE', label: 'Free' },
                { key: 'FALLEN', label: 'Fallen' },
                { key: 'TRAPPED', label: 'Trapped' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setFilter(tab.key);
                  const first =
                    tab.key === 'ALL'
                      ? CHARACTER_FATE_LEDGER[0]
                      : CHARACTER_FATE_LEDGER.find((c) => c.statusAfterDoomsday === tab.key);
                  if (first) setSelectedId(first.id);
                }}
                className={`pb-2 text-xs uppercase tracking-[0.18em] font-semibold border-b-2 transition-colors cursor-pointer min-h-[40px] ${
                  filter === tab.key
                    ? 'border-[#E62429] text-white'
                    : 'border-transparent text-white/45 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Split-Screen Master-Detail Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Clean Editorial Roster List */}
          <div className="lg:col-span-5 divide-y divide-white/10 border-t border-b border-white/10 reveal-up">
            {visible.map((char) => {
              const isSelected = char.id === activeChar.id;
              const meta = getStatusMeta(char.statusAfterDoomsday);
              const Icon = meta.icon;
              return (
                <button
                  id={`fate-${char.id}`}
                  key={char.id}
                  onClick={() => handleSelect(char.id)}
                  className={`w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-4 transition-colors cursor-pointer scroll-mt-24 ${
                    isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div>
                    <div className="font-poster text-2xl sm:text-3xl leading-none text-[#F4F1EA]">
                      {char.name}
                    </div>
                    <div className="text-xs text-white/55 mt-1">{char.battleworldIdentity}</div>
                  </div>
                  <div className={`flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] font-bold shrink-0 ${meta.color}`}>
                    <Icon className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{meta.label.split(' ')[0]}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Full-Height Editorial Dossier */}
          <div
            ref={detailRef}
            className={`lg:col-span-7 lg:sticky lg:top-24 p-7 sm:p-10 bg-[#0D0D11] border-l-4 ${activeMeta.border} reveal-up`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
                {activeChar.universe}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-bold ${activeMeta.color}`}
              >
                <ActiveIcon className="w-4 h-4" />
                {activeMeta.label}
              </span>
            </div>

            <h3 className="font-poster text-4xl sm:text-6xl leading-[0.9] text-white mb-2">
              {activeChar.name}
            </h3>
            <p className="font-editorial italic text-xl sm:text-2xl text-[#D4AF37] mb-8">
              {activeChar.battleworldIdentity}
            </p>

            <div className="space-y-6">
              <div className="pb-6 border-b border-white/10">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/45 mb-2">
                  What Happened in Doomsday
                </div>
                <p className="text-base text-white/85 leading-relaxed">
                  {activeChar.whatHappenedInDoomsday}
                </p>
              </div>

              <div className="pb-6 border-b border-white/10">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#D4AF37] mb-2">
                  Comic &amp; MCU Return Logic
                </div>
                <p className="text-base text-white/90 leading-relaxed">
                  {activeChar.mcuLogicForSecretWars}
                </p>
              </div>

              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E62429] mb-2">
                  Role in Secret Wars
                </div>
                <p className="font-editorial italic text-2xl text-white leading-snug">
                  {activeChar.roleInSecretWars}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
