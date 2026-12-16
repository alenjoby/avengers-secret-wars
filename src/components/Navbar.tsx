import { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const LINKS = [
  { id: 'doomsday', label: '01 · Doomsday' },
  { id: 'doom-tree', label: '02 · Doom Tree' },
  { id: 'story', label: '03 · The Story' },
  { id: 'battleworld', label: '04 · Battleworld' },
  { id: 'easter-eggs', label: '05 · Post-Credits' },
  { id: 'dedication', label: 'Alen Joby' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-4 sm:top-5 left-0 right-0 z-40 px-3 sm:px-4 pointer-events-none">
        <div className="mx-auto w-full max-w-5xl pointer-events-auto rounded-full bg-[#140A0E]/85 backdrop-blur-2xl border border-white/12 px-3.5 sm:px-6 py-2 flex items-center justify-between gap-3 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
          <button
            onClick={() => handleLink('hero')}
            className="flex items-center gap-2.5 cursor-pointer group min-h-[40px]"
          >
            <span className="marvel-box px-2.5 py-1 rounded text-xs tracking-tighter">
              MARVEL
            </span>
            <span className="font-display font-bold text-xs sm:text-sm tracking-tight text-white">
              SECRET WARS
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-5">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLink(link.id)}
                className="text-xs font-medium text-white/75 hover:text-[#F0B90B] transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger Morph */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden relative w-11 h-11 rounded-full bg-[#ED1D24]/20 border border-[#ED1D24]/45 flex items-center justify-center cursor-pointer"
          >
            <span
              className={`absolute w-4 h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute w-4 h-[2px] bg-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
              }`}
            />
          </button>

          {/* Desktop Progress Pill */}
          <div className="hidden lg:flex items-center gap-2">
            <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ED1D24] to-[#F0B90B] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-semibold text-white/70 tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-[#0A0507]/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {LINKS.map((link, idx) => (
          <button
            key={link.id}
            onClick={() => handleLink(link.id)}
            style={{ transitionDelay: menuOpen ? `${idx * 55}ms` : '0ms' }}
            className={`font-display text-2xl sm:text-3xl font-bold text-white hover:text-[#ED1D24] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer min-h-[44px] ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
