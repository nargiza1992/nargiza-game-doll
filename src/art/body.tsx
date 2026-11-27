import { ink, mix } from '../lib/color';
import { CX, Y, armAxis, armJoints, armWidth, footPath, legProfile, legShape, limb, symShape, type Measures } from '../lib/geometry';
import { Piece } from './common';

export const HEAD =
  'M 128 140 C 128 66, 272 66, 272 140 C 272 198, 238 232, 200 234 C 162 232, 128 198, 128 140 Z';

const UNDER = '#fff3f7';

/** Legs, torso, neck and head. Arms are drawn later, above the clothes. */
export function BodyBase({ m, skin, uid }: { m: Measures; skin: string; uid: string }) {
  const torso = symShape(
    [
      [264, m.S - 16],
      [272, m.S - 4],
      [286, m.S],
      [Y.BUST, m.B],
      [Y.WAIST, m.W],
      [Y.HIP, m.H],
      [Y.CROTCH - 4, m.H - 6],
    ],
    { hem: 6 },
  );
  const neck = `M ${CX - 13} 200 L ${CX - 13} 262 Q ${CX - 16} 274 ${CX - 26} 278 L ${CX + 26} 278 Q ${CX + 16} 274 ${CX + 13} 262 L ${CX + 13} 200 Z`;
  const legs = ([-1, 1] as const).map((s) => legShape(s, legProfile(m), 3));
  return (
    <g>
      {legs.map((d, i) => (
        <Piece key={i} d={d} c={skin} uid={uid} sw={2} />
      ))}
      {([-1, 1] as const).map((s) => (
        <Piece key={s} d={footPath(s)} c={skin} uid={uid} sw={2} />
      ))}
      <Piece d={torso} c={skin} uid={uid} sw={2} />
      <path d={neck} fill={skin} stroke={ink(skin)} strokeWidth={2} />
      <path d={`M ${CX - 13} 232 Q ${CX} 246 ${CX + 13} 232 L ${CX + 13} 222 L ${CX - 13} 222 Z`} fill={mix(skin, '#7a3b4a', 0.18)} />
      {/* simple undergarments */}
      <Piece
        d={symShape([[298, m.B - 8], [Y.BUST, m.B + 1], [Y.BUST + 22, m.B - 3]], { neck: 5 })}
        c={UNDER}
        uid={uid}
        sw={1.6}
      />
      <Piece
        d={symShape([[Y.WAIST + 34, (m.W + m.H) / 2 + 1], [Y.HIP, m.H + 1], [Y.CROTCH + 6, m.H * 0.6]], { hem: 3 })}
        c={UNDER}
        uid={uid}
        sw={1.6}
      />
      {/* ears */}
      <ellipse cx={129} cy={160} rx={10} ry={15} fill={skin} stroke={ink(skin)} strokeWidth={2} />
      <ellipse cx={271} cy={160} rx={10} ry={15} fill={skin} stroke={ink(skin)} strokeWidth={2} />
      <Piece d={HEAD} c={skin} uid={uid} sw={2.2} />
    </g>
  );
}

/** Both arms with hands. */
export function Arms({ m, skin, uid }: { m: Measures; skin: string; uid: string }) {
  return (
    <g>
      {([-1, 1] as const).map((s) => {
        const { pts, ts } = armAxis(m, s);
        const d = limb(pts, ts.map(armWidth));
        const wrist = armJoints(m, s)[2];
        return (
          <g key={s}>
            <Piece d={d} c={skin} uid={uid} sw={2} />
            <ellipse
              cx={wrist[0] + s * 2}
              cy={wrist[1] + 16}
              rx={8.5}
              ry={12.5}
              transform={`rotate(${-s * 8} ${wrist[0] + s * 2} ${wrist[1] + 16})`}
              fill={skin}
              stroke={ink(skin)}
              strokeWidth={2}
            />
          </g>
        );
      })}
    </g>
  );
}

/** Hand position (for bags etc.). */
export function handAt(m: Measures, side: 1 | -1) {
  const w = armJoints(m, side)[2];
  return { x: w[0] + side * 2, y: w[1] + 16 };
}
