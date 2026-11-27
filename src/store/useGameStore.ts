import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { getItem } from '../data/catalog';
import { DOLLS, getDoll } from '../data/dolls';
import type { Category, Lang, Look, SavedLook, Tag } from '../data/types';
import { isWorn, randomLook, recolor, toggleItem } from '../lib/look';

export type Screen = 'start' | 'pick' | 'wardrobe' | 'gallery';
const HISTORY_LIMIT = 50;

interface State {
  screen: Screen;
  look: Look;
  past: Look[];
  future: Look[];
  saved: SavedLook[];
  category: Category;
  selectedItem: string | null;
  challenge: { id: string; tag: Tag } | null;
  lang: Lang;
  sound: boolean;
  theme: 'light' | 'dark';

  go: (s: Screen) => void;
  pickDoll: (id: string) => void;
  setCategory: (c: Category) => void;
  selectItem: (id: string | null) => void;
  /** Apply a change to the look and record it in the undo history. */
  edit: (fn: (l: Look) => Look) => void;
  toggle: (itemId: string) => void;
  recolor: (itemId: string, zone: number, color: string) => void;
  randomize: (tag?: Tag) => void;
  reset: () => void;
  undo: () => void;
  redo: () => void;
  saveLook: () => void;
  deleteSaved: (id: string) => void;
  loadSaved: (id: string) => void;
  setChallenge: (c: State['challenge']) => void;
  setLang: (l: Lang) => void;
  toggleSound: () => void;
  toggleTheme: () => void;
}

const clone = (l: Look): Look => structuredClone(l);

export const useGameStore = create<State>()(
  persist(
    (set, get) => ({
      screen: 'start',
      look: clone(DOLLS[0].look),
      past: [],
      future: [],
      saved: [],
      category: 'tops',
      selectedItem: null,
      challenge: null,
      lang: 'ru',
      sound: true,
      theme: 'light',

      go: (screen) => set({ screen }),
      pickDoll: (id) => set({ look: clone(getDoll(id).look), past: [], future: [], screen: 'wardrobe', selectedItem: null }),
      setCategory: (category) => set({ category, selectedItem: null }),
      selectItem: (selectedItem) => set({ selectedItem }),
      edit: (fn) => {
        const prev = get().look;
        const next = fn(prev);
        if (next === prev) return;
        set({ look: next, past: [...get().past, prev].slice(-HISTORY_LIMIT), future: [] });
      },
      toggle: (itemId) => {
        const item = getItem(itemId);
        if (!item) return;
        get().edit((l) => toggleItem(l, item));
        set({ selectedItem: isWorn(get().look, itemId) ? itemId : null });
      },
      recolor: (itemId, zone, color) => get().edit((l) => recolor(l, itemId, zone, color)),
      randomize: (tag) => get().edit((l) => randomLook(l, tag)),
      reset: () => get().edit((l) => clone(getDoll(l.dollId).look)),
      undo: () => {
        const { past, look, future } = get();
        if (!past.length) return;
        set({ look: past[past.length - 1], past: past.slice(0, -1), future: [look, ...future] });
      },
      redo: () => {
        const { past, look, future } = get();
        if (!future.length) return;
        set({ look: future[0], future: future.slice(1), past: [...past, look] });
      },
      saveLook: () =>
        set({
          saved: [{ id: crypto.randomUUID?.() ?? String(Date.now()), look: clone(get().look), createdAt: Date.now() }, ...get().saved].slice(0, 60),
        }),
      deleteSaved: (id) => set({ saved: get().saved.filter((s) => s.id !== id) }),
      loadSaved: (id) => {
        const s = get().saved.find((x) => x.id === id);
        if (s) set({ look: clone(s.look), past: [], future: [], screen: 'wardrobe' });
      },
      setChallenge: (challenge) => set({ challenge }),
      setLang: (lang) => set({ lang }),
      toggleSound: () => set({ sound: !get().sound }),
      toggleTheme: () => set({ theme: get().theme === 'light' ? 'dark' : 'light' }),
    }),
    {
      name: 'doll-wardrobe-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ look: s.look, saved: s.saved, lang: s.lang, sound: s.sound, theme: s.theme }),
    },
  ),
);
