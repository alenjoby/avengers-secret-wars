import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';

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
    <section id="easter-eggs" className="py-20 sm:py-28 md:py-36 bg-[#10070B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        {/* Comic Parallels */}
        <div className="max-w-3xl mb-12 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#F0B90B]/15 border border-[#F0B90B]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F0B90B] mb-4">
            <Sparkles className="w-3.5 h-3.5 stroke-[1.75]" />
            Part 06 · Marvel Fan Vault &amp; Post-Credits
          </span>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-4">
            Comic Parallels &amp; Post-Credits
          </h2>
          <p className="text-sm sm:text-base text-white/75 leading-relaxed">
            How our <em>Secret Wars</em> prediction connects directly to Marvel Comics’ greatest
            crossover event—plus what happens after the credits roll.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-14">
          {COMIC_PARALLELS.map((item) => (
            <div key={item.title} className="bezel-outer reveal-up">
              <div className="bezel-inner p-6 sm:p-7 h-full">
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#ED1D24] mb-3">
                  {item.tag}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Theater Post-Credits Reveal */}
        <div className="bezel-outer reveal-up">
          <div className="bezel-inner p-6 sm:p-10 text-center">
            {!creditsUnlocked ? (
              <div className="max-w-xl mx-auto py-4">
                <div className="text-xs uppercase tracking-[0.24em] font-semibold text-[#F0B90B] mb-3">
                  The Theater Lights Stay Dark
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-white mb-4">
                  Will You Stay After the Credits?
                </h3>
                <p className="text-sm sm:text-base text-white/70 mb-7">
                  Every Marvel fan knows the real tease comes after the final frame. Tap below to
                  unlock the predicted Mid-Credits and Post-Credits scenes.
                </p>
                <button
                  onClick={() => setCreditsUnlocked(true)}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#ED1D24] hover:bg-[#d1171d] px-7 py-3.5 text-sm font-semibold text-white transition-all cursor-pointer shadow-[0_12px_35px_rgba(237,29,36,0.4)] min-h-[44px]"
                >
                  <Eye className="w-4 h-4" />
                  Unlock Post-Credits Scenes
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="rounded-2xl p-6 bg-white/[0.03] border border-[#F0B90B]/30">
                  <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#F0B90B] mb-2">
                    Mid-Credits Scene · The Unified Sky
                  </div>
                  <h4 className="font-display font-bold text-2xl text-white mb-2">
                    One New MCU Earth
                  </h4>
                  <p className="font-editorial italic text-lg sm:text-xl text-white/85 leading-relaxed">
                    “The camera glides across a bright new Manhattan skyline—revealing Avengers
                    Tower, the Baxter Building, and a newly opened Xavier’s School in Westchester,
                    all sharing one sky for the very first time.”
                  </p>
                </div>

                <div className="rounded-2xl p-6 bg-[#ED1D24]/10 border border-[#ED1D24]/35">
                  <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#ED1D24] mb-2">
                    Post-Credits Scene · Phase 7 Horizon
                  </div>
                  <h4 className="font-display font-bold text-2xl text-white mb-2">
                    A Shadow Beyond the Stars
                  </h4>
                  <p className="font-editorial italic text-lg sm:text-xl text-white/85 leading-relaxed">
                    “At the edge of deep space, the rebirth of the unified universe sends a golden
                    shockwave into the cosmos. A colossal silhouette eclipses a distant sun—and a
                    silver herald whispers: ‘The worlds are whole again. And He is coming.’”
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
