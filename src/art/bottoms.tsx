import { ink, lighter } from '../lib/color';
import { CX, Y, bodyWidthAt, legProfile, pt, spline, symShape, type Measures, type Pt } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Line, Piece } from './common';

const T = '70 350 260 430';

/** One continuous path for trousers/shorts: waist → legs → crotch. */
export function pantsPath(m: Measures, extra: number, until: number, flare = 0, top: number = Y.WAIST - 2): string {
  const legs = legProfile(m, extra, until).filter(([y]) => y > Y.HIP);
  const n = legs.length;
  const wAt = (i: number) => legs[i][2] + (flare * i) / Math.max(1, n - 1);
  const topW = bodyWidthAt(m, top) + 3;
  const outerR: Pt[] = [[CX + topW, top], [CX + m.H + extra, Y.HIP], ...legs.map(([y, c], i) => [CX + c + wAt(i), y] as Pt)];
  const innerR: Pt[] = legs.map(([y, c], i) => [CX + c - wAt(i), y] as Pt).reverse();
  const crotch: Pt = [CX, Y.CROTCH - 2];
  const innerL: Pt[] = legs.map(([y, c], i) => [CX - c + wAt(i), y] as Pt);
  const outerL: Pt[] = [...legs.map(([y, c], i) => [CX - c - wAt(i), y] as Pt).reverse(), [CX - m.H - extra, Y.HIP], [CX - topW, top]];
  const last = legs[n - 1];
  let d = `M ${pt([CX - topW, top])} L ${pt(outerR[0])}` + spline(outerR);
  d += ` Q ${pt([CX + last[1], last[0] + 6])} ${pt(innerR[0])}`;
  d += spline([...innerR, crotch, ...innerL]);
  d += ` Q ${pt([CX - last[1], last[0] + 6])} ${pt(outerL[0])}`;
  return d + spline(outerL) + ' Z';
}

function Waistband({ m, c, y = Y.WAIST - 2, h = 10 }: { m: Measures; c: string; y?: number; h?: number }) {
  return <Line d={`M ${CX - bodyWidthAt(m, y + h) - 2} ${y + h} Q ${CX} ${y + h + 3} ${CX + bodyWidthAt(m, y + h) + 2} ${y + h}`} c={ink(c)} w={2} o={0.7} />;
}

export const BOTTOMS: ItemDef[] = [
  {
    id: 'jeans',
    category: 'bottoms',
    name: { ru: 'Джинсы', en: 'Jeans' },
    defaultColors: ['#5c86c9', '#f0a848'],
    tags: ['casual', 'winter'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={pantsPath(m, 4, Y.ANKLE - 8, 3)} c={c[0]} uid={uid} />
        <Waistband m={m} c={c[0]} />
        <Line d={`M ${CX + 4} ${Y.WAIST + 8} Q ${CX + 8} ${Y.HIP} ${CX + 2} ${Y.CROTCH - 8}`} c={c[1]} w={1.6} o={0.9} dash="3 3" />
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <Line d={`M ${CX + s * (bodyWidthAt(m, Y.WAIST + 10) - 2)} ${Y.WAIST + 14} Q ${CX + s * (m.W - 6)} ${Y.WAIST + 30} ${CX + s * (m.W - 18)} ${Y.WAIST + 12}`} c={c[1]} w={1.6} o={0.9} dash="3 3" />
            <Line d={`M ${CX + s * 30} 590 l ${s * 4} 0`} c={lighter(c[0], 0.6)} w={8} o={0.35} />
            <Line d={`M ${CX + s * 26} ${Y.ANKLE - 22} L ${CX + s * 34} ${Y.ANKLE - 22}`} c={ink(c[0])} w={1.4} o={0.4} />
          </g>
        ))}
        <circle cx={CX} cy={Y.WAIST + 3} r={3.4} fill="#d8b46a" stroke={ink('#d8b46a')} strokeWidth={1.2} />
      </g>
    ),
  },
  {
    id: 'skater',
    category: 'bottoms',
    name: { ru: 'Юбка-солнце', en: 'Skater skirt' },
    defaultColors: ['#ef5b8c', '#ffffff'],
    tags: ['party', 'summer', 'casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape([[Y.WAIST - 2, m.W + 3], [Y.HIP - 20, m.H + 6], [Y.HIP + 46, m.H + 44]], { hem: 10 })} c={c[0]} uid={uid} />
        <Piece d={symShape([[Y.WAIST - 3, m.W + 4], [Y.WAIST + 9, bodyWidthAt(m, Y.WAIST + 9) + 4]])} c={c[1]} uid={uid} sw={1.6} />
        {[-0.6, -0.2, 0.2, 0.6].map((k) => (
          <Line key={k} d={`M ${CX + k * m.W} ${Y.WAIST + 16} Q ${CX + k * (m.H + 10)} ${Y.HIP} ${CX + k * (m.H + 34)} ${Y.HIP + 50}`} c={ink(c[0])} w={1.6} o={0.4} />
        ))}
      </g>
    ),
  },
  {
    id: 'pleated',
    category: 'bottoms',
    name: { ru: 'Плиссированная мини', en: 'Pleated mini' },
    defaultColors: ['#455a8f', '#ffffff'],
    tags: ['casual', 'party'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape([[Y.WAIST - 2, m.W + 3], [Y.HIP, m.H + 10], [Y.HIP + 32, m.H + 22]], { hem: 3 })} c={c[0]} uid={uid} />
        {Array.from({ length: 9 }, (_, i) => {
          const k = -1 + (i + 0.5) * (2 / 9);
          return <Line key={i} d={`M ${CX + k * m.W} ${Y.WAIST + 4} L ${CX + k * (m.H + 22)} ${Y.HIP + 32 + (1 - k * k) * 5}`} c={ink(c[0])} w={1.6} o={0.5} />;
        })}
        <Line d={`M ${CX - m.H - 16} ${Y.HIP + 20} Q ${CX} ${Y.HIP + 30} ${CX + m.H + 16} ${Y.HIP + 20}`} c={c[1]} w={3} o={0.9} />
        <Waistband m={m} c={c[0]} />
      </g>
    ),
  },
  {
    id: 'shorts',
    category: 'bottoms',
    name: { ru: 'Шорты', en: 'Shorts' },
    defaultColors: ['#f5d76e', '#ffffff'],
    tags: ['summer', 'sport', 'casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={pantsPath(m, 7, Y.CROTCH + 46, 5)} c={c[0]} uid={uid} />
        <Waistband m={m} c={c[0]} />
        {([-1, 1] as const).map((s) => (
          <Line key={s} d={`M ${CX + s * 6} ${Y.CROTCH + 36} L ${CX + s * (m.H + 14)} ${Y.CROTCH + 36}`} c={c[1]} w={3} o={0.9} />
        ))}
        <Line d={`M ${CX - 6} ${Y.WAIST + 4} Q ${CX} ${Y.WAIST + 22} ${CX + 6} ${Y.WAIST + 4}`} c={c[1]} w={2} o={0.9} />
      </g>
    ),
  },
  {
    id: 'maxi',
    category: 'bottoms',
    name: { ru: 'Юбка макси', en: 'Maxi skirt' },
    defaultColors: ['#81c784', '#fff59d'],
    tags: ['summer', 'fantasy', 'casual'],
    thumb: '40 350 320 430',
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape([[Y.WAIST - 2, m.W + 3], [Y.HIP, m.H + 8], [Y.KNEE, m.H + 32], [Y.ANKLE - 6, m.H + 50]], { hem: 8 })} c={c[0]} uid={uid} />
        <Piece d={symShape([[Y.ANKLE - 38, m.H + 46], [Y.ANKLE - 6, m.H + 50]], { hem: 8 })} c={c[1]} uid={uid} sw={1.6} />
        {[-0.5, 0, 0.5].map((k) => (
          <Line key={k} d={`M ${CX + k * m.W} ${Y.HIP} Q ${CX + k * (m.H + 30)} ${Y.KNEE} ${CX + k * (m.H + 44)} ${Y.ANKLE - 40}`} c={ink(c[0])} w={1.6} o={0.35} />
        ))}
        <Waistband m={m} c={c[0]} />
      </g>
    ),
  },
  {
    id: 'track',
    category: 'bottoms',
    name: { ru: 'Спортивные брюки', en: 'Track pants' },
    defaultColors: ['#37474f', '#ffffff'],
    tags: ['sport', 'winter', 'casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => {
      const legs = legProfile(m, 7, Y.ANKLE - 4).filter(([y]) => y > Y.HIP);
      return (
        <g>
          <Piece d={pantsPath(m, 7, Y.ANKLE - 4, -1)} c={c[0]} uid={uid} />
          {([-1, 1] as const).map((s) => {
            const pts: Pt[] = [[CX + s * (m.H + 5), Y.HIP], ...legs.map(([y, cc, w]) => [CX + s * (cc + w - 4), y] as Pt)];
            return <path key={s} d={`M ${pt(pts[0])}` + spline(pts)} fill="none" stroke={c[1]} strokeWidth={4} />;
          })}
          <Waistband m={m} c={c[0]} h={12} />
          <Line d={`M ${CX - 4} ${Y.WAIST + 10} q -4 14 -8 18 M ${CX + 4} ${Y.WAIST + 10} q 4 14 8 18`} c={c[1]} w={1.8} o={0.9} />
        </g>
      );
    },
  },
];
