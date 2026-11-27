import { AnimatePresence, motion } from 'motion/react';
import { memo, useId, type ReactNode, type Ref } from 'react';
import { Arms, BodyBase } from '../art/body';
import { StageDefs } from '../art/common';
import { Face } from '../art/face';
import { BACKGROUNDS, HAIRSTYLES, WEAR_ORDER, getItem } from '../data/catalog';
import type { ItemDef, Look, Part, RC } from '../data/types';
import { MEASURES } from '../lib/geometry';

export const STAGE_VIEWBOX = '-40 0 480 800';

function Layer({ k, animate, children }: { k: string; animate: boolean; children: ReactNode }) {
  if (!animate) return <g>{children}</g>;
  return (
    <motion.g
      key={k}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
    >
      {children}
    </motion.g>
  );
}

type Worn = { item: ItemDef; colors: string[] };

export const DollStage = memo(function DollStage({
  look,
  background = true,
  animate = false,
  viewBox = STAGE_VIEWBOX,
  className,
  svgRef,
  title,
}: {
  look: Look;
  background?: boolean;
  animate?: boolean;
  viewBox?: string;
  className?: string;
  svgRef?: Ref<SVGSVGElement>;
  title?: string;
}) {
  const uid = 'u' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const m = MEASURES[look.bodyType];
  const rc = (c: string[]): RC => ({ m, c, uid, skin: look.skin });
  const hair = HAIRSTYLES.find((h) => h.id === look.hairStyle) ?? HAIRSTYLES[0];
  const bg = BACKGROUNDS.find((b) => b.id === look.background) ?? BACKGROUNDS[0];

  const clothes: Worn[] = WEAR_ORDER.flatMap((cat) => {
    const w = look.slots[cat];
    const item = w && getItem(w.itemId);
    return item ? [{ item, colors: w.colors }] : [];
  });
  const accs: Worn[] = look.accessories.flatMap((a) => {
    const item = getItem(a.itemId);
    return item ? [{ item, colors: a.colors }] : [];
  });

  const draw = (list: Worn[], part: 'Main' | 'Sleeves' | 'Back', prefix: string) =>
    list.map(({ item, colors }) => {
      const P: Part | undefined = item[part];
      return P ? (
        <Layer key={prefix + item.id} k={prefix + item.id} animate={animate}>
          <P {...rc(colors)} />
        </Layer>
      ) : null;
    });

  const hairC = rc([look.hairColor]);
  const Wrap = animate ? AnimatePresence : Fragment;

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      preserveAspectRatio="xMidYMid meet"
    >
      <StageDefs uid={uid} />
      {background && <bg.C uid={uid} />}
      <Wrap>{draw(accs, 'Back', 'b-')}</Wrap>
      <Wrap>
        {hair.Back && (
          <Layer key={'hb-' + hair.id} k={'hb-' + hair.id} animate={animate}>
            <hair.Back {...hairC} />
          </Layer>
        )}
      </Wrap>
      <BodyBase m={m} skin={look.skin} uid={uid} />
      <Wrap>{draw(clothes, 'Main', 'm-')}</Wrap>
      <Arms m={m} skin={look.skin} uid={uid} />
      <Wrap>{draw(clothes, 'Sleeves', 's-')}</Wrap>
      <Face
        skin={look.skin}
        eyeShape={look.eyeShape}
        eyeColor={look.eyeColor}
        brows={look.brows}
        mouth={look.mouth}
        hairColor={look.hairColor}
        uid={uid}
      />
      <Wrap>
        <Layer key={'hf-' + hair.id} k={'hf-' + hair.id} animate={animate}>
          <hair.Front {...hairC} />
        </Layer>
      </Wrap>
      <Wrap>{draw(accs, 'Main', 'a-')}</Wrap>
    </svg>
  );
});

function Fragment({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
