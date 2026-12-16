import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MarvelLogo } from './MarvelLogo';
import { playMarvelFanfare } from '../utils/marvelFanfare';

interface MarvelIntroProps {
  onFinish: () => void;
  autoPlaySound?: boolean;
}

const FLIP_IMAGES = [
  '/avengers-secret-wars/images/hero-battleworld.jpg',
  '/avengers-secret-wars/images/stark-pod.jpg',
  '/avengers-secret-wars/images/savage-land.jpg',
  '/avengers-secret-wars/images/doomstadt-war.jpg',
  '/avengers-secret-wars/images/sacred-dawn.jpg',
];

export function MarvelIntro({ onFinish, autoPlaySound = false }: MarvelIntroProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const flipTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLIP_IMAGES.length);
    }, 110);

    if (autoPlaySound) {
      stopAudioRef.current = playMarvelFanfare();
      setSoundPlaying(true);
    }

    const fadeTimer = setTimeout(() => setFading(true), 2400);
    const doneTimer = setTimeout(() => {
      stopAudioRef.current?.();
      onFinish();
    }, 2950);

    return () => {
      clearInterval(flipTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
      stopAudioRef.current?.();
    };
  }, [autoPlaySound, onFinish]);

  const handleToggleSound = () => {
    if (soundPlaying) {
      stopAudioRef.current?.();
      stopAudioRef.current = null;
      setSoundPlaying(false);
    } else {
      stopAudioRef.current = playMarvelFanfare();
      setSoundPlaying(true);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ED1D24] transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Rapid Comic-Flip Background */}
      <img
        src={FLIP_IMAGES[frameIndex]}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-multiply scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#6E0509]/90 via-transparent to-[#6E0509]/80" />

      {/* Real Marvel Studios Vector Lockup */}
      <div className="relative z-10 text-center px-6 select-none">
        <MarvelLogo size="lg" showStudios />
        <div className="mt-4 font-display font-bold text-xs tracking-[0.3em] text-white/85 uppercase">
          FAN CHRONICLE EDITION
        </div>
      </div>

      <div className="absolute bottom-8 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 z-20 flex items-center justify-between gap-4">
        <button
          onClick={handleToggleSound}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 bg-black/40 hover:bg-black/60 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
        >
          {soundPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          {soundPlaying ? 'Fanfare Playing' : 'Play Intro BGM'}
        </button>

        <button
          onClick={() => {
            stopAudioRef.current?.();
            onFinish();
          }}
          className="rounded-full px-5 py-2.5 bg-black/40 hover:bg-black/60 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
