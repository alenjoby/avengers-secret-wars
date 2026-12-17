export function DedicationFooter() {
  return (
    <footer id="dedication" className="py-24 sm:py-32 bg-[#060608]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center reveal-up">
        <span className="inline-block marvel-box px-4 py-1 text-xs tracking-[0.22em] mb-8">
          DEDICATED TO EVERY TRUE BELIEVER
        </span>

        <p className="font-editorial italic text-2xl sm:text-3xl text-white/80 leading-relaxed mb-14 max-w-3xl mx-auto">
          “From the first suit built in a cave to the final battle for Battleworld—these stories
          live on because fans never stop imagining what comes next.”
        </p>

        <div className="py-10 border-y border-white/15 mb-10">
          <div className="text-[11px] uppercase tracking-[0.28em] font-bold text-[#D4AF37] mb-3">
            Curated &amp; Presented By
          </div>
          <div className="font-poster text-[clamp(3.5rem,11vw,7.5rem)] leading-none text-white">
            ALEN JOBY
          </div>
          <div className="text-xs uppercase tracking-[0.22em] text-white/45 mt-3">
            Marvel Fan Tribute Edition · 2026–2027
          </div>
        </div>

        <p className="text-xs text-white/40 tracking-wide">
          AVENGERS: SECRET WARS — Unofficial Fan Chronicle inspired by Avengers: Doomsday · Intro
          Fanfare inspired by Marvel Studios (Brian Tyler &amp; Michael Giacchino)
        </p>
      </div>
    </footer>
  );
}
