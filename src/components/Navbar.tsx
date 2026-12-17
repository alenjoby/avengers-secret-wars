import { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const LINKS = [
  { id: 'doomsday', label: 'Doomsday' },
  { id: 'fate-ledger', label: 'Hero Status' },
  { id: 'doom-tree', label: 'Doom Tree' },
  { id: 'battleworld', label: 'Battleworld' },
  { id: 'story', label: 'The Story' },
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
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#060608]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => handleLink('hero')}
            className="flex items-center gap-3 cursor-pointer min-h-[40px]"
          >
            <span className="bg-[#E62429] text-white font-poster text-xl leading-none px-2.5 py-0.5 tracking-wider">
              MARVEL
            </span>
            <span className="font-poster text-lg tracking-[0.14em] text-[#F4F1EA]">
              SECRET WARS
            </span>
          </button>

          <nav className="hidden lg:flex items-center gap-7">
            {LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLink(link.id)}
                className="text-xs uppercase tracking-[0.18em] font-medium text-[#F4F1EA]/65 hover:text-white transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden relative w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <span
              className={`absolute w-5 h-[1.5px] bg-white transition-all duration-400 ${
                menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute w-5 h-[1.5px] bg-white transition-all duration-400 ${
                menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
              }`}
            />
          </button>

          <div className="hidden lg:block text-[11px] tracking-[0.2em] text-[#F4F1EA]/50 tabular-nums">
            {Math.round(progress)}% READ
          </div>
        </div>

        {/* Hairline Theater Progress Bar */}
        <div className="h-[2px] w-full bg-white/5">
          <div
            className="h-full bg-[#E62429] transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Mobile Fullscreen Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-[#060608]/98 flex flex-col items-center justify-center gap-6 transition-opacity duration-400 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => handleLink(link.id)}
            className="font-poster text-4xl tracking-wider text-white hover:text-[#E62429] transition-colors cursor-pointer min-h-[44px]"
          >
            {link.label}
          </button>
        ))}
      </div>
    </>
  );
}
