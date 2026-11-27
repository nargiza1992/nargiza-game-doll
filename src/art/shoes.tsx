import { ink } from '../lib/color';
import { CX, Y, footPath, legProfile, legShape } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Line, Piece } from './common';

const T = '140 650 120 130';
const SIDES = [-1, 1] as const;
const fx = (s: 1 | -1) => CX + s * 18;

export const SHOES: ItemDef[] = [
  {
    id: 'sneakers',
    category: 'shoes',
    name: { ru: 'Кеды', en: 'Sneakers' },
    defaultColors: ['#ff8a80', '#ffffff'],
    tags: ['sport', 'casual', 'summer'],
    thumb: T,
    Main: ({ c, uid }: RC) => (
      <g>
        {SIDES.map((s) => (
          <g key={s}>
            <Piece d={footPath(s, 3, 722)} c={c[0]} uid={uid} />
            <path d={`M ${fx(s) - 13} 756 Q ${fx(s)} 760 ${fx(s) + 13} 756 L ${fx(s) + 12} 764 Q ${fx(s)} 772 ${fx(s) - 12} 764 Z`} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.6} />
            <Line d={`M ${fx(s) - 6} 734 l 12 0 M ${fx(s) - 6} 742 l 12 0`} c={c[1]} w={2.4} o={1} />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'heels',
    category: 'shoes',
    name: { ru: 'Туфли-лодочки', en: 'Pumps' },
    defaultColors: ['#d81b60', '#ffd54f'],
    tags: ['party'],
    thumb: T,
    Main: ({ c, uid }: RC) => (
      <g>
        {SIDES.map((s) => (
          <g key={s}>
            <Piece d={footPath(s, 1.5, 740)} c={c[0]} uid={uid} />
            <path d={`M ${fx(s) - 8} 738 Q ${fx(s)} 746 ${fx(s) + 8} 738`} fill="none" stroke={ink(c[0])} strokeWidth={2} />
            <circle cx={fx(s)} cy={748} r={3} fill={c[1]} />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'boots',
    category: 'shoes',
    name: { ru: 'Высокие сапоги', en: 'Tall boots' },
    defaultColors: ['#6d4c41', '#d7ccc8'],
    tags: ['winter', 'fantasy'],
    thumb: '130 570 140 210',
    Main: ({ m, c, uid }: RC) => (
      <g>
        {SIDES.map((s) => {
          const prof = legProfile(m, 3).filter(([y]) => y >= Y.KNEE);
          return (
            <g key={s}>
              <Piece d={footPath(s, 3, 716)} c={c[0]} uid={uid} />
              <Piece d={legShape(s, [[Y.KNEE - 10, 20, 17.5], ...prof], 2)} c={c[0]} uid={uid} />
              <Piece d={legShape(s, [[Y.KNEE - 12, 20, 19], [Y.KNEE + 8, 20, 18]], 1)} c={c[1]} uid={uid} />
            </g>
          );
        })}
      </g>
    ),
  },
  {
    id: 'flats',
    category: 'shoes',
    name: { ru: 'Балетки', en: 'Ballet flats' },
    defaultColors: ['#f8bbd0', '#e91e63'],
    tags: ['casual', 'party', 'fantasy'],
    thumb: T,
    Main: ({ c, uid }: RC) => (
      <g>
        {SIDES.map((s) => (
          <g key={s}>
            <Piece d={footPath(s, 1.5, 746)} c={c[0]} uid={uid} />
            <path d={`M ${fx(s) - 6} 744 l 6 4 l 6 -4 l 0 8 l -6 -4 l -6 4 z`} fill={c[1]} stroke={ink(c[1])} strokeWidth={1} />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'sandals',
    category: 'shoes',
    name: { ru: 'Сандалии', en: 'Sandals' },
    defaultColors: ['#ffb74d', '#8d6e63'],
    tags: ['summer'],
    thumb: T,
    Main: ({ c }: RC) => (
      <g>
        {SIDES.map((s) => (
          <g key={s}>
            <path d={`M ${fx(s) - 11} 766 Q ${fx(s)} 772 ${fx(s) + 11} 766`} fill="none" stroke={c[1]} strokeWidth={4} strokeLinecap="round" />
            <path d={`M ${fx(s) - 10} 742 L ${fx(s) + 10} 742 M ${fx(s) - 10} 756 L ${fx(s) + 10} 756 M ${fx(s) - 9} 726 L ${fx(s) + 9} 726`} stroke={c[0]} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'ankle',
    category: 'shoes',
    name: { ru: 'Ботинки на шнурках', en: 'Lace-up boots' },
    defaultColors: ['#3e2723', '#212121'],
    tags: ['winter', 'casual'],
    thumb: T,
    Main: ({ c, uid }: RC) => (
      <g>
        {SIDES.map((s) => (
          <g key={s}>
            <Piece d={legShape(s, [[692, 18.5, 14], [Y.ANKLE, 18, 12.5], [750, 18, 13]], 1)} c={c[0]} uid={uid} />
            <Piece d={footPath(s, 4, 724)} c={c[0]} uid={uid} />
            <path d={`M ${fx(s) - 15} 760 L ${fx(s) + 15} 760 L ${fx(s) + 14} 770 Q ${fx(s)} 774 ${fx(s) - 14} 770 Z`} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.6} />
            <Line d={`M ${fx(s) - 5} 700 l 10 6 m -10 0 l 10 -6 M ${fx(s) - 5} 714 l 10 6 m -10 0 l 10 -6 M ${fx(s) - 5} 728 l 10 6 m -10 0 l 10 -6`} c="#f5f5f5" w={1.8} o={0.9} />
          </g>
        ))}
      </g>
    ),
  },
];
