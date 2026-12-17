import { useRef, useState } from 'react';
import { DOOM_CONTROL_TREE, type DoomControlNode } from '../data/secretWarsData';
import { Flame, Sparkles } from 'lucide-react';

export function DoomControlTree() {
  const [selectedId, setSelectedId] = useState<string>('doom');
  const [broken, setBroken] = useState(false);
  const dossierRef = useRef<HTMLDivElement>(null);

  const selected: DoomControlNode =
    DOOM_CONTROL_TREE.find((n) => n.id === selectedId) ?? DOOM_CONTROL_TREE[0];

  const emperor = DOOM_CONTROL_TREE.filter((n) => n.tier === 'EMPEROR');
  const innerCircle = DOOM_CONTROL_TREE.filter((n) => n.tier === 'INNER_CIRCLE');
  const domainRulers = DOOM_CONTROL_TREE.filter((n) => n.tier === 'DOMAIN_RULER');

  const getPct = (node: DoomControlNode) => {
    if (!broken) return node.controlPct;
    if (node.id === 'doom') return 35;
    if (node.id === 'strange' || node.id === 'deadlands') return 0;
    return Math.max(10, Math.floor(node.controlPct * 0.25));
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024 && dossierRef.current) {
      setTimeout(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 50);
    }
  };

  const renderNode = (node: DoomControlNode) => {
    const isSelected = node.id === selectedId;
    const pct = getPct(node);

    return (
      <button
        key={node.id}
        onClick={() => handleSelect(node.id)}
        className={`w-full text-left p-4 border transition-colors cursor-pointer min-h-[44px] ${
          isSelected
            ? broken
              ? 'bg-[#E62429]/15 border-[#E62429]'
              : 'bg-[#19A958]/12 border-[#19A958]'
            : 'bg-[#0D0D11] border-white/12 hover:border-white/35'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#D4AF37]">
            {node.domain}
          </span>
          <span
            className={`text-[11px] font-bold tabular-nums ${
              broken ? 'text-[#E62429]' : 'text-[#19A958]'
            }`}
          >
            {pct}%
          </span>
        </div>
        <div className="font-poster text-2xl leading-none text-white">{node.name}</div>
        <div className="text-xs text-white/55 mt-1">{node.role}</div>
      </button>
    );
  };

  return (
    <section id="doom-tree" className="py-20 sm:py-28 md:py-36 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12 mb-12 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#19A958] mb-3">
              Part 03 · Hierarchy of Battleworld
            </div>
            <h2 className="font-poster text-[clamp(3rem,7vw,5.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              The Doom Control Tree
            </h2>
          </div>

          <button
            onClick={() => setBroken(!broken)}
            className={`self-start lg:self-auto inline-flex items-center gap-2.5 px-5 py-3 text-xs uppercase tracking-[0.16em] font-bold border transition-colors cursor-pointer min-h-[44px] ${
              broken
                ? 'bg-[#E62429] border-[#E62429] text-white'
                : 'bg-transparent border-white/25 text-[#D4AF37] hover:border-[#D4AF37]'
            }`}
          >
            <Flame className="w-4 h-4" />
            {broken ? 'Reset to Battleworld Start' : 'Simulate Control Fracture'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 reveal-up">
            <div className="max-w-sm mx-auto">{emperor.map(renderNode)}</div>
            <div className="flex justify-center">
              <div className={`w-px h-6 ${broken ? 'bg-[#E62429]' : 'bg-[#19A958]/60'}`} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {innerCircle.map(renderNode)}
            </div>
            <div className="flex justify-center">
              <div className={`w-px h-6 ${broken ? 'bg-[#E62429]' : 'bg-[#D4AF37]/50'}`} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {domainRulers.map(renderNode)}
            </div>
          </div>

          <div
            ref={dossierRef}
            className={`lg:col-span-5 lg:sticky lg:top-24 p-7 sm:p-9 bg-[#0D0D11] border-l-4 ${
              broken ? 'border-[#E62429]' : 'border-[#19A958]'
            } reveal-up`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#D4AF37]">
                Hierarchy Dossier
              </span>
              <span className={`text-xs font-bold ${broken ? 'text-[#E62429]' : 'text-[#19A958]'}`}>
                {getPct(selected)}% Control
              </span>
            </div>

            <h3 className="font-poster text-4xl sm:text-5xl leading-none text-white mb-1">
              {selected.name}
            </h3>
            <p className="font-editorial italic text-xl text-[#D4AF37] mb-6">
              {selected.role} · {selected.domain}
            </p>

            <div className="h-[3px] w-full bg-white/10 mb-7">
              <div
                className={`h-full transition-all duration-500 ${
                  broken ? 'bg-[#E62429]' : 'bg-[#19A958]'
                }`}
                style={{ width: `${getPct(selected)}%` }}
              />
            </div>

            <div className="space-y-6">
              <div>
                <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-white/45 mb-1.5">
                  How Doom Controls Them
                </div>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  {selected.howDoomControlsThem}
                </p>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#E62429] mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  How They Break Free
                </div>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {selected.howTheyBreakFree}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
