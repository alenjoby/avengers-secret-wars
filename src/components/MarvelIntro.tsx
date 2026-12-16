import { useEffect, useRef, useState } from 'react';
import { MarvelLogo } from './MarvelLogo';

interface MarvelIntroProps {
  onFinish: () => void;
}

const INTRO_SCENES = [
  { src: '/avengers-secret-wars/images/hero-battleworld.jpg', label: 'BATTLEWORLD' },
  { src: '/avengers-secret-wars/images/stark-pod.jpg', label: 'THE LIFE RAFT' },
  { src: '/avengers-secret-wars/images/spider-trio.jpg', label: 'MULTIVERSAL NYC' },
  { src: '/avengers-secret-wars/images/savage-land.jpg', label: 'THE SAVAGE LAND' },
  { src: '/avengers-secret-wars/images/thor-valhalla.jpg', label: 'VALHALLA AWAKENS' },
  { src: '/avengers-secret-wars/images/doomstadt-war.jpg', label: 'SIEGE OF DOOMSTADT' },
  { src: '/avengers-secret-wars/images/sacred-dawn.jpg', label: 'THE SACRED DAWN' },
];

export function MarvelIntro({ onFinish }: MarvelIntroProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [stage, setStage] = useState<'flip' | 'pan' | 'lockup' | 'fade'>('flip');
  const [needsTap, setNeedsTap] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const finishIntro = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      setStage('fade');
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
        onFinish();
      }, 900);
    };

    const audio = new Audio('/avengers-secret-wars/audio/marvel-intro.mp3');
    audio.volume = 0.9;
    audioRef.current = audio;

    audio.addEventListener('ended', finishIntro);

    const tryPlay = () => {
      audio
        .play()
        .then(() => {
          setNeedsTap(false);
        })
        .catch(() => {
          setNeedsTap(true);
        });
    };

    tryPlay();

    const unlockOnGesture = () => {
      if (audio.paused && !finishedRef.current) {
        tryPlay();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true });

    // Rapid comic-book page flip for first 9s, then slower cinematic camera pans
    const fastFlip = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % INTRO_SCENES.length);
    }, 115);

    let slowPan: ReturnType<typeof setInterval> | null = null;

    const toPan = setTimeout(() => {
      clearInterval(fastFlip);
      setStage('pan');
      slowPan = setInterval(() => {
        setSceneIndex((prev) => (prev + 1) % INTRO_SCENES.length);
      }, 2100);
    }, 9000);

    const toLockup = setTimeout(() => {
      if (slowPan) clearInterval(slowPan);
      setStage('lockup');
    }, 24000);

    // Fallback aligned with 38s track length in case audio never started
    const fallbackEnd = setTimeout(finishIntro, 38200);

    return () => {
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      audio.removeEventListener('ended', finishIntro);
      audio.pause();
      clearInterval(fastFlip);
      if (slowPan) clearInterval(slowPan);
      clearTimeout(toPan);
      clearTimeout(toLockup);
      clearTimeout(fallbackEnd);
    };
  }, [onFinish]);

  const currentScene = INTRO_SCENES[sceneIndex];

  // Alternate camera pan directions per scene index for Marvel Studios 3D fly-through feel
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
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ED1D24] overflow-hidden transition-opacity duration-900 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        stage === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Dynamic Camera-Pan Scene Layer */}
      <img
        key={currentScene.src}
        src={currentScene.src}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover mix-blend-multiply transition-all duration-[2000ms] ease-out ${cameraTransform} ${
          stage === 'flip'
            ? 'opacity-50'
            : stage === 'pan'
            ? 'opacity-55'
            : 'opacity-20'
        }`}
      />

      {/* Red Theater Vignette & Comic Halftone Sweep */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#5C0307]/95 via-transparent to-[#5C0307]/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(40,0,4,0.85)_100%)]" />

      {/* Center Stage: Camera Pull-Back Into Real Marvel Studios Logo */}
      <div
        className={`relative z-10 text-center px-6 select-none transition-all duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          stage === 'flip'
            ? 'scale-125 opacity-40 blur-[2px]'
            : stage === 'pan'
            ? 'scale-110 opacity-80 blur-0'
            : 'scale-100 opacity-100 blur-0'
        }`}
      >
        <MarvelLogo size="lg" showStudios />

        <div
          className={`mt-6 font-display font-bold text-xs sm:text-base tracking-[0.38em] text-[#F0B90B] uppercase transition-all duration-1000 ${
            stage === 'lockup' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          AVENGERS: SECRET WARS
        </div>
      </div>

      {/* Subtle scene caption during camera fly-through */}
      {stage === 'pan' && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 font-display text-xs tracking-[0.3em] text-white/75 uppercase">
          {currentScene.label}
        </div>
      )}

      {/* Subtle tap prompt only if browser blocked autoplay */}
      {needsTap && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 rounded-full px-4 py-1.5 bg-black/50 border border-white/25 text-[11px] tracking-wider text-white/90 uppercase whitespace-nowrap">
          Tap anywhere for Marvel Opening Theme
        </div>
      )}

      <button
        onClick={() => {
          finishedRef.current = true;
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          onFinish();
        }}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full px-5 py-2.5 bg-black/45 hover:bg-black/65 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
      >
        Skip Intro
      </button>
    </div>
  );
}
