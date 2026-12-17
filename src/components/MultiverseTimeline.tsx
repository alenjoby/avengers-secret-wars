import { useState } from 'react';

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
  const [activeIdx, setActiveIdx] = useState(5);
  const current = TIMELINE_EVENTS[activeIdx];

  return (
    <section className="py-16 sm:py-24 bg-[#0D0D11] border-y border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 reveal-up">
          <div>
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#D4AF37] mb-2">
              MCU Continuity Index
            </div>
            <h2 className="font-poster text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.88] uppercase text-[#F4F1EA]">
              The Road to Secret Wars
            </h2>
          </div>
          <p className="text-sm text-white/60">
            Select any film to see the exact rule it sets up for <em>Secret Wars</em>.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 border-t border-l border-white/12 mb-8 reveal-up">
          {TIMELINE_EVENTS.map((ev, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={ev.film}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 border-r border-b border-white/12 transition-colors cursor-pointer min-h-[76px] ${
                  isActive ? 'bg-[#E62429] text-white' : 'bg-[#060608] text-white/70 hover:bg-white/[0.04]'
                }`}
              >
                <div className={`text-[10px] font-bold tracking-[0.2em] mb-1 ${isActive ? 'text-white/90' : 'text-[#D4AF37]'}`}>
                  {ev.year}
                </div>
                <div className="font-poster text-xl leading-none">{ev.film}</div>
              </button>
            );
          })}
        </div>

        <div className="p-7 sm:p-9 bg-[#060608] border-l-4 border-[#E62429] reveal-up">
          <div className="text-xs uppercase tracking-[0.2em] font-bold text-[#D4AF37] mb-2">
            {current.year} · {current.film}
          </div>
          <h3 className="font-poster text-3xl sm:text-4xl text-white mb-2">{current.rule}</h3>
          <p className="text-base text-white/80 leading-relaxed max-w-4xl">{current.detail}</p>
        </div>
      </div>
    </section>
  );
}
