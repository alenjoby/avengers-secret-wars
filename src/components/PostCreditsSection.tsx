import { POST_CREDITS } from '../data/secretWarsData';
import { Sparkles } from 'lucide-react';

export function PostCreditsSection() {
  return (
    <section className="relative py-20 md:py-28 bg-[#111115] border-b border-[#F2EFE9]/10">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="font-mono-tech text-xs tracking-[0.22em] text-[#D4AF37] mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          STAY IN YOUR SEATS // CREDITS ROLL PREDICTIONS
        </div>
        <h2 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.9] text-[#F2EFE9] mb-10">
          MID-CREDITS & POST-CREDITS HORIZON
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {POST_CREDITS.map((scene) => (
            <div
              key={scene.id}
              className="p-8 bg-[#070709] hairline-gold flex flex-col justify-between"
            >
              <div>
                <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#D4AF37] mb-2">
                  {scene.tag}
                </div>
                <h3 className="font-display text-3xl md:text-4xl text-[#F2EFE9] mb-3">
                  {scene.title}
                </h3>
                <p className="font-editorial italic text-xl text-[#F2EFE9]/85 leading-relaxed">
                  {scene.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
