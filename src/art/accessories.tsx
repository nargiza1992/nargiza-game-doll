import { ink, lighter } from '../lib/color';
import { CX } from '../lib/geometry';
import type { ItemDef, RC } from '../data/types';
import { Line, Mirror, Piece, Sparkle } from './common';
import { handAt } from './body';

const HEAD_T = '96 10 208 200';

export const ACCESSORIES: ItemDef[] = [
  {
    id: 'glasses',
    category: 'accessories',
    group: 'eyes',
    name: { ru: 'Очки', en: 'Glasses' },
    defaultColors: ['#8d6e63'],
    tags: ['casual', 'winter'],
    thumb: '130 130 140 80',
    Main: ({ c }: RC) => (
      <g fill="none" stroke={c[0]} strokeWidth={4}>
        <circle cx={172} cy={170} r={23} fill="#ffffff" fillOpacity={0.12} />
        <circle cx={228} cy={170} r={23} fill="#ffffff" fillOpacity={0.12} />
        <path d="M 195 166 Q 200 160 205 166 M 149 164 L 132 158 M 251 164 L 268 158" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'sunglasses',
    category: 'accessories',
    group: 'eyes',
    name: { ru: 'Очки-сердечки', en: 'Heart sunglasses' },
    defaultColors: ['#ec407a', '#4a148c'],
    tags: ['summer', 'party'],
    thumb: '130 130 140 80',
    Main: ({ c }: RC) => {
      const heart = (x: number) => `M ${x} 190 C ${x - 34} 168, ${x - 22} 140, ${x} 156 C ${x + 22} 140, ${x + 34} 168, ${x} 190 Z`;
      return (
        <g>
          <path d={heart(172)} fill={c[1]} fillOpacity={0.85} stroke={c[0]} strokeWidth={4} strokeLinejoin="round" />
          <path d={heart(228)} fill={c[1]} fillOpacity={0.85} stroke={c[0]} strokeWidth={4} strokeLinejoin="round" />
          <path d="M 194 160 Q 200 154 206 160 M 146 160 L 132 156 M 254 160 L 268 156" fill="none" stroke={c[0]} strokeWidth={4} strokeLinecap="round" />
          <path d="M 160 160 q 6 -6 12 -2" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          <path d="M 216 160 q 6 -6 12 -2" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        </g>
      );
    },
  },
  {
    id: 'earrings',
    category: 'accessories',
    group: 'ears',
    name: { ru: 'Серьги-звёздочки', en: 'Star earrings' },
    defaultColors: ['#ffd54f'],
    tags: ['party', 'fantasy'],
    thumb: '100 160 200 80',
    Main: ({ c }: RC) => {
      const e = (
        <g>
          <path d="M 124 176 L 124 192" stroke={ink(c[0])} strokeWidth={2} />
          <g transform="translate(124 200)">
            <path d="M0 -10 L3 -3 L10 -3 L4 2 L6 10 L0 5 L-6 10 L-4 2 L-10 -3 L-3 -3 Z" fill={c[0]} stroke={ink(c[0])} strokeWidth={1.4} strokeLinejoin="round" />
          </g>
        </g>
      );
      return (
        <g>
          {e}
          <Mirror>{e}</Mirror>
        </g>
      );
    },
  },
  {
    id: 'bow',
    category: 'accessories',
    group: 'head',
    name: { ru: 'Большой бант', en: 'Big bow' },
    defaultColors: ['#ff4f8b', '#ffffff'],
    tags: ['party', 'casual', 'fantasy'],
    thumb: HEAD_T,
    Main: ({ c, uid }: RC) => (
      <g transform="translate(248 70) rotate(18)">
        <Piece d="M 0 0 C -20 -30, -56 -26, -50 4 C -46 26, -18 18, 0 0 Z" c={c[0]} uid={uid} />
        <Piece d="M 0 0 C 20 -30, 56 -26, 50 4 C 46 26, 18 18, 0 0 Z" c={c[0]} uid={uid} />
        <Piece d="M -4 4 L -20 40 L -8 36 L 0 6 Z M 4 4 L 20 40 L 8 36 L 0 6 Z" c={c[0]} uid={uid} />
        <circle r={10} fill={c[1]} stroke={ink(c[1])} strokeWidth={2} />
      </g>
    ),
  },
  {
    id: 'sunhat',
    category: 'accessories',
    group: 'head',
    name: { ru: 'Соломенная шляпа', en: 'Sun hat' },
    defaultColors: ['#f3d9a4', '#ef5350'],
    tags: ['summer'],
    thumb: '40 0 320 160',
    Main: ({ c, uid }: RC) => (
      <g>
        <Piece d="M 50 104 Q 200 52 350 104 Q 360 124 300 126 Q 200 140 100 126 Q 40 124 50 104 Z" c={c[0]} uid={uid} />
        <Piece d="M 126 102 C 126 18, 274 18, 274 102 Q 200 118 126 102 Z" c={c[0]} uid={uid} />
        <Piece d="M 126 92 Q 200 106 274 92 L 275 108 Q 200 122 125 108 Z" c={c[1]} uid={uid} />
        <circle cx={262} cy={100} r={10} fill={lighter(c[1], 0.3)} stroke={ink(c[1])} strokeWidth={1.6} />
      </g>
    ),
  },
  {
    id: 'tiara',
    category: 'accessories',
    group: 'head',
    name: { ru: 'Диадема', en: 'Tiara' },
    defaultColors: ['#ffd54f', '#e91e63'],
    tags: ['fantasy', 'party'],
    thumb: '120 20 160 90',
    Main: ({ c }: RC) => (
      <g>
        <path
          d="M 142 82 L 150 54 L 166 72 L 180 40 L 200 66 L 220 40 L 234 72 L 250 54 L 258 82 Q 200 70 142 82 Z"
          fill={c[0]}
          stroke={ink(c[0])}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <circle cx={200} cy={66} r={7} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.4} />
        <circle cx={180} cy={42} r={4} fill={c[1]} />
        <circle cx={220} cy={42} r={4} fill={c[1]} />
        <Sparkle x={160} y={40} s={0.6} />
        <Sparkle x={244} y={36} s={0.5} />
      </g>
    ),
  },
  {
    id: 'headphones',
    category: 'accessories',
    group: 'head',
    name: { ru: 'Наушники', en: 'Headphones' },
    defaultColors: ['#ffffff', '#4dd0e1'],
    tags: ['sport', 'casual'],
    thumb: '96 30 208 180',
    Main: ({ c, uid }: RC) => (
      <g>
        <path d="M 120 162 C 104 56, 296 56, 280 162" fill="none" stroke={ink(c[0])} strokeWidth={14} strokeLinecap="round" />
        <path d="M 120 162 C 104 56, 296 56, 280 162" fill="none" stroke={c[0]} strokeWidth={10} strokeLinecap="round" />
        <Piece d="M 104 136 h 26 a 6 6 0 0 1 6 6 v 40 a 6 6 0 0 1 -6 6 h -26 a 12 12 0 0 1 -12 -12 v -28 a 12 12 0 0 1 12 -12 z" c={c[1]} uid={uid} />
        <Mirror>
          <Piece d="M 104 136 h 26 a 6 6 0 0 1 6 6 v 40 a 6 6 0 0 1 -6 6 h -26 a 12 12 0 0 1 -12 -12 v -28 a 12 12 0 0 1 12 -12 z" c={c[1]} uid={uid} />
        </Mirror>
      </g>
    ),
  },
  {
    id: 'catears',
    category: 'accessories',
    group: 'head',
    name: { ru: 'Кошачьи ушки', en: 'Cat ears' },
    defaultColors: ['#424242', '#f8bbd0'],
    tags: ['fantasy', 'party'],
    thumb: HEAD_T,
    Main: ({ c, uid }: RC) => {
      const ear = (
        <g>
          <Piece d="M 130 96 L 126 30 L 180 64 Z" c={c[0]} uid={uid} />
          <path d="M 136 84 L 134 44 L 168 66 Z" fill={c[1]} />
        </g>
      );
      return (
        <g>
          <path d="M 128 100 C 128 44, 272 44, 272 100" fill="none" stroke={c[0]} strokeWidth={6} />
          {ear}
          <Mirror>{ear}</Mirror>
        </g>
      );
    },
  },
  {
    id: 'scarf',
    category: 'accessories',
    group: 'neck',
    name: { ru: 'Тёплый шарф', en: 'Warm scarf' },
    defaultColors: ['#e53935', '#ffffff'],
    tags: ['winter'],
    thumb: '120 220 160 200',
    Main: ({ c, uid }: RC) => (
      <g>
        <Piece d={`M ${CX + 8} 270 L ${CX + 30} 270 L ${CX + 34} 380 L ${CX + 12} 384 Z`} c={c[0]} uid={uid} />
        <Line d={`M ${CX + 13} 350 L ${CX + 33} 348 M ${CX + 13} 362 L ${CX + 33} 360`} c={c[1]} w={4} o={1} />
        <Line d={`M ${CX + 14} 384 l -1 10 M ${CX + 20} 384 l 0 10 M ${CX + 26} 383 l 0 10 M ${CX + 32} 382 l 1 10`} c={c[0]} w={3} o={1} />
        <Piece d={`M ${CX - 36} 246 Q ${CX} 236 ${CX + 36} 246 L ${CX + 40} 272 Q ${CX} 290 ${CX - 40} 272 Z`} c={c[0]} uid={uid} />
        <Line d={`M ${CX - 38} 258 Q ${CX} 270 ${CX + 38} 258`} c={c[1]} w={4} o={1} />
      </g>
    ),
  },
  {
    id: 'necklace',
    category: 'accessories',
    group: 'chest',
    name: { ru: 'Кулон-сердце', en: 'Heart pendant' },
    defaultColors: ['#ffd54f', '#e91e63'],
    tags: ['party', 'casual'],
    thumb: '150 240 100 90',
    Main: ({ c }: RC) => (
      <g>
        <path d={`M ${CX - 22} 266 Q ${CX} 316 ${CX + 22} 266`} fill="none" stroke={c[0]} strokeWidth={2} />
        <path
          d={`M ${CX} 312 C ${CX - 16} 302, ${CX - 10} 288, ${CX} 296 C ${CX + 10} 288, ${CX + 16} 302, ${CX} 312 Z`}
          fill={c[1]}
          stroke={ink(c[1])}
          strokeWidth={1.4}
        />
      </g>
    ),
  },
  {
    id: 'bag',
    category: 'accessories',
    group: 'hand',
    name: { ru: 'Сумочка', en: 'Handbag' },
    defaultColors: ['#ab47bc', '#ffd54f'],
    tags: ['party', 'casual'],
    thumb: '230 440 120 130',
    Main: ({ m, c, uid }: RC) => {
      const h = handAt(m, 1);
      return (
        <g transform={`translate(${h.x} ${h.y})`}>
          <path d="M -14 14 Q -14 -10 0 -10 Q 14 -10 14 14" fill="none" stroke={ink(c[0])} strokeWidth={4} />
          <Piece d="M -26 12 L 26 12 L 30 52 Q 30 58 24 58 L -24 58 Q -30 58 -30 52 Z" c={c[0]} uid={uid} />
          <path d="M -26 12 L 26 12 L 20 30 L -20 30 Z" fill={lighter(c[0], 0.2)} stroke={ink(c[0])} strokeWidth={1.6} />
          <circle cy={30} r={4.5} fill={c[1]} stroke={ink(c[1])} strokeWidth={1.2} />
          <ellipse cx={0} cy={0} rx={8.5} ry={10} fill="none" />
        </g>
      );
    },
  },
  {
    id: 'wings',
    category: 'accessories',
    group: 'back',
    name: { ru: 'Крылья феи', en: 'Fairy wings' },
    defaultColors: ['#b3e5fc', '#f8bbd0'],
    tags: ['fantasy'],
    thumb: '20 180 360 300',
    Back: ({ c }: RC) => {
      const wing = (
        <g>
          <path d="M 196 300 C 120 180, 30 190, 40 260 C 48 320, 130 330, 196 310 Z" fill={c[0]} fillOpacity={0.7} stroke={ink(c[0])} strokeWidth={2} />
          <path d="M 196 318 C 130 330, 60 380, 90 420 C 120 450, 170 380, 196 330 Z" fill={c[1]} fillOpacity={0.7} stroke={ink(c[1])} strokeWidth={2} />
          <path d="M 190 302 C 140 260, 90 240, 70 250 M 190 320 C 150 350, 120 380, 104 404" fill="none" stroke="#fff" strokeWidth={2} opacity={0.8} />
          <Sparkle x={80} y={230} s={0.7} />
          <Sparkle x={110} y={400} s={0.5} />
        </g>
      );
      return (
        <g>
          {wing}
          <Mirror>{wing}</Mirror>
        </g>
      );
    },
  },
];
