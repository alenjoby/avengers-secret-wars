import { SECRET_WARS_CHAPTERS } from '../data/secretWarsData';
import { BookOpen } from 'lucide-react';

export function StoryChronicle() {
  return (
    <section id="story" className="py-24 md:py-36 bg-[#050507]">
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        {/* Clear Step Header */}
        <div className="max-w-3xl mb-16 reveal-up">
          <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 bg-[#E23636]/12 border border-[#E23636]/30 text-[11px] uppercase tracking-[0.2em] font-medium text-[#E23636] mb-4">
            <BookOpen className="w-3.5 h-3.5 stroke-[1.75]" />
            Part 03 · The Full Story
          </span>
          <h2 className="font-display font-bold text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.02] text-[#F5F2EB] mb-4">
            Avengers: Secret Wars — The Story
          </h2>
          <p className="text-base md:text-lg text-[#F5F2EB]/70 leading-relaxed">
            Read straight down from Chapter I to Chapter V—the complete predicted story of how the
            surviving heroes tear down Battleworld and forge a new universe.
          </p>
        </div>

        {/* Continuous Chapter Flow */}
        <div className="space-y-24">
          {SECRET_WARS_CHAPTERS.map((chapter) => (
            <article key={chapter.id} className="reveal-up">
              {/* Chapter Label & Title */}
              <div className="mb-6">
                <div className="text-xs uppercase tracking-[0.22em] font-semibold text-[#E5B94C] mb-2">
                  {chapter.number}
                </div>
                <h3 className="font-display font-bold text-3xl md:text-5xl text-[#F5F2EB] leading-tight mb-2">
                  {chapter.title}
                </h3>
                <p className="font-editorial italic text-xl md:text-2xl text-[#F5F2EB]/70">
                  {chapter.subtitle}
                </p>
              </div>

              {/* Double-Bezel Artwork Frame */}
              <div className="bezel-outer mb-8">
                <div className="bezel-inner overflow-hidden">
                  <div className="relative h-64 sm:h-80 md:h-[420px] overflow-hidden">
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C10] via-transparent to-transparent opacity-60" />
                  </div>
                </div>
              </div>

              {/* Clean Readable Story Prose */}
              <div className="space-y-5 text-base md:text-lg text-[#F5F2EB]/85 leading-[1.8] max-w-3xl">
                {chapter.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Key Character Quote */}
              <blockquote className="mt-8 pl-6 border-l-2 border-[#E23636] max-w-3xl">
                <p className="font-editorial italic text-2xl md:text-3xl text-[#F5F2EB] leading-snug mb-2">
                  {chapter.quote.text}
                </p>
                <footer className="text-xs uppercase tracking-[0.18em] font-semibold text-[#E5B94C]">
                  — {chapter.quote.speaker}
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
