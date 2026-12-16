import { DOOMSDAY_REAL_EVENTS } from '../data/secretWarsData';

export function DoomsdayRecap() {
  const badgeColors = {
    red: 'text-[#E23636] bg-[#E23636]/12 border-[#E23636]/30',
    emerald: 'text-[#2ECC71] bg-[#2ECC71]/12 border-[#2ECC71]/30',
    gold: 'text-[#E5B94C] bg-[#E5B94C]/12 border-[#E5B94C]/30',
  };

  return (
    <section id="doomsday" className="py-24 md:py-36 bg-[#050507]">
      <div className="max-w-6xl mx-auto px-5 md:px-10">
        {/* Clear Step Header */}
        <div className="max-w-3xl mb-14 reveal-up">
          <span className="inline-block rounded-full px-3.5 py-1 bg-white/5 border border-white/10 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E23636] mb-4">
            Part 01 · Where It All Begins
          </span>
          <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] text-[#F5F2EB] mb-4">
            What Happened in Avengers: Doomsday
          </h2>
          <p className="text-base md:text-lg text-[#F5F2EB]/70 leading-relaxed">
            Before reading <em>Secret Wars</em>, here are the four real turning points from{' '}
            <em>Avengers: Doomsday</em> that destroyed the multiverse and created Battleworld.
          </p>
        </div>

        {/* Double-Bezel 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOOMSDAY_REAL_EVENTS.map((ev) => (
            <div key={ev.step} className="bezel-outer reveal-up">
              <div className="bezel-inner p-7 md:p-9 h-full flex flex-col justify-between">
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 border text-[10px] uppercase tracking-[0.18em] font-semibold mb-4 ${
                      badgeColors[ev.accent]
                    }`}
                  >
                    {ev.step}
                  </span>
                  <h3 className="font-display font-bold text-2xl md:text-3xl text-[#F5F2EB] mb-3">
                    {ev.title}
                  </h3>
                  <p className="text-sm md:text-base text-[#F5F2EB]/75 leading-relaxed">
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
