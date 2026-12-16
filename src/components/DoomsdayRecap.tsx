import { DOOMSDAY_RECAP } from '../data/secretWarsData';

export function DoomsdayRecap() {
  const accentMap = {
    emerald: 'border-l-[#1F8A4C] text-[#1F8A4C]',
    crimson: 'border-l-[#E23636] text-[#E23636]',
    gold: 'border-l-[#B8860B] text-[#9E7205]',
    cyan: 'border-l-[#0284C7] text-[#0284C7]',
  };

  return (
    <section
      id="doomsday-recap"
      className="relative py-20 md:py-28 bg-[#F2EFE9] text-[#0A0A0D] border-y border-[#0A0A0D]/15"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
          <div className="lg:col-span-8">
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#8B0D0D] font-bold mb-3">
              PROLOGUE // WHERE AVENGERS: DOOMSDAY LEFT OFF
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] uppercase">
              FROM THE ASHES OF DOOMSDAY
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm md:text-base text-[#0A0A0D]/75 leading-relaxed">
              Every beat of <strong className="text-[#0A0A0D]">Secret Wars</strong> is forged directly
              from the tragedy of <em>Doomsday</em>—Loki’s murder, Thor’s hesitation, Franklin’s
              abduction, and that final Stark pod.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOOMSDAY_RECAP.map((beat) => (
            <article
              key={beat.id}
              className={`p-7 bg-[#E7E2D8]/70 border border-[#0A0A0D]/15 border-l-4 ${
                accentMap[beat.accent].split(' ')[0]
              } hover:bg-[#E7E2D8] transition-colors`}
            >
              <div
                className={`font-mono-tech text-[11px] tracking-[0.18em] font-bold mb-2 ${
                  accentMap[beat.accent].split(' ')[1]
                }`}
              >
                {beat.code}
              </div>
              <h3 className="font-display text-3xl md:text-4xl leading-none mb-2">
                {beat.title}
              </h3>
              <div className="font-editorial italic text-lg text-[#0A0A0D]/80 mb-3">
                {beat.subtitle}
              </div>
              <p className="text-sm text-[#0A0A0D]/75 leading-relaxed">
                {beat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
