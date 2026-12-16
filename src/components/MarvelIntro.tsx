import { useEffect, useRef, useState } from 'react';
import { MarvelLogo } from './MarvelLogo';
import { playMarvelFanfare } from '../utils/marvelFanfare';

interface MarvelIntroProps {
  onFinish: () => void;
}

const FLIP_IMAGES = [
  '/avengers-secret-wars/images/hero-battleworld.jpg',
  '/avengers-secret-wars/images/stark-pod.jpg',
  '/avengers-secret-wars/images/savage-land.jpg',
  '/avengers-secret-wars/images/doomstadt-war.jpg',
  '/avengers-secret-wars/images/sacred-dawn.jpg',
];

export function MarvelIntro({ onFinish }: MarvelIntroProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [phase, setPhase] = useState<'flip' | 'lockup' | 'fade'>('flip');
  const stopAudioRef = useRef<(() => void) | null>(null);
  const audioStartedRef = useRef(false);

  useEffect(() => {
    const startAudio = () => {
      if (audioStartedRef.current) return;
      audioStartedRef.current = true;

      // Try local /audio/marvel-intro.mp3 if user placed one, otherwise play synthesized fanfare
      const audio = new Audio('/avengers-secret-wars/audio/marvel-intro.mp3');
      audio.volume = 0.85;
      audio
        .play()
        .then(() => {
          stopAudioRef.current = () => {
            audio.pause();
            audio.currentTime = 0;
          };
        })
        .catch(() => {
          stopAudioRef.current = playMarvelFanfare();
        });
    };

    // Attempt immediate playback; if browser blocks unmuted autoplay before first tap, unlock on first interaction
    startAudio();
    const unlock = () => startAudio();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });

    const flipTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLIP_IMAGES.length);
    }, 105);

    const lockupTimer = setTimeout(() => setPhase('lockup'), 2400);
    const fadeTimer = setTimeout(() => setPhase('fade'), 5900);
    const doneTimer = setTimeout(() => {
      stopAudioRef.current?.();
      onFinish();
    }, 6600);

    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      clearInterval(flipTimer);
      clearTimeout(lockupTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      stopAudioRef.current?.();
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ED1D24] transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        phase === 'fade' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Rapid Comic-Flip Background */}
      <img
        src={FLIP_IMAGES[frameIndex]}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover mix-blend-multiply transition-all duration-1000 ${
          phase === 'flip' ? 'opacity-45 scale-110' : 'opacity-20 scale-100'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#6E0509]/95 via-transparent to-[#6E0509]/85" />

      {/* Real Marvel Studios Vector Lockup */}
      <div
        className={`relative z-10 text-center px-6 select-none transition-all duration-1000 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          phase === 'flip' ? 'scale-95 opacity-90' : 'scale-105 opacity-100'
        }`}
      >
        <MarvelLogo size="lg" showStudios />
        <div
          className={`mt-5 font-display font-bold text-xs sm:text-sm tracking-[0.35em] text-[#F0B90B] uppercase transition-all duration-700 ${
            phase === 'lockup' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          AVENGERS: SECRET WARS
        </div>
      </div>

      <button
        onClick={() => {
          stopAudioRef.current?.();
          onFinish();
        }}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full px-5 py-2.5 bg-black/40 hover:bg-black/60 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
      >
        Skip Intro
      </button>
    </div>
  );
}
