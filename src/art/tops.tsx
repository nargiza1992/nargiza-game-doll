import { ink, lighter } from '../lib/color';
import { CX, Y, bodyWidthAt, symShape } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Line, Piece, Plaid, Stripes } from './common';
import { Buttons, Sleeves, Straps, bodiceProfile, torsoProfile } from './clothes-kit';

const T = '84 232 232 228';

function neckLine(m: RC['m'], c: string, depth = 16, inset = 4) {
  return <Line d={`M ${CX - m.S + 12 + inset} 268 Q ${CX} ${266 + depth * 2 + 6} ${CX + m.S - 12 - inset} 268`} c={c} w={4} o={0.8} />;
}

export const TOPS: ItemDef[] = [
  {
    id: 'tee',
    category: 'tops',
    name: { ru: 'Футболка', en: 'T-shirt' },
    defaultColors: ['#ffffff', '#f48fb1'],
    tags: ['casual', 'summer', 'sport'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape(torsoProfile(m), { neck: 16, hem: 2 })} c={c[0]} uid={uid} />
        {neckLine(m, c[1])}
        <path d={`M ${CX - 10} 330 l 10 10 l 10 -10 a 5 5 0 0 0 -10 -6 a 5 5 0 0 0 -10 6 z`} fill={c[1]} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.3} extra={4.5} cuff={c[1]} />,
  },
  {
    id: 'cami',
    category: 'tops',
    name: { ru: 'Топ на бретелях', en: 'Cami top' },
    defaultColors: ['#b39ddb'],
    tags: ['summer', 'party'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Straps m={m} c={ink(c[0])} />
        <Piece d={symShape(bodiceProfile(m, 294, Y.WAIST + 26, 4), { neck: 4, hem: 3 })} c={c[0]} uid={uid} />
        <Line d={`M ${CX - bodyWidthAt(m, 296) + 6} 300 Q ${CX} 316 ${CX + bodyWidthAt(m, 296) - 6} 300`} c={lighter(c[0], 0.7)} w={3} o={0.9} dash="2 5" />
      </g>
    ),
  },
  {
    id: 'stripes',
    category: 'tops',
    name: { ru: 'Лонгслив в полоску', en: 'Striped long sleeve' },
    defaultColors: ['#ffffff', '#3d5a99'],
    tags: ['casual', 'winter'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <defs>
          <Stripes id={`${uid}-stripes`} a={c[0]} b={c[1]} size={20} />
        </defs>
        <Piece d={symShape(torsoProfile(m, 5), { neck: 12, hem: 2 })} c={c[1]} uid={uid} fill={`url(#${uid}-stripes)`} />
        {neckLine(m, c[1], 12)}
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[1]} uid={uid} t1={0.97} extra={4} fill={`url(#${uid}-stripes)`} />,
  },
  {
    id: 'blouse',
    category: 'tops',
    name: { ru: 'Блузка с рюшами', en: 'Ruffle blouse' },
    defaultColors: ['#fff8e1', '#f8bbd0'],
    tags: ['party', 'fantasy'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape(torsoProfile(m, 6, Y.WAIST + 30), { neck: 10, hem: 3 })} c={c[0]} uid={uid} />
        {Array.from({ length: 7 }, (_, i) => {
          const x = CX - 24 + i * 8;
          return <circle key={i} cx={x} cy={276 + Math.abs(i - 3) * -2 + 6} r={7} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.4} />;
        })}
        <Buttons c={c[1]} ys={[304, 324, 344, 364]} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.42} extra={5} puff={9} cuff={c[1]} />,
  },
  {
    id: 'sweater',
    category: 'tops',
    name: { ru: 'Уютный свитер', en: 'Cozy sweater' },
    defaultColors: ['#f6a5c0', '#ffffff'],
    tags: ['winter', 'casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => {
      const end = Y.HIP - 4;
      return (
        <g>
          <Piece d={symShape(torsoProfile(m, 9, end, 262), { neck: 8, hem: 2 })} c={c[0]} uid={uid} />
          <Piece d={symShape([[end - 16, bodyWidthAt(m, end - 16) + 9], [end, bodyWidthAt(m, end) + 9]], { hem: 2 })} c={c[0]} uid={uid} />
          {Array.from({ length: 9 }, (_, i) => (
            <Line key={i} d={`M ${CX - m.H + 4 + i * ((m.H * 2 - 8) / 8)} ${end - 14} l 0 14`} c={ink(c[0])} w={1.4} o={0.4} />
          ))}
          <path
            d={`M ${CX} 348 C ${CX - 30} 326, ${CX - 18} 300, ${CX} 316 C ${CX + 18} 300, ${CX + 30} 326, ${CX} 348 Z`}
            fill={c[1]}
            stroke={ink(c[1])}
            strokeWidth={1.6}
          />
          <Line d={`M ${CX - m.S + 18} 264 Q ${CX} 290 ${CX + m.S - 18} 264`} c={ink(c[0])} w={5} o={0.35} />
        </g>
      );
    },
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.97} extra={7} puff={2} cuff={c[0]} />,
  },
  {
    id: 'sporty',
    category: 'tops',
    name: { ru: 'Спортивный топ', en: 'Sports top' },
    defaultColors: ['#26c6da', '#ffffff'],
    tags: ['sport', 'summer'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        {([-1, 1] as const).map((s) => (
          <path
            key={s}
            d={`M ${CX + s * 14} 300 L ${CX + s * (m.S - 22)} 266 L ${CX + s * (m.S - 10)} 270 L ${CX + s * (m.B - 4)} 306 Z`}
            fill={c[0]}
            stroke={ink(c[0])}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        ))}
        <Piece d={symShape([[296, bodyWidthAt(m, 296) - 2], [Y.BUST, m.B + 3], [Y.BUST + 30, bodyWidthAt(m, Y.BUST + 30) + 3]], { neck: 6 })} c={c[0]} uid={uid} />
        <Piece d={symShape([[Y.BUST + 20, bodyWidthAt(m, Y.BUST + 20) + 3], [Y.BUST + 32, bodyWidthAt(m, Y.BUST + 32) + 3]])} c={c[1]} uid={uid} sw={1.6} />
      </g>
    ),
  },
  {
    id: 'plaid',
    category: 'tops',
    name: { ru: 'Рубашка в клетку', en: 'Plaid shirt' },
    defaultColors: ['#e57373', '#5d4037'],
    tags: ['casual', 'winter'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <defs>
          <Plaid id={`${uid}-plaid`} a={c[0]} b={c[1]} />
        </defs>
        <Piece d={symShape(torsoProfile(m, 6, Y.HIP - 6), { neck: 10, hem: 4 })} c={c[0]} uid={uid} fill={`url(#${uid}-plaid)`} />
        {([-1, 1] as const).map((s) => (
          <path
            key={s}
            d={`M ${CX + s * (m.S - 14)} 266 L ${CX + s * 2} 290 L ${CX + s * 20} 296 L ${CX + s * (m.S - 6)} 272 Z`}
            fill={c[0]}
            stroke={ink(c[0])}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        ))}
        <Line d={`M ${CX} 292 L ${CX} ${Y.HIP - 2}`} c={ink(c[0])} w={2} o={0.6} />
        <Buttons c="#fff8e1" ys={[310, 336, 362, 388]} x={CX + 5} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.97} extra={5} fill={`url(#${uid}-plaid)`} cuff={c[0]} />,
  },
  {
    id: 'offshoulder',
    category: 'tops',
    name: { ru: 'Топ с открытыми плечами', en: 'Off-shoulder top' },
    defaultColors: ['#ffcc80', '#ffffff'],
    tags: ['summer', 'party'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape(bodiceProfile(m, 298, Y.WAIST + 24, 6), { neck: 2, hem: 2 })} c={c[0]} uid={uid} />
        <Piece d={symShape([[294, bodyWidthAt(m, 294) + 6], [314, m.B + 9]], { neck: 2, hem: 4 })} c={c[1]} uid={uid} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t0={0.12} t1={0.36} extra={6} puff={6} cuff={c[1]} />,
  },
];
