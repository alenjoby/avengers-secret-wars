import { DOOMSDAY_REAL_EVENTS } from '../data/secretWarsData';

export function DoomsdayRecap() {
  const badgeColors = {
    red: 'text-[#ED1D24] bg-[#ED1D24]/15 border-[#ED1D24]/40',
    emerald: 'text-[#2ECC71] bg-[#2ECC71]/12 border-[#2ECC71]/35',
    gold: 'text-[#F0B90B] bg-[#F0B90B]/15 border-[#F0B90B]/40',
  };

  return (
    <section id="doomsday" className="py-20 sm:py-28 md:py-36 bg-[#0A0507]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-12 reveal-up">
          <span className="inline-block rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
            Part 01 · Where It All Begins
          </span>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-4">
            What Happened in Avengers: Doomsday
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed">
            Before reading <em>Secret Wars</em>, here are the four real turning points from{' '}
            <em>Avengers: Doomsday</em> that shattered the multiverse and created Battleworld.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {DOOMSDAY_REAL_EVENTS.map((ev) => (
            <div key={ev.step} className="bezel-outer reveal-up">
              <div className="bezel-inner p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 border text-[10px] uppercase tracking-[0.18em] font-semibold mb-4 ${
                      badgeColors[ev.accent]
                    }`}
                  >
                    {ev.step}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-white mb-3">
                    {ev.title}
                  </h3>
                  <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                    {ev.summary}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
