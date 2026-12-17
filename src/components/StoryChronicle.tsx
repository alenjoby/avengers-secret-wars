import { SECRET_WARS_CHAPTERS } from '../data/secretWarsData';
import { ArrowUpRight } from 'lucide-react';

interface StoryChronicleProps {
  onJumpToFate: (charId?: string) => void;
}

const CHAPTER_CHARACTER_REFS: Record<string, Array<{ id: string; label: string }>> = {
  'chapter-1': [
    { id: 'tony-variant', label: 'Tony Stark (Escape Pod)' },
    { id: 'tom-spiderman', label: 'Tom Holland Spider-Man' },
    { id: 'strange-wanda', label: 'Strange, Wanda & Stasis Heroes' },
  ],
  'chapter-2': [
    { id: 'steve-rogers', label: 'Gladiator "Nomad" Steve' },
    { id: 'reed-sue', label: 'Brainwashed Fantastic Four' },
    { id: 'wolverine-deadpool', label: 'Wolverine & Deadpool' },
  ],
  'chapter-3': [
    { id: 'thor', label: 'Thor (Valhalla Return)' },
    { id: 'strange-wanda', label: 'Wanda vs. Latverian Witches' },
  ],
  'chapter-4': [
    { id: 'reed-sue', label: 'Reed Richards vs. Doom' },
    { id: 'tony-variant', label: 'Tony Stark Variant' },
  ],
  'chapter-5': [
    { id: 'scott-lang', label: 'Scott Lang (Fallen Hero)' },
    { id: 'xavier-magneto-loki', label: 'Loki & X-Men Legacy' },
  ],
};

export function StoryChronicle({ onJumpToFate }: StoryChronicleProps) {
  return (
    <section id="story" className="py-20 sm:py-28 md:py-36 bg-[#F4F1EA] text-[#0B0B0E]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Title Spread */}
        <div className="pb-12 border-b border-[#0B0B0E]/20 mb-16 reveal-up">
          <div className="text-xs uppercase tracking-[0.26em] font-bold text-[#E62429] mb-3">
            Part 05 · The Complete Story
          </div>
          <h2 className="font-poster text-[clamp(3.2rem,8vw,6.8rem)] leading-[0.86] uppercase text-[#0B0B0E] mb-4">
            Avengers: Secret Wars
          </h2>
          <p className="font-editorial italic text-xl sm:text-2xl text-[#0B0B0E]/75 max-w-3xl">
            The complete 5-chapter story grounded in <em>Avengers: Doomsday</em> and Jonathan
            Hickman’s <em>Secret Wars (2015)</em>.
          </p>
        </div>

        <div className="space-y-24 sm:space-y-32">
          {SECRET_WARS_CHAPTERS.map((chapter) => {
            const refs = CHAPTER_CHARACTER_REFS[chapter.id] ?? [];
            return (
              <article
                key={chapter.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal-up"
              >
                {/* Left Sticky Chapter Index */}
                <div className="lg:col-span-4 lg:sticky lg:top-24">
                  <div className="text-xs uppercase tracking-[0.24em] font-bold text-[#E62429] mb-2">
                    {chapter.number}
                  </div>
                  <h3 className="font-poster text-4xl sm:text-5xl leading-[0.9] text-[#0B0B0E] mb-3">
                    {chapter.title}
                  </h3>
                  <p className="font-editorial italic text-xl text-[#0B0B0E]/70 leading-snug mb-6">
                    {chapter.subtitle}
                  </p>

                  {/* MCU Continuity Proof */}
                  <div className="pt-5 border-t border-[#0B0B0E]/15">
                    <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#0B0B0E]/55 mb-1.5">
                      Why This Happens · {chapter.whyThisHappens.mcuReference}
                    </div>
                    <p className="text-xs sm:text-sm text-[#0B0B0E]/75 leading-relaxed">
                      {chapter.whyThisHappens.reasoning}
                    </p>
                  </div>
                </div>

                {/* Right Editorial Reading Column */}
                <div className="lg:col-span-8">
                  <div className="aspect-[16/9] w-full overflow-hidden mb-8 border border-[#0B0B0E]/15">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-5 text-base sm:text-lg text-[#0B0B0E]/88 leading-[1.85]">
                    {chapter.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  <blockquote className="my-9 pl-6 border-l-4 border-[#E62429]">
                    <p className="font-editorial italic text-2xl sm:text-3xl text-[#0B0B0E] leading-snug mb-2">
                      {chapter.quote.text}
                    </p>
                    <footer className="text-xs uppercase tracking-[0.2em] font-bold text-[#E62429]">
                      — {chapter.quote.speaker}
                    </footer>
                  </blockquote>

                  {refs.length > 0 && (
                    <div className="pt-5 border-t border-[#0B0B0E]/15 flex flex-wrap items-center gap-3">
                      <span className="text-[11px] uppercase tracking-[0.18em] font-bold text-[#0B0B0E]/55">
                        Hero References:
                      </span>
                      {refs.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => onJumpToFate(r.id)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 border border-[#0B0B0E]/25 hover:border-[#E62429] hover:text-[#E62429] text-xs font-semibold text-[#0B0B0E] transition-colors cursor-pointer min-h-[38px]"
                        >
                          <span>{r.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
