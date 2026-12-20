import type { ProjectVisualId } from '../data/portfolio';

interface ProjectArtworkProps {
  id: ProjectVisualId;
}

export function ProjectArtwork({ id }: ProjectArtworkProps) {
  if (id === 'farmer') {
    return (
      <svg
        viewBox="0 0 600 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="farmGlow" cx="52%" cy="48%" r="55%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#211B30" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#100D19" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="leafFill" x1="200" y1="70" x2="400" y2="270" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D8B4FE" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="600" height="340" fill="#151022" />
        <ellipse cx="300" cy="170" rx="260" ry="150" fill="url(#farmGlow)" />

        {/* Subtle topographic contour arcs */}
        {[95, 138, 182, 226].map((r) => (
          <circle key={r} cx="300" cy="172" r={r} stroke="#A78BFA" strokeOpacity="0.11" strokeWidth="1" />
        ))}

        {/* Vision scan reticle brackets */}
        <path d="M188 94 V76 H206" stroke="#D8B4FE" strokeOpacity="0.55" strokeWidth="1.8" />
        <path d="M412 94 V76 H394" stroke="#D8B4FE" strokeOpacity="0.55" strokeWidth="1.8" />
        <path d="M188 246 V264 H206" stroke="#D8B4FE" strokeOpacity="0.55" strokeWidth="1.8" />
        <path d="M412 246 V264 H394" stroke="#D8B4FE" strokeOpacity="0.55" strokeWidth="1.8" />

        {/* Botanical leaf geometry traced with neural veins */}
        <path
          d="M300 250 C235 225 222 146 300 84 C378 146 365 225 300 250 Z"
          fill="url(#leafFill)"
          stroke="#D8B4FE"
          strokeWidth="1.6"
          strokeOpacity="0.72"
        />
        <path d="M300 94 V254" stroke="#F5F3FF" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M300 132 L262 152 M300 132 L338 152 M300 168 L254 192 M300 168 L346 192 M300 206 L270 222 M300 206 L330 222" stroke="#D8B4FE" strokeOpacity="0.48" strokeWidth="1.1" />

        {/* Detection nodes */}
        {[
          [300, 94],
          [262, 152],
          [338, 152],
          [254, 192],
          [346, 192],
          [300, 168],
          [116, 118],
          [488, 214],
        ].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="7" fill="#A78BFA" fillOpacity="0.18" />
            <circle cx={x} cy={y} r="3" fill="#F5F3FF" />
          </g>
        ))}

        {/* Connecting weather/data telemetry curves */}
        <path d="M68 232 Q145 190 254 192" stroke="#A78BFA" strokeOpacity="0.28" strokeDasharray="4 6" strokeWidth="1.2" />
        <path d="M346 152 Q445 130 532 96" stroke="#A78BFA" strokeOpacity="0.28" strokeDasharray="4 6" strokeWidth="1.2" />
      </svg>
    );
  }

  if (id === 'resume') {
    return (
      <svg
        viewBox="0 0 600 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="resGlow" cx="62%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#100D19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="340" fill="#151022" />
        <rect width="600" height="340" fill="url(#resGlow)" />

        {/* Cascading resume document planes */}
        {[
          { x: 112, y: 74, op: 0.28 },
          { x: 138, y: 90, op: 0.48 },
          { x: 164, y: 106, op: 0.85 },
        ].map((doc, idx) => (
          <g key={idx} opacity={doc.op}>
            <rect
              x={doc.x}
              y={doc.y}
              width="138"
              height="174"
              rx="12"
              fill="#211B30"
              stroke="#A78BFA"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <rect x={doc.x + 18} y={doc.y + 24} width="64" height="8" rx="4" fill="#D8B4FE" fillOpacity="0.6" />
            <rect x={doc.x + 18} y={doc.y + 42} width="96" height="5" rx="2.5" fill="#B7AEC9" fillOpacity="0.38" />
            <rect x={doc.x + 18} y={doc.y + 62} width="102" height="5" rx="2.5" fill="#A78BFA" fillOpacity="0.28" />
            <rect x={doc.x + 18} y={doc.y + 76} width="84" height="5" rx="2.5" fill="#A78BFA" fillOpacity="0.22" />
            <rect x={doc.x + 18} y={doc.y + 98} width="98" height="5" rx="2.5" fill="#B7AEC9" fillOpacity="0.28" />
            <rect x={doc.x + 18} y={doc.y + 112} width="76" height="5" rx="2.5" fill="#B7AEC9" fillOpacity="0.22" />
            <rect x={doc.x + 18} y={doc.y + 134} width="52" height="14" rx="7" fill="#8B5CF6" fillOpacity="0.32" />
          </g>
        ))}

        {/* Flow connectors into ML vector lattice */}
        <path d="M302 150 C342 150 350 116 392 116" stroke="#D8B4FE" strokeOpacity="0.48" strokeWidth="1.3" />
        <path d="M302 178 C346 178 352 178 392 178" stroke="#A78BFA" strokeOpacity="0.42" strokeWidth="1.3" />
        <path d="M302 206 C342 206 350 240 392 240" stroke="#8B5CF6" strokeOpacity="0.38" strokeWidth="1.3" />

        {/* Structured candidate cluster nodes */}
        {[116, 178, 240].map((cy, row) => (
          <g key={cy}>
            <rect
              x="392"
              y={cy - 18}
              width="116"
              height="36"
              rx="10"
              fill={row === 0 ? '#2E2547' : '#211B30'}
              stroke={row === 0 ? '#D8B4FE' : '#A78BFA'}
              strokeOpacity={row === 0 ? 0.65 : 0.28}
              strokeWidth="1.2"
            />
            <circle cx="414" cy={cy} r="5" fill={row === 0 ? '#F5F3FF' : '#A78BFA'} fillOpacity={row === 0 ? 0.95 : 0.6} />
            <rect x="430" y={cy - 3} width={row === 0 ? 58 : row === 1 ? 46 : 36} height="6" rx="3" fill={row === 0 ? '#D8B4FE' : '#B7AEC9'} fillOpacity={row === 0 ? 0.72 : 0.4} />
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'hospital') {
    return (
      <svg
        viewBox="0 0 600 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="voiceGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.38" />
            <stop offset="58%" stopColor="#A78BFA" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#100D19" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="340" fill="#151022" />
        <circle cx="300" cy="170" r="190" fill="url(#voiceGlow)" />

        {/* Acoustic resonance concentric rings */}
        {[58, 92, 128].map((r, i) => (
          <circle
            key={r}
            cx="300"
            cy="170"
            r={r}
            stroke="#D8B4FE"
            strokeOpacity={0.34 - i * 0.09}
            strokeWidth="1.2"
          />
        ))}

        {/* Harmonic flowing soundwave ribbons */}
        <path
          d="M40 170 C110 170 130 98 190 98 C250 98 258 242 300 242 C342 242 350 98 410 98 C470 98 490 170 560 170"
          stroke="#D8B4FE"
          strokeOpacity="0.58"
          strokeWidth="1.6"
        />
        <path
          d="M40 170 C120 170 148 220 206 220 C264 220 262 118 300 118 C338 118 336 220 394 220 C452 220 480 170 560 170"
          stroke="#8B5CF6"
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />

        {/* Balanced vertical voice waveform bars */}
        {[-120, -96, -72, -48, -24, 0, 24, 48, 72, 96, 120].map((offset, idx) => {
          const heights = [22, 46, 68, 92, 60, 114, 60, 92, 68, 46, 22];
          const h = heights[idx];
          return (
            <rect
              key={offset}
              x={300 + offset - 3}
              y={170 - h / 2}
              width="6"
              height={h}
              rx="3"
              fill={offset === 0 ? '#F5F3FF' : '#A78BFA'}
              fillOpacity={offset === 0 ? 0.92 : 0.45 + (1 - Math.abs(offset) / 150) * 0.35}
            />
          );
        })}

        {/* Minimal central medical cross echo inside subtle pill node */}
        <circle cx="300" cy="170" r="18" fill="#191426" stroke="#D8B4FE" strokeOpacity="0.55" strokeWidth="1.2" />
        <path d="M300 162 V178 M292 170 H308" stroke="#F5F3FF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 600 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full object-cover"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="payGlow" cx="48%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#100D19" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="340" fill="#151022" />
      <rect width="600" height="340" fill="url(#payGlow)" />

      {/* Relational MySQL ledger frame */}
      <rect x="92" y="64" width="416" height="212" rx="16" fill="#1B152A" stroke="#A78BFA" strokeOpacity="0.28" strokeWidth="1.2" />

      {/* Header bar */}
      <rect x="92" y="64" width="416" height="40" rx="16" fill="#251E37" />
      <rect x="92" y="88" width="416" height="16" fill="#251E37" />
      <rect x="118" y="80" width="90" height="7" rx="3.5" fill="#D8B4FE" fillOpacity="0.62" />
      <rect x="256" y="80" width="60" height="7" rx="3.5" fill="#A78BFA" fillOpacity="0.32" />
      <rect x="356" y="80" width="60" height="7" rx="3.5" fill="#A78BFA" fillOpacity="0.32" />
      <rect x="444" y="80" width="40" height="7" rx="3.5" fill="#A78BFA" fillOpacity="0.32" />

      {/* Structured salary & attendance rows */}
      {[128, 162, 196, 230].map((y, idx) => (
        <g key={y}>
          <rect x="118" y={y} width="76" height="6" rx="3" fill="#F5F3FF" fillOpacity={idx === 0 ? 0.65 : 0.38} />
          <rect x="256" y={y - 4} width="64" height="14" rx="4" fill="#28203B" stroke="#A78BFA" strokeOpacity="0.2" />
          <rect x="266" y={y} width={38 - idx * 5} height="6" rx="3" fill="#A78BFA" fillOpacity="0.55" />
          <rect x="356" y={y} width={48 + (idx % 2) * 14} height="6" rx="3" fill="#D8B4FE" fillOpacity="0.5" />
          <circle cx="464" cy={y + 3} r="5" fill={idx % 2 === 0 ? '#D8B4FE' : '#8B5CF6'} fillOpacity="0.72" />
          {idx < 3 && (
            <line x1="118" y1={y + 22} x2="484" y2={y + 22} stroke="#A78BFA" strokeOpacity="0.1" strokeWidth="1" />
          )}
        </g>
      ))}
    </svg>
  );
}
