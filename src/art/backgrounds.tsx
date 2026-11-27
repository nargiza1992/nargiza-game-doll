import type { ReactNode } from 'react';
import type { Tag, Text } from '../data/types';
import { Sparkle } from './common';

type BG = { id: string; name: Text; tags: Tag[]; C: (p: { uid: string }) => ReactNode };

const X0 = -40;
const W = 480;

function Sky({ id, top, bottom }: { id: string; top: string; bottom: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={X0} y={0} width={W} height={800} fill={`url(#${id})`} />
    </>
  );
}

function Cloud({ x, y, s = 1, o = 0.9 }: { x: number; y: number; s?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={o}>
      <circle cx={0} cy={0} r={22} />
      <circle cx={24} cy={-10} r={28} />
      <circle cx={52} cy={0} r={20} />
      <rect x={0} y={0} width={52} height={20} />
    </g>
  );
}

function Floor({ y, c }: { y: number; c: string }) {
  return <ellipse cx={200} cy={y} rx={110} ry={14} fill={c} opacity={0.35} />;
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: X0 + ((i * 97) % W),
  y: (i * 53) % 520,
  r: 0.8 + ((i * 7) % 5) * 0.35,
}));

export const BACKGROUNDS: BG[] = [
  {
    id: 'studio',
    name: { ru: 'Студия', en: 'Studio' },
    tags: ['casual', 'party', 'sport', 'winter', 'summer', 'fantasy'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-bg`} top="#fde4f2" bottom="#e6dcff" />
        <circle cx={200} cy={380} r={240} fill="#fff" opacity={0.35} />
        <Floor y={772} c="#b48ac9" />
        {[
          [-10, 120],
          [380, 200],
          [30, 520],
          [400, 600],
        ].map(([x, y], i) => (
          <Sparkle key={i} x={x} y={y} s={1.2} c="#fff" />
        ))}
      </g>
    ),
  },
  {
    id: 'room',
    name: { ru: 'Моя комната', en: 'My room' },
    tags: ['casual', 'winter'],
    C: ({ uid }) => (
      <g>
        <defs>
          <pattern id={`${uid}-wall`} width={40} height={40} patternUnits="userSpaceOnUse">
            <rect width={40} height={40} fill="#ffe9ef" />
            <circle cx={10} cy={10} r={3} fill="#ffc5d6" />
            <circle cx={30} cy={30} r={3} fill="#ffd9a8" />
          </pattern>
        </defs>
        <rect x={X0} y={0} width={W} height={640} fill={`url(#${uid}-wall)`} />
        <rect x={X0} y={640} width={W} height={160} fill="#d9a77e" />
        {Array.from({ length: 7 }, (_, i) => (
          <line key={i} x1={X0} y1={660 + i * 22} x2={X0 + W} y2={660 + i * 22} stroke="#c48e66" strokeWidth={2} />
        ))}
        <rect x={X0} y={628} width={W} height={14} fill="#fff" />
        <rect x={-14} y={110} width={120} height={150} rx={8} fill="#bfe6ff" stroke="#fff" strokeWidth={10} />
        <line x1={46} y1={110} x2={46} y2={260} stroke="#fff" strokeWidth={6} />
        <Cloud x={0} y={170} s={0.6} />
        <path d="M -24 100 Q 10 190 -6 270 L -24 270 Z M 116 100 Q 82 190 98 270 L 116 270 Z" fill="#f48fb1" />
        <rect x={326} y={470} width={70} height={170} rx={6} fill="#fff6e8" stroke="#e0c3a6" strokeWidth={3} />
        <path d="M 340 470 C 320 400, 380 380, 360 440 C 400 400, 420 450, 380 470 Z" fill="#7cc79a" />
        <rect x={340} y={440} width={40} height={34} rx={4} fill="#ff8a65" />
        <ellipse cx={200} cy={760} rx={190} ry={34} fill="#b39ddb" opacity={0.8} />
        <ellipse cx={200} cy={760} rx={150} ry={22} fill="#d1c4e9" opacity={0.8} />
      </g>
    ),
  },
  {
    id: 'park',
    name: { ru: 'Парк', en: 'Park' },
    tags: ['casual', 'summer', 'sport'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-sky`} top="#8fd3ff" bottom="#e7f7ff" />
        <circle cx={360} cy={90} r={40} fill="#fff59d" />
        <Cloud x={-20} y={110} />
        <Cloud x={220} y={180} s={0.7} />
        <path d={`M ${X0} 560 Q 80 470 220 540 Q 340 480 ${X0 + W} 540 L ${X0 + W} 800 L ${X0} 800 Z`} fill="#9ad97b" />
        <path d={`M ${X0} 620 Q 160 570 ${X0 + W} 640 L ${X0 + W} 800 L ${X0} 800 Z`} fill="#7cc760" />
        {[
          [-10, 470],
          [380, 450],
        ].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 10} y={y} width={20} height={130} fill="#8d6e63" />
            <circle cx={x} cy={y - 20} r={56} fill="#5fb85a" />
            <circle cx={x - 30} cy={y + 10} r={34} fill="#6cc466" />
            <circle cx={x + 30} cy={y + 6} r={36} fill="#55ad50" />
          </g>
        ))}
        <path d="M 120 800 Q 180 690 200 640 Q 220 690 280 800 Z" fill="#f2deb0" />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={X0 + 20 + ((i * 71) % 440)} cy={660 + ((i * 37) % 120)} r={5} fill={['#ff80ab', '#fff176', '#ffffff'][i % 3]} />
        ))}
      </g>
    ),
  },
  {
    id: 'beach',
    name: { ru: 'Пляж', en: 'Beach' },
    tags: ['summer'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-sky`} top="#ffcf9e" bottom="#ffeeda" />
        <circle cx={300} cy={420} r={70} fill="#ffb74d" opacity={0.9} />
        <rect x={X0} y={440} width={W} height={180} fill="#4fc3f7" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M ${X0 + i * 90} ${480 + (i % 2) * 40} q 20 -10 40 0`} fill="none" stroke="#e1f5fe" strokeWidth={4} strokeLinecap="round" />
        ))}
        <path d={`M ${X0} 600 Q 200 570 ${X0 + W} 600 L ${X0 + W} 800 L ${X0} 800 Z`} fill="#f7e1a8" />
        <path d={`M ${X0} 604 Q 200 580 ${X0 + W} 604`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
        <line x1={-4} y1={520} x2={30} y2={720} stroke="#8d6e63" strokeWidth={6} />
        <path d="M -80 540 Q -6 440 80 520 Z" fill="#ef5350" />
        <path d="M -40 520 Q -6 456 30 510 Z" fill="#fff" opacity={0.8} />
        <path d="M 350 740 l 10 -18 l 10 18 l 18 0 l -14 12 l 6 18 l -20 -10 l -20 10 l 6 -18 l -14 -12 z" fill="#ff8a65" />
      </g>
    ),
  },
  {
    id: 'stage',
    name: { ru: 'Сцена', en: 'Stage' },
    tags: ['party', 'fantasy'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-sky`} top="#2a1240" bottom="#5a2470" />
        <path d="M 120 0 L 280 0 L 360 760 L 40 760 Z" fill="#fff8e1" opacity={0.16} />
        <rect x={X0} y={690} width={W} height={110} fill="#6d3a2a" />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={X0 + i * 64} y1={690} x2={X0 + i * 64 - 20} y2={800} stroke="#4e2a1e" strokeWidth={3} />
        ))}
        <path d={`M ${X0} 0 L 40 0 Q 10 300 40 700 L ${X0} 700 Z`} fill="#c2185b" />
        <path d={`M ${X0 + W} 0 L 360 0 Q 390 300 360 700 L ${X0 + W} 700 Z`} fill="#c2185b" />
        <path d={`M ${X0} 0 L ${X0 + W} 0 L ${X0 + W} 50 Q 200 90 ${X0} 50 Z`} fill="#ad1457" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={X0 + 30 + i * 52} cy={70} r={7} fill="#ffe082" />
        ))}
        <ellipse cx={200} cy={772} rx={130} ry={18} fill="#fff8e1" opacity={0.25} />
        <Sparkle x={70} y={200} s={1.4} c="#ffe082" />
        <Sparkle x={330} y={300} s={1.1} c="#ffe082" />
      </g>
    ),
  },
  {
    id: 'winter',
    name: { ru: 'Зимний город', en: 'Winter town' },
    tags: ['winter'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-sky`} top="#5c6bc0" bottom="#c5cae9" />
        {[
          [-40, 330, 90],
          [50, 260, 70],
          [120, 380, 80],
          [200, 300, 90],
          [290, 350, 70],
          [360, 280, 80],
        ].map(([x, y, w], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={420} fill={['#7986cb', '#9fa8da', '#8c9eff'][i % 3]} />
            <rect x={x - 4} y={y - 8} width={w + 8} height={12} rx={6} fill="#fff" />
            {Array.from({ length: 8 }, (_, j) => (
              <rect key={j} x={x + 12 + (j % 2) * (w / 2 - 6)} y={y + 24 + Math.floor(j / 2) * 46} width={16} height={22} rx={3} fill={(i + j) % 3 ? '#ffe082' : '#5c6bc0'} />
            ))}
          </g>
        ))}
        <path d={`M ${X0} 640 Q 200 600 ${X0 + W} 640 L ${X0 + W} 800 L ${X0} 800 Z`} fill="#f5f7ff" />
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} cx={X0 + ((i * 89) % W)} cy={(i * 61) % 640} r={2 + (i % 3)} fill="#fff" opacity={0.9} />
        ))}
      </g>
    ),
  },
  {
    id: 'night',
    name: { ru: 'Звёздное небо', en: 'Starry night' },
    tags: ['fantasy', 'party'],
    C: ({ uid }) => (
      <g>
        <Sky id={`${uid}-sky`} top="#0d1b4c" bottom="#6a4fa3" />
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={0.9} />
        ))}
        <circle cx={330} cy={110} r={46} fill="#fff8dc" />
        <circle cx={350} cy={96} r={44} fill="#2a2a6a" opacity={0.0} />
        <circle cx={316} cy={98} r={8} fill="#efe3b8" />
        <circle cx={340} cy={126} r={6} fill="#efe3b8" />
        <Cloud x={-30} y={640} s={1.6} o={0.35} />
        <Cloud x={250} y={680} s={1.8} o={0.35} />
        <path d={`M ${X0} 720 Q 200 680 ${X0 + W} 720 L ${X0 + W} 800 L ${X0} 800 Z`} fill="#c1a7ff" opacity={0.6} />
        <Sparkle x={40} y={180} s={1.3} c="#fff59d" />
        <Sparkle x={140} y={70} s={0.9} c="#fff59d" />
        <Sparkle x={380} y={420} s={1} c="#fff59d" />
      </g>
    ),
  },
];
