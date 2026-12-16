export function DedicationFooter() {
  return (
    <footer
      id="dedication"
      className="relative py-24 md:py-32 bg-[#070709] overflow-hidden"
    >
      <div className="absolute inset-0 film-grain pointer-events-none" />
      <div className="max-w-5xl mx-auto px-5 md:px-10 text-center relative z-10">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 mb-8 hairline-crimson bg-[#E23636]/10 font-mono-tech text-xs tracking-[0.24em] text-[#E23636]">
          DEDICATED TO EVERY TRUE BELIEVER
        </div>

        <p className="font-editorial italic text-2xl md:text-3xl text-[#F2EFE9]/85 leading-relaxed mb-10">
          “From the first clank of iron in a cave to the shattering of Battleworld—stories
          endure because fans never stop believing in what comes next.”
        </p>

        <div className="py-10 px-6 border-y border-[#D4AF37]/30 mb-10">
          <div className="font-mono-tech text-xs tracking-[0.28em] text-[#D4AF37] mb-3">
            CURATED, IMAGINED &amp; PRESENTED BY
          </div>
          <div className="font-display text-[clamp(3.5rem,9vw,7.5rem)] leading-none tracking-wider text-[#F2EFE9]">
            ALEN JOBY
          </div>
          <div className="font-mono-tech text-xs tracking-[0.22em] text-[#F2EFE9]/55 mt-3">
            MULTIVERSE SAGA ARCHIVIST · MARVEL FAN TRIBUTE EDITION · 2026–2027
          </div>
        </div>

        <div className="font-mono-tech text-[11px] tracking-[0.18em] text-[#F2EFE9]/45">
          AVENGERS: SECRET WARS — UNOFFICIAL FAN CHRONICLE INSPIRED BY AVENGERS: DOOMSDAY (2026)
        </div>
      </div>
    </footer>
  );
}
