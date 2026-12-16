import { useState } from 'react';
import { CHRONICLE_ACTS, type ChronicleAct } from '../data/secretWarsData';
import { BookOpen, Camera, Film, MessageSquareQuote, Music } from 'lucide-react';

type SceneMode = 'narrative' | 'beat' | 'dialogue';

export function ChronicleActs() {
  const [activeActId, setActiveActId] = useState<string>(CHRONICLE_ACTS[0].id);
  const [sceneMode, setSceneMode] = useState<SceneMode>('narrative');

  const currentAct: ChronicleAct =
    CHRONICLE_ACTS.find((a) => a.id === activeActId) ?? CHRONICLE_ACTS[0];

  return (
    <section
      id="chronicle"
      className="relative py-24 md:py-32 bg-[#070709] border-b border-[#F2EFE9]/10"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#E23636] mb-3 flex items-center gap-2">
              <Film className="w-4 h-4" />
              INTERACTIVE CINEMATIC SCRIPT // THE 5-ACT CHRONICLE
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] leading-[0.9] text-[#F2EFE9]">
              AVENGERS: SECRET WARS — THE FULL STORY
            </h2>
          </div>

          {/* Global Scene Mode Switcher */}
          <div className="inline-flex p-1 bg-[#111115] hairline-border">
            <button
              onClick={() => setSceneMode('narrative')}
              className={`inline-flex items-center gap-2 px-4 py-2 font-mono-tech text-xs tracking-[0.12em] transition-colors cursor-pointer ${
                sceneMode === 'narrative'
                  ? 'bg-[#E23636] text-[#F2EFE9]'
                  : 'text-[#F2EFE9]/65 hover:text-[#F2EFE9]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              NARRATIVE
            </button>
            <button
              onClick={() => setSceneMode('beat')}
              className={`inline-flex items-center gap-2 px-4 py-2 font-mono-tech text-xs tracking-[0.12em] transition-colors cursor-pointer ${
                sceneMode === 'beat'
                  ? 'bg-[#D4AF37] text-[#070709] font-bold'
                  : 'text-[#F2EFE9]/65 hover:text-[#F2EFE9]'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              DIRECTOR’S BEAT
            </button>
            <button
              onClick={() => setSceneMode('dialogue')}
              className={`inline-flex items-center gap-2 px-4 py-2 font-mono-tech text-xs tracking-[0.12em] transition-colors cursor-pointer ${
                sceneMode === 'dialogue'
                  ? 'bg-[#32C46D] text-[#070709] font-bold'
                  : 'text-[#F2EFE9]/65 hover:text-[#F2EFE9]'
              }`}
            >
              <MessageSquareQuote className="w-3.5 h-3.5" />
              KEY DIALOGUE
            </button>
          </div>
        </div>

        {/* 5-Act Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {CHRONICLE_ACTS.map((act) => {
            const isActive = act.id === activeActId;
            return (
              <button
                key={act.id}
                onClick={() => setActiveActId(act.id)}
                className={`text-left p-4 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#111115] border-[#E23636] shadow-[0_0_24px_rgba(226,54,54,0.18)]'
                    : 'bg-[#0B0B0F] border-[#F2EFE9]/12 hover:border-[#F2EFE9]/35'
                }`}
              >
                <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4AF37] mb-1">
                  {act.actNumber}
                </div>
                <div className="font-display text-xl md:text-2xl text-[#F2EFE9] leading-tight">
                  {act.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Act Feature Banner */}
        <div className="bg-[#111115] hairline-border overflow-hidden">
          <div className="relative h-64 md:h-[420px] overflow-hidden">
            <img
              src={currentAct.heroImage}
              alt={currentAct.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-[#111115]/45 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10">
              <div className="font-mono-tech text-xs tracking-[0.22em] text-[#D4AF37] mb-2">
                {currentAct.actNumber} // SCREENPLAY CHRONICLE
              </div>
              <h3 className="font-display text-4xl md:text-6xl text-[#F2EFE9] leading-none mb-2">
                {currentAct.title}
              </h3>
              <p className="font-editorial italic text-xl md:text-2xl text-[#F2EFE9]/85 max-w-3xl">
                {currentAct.tagline}
              </p>
            </div>
          </div>

          {/* Scenes inside the Act */}
          <div className="divide-y divide-[#F2EFE9]/10">
            {currentAct.scenes.map((scene) => (
              <div key={scene.id} className="p-6 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="font-mono-tech text-xs tracking-[0.18em] text-[#E23636] font-bold">
                    {scene.sceneNumber} — {scene.location}
                  </span>
                  <span className="font-display text-2xl text-[#D4AF37] tracking-wide">
                    {scene.title}
                  </span>
                </div>

                {sceneMode === 'narrative' && (
                  <p className="font-editorial text-xl md:text-2xl text-[#F2EFE9]/90 leading-relaxed max-w-4xl">
                    {scene.narrative}
                  </p>
                )}

                {sceneMode === 'beat' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <div className="p-5 bg-[#070709] hairline-border">
                      <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#D4AF37] mb-2 flex items-center gap-2">
                        <Camera className="w-3.5 h-3.5" />
                        IMAX CAMERA DIRECTION
                      </div>
                      <p className="text-sm text-[#F2EFE9]/85 leading-relaxed">
                        {scene.directorsBeat.camera}
                      </p>
                    </div>
                    <div className="p-5 bg-[#070709] hairline-border">
                      <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#E23636] mb-2 flex items-center gap-2">
                        <Music className="w-3.5 h-3.5" />
                        SCORE & SOUND DESIGN
                      </div>
                      <p className="text-sm text-[#F2EFE9]/85 leading-relaxed">
                        {scene.directorsBeat.scoreCue}
                      </p>
                    </div>
                    <div className="p-5 bg-[#070709] hairline-border">
                      <div className="font-mono-tech text-[11px] tracking-[0.16em] text-[#32C46D] mb-2">
                        VFX & COLOR GRADE
                      </div>
                      <p className="text-sm text-[#F2EFE9]/85 leading-relaxed">
                        {scene.directorsBeat.vfxNote}
                      </p>
                    </div>
                  </div>
                )}

                {sceneMode === 'dialogue' && (
                  <div className="space-y-4 max-w-4xl">
                    {scene.dialogue.map((line, idx) => (
                      <div
                        key={idx}
                        className="p-5 bg-[#070709] border-l-2 border-[#D4AF37]"
                      >
                        <div className="flex flex-wrap items-center gap-3 mb-1.5">
                          <span className="font-display text-xl tracking-wider text-[#D4AF37]">
                            {line.speaker}
                          </span>
                          <span className="font-mono-tech text-[11px] text-[#F2EFE9]/50">
                            ({line.tone})
                          </span>
                        </div>
                        <p className="font-editorial italic text-xl md:text-2xl text-[#F2EFE9] leading-snug">
                          {line.line}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
