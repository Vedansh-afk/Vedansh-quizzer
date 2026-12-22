export function SanskritArtwork({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Illustration of a glowing brass lamp, lotus blossom, and palm-leaf scroll for Sanskrit Deepakam"
    >
      <defs>
        <linearGradient id="san-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFBF5" />
          <stop offset="55%" stopColor="#FFF3E0" />
          <stop offset="100%" stopColor="#FDEBD0" />
        </linearGradient>
        <radialGradient id="san-glow" cx="50%" cy="46%" r="34%">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="san-brass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="san-scroll" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FDF6E3" />
          <stop offset="100%" stopColor="#F5E6C8" />
        </linearGradient>
      </defs>

      <rect width="400" height="300" fill="url(#san-bg)" />

      {/* Subtle sacred geometry rings */}
      <g fill="none" stroke="#D97706" strokeOpacity="0.18" strokeWidth="1.2">
        <circle cx="200" cy="142" r="108" strokeDasharray="4 5" />
        <circle cx="200" cy="142" r="82" />
        <circle cx="200" cy="142" r="56" />
      </g>

      {/* Halo glow */}
      <circle cx="200" cy="134" r="96" fill="url(#san-glow)" />

      {/* Lotus petals left and right */}
      <g transform="translate(88, 206)" opacity="0.95">
        <path d="M0 0 C-14 -16 -24 -24 -28 -4 C-18 4 -8 4 0 0Z" fill="#F472B6" />
        <path d="M0 0 C14 -16 24 -24 28 -4 C18 4 8 4 0 0Z" fill="#F472B6" />
        <path d="M0 2 C-12 -18 -8 -34 0 -40 C8 -34 12 -18 0 2Z" fill="#FB7185" />
        <path d="M-36 10 Q0 22 36 10 Q18 2 0 6 Q-18 2 -36 10Z" fill="#34D399" />
      </g>

      {/* Palm-leaf manuscript scroll */}
      <g transform="translate(226, 186)">
        <rect x="0" y="0" width="128" height="58" rx="6" fill="url(#san-scroll)" stroke="#C2410C" strokeOpacity="0.35" strokeWidth="1.5" />
        <line x1="16" y1="18" x2="112" y2="18" stroke="#9A3412" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="30" x2="96" y2="30" stroke="#9A3412" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
        <line x1="16" y1="42" x2="80" y2="42" stroke="#9A3412" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        <circle cx="110" cy="40" r="6" fill="#0284C7" fillOpacity="0.2" stroke="#0284C7" strokeOpacity="0.5" />
      </g>

      {/* Central Brass Diya (Deepakam) */}
      <g transform="translate(200, 152)">
        {/* Flame */}
        <path
          d="M0 -56 C14 -34 16 -14 0 -6 C-16 -14 -14 -34 0 -56Z"
          fill="#F97316"
        />
        <path
          d="M0 -42 C7 -28 8 -16 0 -10 C-8 -16 -7 -28 0 -42Z"
          fill="#FEF08A"
        />
        {/* Oil pool */}
        <ellipse cx="0" cy="2" rx="46" ry="11" fill="#FDE68A" stroke="#92400E" strokeWidth="1.4" />
        {/* Diya body */}
        <path
          d="M-50 2 C-44 34 -18 46 0 46 C18 46 44 34 50 2 C28 11 -28 11 -50 2Z"
          fill="url(#san-brass)"
          stroke="#78350F"
          strokeWidth="1.4"
        />
        {/* Spout rim highlight */}
        <path d="M-36 16 Q0 28 36 16" fill="none" stroke="#FEF3C7" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
        {/* Stand base */}
        <path d="M-18 45 L-26 56 L26 56 L18 45 Z" fill="#92400E" />
      </g>

      {/* Subtle Devanagari accent */}
      <text
        x="200"
        y="62"
        textAnchor="middle"
        fill="#9A3412"
        fontSize="19"
        fontWeight="600"
        letterSpacing="0.06em"
      >
        दीपकम् · संस्कृतम्
      </text>
    </svg>
  );
}
