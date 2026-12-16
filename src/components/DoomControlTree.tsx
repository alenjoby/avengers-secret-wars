import { useState } from 'react';
import { DOOM_CONTROL_TREE, type DoomControlNode } from '../data/secretWarsData';
import { Crown, Flame, Sparkles } from 'lucide-react';

export function DoomControlTree() {
  const [selectedId, setSelectedId] = useState<string>('doom');
  const [broken, setBroken] = useState(false);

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

  const renderNode = (node: DoomControlNode) => {
    const isSelected = node.id === selectedId;
    const pct = getPct(node);

    return (
      <button
        key={node.id}
        onClick={() => setSelectedId(node.id)}
        className={`w-full text-left rounded-2xl p-4 border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
          isSelected
            ? broken
              ? 'bg-[#E23636]/15 border-[#E23636] shadow-[0_0_30px_rgba(226,54,54,0.2)]'
              : 'bg-[#2ECC71]/12 border-[#2ECC71] shadow-[0_0_30px_rgba(46,204,113,0.18)]'
            : 'bg-[#0C0C10] border-white/10 hover:border-white/25'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E5B94C]">
            {node.domain}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
              broken ? 'bg-[#E23636]/20 text-[#E23636]' : 'bg-[#2ECC71]/15 text-[#2ECC71]'
            }`}
          >
            {pct}% Control
          </span>
        </div>
        <div className="font-display font-bold text-lg text-[#F5F2EB]">{node.name}</div>
        <div className="text-xs text-[#F5F2EB]/60 mt-0.5">{node.role}</div>
      </button>
    );
  };

  return (
    <section id="doom-tree" className="py-24 md:py-36 bg-[#07070A]">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Clear Header + Action */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 reveal-up">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#2ECC71]/10 border border-[#2ECC71]/30 text-[11px] uppercase tracking-[0.2em] font-medium text-[#2ECC71] mb-4">
              <Crown className="w-3.5 h-3.5 stroke-[1.75]" />
              Part 02 · The Doom Control Tree
            </span>
            <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] text-[#F5F2EB] mb-3">
              Who Is Under Doom’s Control
            </h2>
            <p className="text-base text-[#F5F2EB]/70">
              Click any character or faction in the tree below to read how God Emperor Doom keeps
              them bound—and how they break free in <em>Secret Wars</em>.
            </p>
          </div>

          <button
            onClick={() => setBroken(!broken)}
            className={`self-start lg:self-auto inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide border transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
              broken
                ? 'bg-[#E23636] border-[#E23636] text-[#F5F2EB]'
                : 'bg-white/5 border-white/15 text-[#E5B94C] hover:border-[#E5B94C]'
            }`}
          >
            <Flame className="w-4 h-4 stroke-[1.75]" />
            {broken ? 'Reset to Battleworld Start' : 'See What Happens When Control Breaks'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Visual Tree */}
          <div className="lg:col-span-7 space-y-5 reveal-up">
            <div className="max-w-sm mx-auto">{emperor.map(renderNode)}</div>

            <div className="flex justify-center">
              <div className={`w-px h-7 ${broken ? 'bg-[#E23636]/70' : 'bg-[#2ECC71]/50'}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {innerCircle.map(renderNode)}
            </div>

            <div className="flex justify-center">
              <div className={`w-px h-7 ${broken ? 'bg-[#E23636]/60' : 'bg-[#E5B94C]/40'}`} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {domainRulers.map(renderNode)}
            </div>
          </div>

          {/* Right: Double-Bezel Detail Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 bezel-outer reveal-up">
            <div className="bezel-inner p-7 md:p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#E5B94C]">
                  Character Dossier
                </span>
                <span className="text-xs font-semibold text-[#2ECC71]">
                  {getPct(selected)}% Under Doom
                </span>
              </div>

              <h3 className="font-display font-bold text-3xl text-[#F5F2EB] mb-1">
                {selected.name}
              </h3>
              <p className="font-editorial italic text-xl text-[#E5B94C] mb-6">
                {selected.role} · {selected.domain}
              </p>

              {/* Progress Bar */}
              <div className="h-2 w-full rounded-full bg-white/8 overflow-hidden mb-7">
                <div
                  className={`h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    broken ? 'bg-[#E23636]' : 'bg-[#2ECC71]'
                  }`}
                  style={{ width: `${getPct(selected)}%` }}
                />
              </div>

              <div className="space-y-5">
                <div>
                  <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-[#F5F2EB]/55 mb-1.5">
                    How Doom Controls Them
                  </h4>
                  <p className="text-sm text-[#F5F2EB]/85 leading-relaxed">
                    {selected.howDoomControlsThem}
                  </p>
                </div>

                <div className="rounded-2xl p-4 bg-[#E23636]/10 border border-[#E23636]/25">
                  <h4 className="text-xs uppercase tracking-[0.15em] font-semibold text-[#E23636] mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />
                    How They Break Free in Secret Wars
                  </h4>
                  <p className="text-sm text-[#F5F2EB]/90 leading-relaxed">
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
