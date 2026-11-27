import { ink } from '../lib/color';
import { CX, Y, bodyWidthAt, sleevePath, type Measures } from '../lib/geometry';
import { Piece } from './common';

/** Torso profile for tops: from shoulders down to `end`, widened by `extra`. */
export function torsoProfile(m: Measures, extra = 4, end: number = Y.HIP - 16, top = 266): [number, number][] {
  const base: [number, number][] = [
    [top, m.S - 12],
    [top + 8, m.S],
    [290, m.S + extra * 0.4],
    [Y.BUST, m.B + extra],
    [Y.WAIST, m.W + extra + 2],
  ];
  const p = base.filter(([y]) => y < end - 8);
  p.push([end, bodyWidthAt(m, end) + extra]);
  return p;
}

/** Bodice for strappy tops/dresses: starts below the collarbone. */
export function bodiceProfile(m: Measures, top = 292, end: number = Y.WAIST, extra = 3): [number, number][] {
  const p: [number, number][] = [
    [top, bodyWidthAt(m, top) - 2],
    [Y.BUST, m.B + extra],
    [Y.WAIST, m.W + extra],
  ];
  if (end > Y.WAIST + 4) p.push([end, bodyWidthAt(m, end) + extra]);
  return p;
}

export function Sleeves({
  m,
  c,
  uid,
  t1,
  extra = 3,
  puff = 0,
  t0 = 0,
  fill,
  cuff,
}: {
  m: Measures;
  c: string;
  uid: string;
  t1: number;
  extra?: number;
  puff?: number;
  t0?: number;
  fill?: string;
  cuff?: string;
}) {
  return (
    <g>
      {([-1, 1] as const).map((s) => (
        <g key={s}>
          <Piece d={sleevePath(m, s, t1, extra, puff, t0)} c={c} uid={uid} fill={fill} />
          {cuff && <Piece d={sleevePath(m, s, t1, extra + 1.5, 0, t1 - 0.06)} c={cuff} uid={uid} />}
        </g>
      ))}
    </g>
  );
}

export function Straps({ m, c, top = 292, w = 3.5 }: { m: Measures; c: string; top?: number; w?: number }) {
  return (
    <g>
      {([-1, 1] as const).map((s) => (
        <path
          key={s}
          d={`M ${CX + s * (bodyWidthAt(m, top) - 14)} ${top + 4} Q ${CX + s * (m.S - 16)} 280 ${CX + s * (m.S - 18)} 266`}
          fill="none"
          stroke={c}
          strokeWidth={w}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

export function Buttons({ c, ys, x = CX }: { c: string; ys: number[]; x?: number }) {
  return (
    <g>
      {ys.map((y) => (
        <circle key={y} cx={x} cy={y} r={3.6} fill={c} stroke={ink(c)} strokeWidth={1.4} />
      ))}
    </g>
  );
}
