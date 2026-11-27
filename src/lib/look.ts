import { BACKGROUNDS, FABRIC, HAIR, HAIRSTYLES, ITEMS, TAGS, getItem } from '../data/catalog';
import { BROWS, EYES, MOUTHS } from '../art/face';
import type { ItemDef, Look, Tag, WearCategory } from '../data/types';

/** Categories that are taken off when an item of the key category is put on. */
const CONFLICTS: Partial<Record<WearCategory, WearCategory[]>> = {
  dresses: ['tops', 'bottoms'],
  tops: ['dresses'],
  bottoms: ['dresses'],
};

/** Put on an item, or take it off if it is already worn. Returns a new look. */
export function toggleItem(look: Look, item: ItemDef, colors?: string[]): Look {
  if (item.category === 'accessories') {
    const worn = look.accessories.some((a) => a.itemId === item.id);
    if (worn) return { ...look, accessories: look.accessories.filter((a) => a.itemId !== item.id) };
    const kept = look.accessories.filter((a) => getItem(a.itemId)?.group !== item.group);
    return { ...look, accessories: [...kept, { itemId: item.id, colors: colors ?? [...item.defaultColors] }] };
  }
  const cat = item.category;
  const slots = { ...look.slots };
  if (slots[cat]?.itemId === item.id) {
    delete slots[cat];
    return { ...look, slots };
  }
  for (const other of CONFLICTS[cat] ?? []) delete slots[other];
  slots[cat] = { itemId: item.id, colors: colors ?? [...item.defaultColors] };
  return { ...look, slots };
}

/** Change one colour zone of a worn item. */
export function recolor(look: Look, itemId: string, zone: number, color: string): Look {
  const set = (cols: string[]) => cols.map((c, i) => (i === zone ? color : c));
  const item = getItem(itemId);
  if (!item) return look;
  if (item.category === 'accessories') {
    return { ...look, accessories: look.accessories.map((a) => (a.itemId === itemId ? { ...a, colors: set(a.colors) } : a)) };
  }
  const worn = look.slots[item.category];
  if (!worn || worn.itemId !== itemId) return look;
  return { ...look, slots: { ...look.slots, [item.category]: { ...worn, colors: set(worn.colors) } } };
}

export function isWorn(look: Look, itemId: string): boolean {
  return look.accessories.some((a) => a.itemId === itemId) || Object.values(look.slots).some((w) => w?.itemId === itemId);
}

export function wornColors(look: Look, itemId: string): string[] | undefined {
  return (look.accessories.find((a) => a.itemId === itemId) ?? Object.values(look.slots).find((w) => w?.itemId === itemId))?.colors;
}

/** All worn item definitions. */
export function wornItems(look: Look): ItemDef[] {
  return [...Object.values(look.slots).map((w) => w && getItem(w.itemId)), ...look.accessories.map((a) => getItem(a.itemId))].filter(
    (x): x is ItemDef => !!x,
  );
}

type Rand = () => number;
const pick = <T,>(arr: T[], rnd: Rand): T => arr[Math.floor(rnd() * arr.length)];

function paletteFor(rnd: Rand): string[] {
  const a = pick(FABRIC, rnd);
  let b = pick(FABRIC, rnd);
  if (b === a) b = '#ffffff';
  return [a, b];
}

/** A random but tidy outfit for the current doll, optionally around a style tag. */
export function randomLook(look: Look, tag?: Tag, rnd: Rand = Math.random): Look {
  const style = tag ?? pick(TAGS, rnd).id;
  const fits = (cat: ItemDef['category']) => {
    const all = ITEMS.filter((i) => i.category === cat);
    const tagged = all.filter((i) => i.tags.includes(style));
    return tagged.length ? tagged : all;
  };
  const dress = (cat: ItemDef['category']) => {
    const it = pick(fits(cat), rnd);
    return { itemId: it.id, colors: rnd() < 0.5 ? [...it.defaultColors] : paletteFor(rnd).slice(0, it.defaultColors.length) };
  };
  const slots: Look['slots'] = {};
  const dresses = fits('dresses').filter((i) => i.tags.includes(style));
  if (dresses.length && rnd() < 0.45) slots.dresses = dress('dresses');
  else {
    slots.tops = dress('tops');
    slots.bottoms = dress('bottoms');
  }
  slots.shoes = dress('shoes');
  if (style === 'winter' || rnd() < 0.25) slots.outerwear = dress('outerwear');

  const accessories: Look['accessories'] = [];
  const pool = fits('accessories');
  const count = 1 + Math.floor(rnd() * 3);
  for (let i = 0; i < count; i++) {
    const it = pick(pool, rnd);
    if (accessories.some((a) => getItem(a.itemId)?.group === it.group)) continue;
    accessories.push({ itemId: it.id, colors: [...it.defaultColors] });
  }

  const hair = HAIRSTYLES.filter((h) => h.tags.includes(style));
  const bgs = BACKGROUNDS.filter((b) => b.tags.includes(style) && b.id !== 'studio');
  return {
    ...look,
    hairStyle: pick(hair.length ? hair : HAIRSTYLES, rnd).id,
    hairColor: rnd() < 0.6 ? look.hairColor : pick(HAIR, rnd),
    eyeShape: pick(EYES, rnd).id,
    brows: pick(BROWS, rnd).id,
    mouth: pick(MOUTHS, rnd).id,
    slots,
    accessories,
    background: pick(bgs.length ? bgs : BACKGROUNDS, rnd).id,
  };
}

/** 0–3 stars: how many worn things match the style tag. */
export function scoreChallenge(look: Look, tag: Tag): { stars: number; matches: number; total: number } {
  const items = wornItems(look);
  let matches = items.filter((i) => i.tags.includes(tag)).length;
  if (HAIRSTYLES.find((h) => h.id === look.hairStyle)?.tags.includes(tag)) matches++;
  if (BACKGROUNDS.find((b) => b.id === look.background)?.tags.includes(tag) && look.background !== 'studio') matches++;
  const stars = matches >= 5 ? 3 : matches >= 3 ? 2 : matches >= 1 ? 1 : 0;
  return { stars, matches, total: items.length + 2 };
}
