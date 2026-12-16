import { useState } from 'react';
import { RESISTANCE_MATRIX, type ResistanceMember } from '../data/secretWarsData';
import { Crosshair, Users } from 'lucide-react';

const FILTERS: Array<'ALL' | ResistanceMember['status']> = [
  'ALL',
  'LIFE-RAFT SURVIVOR',
  'UNDERGROUND REBEL',
  'INFILTRATOR',
];

export function ResistanceMatrix() {
  const [filter, setFilter] = useState<'ALL' | ResistanceMember['status']>('ALL');

  const visible =
    filter === 'ALL'
      ? RESISTANCE_MATRIX
      : RESISTANCE_MATRIX.filter((m) => m.status === filter);

  return (
    <section
      id="resistance"
      className="relative py-24 md:py-32 bg-[#111115] border-b border-[#F2EFE9]/10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#E23636] mb-3 flex items-center gap-2">
              <Users className="w-4 h-4" />
              MULTIVERSAL RESISTANCE ROSTER // LIFE-RAFT & REBEL CELLS
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] text-[#F2EFE9]">
              THE HEROES DOOM COULDN’T ERASE
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-2 font-mono-tech text-[11px] tracking-[0.14em] border transition-colors cursor-pointer ${
                  filter === f
                    ? 'bg-[#E23636] border-[#E23636] text-[#F2EFE9]'
                    : 'bg-[#070709] border-[#F2EFE9]/15 text-[#F2EFE9]/70 hover:border-[#F2EFE9]/40'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((member) => (
            <article
              key={member.id}
              className="p-6 bg-[#070709] hairline-border hover:border-[#E23636]/60 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#38BDF8]">
                    {member.origin}
                  </span>
                  <span className="font-mono-tech text-[10px] px-2 py-0.5 bg-[#E23636]/15 text-[#E23636]">
                    {member.status}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[#F2EFE9] leading-none mb-1">
                  {member.name}
                </h3>
                <div className="font-editorial italic text-lg text-[#D4AF37] mb-4">
                  {member.alias} · {member.faction}
                </div>

                <p className="text-sm text-[#F2EFE9]/80 leading-relaxed mb-5">
                  {member.mission}
                </p>
              </div>

              <div className="pt-4 border-t border-[#F2EFE9]/10">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#F2EFE9]/50 mb-1 flex items-center gap-1.5">
                  <Crosshair className="w-3 h-3 text-[#E23636]" />
                  SIGNATURE SECRET WARS MOMENT
                </div>
                <p className="font-editorial italic text-base text-[#F2EFE9]/90">
                  {member.signatureMoment}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
