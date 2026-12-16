import { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const LINKS = [
  { id: 'doomsday', label: '01 · Doomsday' },
  { id: 'doom-tree', label: '02 · Doom Tree' },
  { id: 'story', label: '03 · The Story' },
  { id: 'battleworld', label: '04 · Battleworld' },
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
      {/* Floating Fluid Island Nav */}
      <header className="fixed top-5 left-0 right-0 z-50 px-4 pointer-events-none">
        <div className="mx-auto w-full max-w-4xl pointer-events-auto rounded-full bg-[#0C0C10]/80 backdrop-blur-2xl border border-white/12 px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <button
            onClick={() => handleLink('hero')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <span className="w-8 h-8 rounded-full bg-[#E23636] flex items-center justify-center font-display font-extrabold text-sm text-[#F5F2EB] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
              A
            </span>
            <span className="font-display font-bold text-sm tracking-tight text-[#F5F2EB]">
              SECRET WARS
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLink(link.id)}
                className="text-xs font-medium text-[#F5F2EB]/70 hover:text-[#F5F2EB] transition-colors duration-300 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Hamburger Morph */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="md:hidden relative w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer"
          >
            <span
              className={`absolute w-4 h-[1.5px] bg-[#F5F2EB] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute w-4 h-[1.5px] bg-[#F5F2EB] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
              }`}
            />
          </button>

          {/* Desktop subtle progress pill */}
          <div className="hidden md:flex items-center gap-2">
            <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E23636] to-[#E5B94C] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[11px] font-medium text-[#F5F2EB]/60 tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#050507]/95 backdrop-blur-3xl flex flex-col items-center justify-center gap-7 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {LINKS.map((link, idx) => (
          <button
            key={link.id}
            onClick={() => handleLink(link.id)}
            style={{ transitionDelay: menuOpen ? `${idx * 60}ms` : '0ms' }}
            className={`font-display text-3xl font-bold text-[#F5F2EB] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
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
