interface BrandLogoProps {
  dark?: boolean;
  compact?: boolean;
}

export function BrandLogo({ dark = false, compact = false }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Custom Mountain + Sun + Road + Airplane Logo */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        className="h-11 w-11 shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="btnLogoSky" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0A192F" />
            <stop offset="100%" stopColor="#0EA5E9" />
          </linearGradient>
          <linearGradient id="btnLogoSun" x1="36" y1="10" x2="52" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#btnLogoSky)" />
        {/* Sun */}
        <circle cx="44" cy="20" r="8" fill="url(#btnLogoSun)" />
        {/* Airplane */}
        <path
          d="M14 19L23 19.5L29 13L31.5 13.5L28 19.5L34.5 20L37 17.5L39 18L37.5 21.5L39 25L37 25.5L34.5 23L28 23.5L31.5 29.5L29 30L23 23.5L14 24L16 21.5L14 19Z"
          fill="#FFFFFF"
          opacity="0.95"
        />
        {/* Mountains */}
        <path d="M7 50L23 27L35 41L44 30L57 50H7Z" fill="#FFFFFF" opacity="0.96" />
        <path d="M23 27L28 33L23.5 35L19 33L23 27Z" fill="#38BDF8" />
        {/* Winding Road */}
        <path d="M23 50C28 44 34 42 39 39C36 43 34 46 36 50H23Z" fill="#F97316" />
        <path d="M29.5 49C31 46 33 44 36 41.5" stroke="#FACC15" strokeWidth="1.5" strokeDasharray="2 2" strokeLinecap="round" />
      </svg>

      <div className="leading-tight">
        <span
          className={`block font-display text-base sm:text-lg font-extrabold tracking-tight ${
            dark ? 'text-white' : 'text-navy-900'
          }`}
        >
          BHATKANTI TOURS <span className="text-orange-500">NAGPUR</span>
        </span>
        {!compact && (
          <span
            className={`block text-[11px] font-medium tracking-wide ${
              dark ? 'text-sky-300' : 'text-sky-600'
            }`}
          >
            Your Journey, Our Passion!
          </span>
        )}
      </div>
    </div>
  );
}
