import { ink, lighter } from '../lib/color';

/** A filled garment piece with outline and soft global shading. */
export function Piece({
  d,
  c,
  uid,
  fill,
  sw = 2.2,
  shade = true,
  opacity,
}: {
  d: string;
  c: string;
  uid: string;
  fill?: string;
  sw?: number;
  shade?: boolean;
  opacity?: number;
}) {
  return (
    <g opacity={opacity}>
      <path d={d} fill={fill ?? c} stroke={ink(c)} strokeWidth={sw} strokeLinejoin="round" />
      {shade && <path d={d} fill={`url(#${uid}-shade)`} pointerEvents="none" />}
    </g>
  );
}

/** Thin decorative line (seams, folds). */
export function Line({ d, c, w = 2, o = 0.6, dash }: { d: string; c: string; w?: number; o?: number; dash?: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={c}
      strokeWidth={w}
      strokeOpacity={o}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray={dash}
    />
  );
}

/** Gradients shared by all parts of one stage. Must be rendered once per <svg>. */
export function StageDefs({ uid }: { uid: string }) {
  return (
    <defs>
      <linearGradient id={`${uid}-shade`} gradientUnits="userSpaceOnUse" x1="110" y1="0" x2="300" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="0.42" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.7" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#2a0f20" stopOpacity="0.16" />
      </linearGradient>
      <radialGradient id={`${uid}-glow`}>
        <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

export function Stripes({ id, a, b, size = 18, ratio = 0.42, vertical = false }: { id: string; a: string; b: string; size?: number; ratio?: number; vertical?: boolean }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <rect width={size} height={size} fill={a} />
      {vertical ? <rect width={size * ratio} height={size} fill={b} /> : <rect width={size} height={size * ratio} fill={b} />}
    </pattern>
  );
}

export function Dots({ id, a, b, size = 22, r = 3.6 }: { id: string; a: string; b: string; size?: number; r?: number }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
      <rect width={size} height={size} fill={a} />
      <circle cx={size * 0.25} cy={size * 0.25} r={r} fill={b} />
      <circle cx={size * 0.75} cy={size * 0.75} r={r} fill={b} />
    </pattern>
  );
}

export function Plaid({ id, a, b }: { id: string; a: string; b: string }) {
  return (
    <pattern id={id} width={26} height={26} patternUnits="userSpaceOnUse">
      <rect width={26} height={26} fill={a} />
      <rect y={8} width={26} height={7} fill={b} opacity={0.55} />
      <rect x={8} width={7} height={26} fill={b} opacity={0.55} />
      <rect y={21} width={26} height={1.6} fill={lighter(a, 0.6)} opacity={0.7} />
      <rect x={21} width={1.6} height={26} fill={lighter(a, 0.6)} opacity={0.7} />
    </pattern>
  );
}

export function Sparkle({ x, y, s = 1, c = '#fff' }: { x: number; y: number; s?: number; c?: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -8 Q1.4 -1.4 8 0 Q1.4 1.4 0 8 Q-1.4 1.4 -8 0 Q-1.4 -1.4 0 -8 Z"
      fill={c}
    />
  );
}

/** Mirror children horizontally around the doll centre (x = 200). */
export function Mirror({ children }: { children: React.ReactNode }) {
  return <g transform="translate(400 0) scale(-1 1)">{children}</g>;
}
