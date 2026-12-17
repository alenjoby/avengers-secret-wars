import { useRef, useState } from 'react';
import { DOOM_CONTROL_TREE, type DoomControlNode } from '../data/secretWarsData';
import { Crown, Flame, Sparkles } from 'lucide-react';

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
    // On mobile/tablet, smoothly scroll the tapped character's dossier into view
    if (window.innerWidth < 1024 && dossierRef.current) {
      setTimeout(() => {
        dossierRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 60);
    }
  };

  const renderNode = (node: DoomControlNode) => {
    const isSelected = node.id === selectedId;
    const pct = getPct(node);

    return (
      <button
        key={node.id}
        onClick={() => handleSelect(node.id)}
        className={`w-full text-left rounded-2xl p-4 border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer min-h-[44px] ${
          isSelected
            ? broken
              ? 'bg-[#ED1D24]/18 border-[#ED1D24] shadow-[0_0_28px_rgba(237,29,36,0.28)]'
              : 'bg-[#2ECC71]/14 border-[#2ECC71] shadow-[0_0_28px_rgba(46,204,113,0.22)]'
            : 'bg-[#140A0E] border-white/12 hover:border-white/30'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F0B90B]">
            {node.domain}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold shrink-0 ${
              broken ? 'bg-[#ED1D24]/25 text-[#ED1D24]' : 'bg-[#2ECC71]/18 text-[#2ECC71]'
            }`}
          >
            {pct}% Control
          </span>
        </div>
        <div className="font-display font-bold text-base sm:text-lg text-white">{node.name}</div>
        <div className="text-xs text-white/65 mt-0.5">{node.role}</div>
      </button>
    );
  };

  return (
    <section id="doom-tree" className="py-20 sm:py-28 md:py-36 bg-[#10070B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal-up">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#2ECC71]/12 border border-[#2ECC71]/35 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2ECC71] mb-4">
              <Crown className="w-3.5 h-3.5 stroke-[1.75]" />
              Part 03 · The Doom Control Tree
            </span>
            <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-3">
              Who Is Under Doom’s Control
            </h2>
            <p className="text-sm sm:text-base text-white/75">
              Tap any character in Doom’s hierarchy to read how he holds power over them—and how
              they break free in <em>Secret Wars</em>.
            </p>
          </div>

          <button
            onClick={() => setBroken(!broken)}
            className={`self-start lg:self-auto inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-semibold tracking-wide border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer min-h-[44px] ${
              broken
                ? 'bg-[#ED1D24] border-[#ED1D24] text-white shadow-[0_8px_25px_rgba(237,29,36,0.35)]'
                : 'bg-white/6 border-white/18 text-[#F0B90B] hover:border-[#F0B90B]'
            }`}
          >
            <Flame className="w-4 h-4 stroke-[1.75]" />
            {broken ? 'Reset to Battleworld Start' : 'See What Happens When Control Breaks'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Visual Tree */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5 reveal-up">
            <div className="max-w-sm mx-auto">{emperor.map(renderNode)}</div>

            <div className="flex justify-center">
              <div className={`w-px h-6 ${broken ? 'bg-[#ED1D24]' : 'bg-[#2ECC71]/60'}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {innerCircle.map(renderNode)}
            </div>

            <div className="flex justify-center">
              <div className={`w-px h-6 ${broken ? 'bg-[#ED1D24]/80' : 'bg-[#F0B90B]/50'}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {domainRulers.map(renderNode)}
            </div>
          </div>

          {/* Right: Double-Bezel Detail Card */}
          <div ref={dossierRef} className="lg:col-span-5 lg:sticky lg:top-28 bezel-outer reveal-up">
            <div className="bezel-inner p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#F0B90B]">
                  Character Dossier
                </span>
                <span
                  className={`text-xs font-bold ${broken ? 'text-[#ED1D24]' : 'text-[#2ECC71]'}`}
                >
                  {getPct(selected)}% Under Doom
                </span>
              </div>

              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-1">
                {selected.name}
              </h3>
              <p className="font-editorial italic text-lg sm:text-xl text-[#F0B90B] mb-6">
                {selected.role} · {selected.domain}
              </p>

              <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-7">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    broken ? 'bg-[#ED1D24]' : 'bg-[#2ECC71]'
                  }`}
                  style={{ width: `${getPct(selected)}%` }}
                />
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-white/55 mb-1.5">
                    How Doom Controls Them
                  </h4>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {selected.howDoomControlsThem}
                  </p>
                </div>

                <div className="rounded-2xl p-4 bg-[#ED1D24]/12 border border-[#ED1D24]/30">
                  <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-[#ED1D24] mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />
                    How They Break Free in Secret Wars
                  </h4>
                  <p className="text-sm text-white/90 leading-relaxed">
                    {selected.howTheyBreakFree}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
