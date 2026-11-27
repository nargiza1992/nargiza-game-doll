import type { FC } from 'react';
import type { BodyType, Measures } from '../lib/geometry';

export type Lang = 'ru' | 'en';
export type Text = Record<Lang, string>;

export type WearCategory = 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'shoes';
export type Category = WearCategory | 'hair' | 'face' | 'accessories' | 'background';

export type Tag = 'casual' | 'party' | 'sport' | 'winter' | 'summer' | 'fantasy';
export type AccGroup = 'eyes' | 'ears' | 'head' | 'neck' | 'chest' | 'hand' | 'back';

/** Render context handed to every art part. */
export interface RC {
  m: Measures;
  c: string[];
  uid: string;
  skin: string;
}
export type Part = FC<RC>;

export interface ItemDef {
  id: string;
  category: WearCategory | 'accessories';
  name: Text;
  defaultColors: string[];
  tags: Tag[];
  group?: AccGroup;
  /** viewBox used for the thumbnail. */
  thumb?: string;
  Main?: Part;
  Sleeves?: Part;
  Back?: Part;
}

export interface HairDef {
  id: string;
  name: Text;
  Back?: Part;
  Front: Part;
  tags: Tag[];
}

export interface Worn {
  itemId: string;
  colors: string[];
}

export interface Look {
  dollId: string;
  bodyType: BodyType;
  skin: string;
  eyeColor: string;
  eyeShape: string;
  brows: string;
  mouth: string;
  hairStyle: string;
  hairColor: string;
  slots: Partial<Record<WearCategory, Worn>>;
  accessories: Worn[];
  background: string;
}

export interface SavedLook {
  id: string;
  look: Look;
  createdAt: number;
}

export interface Doll {
  id: string;
  name: Text;
  personality: Text;
  look: Look;
}
