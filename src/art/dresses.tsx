import { ink, lighter } from '../lib/color';
import { CX, Y, bodyWidthAt, symShape } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Dots, Line, Piece, Sparkle } from './common';
import { Sleeves, Straps, bodiceProfile, torsoProfile } from './clothes-kit';
import { pantsPath } from './bottoms';

const T = '40 236 320 540';

export const DRESSES: ItemDef[] = [
  {
    id: 'sundress',
    category: 'dresses',
    name: { ru: 'Летнее платье', en: 'Sundress' },
    defaultColors: ['#ffe082', '#ffffff'],
    tags: ['summer', 'casual'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Straps m={m} c={ink(c[0])} w={5} />
        <Piece d={symShape([[Y.WAIST - 4, m.W + 3], [Y.HIP, m.H + 14], [Y.KNEE - 34, m.H + 44]], { hem: 10 })} c={c[0]} uid={uid} />
        <Piece d={symShape(bodiceProfile(m, 294, Y.WAIST + 2, 4), { neck: 5 })} c={c[0]} uid={uid} />
        <Piece d={symShape([[Y.WAIST - 6, m.W + 5], [Y.WAIST + 6, bodyWidthAt(m, Y.WAIST + 6) + 5]])} c={c[1]} uid={uid} sw={1.6} />
        {[-0.5, 0.1, 0.6].map((k, i) => (
          <g key={i} transform={`translate(${CX + k * (m.H + 20)} ${Y.HIP + 50 + i * 18})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 5} cy={Math.sin((a * Math.PI) / 180) * 5} r={4} fill={c[1]} />
            ))}
            <circle r={3} fill="#f4a63b" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'polka',
    category: 'dresses',
    name: { ru: 'Платье в горошек', en: 'Polka-dot dress' },
    defaultColors: ['#e53950', '#ffffff'],
    tags: ['party', 'casual', 'summer'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <defs>
          <Dots id={`${uid}-dots`} a={c[0]} b={c[1]} />
        </defs>
        <Piece d={symShape([[Y.WAIST - 4, m.W + 3], [Y.HIP, m.H + 18], [Y.KNEE - 20, m.H + 52]], { hem: 10 })} c={c[0]} uid={uid} fill={`url(#${uid}-dots)`} />
        <Piece d={symShape(torsoProfile(m, 4, Y.WAIST + 2), { neck: 14 })} c={c[0]} uid={uid} fill={`url(#${uid}-dots)`} />
        <Piece d={symShape([[Y.WAIST - 6, m.W + 5], [Y.WAIST + 6, bodyWidthAt(m, Y.WAIST + 6) + 5]])} c={c[1]} uid={uid} sw={1.6} />
        <Line d={`M ${CX - m.S + 18} 270 Q ${CX} 310 ${CX + m.S - 18} 270`} c={c[1]} w={5} o={0.95} />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[0]} uid={uid} t1={0.26} extra={5} puff={4} fill={`url(#${uid}-dots)`} cuff={c[1]} />,
  },
  {
    id: 'princess',
    category: 'dresses',
    name: { ru: 'Бальное платье', en: 'Ball gown' },
    defaultColors: ['#b388ff', '#f8bbd0'],
    tags: ['fantasy', 'party'],
    thumb: '-20 236 440 540',
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape([[Y.WAIST - 4, m.W + 3], [Y.HIP, m.H + 34], [Y.KNEE, m.H + 92], [Y.SOLE - 4, m.H + 120]], { hem: 10 })} c={c[0]} uid={uid} />
        <Piece
          d={
            `M ${CX - m.W - 3} ${Y.WAIST} Q ${CX - m.H - 40} ${Y.HIP + 90} ${CX - m.H - 70} ${Y.KNEE + 10} ` +
            Array.from({ length: 6 }, (_, i) => {
              const x0 = CX - m.H - 70 + ((i + 1) * (2 * m.H + 140)) / 6;
              const xm = x0 - (2 * m.H + 140) / 12;
              return `Q ${xm} ${Y.KNEE + 46} ${x0} ${Y.KNEE + 10}`;
            }).join(' ') +
            ` Q ${CX + m.H + 40} ${Y.HIP + 90} ${CX + m.W + 3} ${Y.WAIST} Z`
          }
          c={c[1]}
          uid={uid}
        />
        <Piece d={symShape(bodiceProfile(m, 290, Y.WAIST + 2, 4), { neck: 4 })} c={c[0]} uid={uid} />
        <path d={`M ${CX} ${Y.WAIST - 2} l -8 -10 l 8 -10 l 8 10 z`} fill="#ffe57f" stroke={ink('#ffe57f')} strokeWidth={1.4} />
        {[
          [-50, 640],
          [40, 680],
          [-20, 720],
          [70, 610],
          [-80, 700],
          [10, 560],
        ].map(([dx, y], i) => (
          <Sparkle key={i} x={CX + dx} y={y} s={0.8} c={lighter(c[0], 0.75)} />
        ))}
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[1]} uid={uid} t0={0.1} t1={0.36} extra={6} puff={10} />,
  },
  {
    id: 'evening',
    category: 'dresses',
    name: { ru: 'Вечернее платье', en: 'Evening gown' },
    defaultColors: ['#1a237e', '#ffd54f'],
    tags: ['party'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece
          d={symShape(
            [
              [292, bodyWidthAt(m, 292) - 2],
              [Y.BUST, m.B + 3],
              [Y.WAIST, m.W + 3],
              [Y.HIP, m.H + 4],
              [Y.KNEE, m.H - 2],
              [Y.SOLE - 2, m.H + 22],
            ],
            { neck: 3, hem: 6 },
          )}
          c={c[0]}
          uid={uid}
        />
        <path d={`M ${CX - bodyWidthAt(m, 292) + 8} 294 L ${CX - m.S + 18} 266`} stroke={c[0]} strokeWidth={9} strokeLinecap="round" />
        <path d={`M ${CX + 22} ${Y.SOLE} L ${CX + 18} ${Y.KNEE - 40} L ${CX + 30} ${Y.SOLE}`} fill={lighter(c[0], 0.15)} stroke={ink(c[0])} strokeWidth={1.6} />
        <Line d={`M ${CX - m.H + 10} ${Y.HIP} Q ${CX - m.H + 4} ${Y.KNEE} ${CX - m.H - 4} 740`} c={lighter(c[0], 0.6)} w={6} o={0.3} />
        <Piece d={symShape([[Y.WAIST - 5, m.W + 5], [Y.WAIST + 5, bodyWidthAt(m, Y.WAIST + 5) + 5]])} c={c[1]} uid={uid} sw={1.4} />
        <Sparkle x={CX - 12} y={Y.WAIST} s={0.9} c={c[1]} />
      </g>
    ),
  },
  {
    id: 'overalls',
    category: 'dresses',
    name: { ru: 'Комбинезон с футболкой', en: 'Overalls & tee' },
    defaultColors: ['#7986cb', '#fff9c4'],
    tags: ['casual', 'sport'],
    thumb: T,
    Main: ({ m, c, uid }: RC) => (
      <g>
        <Piece d={symShape(torsoProfile(m, 4), { neck: 14, hem: 2 })} c={c[1]} uid={uid} />
        <Piece d={pantsPath(m, 6, Y.ANKLE - 30, 6)} c={c[0]} uid={uid} />
        <Piece d={symShape([[300, m.B - 18], [Y.BUST + 10, m.B - 14], [Y.WAIST, m.W]])} c={c[0]} uid={uid} />
        {([-1, 1] as const).map((s) => (
          <g key={s}>
            <path d={`M ${CX + s * (m.B - 22)} 304 L ${CX + s * (m.S - 16)} 268`} stroke={c[0]} strokeWidth={8} strokeLinecap="round" />
            <circle cx={CX + s * (m.B - 22)} cy={306} r={4} fill="#ffd54f" stroke={ink('#ffd54f')} strokeWidth={1.4} />
          </g>
        ))}
        <Piece d={`M ${CX - 16} 322 h 32 v 22 q -16 8 -32 0 z`} c={c[0]} uid={uid} sw={1.6} />
        <Line d={`M ${CX - 6} ${Y.WAIST + 10} L ${CX - 6} ${Y.CROTCH}`} c={ink(c[0])} w={1.6} o={0.5} dash="3 3" />
      </g>
    ),
    Sleeves: ({ m, c, uid }: RC) => <Sleeves m={m} c={c[1]} uid={uid} t1={0.28} extra={4.5} />,
  },
  {
    id: 'tutu',
    category: 'dresses',
    name: { ru: 'Платье балерины', en: 'Ballet tutu' },
    defaultColors: ['#f8a5c2', '#ffffff'],
    tags: ['fantasy', 'party', 'sport'],
    thumb: '20 236 360 340',
    Main: ({ m, c, uid }: RC) => {
      const tulle = (w: number, y: number, o: number) => {
        const n = 14;
        let d = `M ${CX - m.W - 4} ${Y.WAIST + 10}`;
        d += ` Q ${CX - w} ${y - 20} ${CX - w} ${y}`;
        for (let i = 1; i <= n; i++) {
          const x = CX - w + (i * 2 * w) / n;
          d += ` L ${x - w / n} ${y + 10 - (i % 2) * 4} L ${x} ${y}`;
        }
        d += ` Q ${CX + w} ${y - 20} ${CX + m.W + 4} ${Y.WAIST + 10} Z`;
        return <Piece d={d} c={c[0]} uid={uid} opacity={o} sw={1.4} />;
      };
      return (
        <g>
          <Straps m={m} c={c[0]} top={290} w={6} />
          {tulle(m.H + 70, Y.HIP + 10, 0.55)}
          {tulle(m.H + 58, Y.HIP + 2, 0.75)}
          {tulle(m.H + 44, Y.HIP - 6, 0.95)}
          <Piece d={symShape(bodiceProfile(m, 290, Y.WAIST + 12, 3), { neck: 6 })} c={c[0]} uid={uid} />
          <Line d={`M ${CX - m.W - 4} ${Y.WAIST + 10} Q ${CX} ${Y.WAIST + 16} ${CX + m.W + 4} ${Y.WAIST + 10}`} c={c[1]} w={5} o={1} />
          <Sparkle x={CX + 14} y={330} s={0.7} c={c[1]} />
          <Sparkle x={CX - 18} y={350} s={0.5} c={c[1]} />
        </g>
      );
    },
  },
];
