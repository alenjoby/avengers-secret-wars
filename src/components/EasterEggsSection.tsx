import { useState } from 'react';
import { Eye } from 'lucide-react';

const COMIC_PARALLELS = [
  {
    tag: 'SECRET WARS (2015) · ISSUE #1',
    title: 'The Life-Raft Escape Ship',
    detail:
      'In Jonathan Hickman’s Secret Wars comic, a handful of heroes survive the final Incursion inside a Reed Richards Life-Raft. In the MCU, Doomsday’s opening escape ship carrying the Tony Stark Variant serves that exact purpose.',
  },
  {
    tag: 'SECRET WARS (2015) · ISSUE #4',
    title: 'Sheriff Strange’s Secret Betrayal',
    detail:
      'Just like the comics, Doctor Strange serves as Doom’s reluctant right hand only to keep Battleworld from imploding—until he secretly aids the rebels when the Life-Raft survivors arrive.',
  },
  {
    tag: 'SECRET WARS (2015) · ISSUE #9',
    title: 'Reed vs. Doom’s Final Confession',
    detail:
      'The ultimate battle isn’t won by punching harder—it ends when Victor von Doom admits to Reed Richards that Reed would have done a better job rebuilding the universe.',
  },
];

export function EasterEggsSection() {
  const [creditsUnlocked, setCreditsUnlocked] = useState(false);

  return (
    <section id="easter-eggs" className="py-20 sm:py-28 md:py-36 bg-[#060608] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12 reveal-up">
          <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#D4AF37] mb-3">
            Part 06 · Comic Parallels &amp; Post-Credits
          </div>
          <h2 className="font-poster text-[clamp(3rem,7vw,5.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
            From Comics to Credits
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-white/12 mb-16 reveal-up">
          {COMIC_PARALLELS.map((item) => (
            <div key={item.title} className="p-7 sm:p-8 bg-[#0D0D11] border-r border-b border-white/12">
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#E62429] mb-3">
                {item.tag}
              </div>
              <h3 className="font-poster text-3xl text-white mb-3">{item.title}</h3>
              <p className="text-sm text-white/75 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="p-8 sm:p-12 bg-[#0D0D11] border border-white/12 text-center reveal-up">
          {!creditsUnlocked ? (
            <div className="max-w-xl mx-auto">
              <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#D4AF37] mb-3">
                The Theater Lights Stay Dark
              </div>
              <h3 className="font-poster text-4xl sm:text-5xl text-white mb-4">
                Stay After the Credits
              </h3>
              <p className="text-sm sm:text-base text-white/70 mb-8">
                Every Marvel fan knows the real tease comes after the final frame.
              </p>
              <button
                onClick={() => setCreditsUnlocked(true)}
                className="inline-flex items-center gap-2.5 bg-[#E62429] hover:bg-[#c91c21] px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-bold text-white transition-colors cursor-pointer min-h-[44px]"
              >
                <Eye className="w-4 h-4" />
                Unlock Post-Credits Scenes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="p-6 bg-[#060608] border-l-4 border-[#D4AF37]">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#D4AF37] mb-2">
                  Mid-Credits Scene · The Unified Sky
                </div>
                <h4 className="font-poster text-3xl text-white mb-2">One New MCU Earth</h4>
                <p className="font-editorial italic text-xl text-white/85 leading-relaxed">
                  On the reborn Prime Earth, Avengers Tower, the Baxter Building, and a newly
                  opened Xavier’s School in Westchester now exist in the same world for the very
                  first time.
                </p>
              </div>

              <div className="p-6 bg-[#060608] border-l-4 border-[#E62429]">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#E62429] mb-2">
                  Post-Credits Scene · Phase 7 Horizon
                </div>
                <h4 className="font-poster text-3xl text-white mb-2">
                  A Shadow Beyond the Stars
                </h4>
                <p className="font-editorial italic text-xl text-white/85 leading-relaxed">
                  At the edge of deep space, the birth of the unified universe awakens an ancient
                  cosmic devourer—as a silver herald announces that the worlds are whole again, and
                  He is coming.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
