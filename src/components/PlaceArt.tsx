import type { ArtKey } from '../data/places';

/**
 * Original vector artwork, one per place.
 *
 * These are drawn for this project, so there is no third-party licence to
 * honour and nothing that can be taken down. They are the guaranteed-legal
 * baseline: when `scripts/fetch-photos.mjs` has populated public/photos with
 * real Creative Commons photography, <PlaceImage> shows that instead and these
 * become the offline/failed-load fallback.
 */

interface Props {
  art: ArtKey;
  className?: string;
}

const SKY = { a: '#0d3b66', b: '#1b6ca8', c: '#7fb3d3' };

export function PlaceArt({ art, className }: Props) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 260"
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${art}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={SKY.a} />
          <stop offset="55%" stopColor={SKY.b} />
          <stop offset="100%" stopColor={SKY.c} />
        </linearGradient>
        <linearGradient id={`gold-${art}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6c76a" />
          <stop offset="100%" stopColor="#d99a2b" />
        </linearGradient>
        <linearGradient id={`sea-${art}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a9d8f" />
          <stop offset="100%" stopColor="#14625c" />
        </linearGradient>
      </defs>

      <rect width="400" height="260" fill={`url(#sky-${art})`} />
      <circle cx="322" cy="58" r="26" fill="#ffe8b0" opacity="0.85" />
      {ART[art](art)}
    </svg>
  );
}

/** Soft cloud band reused across several scenes. */
function Clouds({ y, opacity = 0.5 }: { y: number; opacity?: number }) {
  return (
    <g opacity={opacity} fill="#ffffff">
      <ellipse cx="80" cy={y} rx="52" ry="12" />
      <ellipse cx="140" cy={y + 6} rx="40" ry="9" />
      <ellipse cx="290" cy={y - 8} rx="46" ry="10" />
    </g>
  );
}

const ART: Record<ArtKey, (k: string) => JSX.Element> = {
  goldenBridge: (k) => (
    <>
      <Clouds y={150} opacity={0.55} />
      <path d="M0 210 L90 150 L160 200 L240 140 L330 195 L400 160 V260 H0 Z" fill="#1e5f52" opacity="0.9" />
      {/* the two hands */}
      <g fill="#cfd3d6">
        <path d="M52 250 q6-70 30-86 q10-7 16 3 q7 12 2 30 l-8 53 z" />
        <path d="M348 250 q-6-70-30-86 q-10-7-16 3 q-7 12-2 30 l8 53 z" />
      </g>
      {/* golden walkway */}
      <path d="M78 176 Q200 140 322 176 L322 190 Q200 154 78 190 Z" fill={`url(#gold-${k})`} />
      <g stroke="#b3801f" strokeWidth="2" opacity="0.7">
        {[110, 145, 180, 215, 250, 285].map((x, i) => (
          <line key={x} x1={x} y1={168 - i * 0} x2={x} y2={182} />
        ))}
      </g>
    </>
  ),

  marbleMountains: () => (
    <>
      <Clouds y={120} opacity={0.35} />
      <path d="M0 260 L60 150 L110 190 L170 110 L235 185 L290 140 L340 200 L400 165 V260 Z" fill="#4a5d52" />
      <path d="M0 260 L60 150 L110 190 L170 110 L235 185 L290 140 L340 200 L400 165 V260 Z" fill="#2f4038" opacity="0.55" />
      {/* pagoda on the ridge */}
      <g fill="#e8d9b5">
        <rect x="163" y="92" width="14" height="20" />
        <path d="M156 92 h28 l-6-8 h-16 z" />
        <path d="M152 78 h36 l-8-9 h-20 z" />
      </g>
      {/* cave mouth */}
      <path d="M96 260 q22-46 44 0 z" fill="#141c19" opacity="0.85" />
    </>
  ),

  beach: (k) => (
    <>
      <Clouds y={90} opacity={0.4} />
      <rect y="150" width="400" height="60" fill={`url(#sea-${k})`} />
      <g fill="#ffffff" opacity="0.55">
        <path d="M0 178 q28-8 56 0 t56 0 t56 0 t56 0 t56 0 t60 0 v6 H0 Z" />
        <path d="M0 196 q30-7 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 v5 H0 Z" />
      </g>
      <path d="M0 206 Q200 190 400 206 V260 H0 Z" fill="#f0dfae" />
      {/* palms */}
      <g stroke="#3f6b3a" strokeWidth="5" fill="none" strokeLinecap="round">
        <path d="M330 250 q6-38 -2-58" />
        <path d="M362 252 q4-30 -2-46" />
      </g>
      <g fill="#4e8a45">
        <ellipse cx="328" cy="188" rx="30" ry="8" />
        <ellipse cx="328" cy="188" rx="8" ry="24" />
        <ellipse cx="360" cy="204" rx="24" ry="7" />
        <ellipse cx="360" cy="204" rx="7" ry="19" />
      </g>
    </>
  ),

  dragonBridge: (k) => (
    <>
      <rect y="0" width="400" height="150" fill="#0a1d3a" opacity="0.55" />
      <g fill="#ffd98a" opacity="0.9">
        {[30, 62, 96, 128, 300, 340, 372].map((x) => (
          <rect key={x} x={x} y={96} width="10" height="54" rx="2" />
        ))}
      </g>
      <rect y="196" width="400" height="64" fill="#0c2b45" />
      <g fill="#ffffff" opacity="0.18">
        <rect y="204" width="400" height="3" />
        <rect y="222" width="400" height="2" />
      </g>
      {/* dragon body arcs */}
      <path
        d="M-10 196 Q60 128 130 190 Q200 128 270 190 Q330 140 410 186"
        fill="none"
        stroke={`url(#gold-${k})`}
        strokeWidth="14"
        strokeLinecap="round"
      />
      {/* head + flame */}
      <path d="M300 168 q22-16 42-4 q-6 12-20 16 q-14 4-22-12 z" fill="#e0a53a" />
      <path d="M344 160 q26-10 44 4 q-20 4-26 14 q-8-14-18-18 z" fill="#ff7a2f" />
      <path d="M356 160 q18-6 30 4 q-14 3-18 10 q-6-10-12-14 z" fill="#ffd05a" />
    </>
  ),

  ladyBuddha: () => (
    <>
      <Clouds y={132} opacity={0.4} />
      <path d="M0 230 Q120 168 240 214 Q320 244 400 208 V260 H0 Z" fill="#2c5f4a" />
      <path d="M0 246 Q140 206 260 236 Q330 254 400 234 V260 H0 Z" fill="#1d4536" />
      {/* statue */}
      <g fill="#f3f4f2">
        <ellipse cx="200" cy="96" rx="13" ry="16" />
        <path d="M187 108 q13-8 26 0 l12 106 q-38 10 -50 0 z" />
        <path d="M200 74 q9 6 8 18 q-8-6-16 0 q-1-12 8-18 z" />
      </g>
      <ellipse cx="200" cy="216" rx="42" ry="10" fill="#dcdfe0" />
      <ellipse cx="200" cy="216" rx="42" ry="10" fill="#b9c0c2" opacity="0.5" />
    </>
  ),

  hoiAn: () => (
    <>
      <rect y="0" width="400" height="160" fill="#22143a" opacity="0.6" />
      <rect y="190" width="400" height="70" fill="#12233a" />
      {/* shophouse row */}
      <g>
        <rect x="20" y="120" width="70" height="72" fill="#e8b444" />
        <rect x="98" y="106" width="60" height="86" fill="#d9a23a" />
        <rect x="166" y="126" width="76" height="66" fill="#eec158" />
        <rect x="250" y="112" width="62" height="80" fill="#d9a23a" />
        <rect x="320" y="128" width="60" height="64" fill="#e8b444" />
      </g>
      <g fill="#5b3b1f" opacity="0.75">
        <rect x="34" y="150" width="16" height="42" />
        <rect x="118" y="140" width="16" height="52" />
        <rect x="192" y="156" width="16" height="36" />
        <rect x="270" y="146" width="16" height="46" />
        <rect x="340" y="158" width="16" height="34" />
      </g>
      {/* lanterns */}
      <g>
        {[
          [58, 62, '#e8453c'],
          [110, 48, '#f2a03d'],
          [168, 66, '#e8453c'],
          [222, 44, '#f6d55c'],
          [278, 64, '#e8453c'],
          [330, 50, '#f2a03d'],
        ].map(([x, y, c]) => (
          <g key={`${x}`}>
            <line x1={x as number} y1={0} x2={x as number} y2={y as number} stroke="#7a5a2e" strokeWidth="1.5" />
            <ellipse cx={x as number} cy={(y as number) + 12} rx="11" ry="15" fill={c as string} />
            <ellipse cx={x as number} cy={(y as number) + 12} rx="11" ry="15" fill="#fff" opacity="0.18" />
          </g>
        ))}
      </g>
      {/* reflections */}
      <g opacity="0.35">
        {[58, 110, 168, 222, 278, 330].map((x) => (
          <ellipse key={x} cx={x} cy={218} rx="9" ry="18" fill="#f2a03d" />
        ))}
      </g>
    </>
  ),

  haiVan: (k) => (
    <>
      <Clouds y={112} opacity={0.6} />
      <rect y="176" width="400" height="84" fill={`url(#sea-${k})`} />
      <path d="M0 200 Q70 120 150 176 Q210 214 260 180 Q320 140 400 190 V260 H0 Z" fill="#3d5f45" />
      <path d="M0 224 Q90 168 170 210 Q240 244 300 216 Q350 194 400 218 V260 H0 Z" fill="#28402f" />
      {/* switchback road */}
      <path
        d="M20 254 Q110 236 140 210 Q168 186 220 194 Q272 202 300 178"
        fill="none"
        stroke="#e6e2d6"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M20 254 Q110 236 140 210 Q168 186 220 194 Q272 202 300 178"
        fill="none"
        stroke="#8d8878"
        strokeWidth="1"
        strokeDasharray="6 8"
      />
    </>
  ),

  museum: () => (
    <>
      <rect y="150" width="400" height="110" fill="#e7dcc8" />
      <rect y="150" width="400" height="110" fill="#c9b998" opacity="0.4" />
      {/* colonial facade */}
      <rect x="60" y="96" width="280" height="120" fill="#f5eddd" />
      <path d="M50 96 L200 44 L350 96 Z" fill="#e0d2b8" />
      <path d="M50 96 L200 44 L350 96 Z" fill="#8d7a55" opacity="0.25" />
      <g fill="#b6a482">
        {[84, 128, 172, 216, 260, 304].map((x) => (
          <rect key={x} x={x} y="112" width="18" height="104" rx="4" />
        ))}
      </g>
      <rect x="176" y="160" width="48" height="56" fill="#5c4a2e" />
      {/* sandstone figure */}
      <g fill="#a8895f">
        <circle cx="200" cy="128" r="9" />
        <path d="M192 138 q8-5 16 0 l4 20 h-24 z" />
      </g>
    </>
  ),

  market: () => (
    <>
      <rect y="0" width="400" height="260" fill="#1a3352" opacity="0.35" />
      <rect y="188" width="400" height="72" fill="#3b3630" />
      {/* awnings */}
      <g>
        {[
          [10, '#e2574c'],
          [110, '#f0a93b'],
          [210, '#4aa8a1'],
          [310, '#e2574c'],
        ].map(([x, c]) => (
          <g key={`${x}`}>
            <path
              d={`M${x} 130 h90 v14 l-9 10 l-9-10 l-9 10 l-9-10 l-9 10 l-9-10 l-9 10 l-9-10 l-9 10 l-9-10 z`}
              fill={c as string}
            />
            <rect x={(x as number) + 4} y="130" width="82" height="6" fill="#ffffff" opacity="0.25" />
          </g>
        ))}
      </g>
      {/* produce crates */}
      <g>
        {[26, 76, 126, 176, 226, 276, 326].map((x, i) => (
          <g key={x}>
            <rect x={x} y={176} width="44" height="16" rx="3" fill="#7a5c3a" />
            <ellipse cx={x + 22} cy={174} rx="20" ry="9" fill={['#e2574c', '#f0c93b', '#6fb04a'][i % 3]} />
          </g>
        ))}
      </g>
      <g fill="#241f1a" opacity="0.7">
        <ellipse cx="120" cy="228" rx="16" ry="26" />
        <ellipse cx="260" cy="234" rx="15" ry="24" />
      </g>
    </>
  ),
};
