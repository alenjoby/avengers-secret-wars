import { useState } from 'react';
import { DOOM_CONTROL_TREE, type DoomNode } from '../data/secretWarsData';
import { Crown, Flame, Lock, Shield, Sparkles, Zap } from 'lucide-react';

export function DoomControlTree() {
  const [selectedId, setSelectedId] = useState<string>('god-emperor-doom');
  const [rebellionMode, setRebellionMode] = useState(false);

  const selectedNode: DoomNode =
    DOOM_CONTROL_TREE.find((n) => n.id === selectedId) ?? DOOM_CONTROL_TREE[0];

  const tier1 = DOOM_CONTROL_TREE.filter((n) => n.tier === 'EMPEROR');
  const tier2 = DOOM_CONTROL_TREE.filter((n) => n.tier === 'ANCHOR' || n.tier === 'ENFORCER');
  const tier3 = DOOM_CONTROL_TREE.filter((n) => n.tier === 'BARON' || n.tier === 'ASSET');

  const getEffectiveControl = (node: DoomNode) => {
    if (!rebellionMode) return node.controlPct;
    if (node.id === 'god-emperor-doom') return 38;
    if (node.id === 'franklin-anchor') return 10;
    if (node.id === 'sheriff-strange') return 0;
    if (node.id === 'baron-talokan' || node.id === 'baron-deadlands') return 0;
    return Math.max(12, Math.floor(node.controlPct * 0.35));
  };

  const getAccentBorder = (accent: DoomNode['accent'], isSelected: boolean) => {
    if (rebellionMode) {
      return isSelected
        ? 'border-[#E23636] bg-[#E23636]/15 shadow-[0_0_24px_rgba(226,54,54,0.2)]'
        : 'border-[#E23636]/40 bg-[#111115] hover:border-[#E23636]';
    }
    switch (accent) {
      case 'emerald':
        return isSelected
          ? 'border-[#32C46D] bg-[#1F8A4C]/15 shadow-[0_0_24px_rgba(50,196,109,0.2)]'
          : 'border-[#32C46D]/35 bg-[#111115] hover:border-[#32C46D]';
      case 'gold':
        return isSelected
          ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_24px_rgba(212,175,55,0.2)]'
          : 'border-[#D4AF37]/35 bg-[#111115] hover:border-[#D4AF37]';
      case 'crimson':
        return isSelected
          ? 'border-[#E23636] bg-[#E23636]/15 shadow-[0_0_24px_rgba(226,54,54,0.2)]'
          : 'border-[#E23636]/35 bg-[#111115] hover:border-[#E23636]';
      case 'cyan':
        return isSelected
          ? 'border-[#38BDF8] bg-[#38BDF8]/15 shadow-[0_0_24px_rgba(56,189,248,0.2)]'
          : 'border-[#38BDF8]/35 bg-[#111115] hover:border-[#38BDF8]';
    }
  };

  const renderNodeCard = (node: DoomNode) => {
    const isSelected = node.id === selectedId;
    const pct = getEffectiveControl(node);
    return (
      <button
        key={node.id}
        onClick={() => setSelectedId(node.id)}
        className={`w-full text-left p-4 border transition-all duration-300 cursor-pointer ${getAccentBorder(
          node.accent,
          isSelected
        )}`}
      >
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F2EFE9]/60">
            {node.tier}
          </span>
          <span
            className={`font-mono-tech text-[10px] font-bold px-2 py-0.5 ${
              rebellionMode
                ? 'bg-[#E23636]/20 text-[#E23636]'
                : 'bg-[#32C46D]/15 text-[#32C46D]'
            }`}
          >
            {pct}% CTRL
          </span>
        </div>
        <div className="font-display text-2xl leading-tight text-[#F2EFE9]">{node.name}</div>
        <div className="text-xs text-[#D4AF37] mt-0.5">{node.title}</div>
      </button>
    );
  };

  return (
    <section id="doom-tree" className="relative py-24 md:py-32 bg-[#070709] border-b border-[#F2EFE9]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#32C46D] mb-3 flex items-center gap-2">
              <Crown className="w-4 h-4" />
              YGGDRASIL THRONE HIERARCHY // THE DOOM TREE
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] text-[#F2EFE9]">
              WHO SERVES GOD EMPEROR DOOM
            </h2>
          </div>

          <button
            onClick={() => setRebellionMode(!rebellionMode)}
            className={`inline-flex items-center gap-2.5 px-5 py-3 font-mono-tech text-xs tracking-[0.16em] border transition-all cursor-pointer ${
              rebellionMode
                ? 'bg-[#E23636] border-[#E23636] text-[#F2EFE9]'
                : 'bg-[#111115] border-[#D4AF37]/40 text-[#D4AF37] hover:border-[#D4AF37]'
            }`}
          >
            {rebellionMode ? <Flame className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
            {rebellionMode ? 'ACT IV: FRACTURE ACTIVE (RESET)' : 'SIMULATE ACT IV: BREAK DOOM’S CONTROL'}
          </button>
        </div>

        {/* Tree + Tactical Dossier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Visual Node Tree */}
          <div className="lg:col-span-7 space-y-6">
            {/* Tier 1: Emperor */}
            <div className="max-w-md mx-auto">
              {tier1.map(renderNodeCard)}
            </div>

            {/* Connector Trunk */}
            <div className="flex justify-center">
              <div
                className={`w-px h-8 transition-colors ${
                  rebellionMode ? 'bg-[#E23636]' : 'bg-[#32C46D]/60'
                }`}
              />
            </div>

            {/* Horizontal Branch Bar */}
            <div className="relative">
              <div
                className={`hidden md:block absolute top-0 left-[16%] right-[16%] h-px transition-colors ${
                  rebellionMode ? 'bg-[#E23636]/70' : 'bg-[#32C46D]/50'
                }`}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                {tier2.map(renderNodeCard)}
              </div>
            </div>

            {/* Connector Trunk 2 */}
            <div className="flex justify-center">
              <div
                className={`w-px h-8 transition-colors ${
                  rebellionMode ? 'bg-[#E23636]/60' : 'bg-[#D4AF37]/45'
                }`}
              />
            </div>

            {/* Tier 3: Barons & Assets */}
            <div className="relative">
              <div
                className={`hidden md:block absolute top-0 left-[16%] right-[16%] h-px transition-colors ${
                  rebellionMode ? 'bg-[#E23636]/60' : 'bg-[#D4AF37]/40'
                }`}
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                {tier3.map(renderNodeCard)}
              </div>
            </div>
          </div>

          {/* Right: Selected Node Tactical Dossier */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 p-7 bg-[#111115] hairline-border">
            <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#F2EFE9]/10">
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[#D4AF37]">
                DOSSIER // {selectedNode.tier}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#F2EFE9]/70">
                <Lock className="w-3.5 h-3.5 text-[#32C46D]" />
                {rebellionMode ? 'COMPROMISED' : selectedNode.status}
              </span>
            </div>

            <h3 className="font-display text-4xl text-[#F2EFE9] leading-none mb-1">
              {selectedNode.name}
            </h3>
            <p className="font-editorial italic text-xl text-[#D4AF37] mb-6">
              {selectedNode.title} — {selectedNode.domain}
            </p>

            {/* Control Meter */}
            <div className="mb-6">
              <div className="flex justify-between font-mono-tech text-xs mb-2">
                <span className="text-[#F2EFE9]/60">DOOM NEURAL / COSMIC CONTROL</span>
                <span className={rebellionMode ? 'text-[#E23636]' : 'text-[#32C46D]'}>
                  {getEffectiveControl(selectedNode)}%
                </span>
              </div>
              <div className="h-2 w-full bg-[#070709] overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    rebellionMode ? 'bg-[#E23636]' : 'bg-[#32C46D]'
                  }`}
                  style={{ width: `${getEffectiveControl(selectedNode)}%` }}
                />
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F2EFE9]/55 mb-1.5 flex items-center gap-2">
                  <Shield className="w-3.5 h-3.5 text-[#32C46D]" />
                  HOW DOOM HOLDS POWER
                </div>
                <p className="text-sm text-[#F2EFE9]/85 leading-relaxed">{selectedNode.leverage}</p>
              </div>

              <div className="p-4 bg-[#070709] border-l-2 border-[#E23636]">
                <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#E23636] mb-1.5 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  PREDICTED SECRET WARS TURNING POINT
                </div>
                <p className="text-sm text-[#F2EFE9]/90 leading-relaxed">
                  {selectedNode.secretWarsTwist}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
