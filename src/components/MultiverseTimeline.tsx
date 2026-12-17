import { useState } from 'react';
import { Clock, GitBranch } from 'lucide-react';

const TIMELINE_EVENTS = [
  {
    year: '2019',
    film: 'Avengers: Endgame',
    rule: 'Tony’s Sacrifice & Steve’s Branch',
    detail:
      'Earth-616 Tony Stark dies saving the universe, while Steve Rogers stays in an alternate timeline with Peggy Carter—creating the exact branched world (Earth-828) that later collides in Doomsday.',
  },
  {
    year: '2021',
    film: 'Spider-Man: No Way Home',
    rule: 'The Three-Peter Bond',
    detail:
      'Tom Holland, Tobey Maguire, and Andrew Garfield’s Spider-Men forge a multiversal brotherhood—setting up their reunion when Battleworld stitches fragments of their New Yorks together.',
  },
  {
    year: '2022',
    film: 'Multiverse of Madness',
    rule: 'How Incursions Happen',
    detail:
      'Establishes the iron law of the Multiverse Saga: crossing between universes or leaving a massive footprint causes an Incursion where two Earths collide and destroy one or both realities.',
  },
  {
    year: '2023',
    film: 'Loki (Season 2)',
    rule: 'Yggdrasil & Living Anchors',
    detail:
      'Proves that infinite timelines cannot survive without a living cosmic anchor—laying the blueprint for how Doom holds Battleworld together and how Reed must weave one unified Earth.',
  },
  {
    year: '2024',
    film: 'Deadpool & Wolverine',
    rule: 'Mutant Timelines & Anchor Beings',
    detail:
      'Brings Wolverine and mutant realities directly into the MCU’s multiversal endgame, explaining why the X-Men are trapped in Battleworld’s Deadlands after Doomsday.',
  },
  {
    year: '2026',
    film: 'Avengers: Doomsday',
    rule: 'Doom Wins & Forges Battleworld',
    detail:
      'Victor von Doom (wearing Tony Stark’s face) betrays the coalition, kills Thor into Odinforce energy, overwhelms Xavier and Magneto, and creates Battleworld—just as a lone Stark escape ship crashes.',
  },
  {
    year: '2027',
    film: 'Avengers: Secret Wars',
    rule: 'The Final War & Sacred Dawn',
    detail:
      'The surviving heroes break Doom’s control over Gladiator Steve and The Sentry, confront Doom at the World Heart, and merge the surviving realities into one unified MCU Earth.',
  },
];

export function MultiverseTimeline() {
  const [activeIdx, setActiveIdx] = useState(5); // Default to Avengers: Doomsday
  const current = TIMELINE_EVENTS[activeIdx];

  return (
    <section className="py-16 sm:py-24 bg-[#10070B] border-y border-white/8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-10 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#F0B90B]/15 border border-[#F0B90B]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#F0B90B] mb-4">
            <Clock className="w-3.5 h-3.5 stroke-[1.75]" />
            The Road to Secret Wars
          </span>
          <h2 className="font-display font-bold text-[clamp(1.9rem,4.5vw,3.4rem)] leading-[1.05] text-white mb-3">
            Every MCU Rule That Leads Here
          </h2>
          <p className="text-sm sm:text-base text-white/75">
            Tap any movie along the timeline to see the exact rule it introduced for{' '}
            <em>Secret Wars</em>.
          </p>
        </div>

        {/* Horizontal Swipeable Timeline Strip */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-6 snap-x reveal-up">
          {TIMELINE_EVENTS.map((ev, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={ev.film}
                onClick={() => setActiveIdx(idx)}
                className={`snap-start shrink-0 text-left rounded-2xl px-4 py-3.5 border transition-all cursor-pointer min-w-[165px] min-h-[44px] ${
                  isActive
                    ? 'bg-[#ED1D24] border-[#ED1D24] text-white shadow-[0_10px_28px_rgba(237,29,36,0.35)]'
                    : 'bg-[#140A0E] border-white/12 text-white/75 hover:border-white/30'
                }`}
              >
                <div
                  className={`text-[10px] font-bold tracking-[0.2em] mb-1 ${
                    isActive ? 'text-[#F0B90B]' : 'text-[#F0B90B]/80'
                  }`}
                >
                  {ev.year}
                </div>
                <div className="font-display font-bold text-sm leading-tight">{ev.film}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Movie Rule Detail */}
        <div className="bezel-outer reveal-up">
          <div className="bezel-inner p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#F0B90B] mb-2">
                <GitBranch className="w-3.5 h-3.5" />
                {current.year} · {current.film}
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2">
                {current.rule}
              </h3>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-3xl">
                {current.detail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
