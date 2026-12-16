export function DedicationFooter() {
  return (
    <footer id="dedication" className="py-24 md:py-36 bg-[#050507] border-t border-white/8">
      <div className="max-w-4xl mx-auto px-5 md:px-10 text-center reveal-up">
        <span className="inline-block rounded-full px-4 py-1.5 bg-[#E23636]/12 border border-[#E23636]/30 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#E23636] mb-8">
          Dedicated to Every True Marvel Fan
        </span>

        <p className="font-editorial italic text-2xl md:text-3xl text-[#F5F2EB]/85 leading-relaxed mb-12">
          “From the first suit built in a cave to the final battle for Battleworld—these stories
          live on because fans never stop imagining what comes next.”
        </p>

        <div className="bezel-outer max-w-2xl mx-auto mb-10">
          <div className="bezel-inner py-10 px-6">
            <div className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#E5B94C] mb-3">
              Curated &amp; Presented By
            </div>
            <div className="font-display font-extrabold text-[clamp(2.8rem,7vw,5.2rem)] leading-none text-[#F5F2EB]">
              ALEN JOBY
            </div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#F5F2EB]/50 mt-4">
              Marvel Fan Tribute Edition · 2026–2027
            </div>
          </div>
        </div>

        <p className="text-xs text-[#F5F2EB]/40 tracking-wide">
          AVENGERS: SECRET WARS — Unofficial Fan Chronicle inspired by Avengers: Doomsday
        </p>
      </div>
    </footer>
  );
}
