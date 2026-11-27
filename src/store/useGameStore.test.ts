import { beforeEach, describe, expect, it } from 'vitest';
import { useGameStore } from './useGameStore';

const s = () => useGameStore.getState();

describe('game store', () => {
  beforeEach(() => {
    localStorage.clear();
    s().pickDoll('mira');
  });

  it('opens the wardrobe with the picked doll', () => {
    expect(s().screen).toBe('wardrobe');
    expect(s().look.dollId).toBe('mira');
  });

  it('undo and redo walk the history', () => {
    const start = s().look;
    s().toggle('tee');
    const withTee = s().look;
    expect(withTee.slots.tops?.itemId).toBe('tee');
    s().undo();
    expect(s().look).toEqual(start);
    s().redo();
    expect(s().look).toEqual(withTee);
  });

  it('a new edit clears the redo stack', () => {
    s().toggle('tee');
    s().undo();
    s().toggle('coat');
    expect(s().future).toHaveLength(0);
  });

  it('saves looks to the gallery and persists them', () => {
    s().toggle('scarf');
    s().saveLook();
    expect(s().saved).toHaveLength(1);
    const stored = JSON.parse(localStorage.getItem('doll-wardrobe-v1') ?? '{}');
    expect(stored.state.saved[0].look.accessories.some((a: { itemId: string }) => a.itemId === 'scarf')).toBe(true);
    s().deleteSaved(s().saved[0].id);
    expect(s().saved).toHaveLength(0);
  });

  it('selects a worn item for recolouring and clears it when taken off', () => {
    s().toggle('tee');
    expect(s().selectedItem).toBe('tee');
    s().toggle('tee');
    expect(s().selectedItem).toBeNull();
  });
});
