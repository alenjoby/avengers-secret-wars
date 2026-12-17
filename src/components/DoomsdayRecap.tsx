import { DOOMSDAY_REAL_EVENTS } from '../data/secretWarsData';

export function DoomsdayRecap() {
  return (
    <section
      id="doomsday"
      className="py-20 sm:py-28 md:py-36 bg-[#F4F1EA] text-[#0B0B0E]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Magazine Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#0B0B0E]/20 reveal-up">
          <div className="lg:col-span-8">
            <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-3">
              Part 01 · Verified Prologue
            </div>
            <h2 className="font-poster text-[clamp(3rem,7.5vw,6rem)] leading-[0.88] uppercase text-[#0B0B0E]">
              What Happened in Avengers: Doomsday
            </h2>
          </div>
          <div className="lg:col-span-4 flex items-end">
            <p className="font-editorial italic text-xl text-[#0B0B0E]/80 leading-relaxed">
              Four real events from the film that shattered the multiverse and forced the survivors
              onto Battleworld.
            </p>
          </div>
        </div>

        {/* Crisp Horizontal Editorial Index (Zero AI Cards) */}
        <div className="divide-y divide-[#0B0B0E]/15">
          {DOOMSDAY_REAL_EVENTS.map((ev, idx) => (
            <article
              key={ev.step}
              className="py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline reveal-up"
            >
              <div className="md:col-span-2 font-poster text-4xl sm:text-5xl text-[#E62429] leading-none">
                0{idx + 1}
              </div>
              <div className="md:col-span-4">
                <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#0B0B0E]/55 mb-1">
                  {ev.step.split('·')[1]?.trim() ?? ev.step}
                </div>
                <h3 className="font-poster text-3xl sm:text-4xl leading-none text-[#0B0B0E]">
                  {ev.title}
                </h3>
              </div>
              <div className="md:col-span-6">
                <p className="text-base sm:text-lg text-[#0B0B0E]/80 leading-relaxed">
                  {ev.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
