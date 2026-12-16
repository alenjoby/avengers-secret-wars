interface MarvelLogoProps {
  size?: 'sm' | 'lg';
  showStudios?: boolean;
}

export function MarvelLogo({ size = 'lg', showStudios = true }: MarvelLogoProps) {
  const isSmall = size === 'sm';

  return (
    <div className="inline-flex flex-col items-center select-none">
      {/* Classic Condensed MARVEL Red Box */}
      <svg
        viewBox="0 0 360 110"
        className={isSmall ? 'w-24 h-auto' : 'w-56 sm:w-72 md:w-80 h-auto'}
        role="img"
        aria-label="MARVEL"
      >
        <rect x="2" y="2" width="356" height="106" fill="#ED1D24" stroke="#FFFFFF" strokeWidth="3" />
        <text
          x="180"
          y="85"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Syne', 'Impact', sans-serif"
          fontWeight="800"
          fontSize="74"
          letterSpacing="-3"
          textLength="324"
          lengthAdjust="spacingAndGlyphs"
        >
          MARVEL
        </text>
      </svg>

      {showStudios && (
        <div
          className={`flex items-center justify-center gap-2 w-full mt-1.5 ${
            isSmall ? 'text-[8px]' : 'text-xs sm:text-sm'
          }`}
        >
          <span className="h-[2px] flex-1 bg-white/90" />
          <span className="font-display font-bold tracking-[0.42em] text-white uppercase">
            STUDIOS
          </span>
          <span className="h-[2px] flex-1 bg-white/90" />
        </div>
      )}
    </div>
  );
}
