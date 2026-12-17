interface MarvelLogoProps {
  size?: 'sm' | 'lg';
  showStudios?: boolean;
}

export function MarvelLogo({ size = 'lg', showStudios = true }: MarvelLogoProps) {
  const isSmall = size === 'sm';

  return (
    <div className="inline-flex flex-col items-center select-none">
      <svg
        viewBox="0 0 360 112"
        className={isSmall ? 'w-24 h-auto' : 'w-56 sm:w-72 md:w-80 h-auto'}
        role="img"
        aria-label="MARVEL"
      >
        <rect x="2" y="2" width="356" height="108" fill="#E62429" />
        <text
          x="180"
          y="92"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="'Bebas Neue', 'Impact', sans-serif"
          fontWeight="700"
          fontSize="102"
          letterSpacing="1"
          textLength="328"
          lengthAdjust="spacingAndGlyphs"
        >
          MARVEL
        </text>
      </svg>

      {showStudios && (
        <div
          className={`flex items-center justify-center gap-2.5 w-full mt-1.5 ${
            isSmall ? 'text-[9px]' : 'text-xs sm:text-sm'
          }`}
        >
          <span className="h-[1.5px] flex-1 bg-white/85" />
          <span className="font-poster tracking-[0.42em] text-white uppercase">
            STUDIOS
          </span>
          <span className="h-[1.5px] flex-1 bg-white/85" />
        </div>
      )}
    </div>
  );
}
