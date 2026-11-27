import { ink, lighter } from '../lib/color';
import { CX, Y, bodyWidthAt, halfShape, type Measures } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Line, Piece } from './common';
import { Buttons, Sleeves } from './clothes-kit';

const T = '60 228 280 330';

/** Profile pairs for an open jacket half: outer edge and the front (inner) edge. */
function jacket(m: Measures, end: number, extra: number, gap: number, flare = 0) {
  const outer: [number, number][] = [
    [262, 16],
    [266, m.S - 10],
    [276, m.S + 2],
    [Y.BUST, m.B + extra],
    [Y.WAIST, m.W + extra + 3],
  ];
  if (end > Y.WAIST + 10) outer.push([Math.min(end, Y.HIP), bodyWidthAt(m, Math.min(end, Y.HIP)) + extra]);
  if (end > Y.HIP + 10) outer.push([end, m.H + extra + flare]);
  const inner: [number, number][] = [
    [262, 16],
    [292, gap + 4],
    [Y.BUST + 10, gap + 8],
    [end, gap + 10],
  ];
  return { outer, inner };
}

function Halves({ m, c, uid, end, extra = 8, gap = 14, flare = 0 }: { m: Measures; c: string; uid: string; end: number; extra?: number; gap?: number; flare?: number }) {
  const { outer, inner } = jacket(m, end, extra, gap, flare);
  return (
    <g>
      {([-1, 1] as const).map((s) => (
        <Piece key={s} d={halfShape(s, outer, inner)} c={c} uid={uid} />
      ))}
    </g>
  );
}

function Lapels({ m, c, depth = 330, w = 30 }: { m: Measures; c: string; depth?: number; w?: number }) {
  return (
    <g>
      {([-1, 1] as const).map((s) => (
        <path
          key={s}
          d={`M ${CX + s * 18} 262 L ${CX + s * (m.S - 14)} 268 L ${CX + s * w} 300 L ${CX + s * 22} ${depth} Z`}
          fill={c}
          stroke={ink(c)}
          strokeWidth={2}
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

export const OUTERWEAR: ItemDef[] = [
  {
    id: 'denim',
    category: 'outerwear',
    name: { ru: 'Джинсовая куртка', en: 'Denim jacket' },
    defaultColors: ['#6f9bd8', '#f0a848'],
    tags: ['casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Halves m={m} c={c[0]} uid={uid} end={Y.WAIST + 22} />
        <Lapels m={m} c={c[0]} />
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <path d={`M ${CX + s * 30} 316 h ${s * 22} v 14 h ${-s * 22} z`} fill="none" stroke={c[1]} strokeWidth={1.6} strokeDasharray="3 3" />
            <Line d={`M ${CX + s * 22} ${Y.WAIST + 8} L ${CX + s * (m.W + 10)} ${Y.WAIST + 8}`} c={c[1]} w={1.6} o={0.9} dash="3 3" />
          </g>
        ))}
        <Buttons c="#d8b46a" ys={[350]} x={CX - 28} />
        <Buttons c="#d8b46a" ys={[350]} x={CX + 28} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.93} extra={7} cuff={c[0]} />,
  },
  {
    id: 'hoodie',
    category: 'outerwear',
    name: { ru: 'Худи на молнии', en: 'Zip hoodie' },
    defaultColors: ['#9575cd', '#ffffff'],
    tags: ['sport', 'casual', 'winter'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={`M ${CX - m.S + 6} 278 Q ${CX - m.S + 4} 240 ${CX} 244 Q ${CX + m.S - 4} 240 ${CX + m.S - 6} 278 Z`} c={c[0]} uid={uid} />
        <Halves m={m} c={c[0]} uid={uid} end={Y.HIP - 2} extra={10} gap={6} />
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <Line d={`M ${CX + s * 14} 278 q ${s * 2} 30 ${-s * 2} 50`} c={c[1]} w={3} o={1} />
            <path d={`M ${CX + s * 10} ${Y.WAIST + 4} L ${CX + s * (m.W + 2)} ${Y.WAIST + 10} L ${CX + s * (m.W + 8)} ${Y.HIP - 20} L ${CX + s * 12} ${Y.HIP - 20} Z`} fill="none" stroke={ink(c[0])} strokeWidth={1.8} opacity={0.6} />
          </g>
        ))}
        <Line d={`M ${CX - 8} 290 L ${CX - 8} ${Y.HIP - 4} M ${CX + 8} 290 L ${CX + 8} ${Y.HIP - 4}`} c={lighter(c[0], 0.5)} w={2} o={0.9} dash="2 2" />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.97} extra={8} puff={2} cuff={c[0]} />,
  },
  {
    id: 'coat',
    category: 'outerwear',
    name: { ru: 'Длинное пальто', en: 'Long coat' },
    defaultColors: ['#c8a27a', '#6d4c41'],
    tags: ['winter'],
    thumb: '30 228 340 440',
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Halves m={m} c={c[0]} uid={uid} end={Y.KNEE + 20} extra={10} gap={12} flare={22} />
        <Lapels m={m} c={c[0]} depth={350} w={36} />
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <path d={`M ${CX + s * (m.W + 2)} ${Y.WAIST - 6} h ${s * 10} v 14 h ${-s * 10} z`} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.4} />
            <Line d={`M ${CX + s * 30} ${Y.HIP + 10} L ${CX + s * (m.H - 2)} ${Y.HIP + 6}`} c={ink(c[0])} w={2} o={0.5} />
          </g>
        ))}
        <Buttons c={c[1]} ys={[360, 400]} x={CX - 26} />
        <Buttons c={c[1]} ys={[360, 400]} x={CX + 26} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.95} extra={8} cuff={c[1]} />,
  },
  {
    id: 'cardigan',
    category: 'outerwear',
    name: { ru: 'Короткий кардиган', en: 'Cropped cardigan' },
    defaultColors: ['#ffccbc', '#ffffff'],
    tags: ['casual', 'party'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Halves m={m} c={c[0]} uid={uid} end={Y.BUST + 26} extra={6} gap={22} />
        {([-1, 1] as const).map((s) => (
          <Line key={s} d={`M ${CX + s * 16} 264 Q ${CX + s * 24} 300 ${CX + s * 32} ${Y.BUST + 26}`} c={c[1]} w={4} o={1} />
        ))}
        <Buttons c={c[1]} ys={[318]} x={CX - 30} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.95} extra={6} puff={3} cuff={c[1]} />,
  },
];
