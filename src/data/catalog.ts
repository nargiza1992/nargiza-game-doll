import { ACCESSORIES } from '../art/accessories';
import { BACKGROUNDS } from '../art/backgrounds';
import { BOTTOMS } from '../art/bottoms';
import { DRESSES } from '../art/dresses';
import { HAIRSTYLES } from '../art/hair';
import { OUTERWEAR } from '../art/outerwear';
import { SHOES } from '../art/shoes';
import { TOPS } from '../art/tops';
import type { ItemDef, Tag, Text, WearCategory } from './types';

export const ITEMS: ItemDef[] = [...TOPS, ...BOTTOMS, ...DRESSES, ...OUTERWEAR, ...SHOES, ...ACCESSORIES];
const BY_ID = new Map(ITEMS.map((i) => [i.id, i]));
export const getItem = (id: string) => BY_ID.get(id);
export const itemsOf = (cat: ItemDef['category']) => ITEMS.filter((i) => i.category === cat);

export { HAIRSTYLES, BACKGROUNDS };

export const WEAR_ORDER: WearCategory[] = ['shoes', 'bottoms', 'tops', 'dresses', 'outerwear'];

export const SKIN = ['#ffe6d8', '#f9d3bb', '#f0c09c', '#e0a77e', '#c98c62', '#a8714a', '#865433', '#5f3b22'];
export const HAIR = [
  '#2b1b14',
  '#5a3825',
  '#8b5a2b',
  '#c68642',
  '#e8c07a',
  '#f4e3b5',
  '#b5452e',
  '#ef7aa1',
  '#a58be6',
  '#5bb8e8',
  '#6ccb9a',
  '#d3d6de',
];
export const EYE = ['#6b3f22', '#8e6b2e', '#3e8e5a', '#3a7bd5', '#7a8794', '#8a5bd6', '#d9902f', '#d9578a'];
export const FABRIC = [
  '#ffffff',
  '#212121',
  '#ef5350',
  '#ff8a80',
  '#f48fb1',
  '#ec407a',
  '#ba68c8',
  '#7e57c2',
  '#5c6bc0',
  '#42a5f5',
  '#4dd0e1',
  '#66bb6a',
  '#c5e1a5',
  '#ffee58',
  '#ffb74d',
  '#a1887f',
  '#fff3e0',
  '#ffd54f',
];

export const TAGS: { id: Tag; name: Text; emoji: string }[] = [
  { id: 'casual', name: { ru: 'Повседневный', en: 'Casual' }, emoji: '☕' },
  { id: 'party', name: { ru: 'Вечеринка', en: 'Party' }, emoji: '🎉' },
  { id: 'sport', name: { ru: 'Спорт', en: 'Sport' }, emoji: '🏃‍♀️' },
  { id: 'winter', name: { ru: 'Зима', en: 'Winter' }, emoji: '❄️' },
  { id: 'summer', name: { ru: 'Лето', en: 'Summer' }, emoji: '☀️' },
  { id: 'fantasy', name: { ru: 'Сказка', en: 'Fairy tale' }, emoji: '🦄' },
];

export interface Challenge {
  id: string;
  tag: Tag;
  title: Text;
}

export const CHALLENGES: Challenge[] = [
  { id: 'snow', tag: 'winter', title: { ru: 'Собери образ для зимней прогулки', en: 'Dress up for a snowy walk' } },
  { id: 'ball', tag: 'fantasy', title: { ru: 'Королевский бал во дворце', en: 'A royal ball at the palace' } },
  { id: 'beach', tag: 'summer', title: { ru: 'Солнечный день на пляже', en: 'A sunny day at the beach' } },
  { id: 'disco', tag: 'party', title: { ru: 'День рождения подруги', en: "Your best friend's birthday" } },
  { id: 'gym', tag: 'sport', title: { ru: 'Утренняя пробежка в парке', en: 'Morning jog in the park' } },
  { id: 'school', tag: 'casual', title: { ru: 'Прогулка по городу', en: 'A walk around town' } },
];
