import { memo, useId } from 'react';
import { HEAD } from '../art/body';
import { StageDefs } from '../art/common';
import { EYES, BROWS, MOUTHS } from '../art/face';
import { ink } from '../lib/color';
import { MEASURES, type BodyType } from '../lib/geometry';
import type { HairDef, ItemDef } from '../data/types';

const useUid = () => 't' + useId().replace(/[^a-zA-Z0-9]/g, '');

export const ItemThumb = memo(function ItemThumb({ item, colors, bodyType, skin }: { item: ItemDef; colors: string[]; bodyType: BodyType; skin: string }) {
  const uid = useUid();
  const rc = { m: MEASURES[bodyType], c: colors, uid, skin };
  return (
    <svg viewBox={item.thumb ?? '40 0 320 800'} className="h-full w-full" aria-hidden="true">
      <StageDefs uid={uid} />
      {item.Back && <item.Back {...rc} />}
      {item.Main && <item.Main {...rc} />}
      {item.Sleeves && <item.Sleeves {...rc} />}
    </svg>
  );
});

function Head({ skin }: { skin: string }) {
  return <path d={HEAD} fill={skin} stroke={ink(skin)} strokeWidth={2.2} />;
}

export const HairThumb = memo(function HairThumb({ hair, color, skin }: { hair: HairDef; color: string; skin: string }) {
  const uid = useUid();
  const rc = { m: MEASURES.slim, c: [color], uid, skin };
  return (
    <svg viewBox="50 20 300 440" className="h-full w-full" aria-hidden="true">
      <StageDefs uid={uid} />
      {hair.Back && <hair.Back {...rc} />}
      <path d="M 187 200 L 187 270 L 213 270 L 213 200 Z" fill={skin} stroke={ink(skin)} strokeWidth={2} />
      <Head skin={skin} />
      <hair.Front {...rc} />
    </svg>
  );
});

export const FaceThumb = memo(function FaceThumb({
  kind,
  id,
  skin,
  eyeColor,
  hairColor,
}: {
  kind: 'eyes' | 'brows' | 'mouth';
  id: string;
  skin: string;
  eyeColor: string;
  hairColor: string;
}) {
  const uid = useUid();
  const vb = kind === 'mouth' ? '170 180 60 44' : kind === 'brows' ? '140 112 120 40' : '140 136 120 66';
  return (
    <svg viewBox={vb} className="h-full w-full" aria-hidden="true">
      <rect x={100} y={100} width={200} height={140} fill={skin} />
      {kind === 'eyes' &&
        (() => {
          const E = (EYES.find((e) => e.id === id) ?? EYES[0]).C;
          return <E iris={eyeColor} skin={skin} uid={uid} />;
        })()}
      {kind === 'brows' && (
        <g fill="none" stroke={ink(hairColor)} strokeWidth={4.2} strokeLinecap="round">
          <path d={(BROWS.find((b) => b.id === id) ?? BROWS[0]).d} />
          <path d={(BROWS.find((b) => b.id === id) ?? BROWS[0]).d} transform="translate(400 0) scale(-1 1)" />
        </g>
      )}
      {kind === 'mouth' &&
        (() => {
          const M = (MOUTHS.find((x) => x.id === id) ?? MOUTHS[0]).C;
          return <M />;
        })()}
    </svg>
  );
});
