import { useGameStore } from '../store/useGameStore';
import type { Lang, Text } from '../data/types';

const DICT = {
  title: { ru: 'Кукольный гардероб', en: 'Doll Wardrobe' },
  subtitle: { ru: 'Наряжай кукол, придумывай образы и сохраняй их в галерею', en: 'Dress up dolls, invent looks and keep them in your gallery' },
  play: { ru: 'Играть', en: 'Play' },
  gallery: { ru: 'Галерея', en: 'Gallery' },
  chooseDoll: { ru: 'Выбери куклу', en: 'Choose a doll' },
  back: { ru: 'Назад', en: 'Back' },
  undo: { ru: 'Отменить', en: 'Undo' },
  redo: { ru: 'Повторить', en: 'Redo' },
  random: { ru: 'Случайный образ', en: 'Random look' },
  reset: { ru: 'Сбросить', en: 'Reset' },
  save: { ru: 'Сохранить', en: 'Save' },
  saved: { ru: 'Сохранено!', en: 'Saved!' },
  download: { ru: 'Скачать картинку', en: 'Download picture' },
  sound: { ru: 'Звук', en: 'Sound' },
  theme: { ru: 'Тема', en: 'Theme' },
  language: { ru: 'English', en: 'Русский' },
  challenge: { ru: 'Задание', en: 'Challenge' },
  check: { ru: 'Готово! Проверить', en: 'Done! Check it' },
  newTask: { ru: 'Новое задание', en: 'New challenge' },
  close: { ru: 'Закрыть', en: 'Close' },
  colors: { ru: 'Цвета', en: 'Colours' },
  color: { ru: 'Цвет', en: 'Colour' },
  zone1: { ru: 'Основной', en: 'Main' },
  zone2: { ru: 'Детали', en: 'Details' },
  custom: { ru: 'Свой цвет', en: 'Custom colour' },
  tapToWear: { ru: 'Нажми на вещь, чтобы надеть её. Ещё раз — чтобы снять.', en: 'Tap an item to put it on. Tap again to take it off.' },
  emptyGallery: { ru: 'Пока пусто. Создай образ и нажми «Сохранить».', en: 'Nothing here yet. Create a look and press “Save”.' },
  open: { ru: 'Открыть', en: 'Open' },
  remove: { ru: 'Удалить', en: 'Delete' },
  skin: { ru: 'Кожа', en: 'Skin' },
  eyes: { ru: 'Глаза', en: 'Eyes' },
  eyeColor: { ru: 'Цвет глаз', en: 'Eye colour' },
  brows: { ru: 'Брови', en: 'Brows' },
  mouth: { ru: 'Губы', en: 'Mouth' },
  hairStyle: { ru: 'Причёска', en: 'Hairstyle' },
  hairColor: { ru: 'Цвет волос', en: 'Hair colour' },
  great: { ru: 'Великолепно!', en: 'Fabulous!' },
  good: { ru: 'Хорошо получилось!', en: 'Nice job!' },
  tryMore: { ru: 'Попробуй добавить подходящие вещи', en: 'Try adding more matching items' },
  matches: { ru: 'Подходящих деталей', en: 'Matching pieces' },
  menu: { ru: 'Меню', en: 'Menu' },
  more: { ru: 'Ещё', en: 'More' },
  cat_hair: { ru: 'Волосы', en: 'Hair' },
  cat_face: { ru: 'Лицо', en: 'Face' },
  cat_tops: { ru: 'Верх', en: 'Tops' },
  cat_bottoms: { ru: 'Низ', en: 'Bottoms' },
  cat_dresses: { ru: 'Платья', en: 'Dresses' },
  cat_outerwear: { ru: 'Куртки', en: 'Jackets' },
  cat_shoes: { ru: 'Обувь', en: 'Shoes' },
  cat_accessories: { ru: 'Аксессуары', en: 'Accessories' },
  cat_background: { ru: 'Фон', en: 'Scene' },
} satisfies Record<string, Text>;

export type Key = keyof typeof DICT;

export function translate(lang: Lang, key: Key): string {
  return DICT[key][lang];
}

export function useT() {
  const lang = useGameStore((s) => s.lang);
  return {
    lang,
    t: (key: Key) => DICT[key][lang],
    tx: (text: Text) => text[lang],
  };
}
