import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { MarvelLogo } from './MarvelLogo';

interface MarvelIntroProps {
  onFinish: () => void;
}

const INTRO_SCENES = [
  { src: '/avengers-secret-wars/images/mcu-doomsday-ensemble.jpg', label: 'AVENGERS: DOOMSDAY' },
  { src: '/avengers-secret-wars/images/hero-battleworld.jpg', label: 'BATTLEWORLD' },
  { src: '/avengers-secret-wars/images/stark-pod.jpg', label: 'THE LIFE RAFT' },
  { src: '/avengers-secret-wars/images/mcu-doom-ironman-split.jpg', label: 'TWO FACES OF DOOM' },
  { src: '/avengers-secret-wars/images/spider-trio.jpg', label: 'MULTIVERSAL NYC' },
  { src: '/avengers-secret-wars/images/mcu-spiderman-ensemble.jpg', label: 'WEB OF DESTINY' },
  { src: '/avengers-secret-wars/images/savage-land.jpg', label: 'THE SAVAGE LAND' },
  { src: '/avengers-secret-wars/images/thor-valhalla.jpg', label: 'VALHALLA AWAKENS' },
  { src: '/avengers-secret-wars/images/mcu-doom-throne.jpg', label: 'GOD EMPEROR DOOM' },
  { src: '/avengers-secret-wars/images/mcu-ironman-doom.jpg', label: 'STARK VS. DOOM' },
  { src: '/avengers-secret-wars/images/doomstadt-war.jpg', label: 'SIEGE OF DOOMSTADT' },
  { src: '/avengers-secret-wars/images/sacred-dawn.jpg', label: 'THE SACRED DAWN' },
];

export function MarvelIntro({ onFinish }: MarvelIntroProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [stage, setStage] = useState<'ready' | 'flip' | 'pan' | 'lockup' | 'fade'>('ready');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);
  const intervalsRef = useRef<Array<ReturnType<typeof setInterval>>>([]);
  const finishedRef = useRef(false);

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    intervalsRef.current.forEach(clearInterval);
    timersRef.current = [];
    intervalsRef.current = [];
  };

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearAllTimers();
    setStage('fade');
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      window.scrollTo(0, 0);
      onFinish();
    }, 800);
  };

  const startSequence = () => {
    clearAllTimers();
    setSceneIndex(0);
    setStage('flip');

    // Phase 1 (0s - 8s): Rapid comic-book page flips
    const fastFlip = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % INTRO_SCENES.length);
    }, 115);
    intervalsRef.current.push(fastFlip);

    // Phase 2 (8s - 26s): Non-repeating slow camera pan through all 12 unique artworks
    const toPan = setTimeout(() => {
      clearInterval(fastFlip);
      setStage('pan');
      setSceneIndex(0);
      let step = 0;
      const slowPan = setInterval(() => {
        step += 1;
        if (step < INTRO_SCENES.length) {
          setSceneIndex(step);
        } else {
          clearInterval(slowPan);
        }
      }, 1500);
      intervalsRef.current.push(slowPan);
    }, 8000);

    // Phase 3 (26s - 33.4s): Marvel Studios + Avengers: Secret Wars lockup
    const toLockup = setTimeout(() => {
      setStage('lockup');
    }, 26000);

    // Guaranteed transition to Hero right as 33.47s trimmed audio ends
    const fallbackEnd = setTimeout(finishIntro, 33600);
    timersRef.current.push(toPan, toLockup, fallbackEnd);
  };

  useEffect(() => {
    INTRO_SCENES.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });

    const audio = new Audio('/avengers-secret-wars/audio/marvel-intro.mp3');
    audio.preload = 'auto';
    audio.volume = 0.95;
    audioRef.current = audio;

    audio.addEventListener('ended', finishIntro);

    audio
      .play()
      .then(() => {
        startSequence();
      })
      .catch(() => {
        setStage('ready');
      });

    return () => {
      clearAllTimers();
      audio.removeEventListener('ended', finishIntro);
      audio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleManualStart = () => {
    const audio = audioRef.current;
    if (!audio) {
      startSequence();
      return;
    }
    audio.currentTime = 0;
    audio
      .play()
      .then(() => {
        startSequence();
      })
      .catch(() => {
        startSequence();
      });
  };

  const currentScene = INTRO_SCENES[sceneIndex];

  const cameraTransform =
    stage === 'flip'
      ? 'scale-110 translate-x-0 translate-y-0'
      : stage === 'pan'
      ? sceneIndex % 2 === 0
        ? 'scale-125 -translate-x-4 -translate-y-2'
        : 'scale-115 translate-x-4 translate-y-2'
      : 'scale-100 translate-x-0 translate-y-0';

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ED1D24] overflow-hidden transition-opacity duration-800 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        stage === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {stage !== 'ready' && (
        <img
          key={currentScene.src}
          src={currentScene.src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover mix-blend-multiply transition-all duration-[2200ms] ease-out ${cameraTransform} ${
            stage === 'flip' ? 'opacity-50' : stage === 'pan' ? 'opacity-55' : 'opacity-20'
          }`}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#5C0307]/95 via-transparent to-[#5C0307]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(40,0,4,0.85)_100%)]" />

      <div
        className={`relative z-10 text-center px-6 select-none transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          stage === 'ready'
            ? 'scale-100 opacity-100'
            : stage === 'flip'
            ? 'scale-125 opacity-40 blur-[2px]'
            : stage === 'pan'
            ? 'scale-110 opacity-80 blur-0'
            : 'scale-100 opacity-100 blur-0'
        }`}
      >
        <MarvelLogo size="lg" showStudios />

        {stage === 'ready' ? (
          <div className="mt-8">
            <button
              onClick={handleManualStart}
              className="inline-flex items-center gap-3 rounded-full bg-white text-[#ED1D24] hover:bg-[#F0B90B] hover:text-[#0A0507] px-7 py-3.5 text-sm font-display font-extrabold tracking-wider uppercase shadow-[0_16px_45px_rgba(0,0,0,0.45)] transition-all cursor-pointer min-h-[48px]"
            >
              <Play className="w-4 h-4 fill-current" />
              Enter Secret Wars
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 font-display font-bold text-xs sm:text-base tracking-[0.38em] text-[#F0B90B] uppercase transition-all duration-1000 ${
              stage === 'lockup' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            AVENGERS: SECRET WARS
          </div>
        )}
      </div>

      {stage === 'pan' && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 font-display text-xs tracking-[0.3em] text-white/75 uppercase">
          {currentScene.label}
        </div>
      )}

      <button
        onClick={finishIntro}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full px-5 py-2.5 bg-black/45 hover:bg-black/65 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
      >
        Skip Intro
      </button>
    </div>
  );
}
