import type { ReactNode } from 'react';
import { darker, ink, mix } from '../lib/color';
import type { Text } from '../data/types';
import { Mirror, Sparkle } from './common';

const LASH = '#2e1d26';

interface EyeProps {
  iris: string;
  skin: string;
  uid: string;
}

/** Draws the left eye; the right eye is a mirror copy. */
function Both({ children }: { children: ReactNode }) {
  return (
    <g>
      {children}
      <Mirror>{children}</Mirror>
    </g>
  );
}

function Iris({ iris, cx = 173, cy = 172, rx = 13, ry = 16 }: { iris: string; cx?: number; cy?: number; rx?: number; ry?: number }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={iris} />
      <ellipse cx={cx} cy={cy - ry * 0.35} rx={rx} ry={ry * 0.62} fill={darker(iris, 0.35)} opacity={0.55} />
      <ellipse cx={cx} cy={cy + ry * 0.45} rx={rx * 0.7} ry={ry * 0.35} fill={mix(iris, '#ffffff', 0.35)} opacity={0.6} />
      <ellipse cx={cx} cy={cy + 1} rx={rx * 0.48} ry={ry * 0.5} fill="#24141d" />
      <circle cx={cx - rx * 0.45} cy={cy - ry * 0.4} r={rx * 0.36} fill="#fff" />
      <circle cx={cx + rx * 0.4} cy={cy + ry * 0.45} r={rx * 0.16} fill="#fff" />
    </g>
  );
}

export const EYES: { id: string; name: Text; C: (p: EyeProps) => ReactNode }[] = [
  {
    id: 'round',
    name: { ru: 'Круглые', en: 'Round' },
    C: ({ iris }) => (
      <Both>
        <ellipse cx={172} cy={170} rx={17} ry={20} fill="#fff" stroke={ink('#ffffff')} strokeWidth={1.4} />
        <Iris iris={iris} />
        <path d="M 151 163 Q 168 142 193 158" fill="none" stroke={LASH} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M 154 160 L 145 153 M 158 155 L 151 147" stroke={LASH} strokeWidth={2.6} strokeLinecap="round" />
      </Both>
    ),
  },
  {
    id: 'almond',
    name: { ru: 'Миндаль', en: 'Almond' },
    C: ({ iris, uid }) => (
      <Both>
        <defs>
          <clipPath id={`${uid}-almond`}>
            <path d="M 150 172 Q 168 148 194 166 Q 174 190 150 172 Z" />
          </clipPath>
        </defs>
        <path d="M 150 172 Q 168 148 194 166 Q 174 190 150 172 Z" fill="#fff" />
        <g clipPath={`url(#${uid}-almond)`}>
          <Iris iris={iris} cy={170} rx={12} ry={14} />
        </g>
        <path d="M 148 173 Q 168 146 196 165" fill="none" stroke={LASH} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M 150 170 L 141 166" stroke={LASH} strokeWidth={3} strokeLinecap="round" />
        <path d="M 156 178 Q 174 188 190 172" fill="none" stroke={LASH} strokeWidth={1.4} opacity={0.5} />
      </Both>
    ),
  },
  {
    id: 'sleepy',
    name: { ru: 'Мечтательные', en: 'Dreamy' },
    C: ({ iris, skin }) => (
      <Both>
        <ellipse cx={172} cy={172} rx={16} ry={18} fill="#fff" />
        <Iris iris={iris} cy={175} />
        <path d="M 152 168 Q 172 150 192 168 L 192 150 L 152 150 Z" fill={skin} />
        <path d="M 151 168 Q 172 156 193 166" fill="none" stroke={LASH} strokeWidth={4.5} strokeLinecap="round" />
        <path d="M 154 167 L 146 164" stroke={LASH} strokeWidth={2.6} strokeLinecap="round" />
      </Both>
    ),
  },
  {
    id: 'sparkle',
    name: { ru: 'Звёздочки', en: 'Sparkly' },
    C: ({ iris }) => (
      <Both>
        <ellipse cx={172} cy={170} rx={18} ry={21} fill="#fff" stroke={ink('#ffffff')} strokeWidth={1.4} />
        <Iris iris={iris} rx={14} ry={17} />
        <Sparkle x={178} y={178} s={0.7} />
        <path d="M 150 163 Q 168 140 194 158" fill="none" stroke={LASH} strokeWidth={5} strokeLinecap="round" />
        <path d="M 153 160 L 143 152 M 158 154 L 151 144 M 164 151 L 160 141" stroke={LASH} strokeWidth={2.6} strokeLinecap="round" />
      </Both>
    ),
  },
];

export const BROWS: { id: string; name: Text; d: string }[] = [
  { id: 'soft', name: { ru: 'Мягкие', en: 'Soft' }, d: 'M 154 136 Q 170 124 188 130' },
  { id: 'straight', name: { ru: 'Прямые', en: 'Straight' }, d: 'M 154 134 Q 171 129 188 131' },
  { id: 'raised', name: { ru: 'Удивлённые', en: 'Raised' }, d: 'M 154 131 Q 168 116 188 124' },
];

export const MOUTHS: { id: string; name: Text; C: () => ReactNode }[] = [
  {
    id: 'smile',
    name: { ru: 'Улыбка', en: 'Smile' },
    C: () => <path d="M 187 205 Q 200 216 213 205" fill="none" stroke="#b4505f" strokeWidth={3.2} strokeLinecap="round" />,
  },
  {
    id: 'laugh',
    name: { ru: 'Смех', en: 'Laugh' },
    C: () => (
      <g>
        <path d="M 185 203 Q 200 226 215 203 Z" fill="#b8435a" stroke="#8e2f45" strokeWidth={2} strokeLinejoin="round" />
        <path d="M 192 214 Q 200 210 208 214 Q 200 221 192 214 Z" fill="#f28a9c" />
      </g>
    ),
  },
  {
    id: 'oh',
    name: { ru: 'Ой!', en: 'Oh!' },
    C: () => <ellipse cx={200} cy={209} rx={5.5} ry={6.5} fill="#b8435a" stroke="#8e2f45" strokeWidth={1.8} />,
  },
  {
    id: 'smirk',
    name: { ru: 'Хитрая', en: 'Smirk' },
    C: () => <path d="M 189 208 Q 203 213 214 202" fill="none" stroke="#b4505f" strokeWidth={3.2} strokeLinecap="round" />,
  },
];

export function Face({
  skin,
  eyeShape,
  eyeColor,
  brows,
  mouth,
  hairColor,
  uid,
}: {
  skin: string;
  eyeShape: string;
  eyeColor: string;
  brows: string;
  mouth: string;
  hairColor: string;
  uid: string;
}) {
  const Eye = (EYES.find((e) => e.id === eyeShape) ?? EYES[0]).C;
  const brow = (BROWS.find((b) => b.id === brows) ?? BROWS[0]).d;
  const Mouth = (MOUTHS.find((x) => x.id === mouth) ?? MOUTHS[0]).C;
  const browColor = darker(hairColor, 0.25);
  return (
    <g>
      <ellipse cx={154} cy={198} rx={14} ry={8} fill="#ff7f9c" opacity={0.28} />
      <ellipse cx={246} cy={198} rx={14} ry={8} fill="#ff7f9c" opacity={0.28} />
      <Eye iris={eyeColor} skin={skin} uid={uid} />
      <path d={brow} fill="none" stroke={browColor} strokeWidth={4.2} strokeLinecap="round" />
      <Mirror>
        <path d={brow} fill="none" stroke={browColor} strokeWidth={4.2} strokeLinecap="round" />
      </Mirror>
      <path d="M 197 190 Q 201 194 205 190" fill="none" stroke={ink(skin)} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      <Mouth />
    </g>
  );
}
