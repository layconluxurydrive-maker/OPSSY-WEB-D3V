interface BrandMarkProps {
  showWordmark?: boolean;
  compact?: boolean;
}

export function BrandMark({ showWordmark = true, compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 64 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? 'h-7 w-9 shrink-0' : 'h-8 w-10 shrink-0'}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="opssyCyanCobalt" x1="6" y1="6" x2="58" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D2FF" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#1A6DFF" />
          </linearGradient>
          <linearGradient id="opssySlash" x1="38" y1="4" x2="18" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" />
            <stop offset="100%" stopColor="#1A6DFF" />
          </linearGradient>
        </defs>
        {/* Left circular code loop */}
        <path
          d="M27.5 14.5C24.2 11.7 19.2 11.4 15.2 13.8C10.1 16.9 8.5 23.5 11.6 28.6C14.7 33.7 21.3 35.3 26.4 32.2"
          stroke="url(#opssyCyanCobalt)"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        {/* Right hexagonal digital frame */}
        <path
          d="M34.5 11.5L45.2 11.5C47.4 11.5 49.4 12.7 50.5 14.6L55.2 22.8C56.2 24.5 56.2 26.5 55.2 28.2L50.5 36.4C49.4 38.3 47.4 39.5 45.2 39.5L29 39.5"
          stroke="url(#opssyCyanCobalt)"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Diagonal code slash */}
        <path
          d="M40.5 6.5L20.5 41.5"
          stroke="url(#opssySlash)"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        {/* Crisp white pointer cursor */}
        <path
          d="M38.5 21.5L41.5 31.5L43.8 27.6L48.2 26.6L38.5 21.5Z"
          fill="#F4F7FB"
        />
      </svg>

      {showWordmark && (
        <span className="font-display text-base sm:text-[17px] font-bold tracking-[0.06em] text-[#F4F7FB] whitespace-nowrap">
          OPSSY <span className="font-semibold text-[#F4F7FB]/90">WEB D</span>
          <span className="text-[#00D2FF]">3</span>
          <span className="font-semibold text-[#F4F7FB]/90">V</span>
        </span>
      )}
    </span>
  );
}
