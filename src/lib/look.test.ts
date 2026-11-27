import { describe, expect, it } from 'vitest';
import { ITEMS, getItem } from '../data/catalog';
import { DOLLS } from '../data/dolls';
import type { Look } from '../data/types';
import { isWorn, randomLook, recolor, scoreChallenge, toggleItem, wornItems } from './look';

const base = (): Look => structuredClone(DOLLS[0].look);
const item = (id: string) => {
  const it = getItem(id);
  if (!it) throw new Error(id);
  return it;
};

describe('catalog', () => {
  it('has unique ids and enough content', () => {
    const ids = ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ITEMS.length).toBeGreaterThanOrEqual(40);
    expect(DOLLS).toHaveLength(6);
  });

  it('doll outfits reference existing items', () => {
    for (const d of DOLLS) {
      for (const w of [...Object.values(d.look.slots), ...d.look.accessories]) expect(getItem(w!.itemId)).toBeDefined();
    }
  });
});

describe('toggleItem', () => {
  it('puts on and takes off an item', () => {
    const on = toggleItem(base(), item('tee'));
    expect(on.slots.tops?.itemId).toBe('tee');
    const off = toggleItem(on, item('tee'));
    expect(off.slots.tops).toBeUndefined();
  });

  it('a dress removes top and bottom, and vice versa', () => {
    const dressed = toggleItem(base(), item('sundress'));
    expect(dressed.slots.dresses?.itemId).toBe('sundress');
    expect(dressed.slots.tops).toBeUndefined();
    expect(dressed.slots.bottoms).toBeUndefined();
    const withTop = toggleItem(dressed, item('tee'));
    expect(withTop.slots.dresses).toBeUndefined();
    expect(withTop.slots.tops?.itemId).toBe('tee');
  });

  it('accessories in the same group replace each other, others stack', () => {
    let l = toggleItem({ ...base(), accessories: [] }, item('glasses'));
    l = toggleItem(l, item('necklace'));
    l = toggleItem(l, item('sunglasses'));
    expect(l.accessories.map((a) => a.itemId).sort()).toEqual(['necklace', 'sunglasses']);
  });

  it('does not mutate the original look', () => {
    const l = base();
    const snapshot = JSON.stringify(l);
    toggleItem(l, item('coat'));
    expect(JSON.stringify(l)).toBe(snapshot);
  });
});

describe('recolor', () => {
  it('changes one colour zone of a worn item', () => {
    const l = recolor(toggleItem(base(), item('tee')), 'tee', 1, '#123456');
    expect(l.slots.tops?.colors).toEqual(['#ffffff', '#123456']);
  });
  it('ignores items that are not worn', () => {
    const l = base();
    expect(recolor(l, 'coat', 0, '#000000')).toBe(l);
  });
});

describe('randomLook', () => {
  it('always produces a valid, conflict-free outfit', () => {
    let seed = 1;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = 0; i < 200; i++) {
      const l = randomLook(base(), undefined, rnd);
      expect(l.dollId).toBe(DOLLS[0].look.dollId);
      expect(l.slots.shoes).toBeDefined();
      if (l.slots.dresses) expect(l.slots.tops ?? l.slots.bottoms).toBeUndefined();
      else expect(l.slots.tops && l.slots.bottoms).toBeTruthy();
      const groups = l.accessories.map((a) => getItem(a.itemId)?.group);
      expect(new Set(groups).size).toBe(groups.length);
      for (const w of wornItems(l)) expect(isWorn(l, w.id)).toBe(true);
    }
  });
});

describe('scoreChallenge', () => {
  it('gives 3 stars for a full winter look and 0 for a bare doll', () => {
    let l: Look = { ...base(), slots: {}, accessories: [], background: 'studio', hairStyle: 'pixie' };
    expect(scoreChallenge(l, 'winter').stars).toBe(0);
    for (const id of ['sweater', 'jeans', 'coat', 'boots', 'scarf']) l = toggleItem(l, item(id));
    l = { ...l, background: 'winter' };
    expect(scoreChallenge(l, 'winter').stars).toBe(3);
  });
});
