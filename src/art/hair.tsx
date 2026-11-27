import { ink, lighter } from '../lib/color';
import type { HairDef, RC } from '../data/types';
import { Line, Mirror, Piece } from './common';

const DOME = 'M 116 196 C 104 96, 150 54, 200 54 C 250 54, 296 96, 284 196';
const DOME_SHORT = 'M 118 178 C 106 92, 150 56, 200 56 C 250 56, 294 92, 282 178';

const FRONT = {
  blunt:
    DOME +
    ' Q 282 214 266 210 Q 262 160 264 128 Q 248 122 232 130 Q 216 120 200 128 Q 184 120 168 130 Q 152 122 136 128 Q 138 160 134 210 Q 118 214 116 196 Z',
  side:
    DOME +
    ' Q 282 208 268 204 Q 270 150 252 106 Q 236 138 198 144 Q 160 148 136 160 Q 136 186 134 206 Q 118 210 116 196 Z',
  center:
    DOME +
    ' Q 284 226 268 222 Q 270 150 240 104 Q 220 84 200 80 Q 180 84 160 104 Q 130 150 132 222 Q 116 226 116 196 Z',
  curly:
    DOME +
    ' Q 288 212 272 210 Q 278 188 264 178 Q 276 160 262 146 Q 268 124 248 124 Q 240 106 224 120 Q 212 104 200 120 Q 188 104 176 120 Q 160 106 152 124 Q 132 124 138 146 Q 124 160 136 178 Q 122 188 128 210 Q 112 212 116 196 Z',
  pixie:
    DOME_SHORT +
    ' Q 278 186 268 178 L 266 134 Q 252 112 234 126 Q 222 102 204 122 Q 186 102 172 124 Q 154 110 140 134 L 134 178 Q 122 186 118 178 Z',
};

const SHINE = 'M 158 82 Q 200 64 242 82';

function Front({ d, c, uid, strands }: { d: string; c: string; uid: string; strands?: string[] }) {
  return (
    <g>
      <Piece d={d} c={c} uid={uid} sw={2.4} />
      {strands?.map((s, i) => <Line key={i} d={s} c={ink(c)} w={1.8} o={0.45} />)}
      <Line d={SHINE} c={lighter(c, 0.6)} w={5} o={0.3} />
    </g>
  );
}

const CAP = 'M 120 150 C 108 66, 292 66, 280 150 L 282 190 Q 200 200 118 190 Z';

function Braid({ c, uid }: { c: string; uid: string }) {
  const segs = Array.from({ length: 8 }, (_, i) => ({ x: 246 + i * 2.2 + (i % 2 ? 5 : -5), y: 214 + i * 26 }));
  return (
    <g>
      {segs.map((s, i) => (
        <ellipse
          key={i}
          cx={s.x}
          cy={s.y}
          rx={16 - i * 0.6}
          ry={18}
          transform={`rotate(${i % 2 ? -22 : 22} ${s.x} ${s.y})`}
          fill={c}
          stroke={ink(c)}
          strokeWidth={2}
        />
      ))}
      <circle cx={264} cy={420} r={7} fill="#f28cb1" stroke={ink('#f28cb1')} strokeWidth={1.8} />
      <Piece d="M 256 424 Q 252 448 262 456 Q 266 446 270 456 Q 278 446 272 424 Z" c={c} uid={uid} sw={2} />
      <path d="M 240 194 Q 248 208 246 214" fill="none" stroke={ink(c)} strokeWidth={2} opacity={0.5} />
    </g>
  );
}

function cloud(cx: number, cy: number, rx: number, ry: number, n: number, bump: number): string {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    if (i === 0) {
      d += `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      continue;
    }
    const am = ((i - 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const qx = cx + Math.cos(am) * (rx + bump);
    const qy = cy + Math.sin(am) * (ry + bump);
    d += ` Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ' Z';
}

const TIE = '#f28cb1';

export const HAIRSTYLES: HairDef[] = [
  {
    id: 'long',
    name: { ru: 'Длинные прямые', en: 'Long straight' },
    tags: ['casual', 'party'],
    Back: ({ c, uid }: RC) => (
      <Piece
        d="M 118 140 C 104 60, 296 60, 282 140 C 292 220, 300 330, 298 420 Q 250 440 200 432 Q 150 440 102 420 C 100 330, 108 220, 118 140 Z"
        c={c[0]}
        uid={uid}
      />
    ),
    Front: ({ c, uid }: RC) => <Front d={FRONT.blunt} c={c[0]} uid={uid} strands={['M 168 130 Q 172 100 186 74', 'M 232 130 Q 230 100 216 74']} />,
  },
  {
    id: 'bob',
    name: { ru: 'Каре', en: 'Bob' },
    tags: ['casual', 'sport'],
    Back: ({ c, uid }: RC) => (
      <Piece d="M 116 140 C 104 60, 296 60, 284 140 C 292 190, 298 232, 292 258 Q 200 278 108 258 C 102 232, 108 190, 116 140 Z" c={c[0]} uid={uid} />
    ),
    Front: ({ c, uid }: RC) => <Front d={FRONT.blunt} c={c[0]} uid={uid} />,
  },
  {
    id: 'waves',
    name: { ru: 'Локоны', en: 'Waves' },
    tags: ['party', 'summer'],
    Back: ({ c, uid }: RC) => (
      <Piece
        d="M 118 140 C 100 60, 300 60, 282 140 C 302 190, 282 232, 302 282 C 318 332, 292 372, 308 424 Q 262 448 200 438 Q 138 448 92 424 C 108 372, 82 332, 98 282 C 118 232, 98 190, 118 140 Z"
        c={c[0]}
        uid={uid}
      />
    ),
    Front: ({ c, uid }: RC) => <Front d={FRONT.side} c={c[0]} uid={uid} strands={['M 252 110 Q 240 130 214 140', 'M 230 70 Q 250 84 262 120']} />,
  },
  {
    id: 'ponytail',
    name: { ru: 'Высокий хвост', en: 'High ponytail' },
    tags: ['sport', 'casual'],
    Back: ({ c, uid }: RC) => (
      <g>
        <Piece d="M 236 74 C 332 58, 348 212, 308 344 C 296 376, 266 356, 280 320 C 302 232, 288 150, 226 108 Z" c={c[0]} uid={uid} />
        <Piece d={CAP} c={c[0]} uid={uid} />
        <circle cx={238} cy={80} r={11} fill={TIE} stroke={ink(TIE)} strokeWidth={2} />
      </g>
    ),
    Front: ({ c, uid }: RC) => <Front d={FRONT.center} c={c[0]} uid={uid} strands={['M 200 84 Q 176 96 160 130', 'M 200 84 Q 224 96 240 130']} />,
  },
  {
    id: 'pigtails',
    name: { ru: 'Два хвостика', en: 'Pigtails' },
    tags: ['casual', 'summer'],
    Back: ({ c, uid }: RC) => {
      const tail = (
        <g>
          <Piece d="M 142 110 C 70 120, 54 250, 86 380 C 94 402, 118 392, 110 366 C 92 270, 112 182, 154 134 Z" c={c[0]} uid={uid} />
          <circle cx={140} cy={118} r={10} fill={TIE} stroke={ink(TIE)} strokeWidth={2} />
        </g>
      );
      return (
        <g>
          {tail}
          <Mirror>{tail}</Mirror>
        </g>
      );
    },
    Front: ({ c, uid }: RC) => <Front d={FRONT.blunt} c={c[0]} uid={uid} />,
  },
  {
    id: 'buns',
    name: { ru: 'Пучки', en: 'Space buns' },
    tags: ['party', 'fantasy'],
    Back: ({ c, uid }: RC) => {
      const bun = (
        <g>
          <Piece d={cloud(136, 70, 30, 30, 10, 4)} c={c[0]} uid={uid} />
          <path d="M 120 64 Q 136 50 152 66 Q 140 82 128 72" fill="none" stroke={ink(c[0])} strokeWidth={1.8} opacity={0.5} />
        </g>
      );
      return (
        <g>
          {bun}
          <Mirror>{bun}</Mirror>
          <Piece d={CAP} c={c[0]} uid={uid} />
        </g>
      );
    },
    Front: ({ c, uid }: RC) => <Front d={FRONT.side} c={c[0]} uid={uid} />,
  },
  {
    id: 'pixie',
    name: { ru: 'Пикси', en: 'Pixie' },
    tags: ['sport', 'casual'],
    Back: ({ c, uid }: RC) => <Piece d="M 120 150 C 108 70, 292 70, 280 150 L 282 186 Q 200 196 118 186 Z" c={c[0]} uid={uid} />,
    Front: ({ c, uid }: RC) => <Front d={FRONT.pixie} c={c[0]} uid={uid} strands={['M 204 122 Q 214 96 236 80']} />,
  },
  {
    id: 'curls',
    name: { ru: 'Кудряшки', en: 'Curls' },
    tags: ['party', 'summer', 'casual'],
    Back: ({ c, uid }: RC) => <Piece d={cloud(200, 168, 124, 132, 18, 14)} c={c[0]} uid={uid} />,
    Front: ({ c, uid }: RC) => <Front d={FRONT.curly} c={c[0]} uid={uid} />,
  },
  {
    id: 'braid',
    name: { ru: 'Коса', en: 'Braid' },
    tags: ['fantasy', 'winter', 'casual'],
    Back: ({ c, uid }: RC) => <Piece d={CAP} c={c[0]} uid={uid} />,
    Front: ({ c, uid }: RC) => (
      <g>
        <Braid c={c[0]} uid={uid} />
        <Front d={FRONT.center} c={c[0]} uid={uid} strands={['M 200 84 Q 176 96 160 130', 'M 200 84 Q 224 96 240 130']} />
      </g>
    ),
  },
  {
    id: 'shoulder',
    name: { ru: 'Волны до плеч', en: 'Shoulder waves' },
    tags: ['casual', 'winter'],
    Back: ({ c, uid }: RC) => (
      <Piece
        d="M 118 140 C 100 60, 300 60, 282 140 C 298 190, 282 232, 298 272 C 306 300, 296 322, 302 334 Q 200 352 98 334 C 104 322, 94 300, 102 272 C 118 232, 102 190, 118 140 Z"
        c={c[0]}
        uid={uid}
      />
    ),
    Front: ({ c, uid }: RC) => <Front d={FRONT.center} c={c[0]} uid={uid} strands={['M 200 84 Q 170 100 150 150']} />,
  },
];
