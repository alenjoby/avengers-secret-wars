import { useEffect, useState } from 'react';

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
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const flipTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % FLIP_IMAGES.length);
    }, 110);

    const fadeTimer = setTimeout(() => setFading(true), 2000);
    const doneTimer = setTimeout(() => onFinish(), 2550);

    return () => {
      clearInterval(flipTimer);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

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

      {/* Iconic Marvel Studios Lockup */}
      <div className="relative z-10 text-center px-6 select-none">
        <div className="inline-block border-[3px] border-white px-5 py-2 sm:px-8 sm:py-3 bg-[#ED1D24] shadow-[0_20px_60px_rgba(0,0,0,0.45)] mb-3">
          <span className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tight text-white">
            MARVEL
          </span>
        </div>
        <div className="font-display font-bold text-sm sm:text-base tracking-[0.45em] text-white/95 uppercase">
          FAN CHRONICLE · STUDIOS EDITION
        </div>
      </div>

      <button
        onClick={onFinish}
        className="absolute bottom-8 right-6 sm:bottom-10 sm:right-10 z-20 rounded-full px-5 py-2.5 bg-black/35 hover:bg-black/55 border border-white/30 text-xs font-semibold tracking-wider text-white uppercase cursor-pointer min-h-[44px]"
      >
        Skip Intro
      </button>
    </div>
  );
}
