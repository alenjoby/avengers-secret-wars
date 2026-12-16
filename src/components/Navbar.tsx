import { useEffect, useState } from 'react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'doomsday-recap', label: 'DOOMSDAY' },
  { id: 'doom-tree', label: 'DOOM TREE' },
  { id: 'resistance', label: 'RESISTANCE' },
  { id: 'battleworld-atlas', label: 'BATTLEWORLD' },
  { id: 'chronicle', label: 'THE 5 ACTS' },
  { id: 'dedication', label: 'ALEN JOBY' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setProgress(pct);
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070709]/85 backdrop-blur-md border-b border-[#F2EFE9]/12'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 group cursor-pointer text-left"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 bg-[#E23636] text-[#F2EFE9] font-display text-xl leading-none tracking-wider">
            A
          </span>
          <div className="hidden sm:block">
            <div className="font-display text-lg tracking-widest text-[#F2EFE9] leading-none">
              SECRET WARS
            </div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D4AF37]">
              BATTLEWORLD // 2027
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="font-mono-tech text-xs tracking-[0.16em] text-[#F2EFE9]/70 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline-flex items-center gap-2 px-3 py-1 hairline-border bg-[#111115]/90 font-mono-tech text-[10px] tracking-[0.15em] text-[#32C46D]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#32C46D] animate-pulse" />
            LIFE-RAFT SIGNAL ACTIVE
          </span>
          <button
            onClick={() => onNavigate('chronicle')}
            className="px-4 py-1.5 bg-[#E23636] hover:bg-[#c82828] text-[#F2EFE9] font-mono-tech text-xs tracking-[0.15em] transition-colors cursor-pointer"
          >
            READ CHRONICLE
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-[#F2EFE9]/10">
        <div
          className="h-full bg-gradient-to-r from-[#E23636] via-[#D4AF37] to-[#32C46D] transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
