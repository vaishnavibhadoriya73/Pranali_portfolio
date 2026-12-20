export function CuriosityVisual() {
  return (
    <div
      aria-label="Abstract orbital illustration symbolizing curiosity, learning, and innovation"
      className="relative w-full aspect-square max-w-[390px] mx-auto flex items-center justify-center rounded-3xl surface-glass overflow-hidden p-8"
    >
      {/* Subtle radial violet glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.22),rgba(16,13,25,0)_68%)]"
      />

      <svg
        viewBox="0 0 360 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#8B5CF6" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#100D19" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5F3FF" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Central ambient halo */}
        <circle cx="180" cy="180" r="108" fill="url(#coreGlow)" />

        {/* Subtle coordinate crosshairs */}
        <line x1="180" y1="24" x2="180" y2="336" stroke="#A78BFA" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="24" y1="180" x2="336" y2="180" stroke="#A78BFA" strokeOpacity="0.1" strokeWidth="1" />

        {/* Outer rotating orbit ring */}
        <g className="animate-orbit-spin" style={{ transformOrigin: '180px 180px' }}>
          <circle
            cx="180"
            cy="180"
            r="138"
            stroke="url(#ringGrad)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="180" cy="42" r="5" fill="#D8B4FE" />
          <circle cx="180" cy="42" r="11" fill="#A78BFA" fillOpacity="0.2" />
          <circle cx="318" cy="180" r="3.5" fill="#A78BFA" />
          <circle cx="82" cy="278" r="3" fill="#8B5CF6" />
        </g>

        {/* Mid tilted ellipse */}
        <g className="animate-orbit-spin-reverse" style={{ transformOrigin: '180px 180px' }}>
          <ellipse
            cx="180"
            cy="180"
            rx="106"
            ry="58"
            transform="rotate(-28 180 180)"
            stroke="#D8B4FE"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
          <ellipse
            cx="180"
            cy="180"
            rx="106"
            ry="58"
            transform="rotate(32 180 180)"
            stroke="#8B5CF6"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <circle cx="272" cy="134" r="4" fill="#F5F3FF" />
          <circle cx="88" cy="226" r="3.5" fill="#D8B4FE" />
        </g>

        {/* Inner geometric lattice diamond */}
        <circle cx="180" cy="180" r="64" stroke="#A78BFA" strokeOpacity="0.22" strokeWidth="1" />
        <polygon
          points="180,126 234,180 180,234 126,180"
          stroke="#D8B4FE"
          strokeOpacity="0.48"
          strokeWidth="1.2"
          fill="#211B30"
          fillOpacity="0.45"
        />
        <polygon
          points="180,144 216,180 180,216 144,180"
          stroke="#A78BFA"
          strokeOpacity="0.38"
          strokeWidth="1"
          fill="#8B5CF6"
          fillOpacity="0.16"
        />

        {/* Four-point luminous neural star in center */}
        <path
          d="M180 156 C181.8 171.5 188.5 178.2 204 180 C188.5 181.8 181.8 188.5 180 204 C178.2 188.5 171.5 181.8 156 180 C171.5 178.2 178.2 171.5 180 156 Z"
          fill="#F5F3FF"
          fillOpacity="0.92"
        />
      </svg>

      {/* Bottom refined editorial caption */}
      <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] font-mono tracking-[0.14em] text-[#B7AEC9]">
        <span>CURIOSITY</span>
        <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
        <span>LEARNING</span>
        <span aria-hidden="true" className="text-[#A78BFA]/50">·</span>
        <span>INNOVATION</span>
      </div>
    </div>
  );
}
