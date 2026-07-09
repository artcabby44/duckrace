import type { DuckAppearance, HatType, AccessoryType } from '@/types';

interface DuckSVGProps {
  appearance: DuckAppearance;
  size?: number;
  className?: string;
  flipped?: boolean;
}

function Hat({ type, size }: { type: HatType; size: number }) {
  const s = size;
  switch (type) {
    case 'top':
      return (
        <g>
          <rect x={s * 0.32} y={s * 0.02} width={s * 0.36} height={s * 0.18} fill="#1a1a2e" rx={2} />
          <rect x={s * 0.22} y={s * 0.18} width={s * 0.56} height={s * 0.05} fill="#1a1a2e" rx={1} />
        </g>
      );
    case 'cowboy':
      return (
        <g>
          <rect x={s * 0.32} y={s * 0.06} width={s * 0.36} height={s * 0.16} fill="#78350f" rx={3} />
          <ellipse cx={s * 0.5} cy={s * 0.22} rx={s * 0.38} ry={s * 0.06} fill="#92400e" />
        </g>
      );
    case 'party':
      return (
        <g>
          <polygon
            points={`${s * 0.5},${s * -0.04} ${s * 0.3},${s * 0.22} ${s * 0.7},${s * 0.22}`}
            fill="#e11d48"
          />
          <polygon
            points={`${s * 0.5},${s * -0.04} ${s * 0.3},${s * 0.22} ${s * 0.7},${s * 0.22}`}
            fill="none" stroke="#fbbf24" strokeWidth={1} strokeDasharray="3,3"
          />
          <circle cx={s * 0.5} cy={s * -0.04} r={s * 0.04} fill="#fbbf24" />
        </g>
      );
    case 'crown':
      return (
        <g>
          <polygon
            points={`${s * 0.22},${s * 0.22} ${s * 0.28},${s * 0.04} ${s * 0.4},${s * 0.14} ${s * 0.5},${s * 0.02} ${s * 0.6},${s * 0.14} ${s * 0.72},${s * 0.04} ${s * 0.78},${s * 0.22}`}
            fill="#f59e0b"
          />
          <rect x={s * 0.22} y={s * 0.18} width={s * 0.56} height={s * 0.06} fill="#d97706" rx={1} />
        </g>
      );
    case 'cap':
      return (
        <g>
          <path d={`M${s * 0.22},${s * 0.22} Q${s * 0.5},${s * -0.02} ${s * 0.78},${s * 0.22} Z`} fill="#3b82f6" />
          <rect x={s * 0.22} y={s * 0.18} width={s * 0.56} height={s * 0.06} fill="#2563eb" rx={1} />
          <rect x={s * 0.6} y={s * 0.2} width={s * 0.24} height={s * 0.04} fill="#1d4ed8" rx={1} />
        </g>
      );
    case 'wizard':
      return (
        <g>
          <polygon
            points={`${s * 0.5},${s * -0.04} ${s * 0.28},${s * 0.22} ${s * 0.72},${s * 0.22}`}
            fill="#7c3aed"
          />
          <ellipse cx={s * 0.5} cy={s * 0.22} rx={s * 0.26} ry={s * 0.06} fill="#6d28d9" />
          <circle cx={s * 0.42} cy={s * 0.12} r={s * 0.03} fill="#fbbf24" />
          <circle cx={s * 0.56} cy={s * 0.08} r={s * 0.025} fill="#60a5fa" />
        </g>
      );
    default:
      return null;
  }
}

export function DuckSVG({ appearance, size = 80, className = '', flipped = false }: DuckSVGProps) {
  const s = size;
  const bodyColor = appearance.colorHex;
  const wingColor = bodyColor + 'BB';
  const billColor = '#FF8C00';

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      className={className}
      style={{ transform: flipped ? 'scaleX(-1)' : undefined, overflow: 'visible' }}
      aria-hidden="true"
    >
      {/* Hat (rendered behind head for some styles) */}
      <Hat type={appearance.hat} size={s} />

      {/* Body */}
      <ellipse cx={s * 0.5} cy={s * 0.65} rx={s * 0.38} ry={s * 0.28} fill={bodyColor} />

      {/* Wing */}
      <ellipse
        cx={s * 0.42} cy={s * 0.68}
        rx={s * 0.22} ry={s * 0.14}
        fill={wingColor} opacity={0.75}
      />

      {/* Tail */}
      <ellipse
        cx={s * 0.18} cy={s * 0.6}
        rx={s * 0.1} ry={s * 0.07}
        fill={bodyColor}
        transform={`rotate(-30 ${s * 0.18} ${s * 0.6})`}
      />

      {/* Head */}
      <circle cx={s * 0.68} cy={s * 0.38} r={s * 0.2} fill={bodyColor} />

      {/* Eye */}
      <circle cx={s * 0.74} cy={s * 0.33} r={s * 0.04} fill="#1e293b" />
      <circle cx={s * 0.755} cy={s * 0.315} r={s * 0.015} fill="white" />

      {/* Bill */}
      <ellipse
        cx={s * 0.87} cy={s * 0.42}
        rx={s * 0.1} ry={s * 0.055}
        fill={billColor}
        transform={`rotate(-10 ${s * 0.87} ${s * 0.42})`}
      />

      {/* Feet */}
      <ellipse cx={s * 0.42} cy={s * 0.92} rx={s * 0.09} ry={s * 0.04} fill={billColor} />
      <ellipse cx={s * 0.58} cy={s * 0.92} rx={s * 0.09} ry={s * 0.04} fill={billColor} />

      {/* Accessories */}
      {appearance.accessory === 'bowtie' && (
        <g>
          <polygon
            points={`${s * 0.6},${s * 0.52} ${s * 0.68},${s * 0.56} ${s * 0.6},${s * 0.6} ${s * 0.52},${s * 0.56}`}
            fill="#e11d48"
          />
          <circle cx={s * 0.6} cy={s * 0.56} r={s * 0.025} fill="#be185d" />
        </g>
      )}
      {appearance.accessory === 'scarf' && (
        <ellipse cx={s * 0.64} cy={s * 0.55} rx={s * 0.14} ry={s * 0.04} fill="#f97316" opacity={0.9} />
      )}
      {appearance.accessory === 'necklace' && (
        <ellipse cx={s * 0.62} cy={s * 0.57} rx={s * 0.1} ry={s * 0.025} fill="none" stroke="#fbbf24" strokeWidth={s * 0.018} />
      )}
      {appearance.accessory === 'medal' && (
        <g>
          <line x1={s * 0.62} y1={s * 0.52} x2={s * 0.62} y2={s * 0.62} stroke="#60a5fa" strokeWidth={s * 0.025} />
          <circle cx={s * 0.62} cy={s * 0.64} r={s * 0.045} fill="#f59e0b" />
          <text x={s * 0.62} y={s * 0.655} textAnchor="middle" fontSize={s * 0.055} fill="#92400e">★</text>
        </g>
      )}
    </svg>
  );
}
