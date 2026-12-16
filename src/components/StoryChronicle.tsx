import { SECRET_WARS_CHAPTERS } from '../data/secretWarsData';
import { ArrowDownRight, BookOpen, Link2 } from 'lucide-react';

interface StoryChronicleProps {
  onJumpToFate: (charId?: string) => void;
}

const CHAPTER_CHARACTER_REFS: Record<string, Array<{ id: string; label: string }>> = {
  'chapter-1': [
    { id: 'tony-variant', label: 'Tony Stark (Life-Raft)' },
    { id: 'steve-rogers', label: 'Steve Rogers (Earth-828)' },
    { id: 'reed-sue', label: 'Reed & Sue' },
  ],
  'chapter-2': [
    { id: 'tobey-spiderman', label: 'Tobey Maguire Spider-Man' },
    { id: 'andrew-spiderman', label: 'Andrew Garfield Spider-Man' },
    { id: 'xavier-magneto', label: 'Xavier & Magneto Legacy' },
  ],
  'chapter-3': [
    { id: 'thor', label: 'Thor (Valhalla Return Logic)' },
    { id: 'scott-sentry', label: 'Scott Lang & The Sentry' },
  ],
  'chapter-4': [
    { id: 'reed-sue', label: 'Reed Richards vs. Doom' },
    { id: 'tony-variant', label: 'Tony Stark Variant' },
  ],
  'chapter-5': [
    { id: 'tony-variant', label: 'Tony Stark Sacrifice' },
    { id: 'xavier-magneto', label: 'Unified Earth X-Men' },
  ],
};

export function StoryChronicle({ onJumpToFate }: StoryChronicleProps) {
  return (
    <section id="story" className="py-20 sm:py-28 md:py-36 bg-[#0A0507]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="max-w-3xl mb-14 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#ED1D24]/15 border border-[#ED1D24]/40 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#ED1D24] mb-4">
            <BookOpen className="w-3.5 h-3.5 stroke-[1.75]" />
            Part 03 · The Full Story &amp; Continuity Proof
          </span>
          <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.02] text-white mb-4">
            Avengers: Secret Wars — The Story
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-white/75 leading-relaxed">
            Every chapter below explains both <strong>what happens</strong> and{' '}
            <strong>why it is the logical continuation</strong> of <em>Avengers: Doomsday</em>.
            Tap any character reference link inside a chapter to jump to their full{' '}
            <strong>Status &amp; Return Logic</strong> dossier below.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-24">
          {SECRET_WARS_CHAPTERS.map((chapter) => {
            const refs = CHAPTER_CHARACTER_REFS[chapter.id] ?? [];
            return (
              <article key={chapter.id} className="reveal-up">
                <div className="mb-6">
                  <div className="text-xs uppercase tracking-[0.22em] font-bold text-[#F0B90B] mb-2">
                    {chapter.number}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-4xl md:text-5xl text-white leading-tight mb-2">
                    {chapter.title}
                  </h3>
                  <p className="font-editorial italic text-lg sm:text-xl md:text-2xl text-white/70">
                    {chapter.subtitle}
                  </p>
                </div>

                <div className="bezel-outer mb-7 sm:mb-8">
                  <div className="bezel-inner overflow-hidden">
                    <div className="relative h-56 sm:h-80 md:h-[420px] overflow-hidden">
                      <img
                        src={chapter.image}
                        alt={chapter.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140A0E] via-transparent to-transparent opacity-60" />
                    </div>
                  </div>
                </div>

                {/* Why This Happens: MCU Continuity Justification */}
                <div className="mb-7 rounded-2xl p-5 sm:p-6 bg-[#140A0E] border border-[#F0B90B]/30 max-w-3xl">
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-bold text-[#F0B90B] mb-2">
                    <Link2 className="w-3.5 h-3.5" />
                    Why This Happens · {chapter.whyThisHappens.mcuReference}
                  </div>
                  <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                    {chapter.whyThisHappens.reasoning}
                  </p>
                </div>

                <div className="space-y-5 text-base sm:text-lg text-white/85 leading-[1.8] max-w-3xl">
                  {chapter.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <blockquote className="mt-7 sm:mt-8 pl-5 sm:pl-6 border-l-2 border-[#ED1D24] max-w-3xl">
                  <p className="font-editorial italic text-xl sm:text-2xl md:text-3xl text-white leading-snug mb-2">
                    {chapter.quote.text}
                  </p>
                  <footer className="text-xs uppercase tracking-[0.18em] font-bold text-[#F0B90B]">
                    — {chapter.quote.speaker}
                  </footer>
                </blockquote>

                {/* Character Reference Links to Fate Ledger */}
                {refs.length > 0 && (
                  <div className="mt-7 max-w-3xl pt-5 border-t border-white/10">
                    <div className="text-[11px] uppercase tracking-[0.18em] font-semibold text-white/55 mb-3">
                      Character Return &amp; Fate References in This Chapter:
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {refs.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => onJumpToFate(r.id)}
                          className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 bg-[#140A0E] hover:bg-[#ED1D24]/20 border border-white/15 hover:border-[#ED1D24] text-xs font-semibold text-white transition-all cursor-pointer min-h-[40px]"
                        >
                          <span>{r.label}</span>
                          <ArrowDownRight className="w-3.5 h-3.5 text-[#F0B90B]" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
