import React from 'react';

/*
 * Animated line illustrations for each service. Pure SVG + CSS keyframes
 * (see `.illu` rules in index.css); SMIL motion paths are skipped when the
 * user prefers reduced motion.
 */

const S = '#86A2FF'; // stroke
const A = '#FFB547'; // accent
const F = 'rgba(52,97,255,0.10)'; // fill

const Frame = ({ children, label }) => {
  const pid = `dots-${label.length}-${label.charCodeAt(2)}`;
  return (
  <svg className="illu h-full w-full" viewBox="0 0 480 340" fill="none" role="img" aria-label={label}>
    <defs>
      <pattern id={pid} width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill={S} opacity="0.18" />
      </pattern>
    </defs>
    <rect width="480" height="340" fill={`url(#${pid})`} />
    {children}
  </svg>
  );
};

export const AppDevIllustration = () => {
  const lines = [
    [96, 140], [112, 210], [112, 170], [128, 240], [128, 120], [112, 190], [96, 90],
  ];
  return (
    <Frame label="Code editor assembling an application">
      <rect x="64" y="46" width="300" height="236" rx="14" fill="#0a0f1c" stroke={S} strokeOpacity="0.5" />
      <path d="M64 78h300" stroke={S} strokeOpacity="0.3" />
      {[84, 100, 116].map((x, i) => <circle key={x} cx={x} cy="62" r="4" fill={i === 0 ? A : S} opacity={i === 0 ? 1 : 0.4} />)}
      {lines.map(([x, w], i) => (
        <g key={i}>
          <text x="76" y={106 + i * 24} fill={S} opacity="0.35" fontSize="10" fontFamily="JetBrains Mono, monospace">{String(i + 1).padStart(2, '0')}</text>
          <path
            className="type-line"
            d={`M${x} ${102 + i * 24}h${w}`}
            stroke={i === 3 ? A : S}
            strokeWidth="6"
            strokeLinecap="round"
            strokeOpacity={i === 3 ? 0.9 : 0.55}
            style={{ animationDelay: `${i * 0.28}s` }}
          />
        </g>
      ))}
      <rect className="caret" x="236" y="168" width="2" height="14" fill={A} />
      {/* components snapping in */}
      <g style={{ animation: 'float-a 7s ease-in-out infinite' }}>
        <rect x="330" y="96" width="96" height="58" rx="10" fill="#111830" stroke={S} strokeOpacity="0.6" />
        <path d="M346 116h44M346 132h64" stroke={S} strokeWidth="5" strokeLinecap="round" strokeOpacity="0.5" />
      </g>
      <g style={{ animation: 'float-b 8s ease-in-out infinite' }}>
        <rect x="350" y="180" width="80" height="80" rx="10" fill="#111830" stroke={A} strokeOpacity="0.8" />
        <path d="m376 208-10 12 10 12m28-24 10 12-10 12m-8-30-8 36" stroke={A} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Frame>
  );
};

export const ModernizationIllustration = () => {
  // container grid inside the monolith → split targets
  const cells = [
    { x: 196, y: 84, tx: -110, ty: -26 },
    { x: 240, y: 84, tx: 110, ty: -26 },
    { x: 196, y: 148, tx: -150, ty: 10 },
    { x: 240, y: 148, tx: 150, ty: 10 },
    { x: 196, y: 212, tx: -100, ty: 44 },
    { x: 240, y: 212, tx: 100, ty: 44 },
  ];
  return (
    <Frame label="A monolith splitting into containers and microservices">
      <rect className="mono-fade" x="184" y="70" width="112" height="208" rx="12" fill={F} stroke={S} strokeOpacity="0.7" />
      <text className="mono-fade" x="240" y="300" textAnchor="middle" fill={S} opacity="0.6" fontSize="11" fontFamily="JetBrains Mono, monospace">LEGACY</text>
      <g className="links" stroke={S} strokeOpacity="0.5">
        <circle cx="240" cy="182" r="14" fill="#0a0f1c" stroke={A} />
        <circle cx="240" cy="182" r="4" fill={A} />
        {cells.map((c, i) => (
          <path key={i} className="flow" d={`M240 182L${c.x + 22 + c.tx} ${c.y + 22 + c.ty}`} />
        ))}
      </g>
      {cells.map((c, i) => (
        <g key={i} className="split" style={{ '--tx': `${c.tx}px`, '--ty': `${c.ty}px`, animationDelay: `${i * 0.05}s` }}>
          <rect x={c.x} y={c.y} width="44" height="44" rx="8" fill="#111830" stroke={i === 1 ? A : S} strokeOpacity="0.9" />
          <path d={`M${c.x + 12} ${c.y + 18}h20M${c.x + 12} ${c.y + 26}h12`} stroke={i === 1 ? A : S} strokeWidth="3" strokeLinecap="round" strokeOpacity="0.7" />
        </g>
      ))}
    </Frame>
  );
};

export const HostingIllustration = () => (
  <Frame label="Managed server racks with live status">
    <path
      d="M150 112c-26 0-44-18-44-40s18-40 44-40c8-22 30-36 56-36 32 0 58 22 62 52 22 2 40 20 40 42s-18 22-40 22"
      transform="translate(30 40) scale(0.9)"
      stroke={S}
      strokeOpacity="0.45"
      strokeDasharray="4 6"
    />
    {[0, 1, 2].map(r => (
      <g key={r} transform={`translate(150 ${150 + r * 44})`}>
        <rect width="180" height="34" rx="8" fill="#111830" stroke={S} strokeOpacity="0.6" />
        <path d="M16 17h70" stroke={S} strokeWidth="4" strokeLinecap="round" strokeOpacity="0.35" />
        {[0, 1, 2, 3].map(l => (
          <circle
            key={l}
            className="led"
            cx={118 + l * 14}
            cy="17"
            r="3.5"
            fill={l === 3 ? A : '#5eead4'}
            style={{ animationDelay: `${(r * 4 + l) * 0.23}s` }}
          />
        ))}
      </g>
    ))}
    <path d="M240 140v10" stroke={S} strokeOpacity="0.5" />
    <path
      className="beat"
      d="M60 300h110l14-30 16 52 14-38 10 16h216"
      stroke={A}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Frame>
);

const Cylinder = ({ x, y, w, h, accent }) => (
  <g>
    <path d={`M${x} ${y}v${h}c0 ${w * 0.18} ${w} ${w * 0.18} ${w} 0v-${h}`} fill="#111830" stroke={accent ? A : S} strokeOpacity="0.8" />
    <ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={w * 0.13} fill="#0a0f1c" stroke={accent ? A : S} strokeOpacity="0.9" />
    {[0.33, 0.66].map(f => (
      <path key={f} d={`M${x} ${y + h * f}c0 ${w * 0.18} ${w} ${w * 0.18} ${w} 0`} stroke={accent ? A : S} strokeOpacity="0.35" />
    ))}
  </g>
);

export const DatabaseIllustration = ({ reduced }) => {
  const paths = ['M176 170C240 170 260 104 318 104', 'M176 190C240 190 260 246 318 246'];
  return (
    <Frame label="Primary database replicating to high-availability replicas">
      <Cylinder x={76} y={110} w={100} h={130} accent />
      <Cylinder x={318} y={66} w={84} h={70} />
      <Cylinder x={318} y={210} w={84} h={70} />
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} stroke={S} strokeOpacity="0.25" strokeWidth="6" strokeLinecap="round" />
          <path className="flow" d={d} stroke={S} strokeOpacity="0.8" />
          {!reduced && [0, 1, 2].map(k => (
            <circle key={k} r="3.5" fill={A}>
              <animateMotion dur="2.4s" repeatCount="indefinite" begin={`${k * 0.8 + i * 0.4}s`} path={d} />
            </circle>
          ))}
        </g>
      ))}
      <text x="126" y="290" textAnchor="middle" fill={A} fontSize="11" fontFamily="JetBrains Mono, monospace">PRIMARY</text>
      <text x="360" y="58" textAnchor="middle" fill={S} opacity="0.7" fontSize="11" fontFamily="JetBrains Mono, monospace">REPLICA</text>
      <text x="360" y="318" textAnchor="middle" fill={S} opacity="0.7" fontSize="11" fontFamily="JetBrains Mono, monospace">REPLICA</text>
    </Frame>
  );
};
