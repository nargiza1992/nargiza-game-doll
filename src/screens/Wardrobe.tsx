import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Dices,
  Download,
  Heart,
  Images,
  Languages,
  Moon,
  Redo2,
  RotateCcw,
  Sun,
  Trophy,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { BROWS, EYES, MOUTHS } from '../art/face';
import { DollStage } from '../components/DollStage';
import { FaceThumb, HairThumb, ItemThumb } from '../components/Thumbs';
import { IconButton, SectionTitle, Swatches, Tile, gridKeys } from '../components/ui';
import { BACKGROUNDS, CHALLENGES, EYE, FABRIC, HAIR, HAIRSTYLES, SKIN, getItem, itemsOf } from '../data/catalog';
import { getDoll } from '../data/dolls';
import type { Category, Look } from '../data/types';
import { useT, type Key } from '../i18n';
import { downloadSvgAsPng } from '../lib/exportPng';
import { isWorn, scoreChallenge, wornColors } from '../lib/look';
import { play } from '../lib/sound';
import { useGameStore } from '../store/useGameStore';

const CATS: { id: Category; emoji: string }[] = [
  { id: 'hair', emoji: '💇‍♀️' },
  { id: 'face', emoji: '😊' },
  { id: 'tops', emoji: '👚' },
  { id: 'bottoms', emoji: '👖' },
  { id: 'dresses', emoji: '👗' },
  { id: 'outerwear', emoji: '🧥' },
  { id: 'shoes', emoji: '👟' },
  { id: 'accessories', emoji: '🎀' },
  { id: 'background', emoji: '🏞️' },
];

const GRID = 'grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4';

function Toolbar({ onDownload, onChallenge }: { onDownload: () => void; onChallenge: () => void }) {
  const { t, lang } = useT();
  const s = useGameStore();
  const [toast, setToast] = useState(false);
  return (
    <header className="relative z-20 flex items-center gap-1 overflow-x-auto border-b border-line bg-card/80 px-2 py-1.5 backdrop-blur [scrollbar-width:none]">
      <IconButton label={t('back')} onClick={() => s.go('pick')}>
        <ArrowLeft />
      </IconButton>
      <h1 className="mx-1 hidden shrink-0 text-lg font-black text-accent lg:block">{t('title')}</h1>
      <div className="mx-auto flex items-center gap-1">
        <IconButton label={t('undo')} disabled={!s.past.length} onClick={s.undo}>
          <Undo2 />
        </IconButton>
        <IconButton label={t('redo')} disabled={!s.future.length} onClick={s.redo}>
          <Redo2 />
        </IconButton>
        <IconButton
          label={t('random')}
          onClick={() => {
            s.randomize(s.challenge?.tag);
            play('pop');
          }}
        >
          <Dices />
        </IconButton>
        <IconButton label={t('reset')} onClick={s.reset}>
          <RotateCcw />
        </IconButton>
        <IconButton
          label={t('save')}
          className="text-accent"
          onClick={() => {
            s.saveLook();
            play('sparkle');
            setToast(true);
            setTimeout(() => setToast(false), 1400);
          }}
        >
          <Heart fill="currentColor" />
        </IconButton>
        <IconButton label={t('download')} onClick={onDownload}>
          <Download />
        </IconButton>
        <IconButton label={t('challenge')} onClick={onChallenge} active={!!s.challenge}>
          <Trophy />
        </IconButton>
        <IconButton label={t('gallery')} onClick={() => s.go('gallery')}>
          <Images />
        </IconButton>
      </div>
      <IconButton label={t('sound')} onClick={s.toggleSound} active={s.sound}>
        {s.sound ? <Volume2 /> : <VolumeX />}
      </IconButton>
      <IconButton label={t('theme')} onClick={s.toggleTheme}>
        {s.theme === 'light' ? <Moon /> : <Sun />}
      </IconButton>
      <IconButton label={t('language')} onClick={() => s.setLang(lang === 'ru' ? 'en' : 'ru')}>
        <Languages />
      </IconButton>
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-accent px-5 py-2 font-extrabold text-white shadow-xl"
          >
            ✨ {t('saved')}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ColorEditor({ itemId }: { itemId: string }) {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const recolor = useGameStore((s) => s.recolor);
  const item = getItem(itemId);
  const colors = wornColors(look, itemId);
  if (!item || !colors) return null;
  return (
    <div className="mb-3 rounded-2xl border-2 border-accent/30 bg-chip p-3">
      <p className="mb-2 font-extrabold text-ink">🎨 {tx(item.name)}</p>
      {colors.map((c, zone) => (
        <div key={zone} className="mb-2 last:mb-0">
          {colors.length > 1 && <p className="mb-1 text-xs font-bold text-muted">{t(zone === 0 ? 'zone1' : 'zone2')}</p>}
          <Swatches colors={FABRIC} value={c} label={t('color')} onPick={(col) => recolor(itemId, zone, col)} />
        </div>
      ))}
    </div>
  );
}

function ItemsPanel({ cat }: { cat: 'tops' | 'bottoms' | 'dresses' | 'outerwear' | 'shoes' | 'accessories' }) {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const toggle = useGameStore((s) => s.toggle);
  const selected = useGameStore((s) => s.selectedItem);
  const sel = selected && getItem(selected)?.category === cat && isWorn(look, selected) ? selected : null;
  return (
    <div>
      {sel ? <ColorEditor itemId={sel} /> : <p className="mb-3 text-sm text-muted">{t('tapToWear')}</p>}
      <div className={GRID} onKeyDown={gridKeys}>
        {itemsOf(cat).map((item) => {
          const worn = isWorn(look, item.id);
          return (
            <Tile
              key={item.id}
              label={tx(item.name)}
              active={worn}
              onClick={() => {
                toggle(item.id);
                play(worn ? 'off' : 'pop');
              }}
            >
              <ItemThumb item={item} colors={wornColors(look, item.id) ?? item.defaultColors} bodyType={look.bodyType} skin={look.skin} />
            </Tile>
          );
        })}
      </div>
    </div>
  );
}

function HairPanel() {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const edit = useGameStore((s) => s.edit);
  const set = (p: Partial<Look>) => edit((l) => ({ ...l, ...p }));
  return (
    <div>
      <SectionTitle>{t('hairColor')}</SectionTitle>
      <Swatches colors={HAIR} value={look.hairColor} label={t('hairColor')} onPick={(hairColor) => set({ hairColor })} />
      <SectionTitle>{t('hairStyle')}</SectionTitle>
      <div className={GRID} onKeyDown={gridKeys}>
        {HAIRSTYLES.map((h) => (
          <Tile
            key={h.id}
            tall
            label={tx(h.name)}
            active={look.hairStyle === h.id}
            onClick={() => {
              set({ hairStyle: h.id });
              play('pop');
            }}
          >
            <HairThumb hair={h} color={look.hairColor} skin={look.skin} />
          </Tile>
        ))}
      </div>
    </div>
  );
}

function FacePanel() {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const edit = useGameStore((s) => s.edit);
  const set = (p: Partial<Look>) => edit((l) => ({ ...l, ...p }));
  const row = (kind: 'eyes' | 'brows' | 'mouth', list: { id: string; name: { ru: string; en: string } }[], value: string, key: keyof Look) => (
    <div className="grid grid-cols-4 gap-2" onKeyDown={gridKeys}>
      {list.map((o) => (
        <Tile
          key={o.id}
          label={tx(o.name)}
          active={value === o.id}
          onClick={() => {
            set({ [key]: o.id } as Partial<Look>);
            play('pop');
          }}
        >
          <FaceThumb kind={kind} id={o.id} skin={look.skin} eyeColor={look.eyeColor} hairColor={look.hairColor} />
        </Tile>
      ))}
    </div>
  );
  return (
    <div>
      <SectionTitle>{t('skin')}</SectionTitle>
      <Swatches colors={SKIN} value={look.skin} label={t('skin')} onPick={(skin) => set({ skin })} />
      <SectionTitle>{t('eyeColor')}</SectionTitle>
      <Swatches colors={EYE} value={look.eyeColor} label={t('eyeColor')} onPick={(eyeColor) => set({ eyeColor })} />
      <SectionTitle>{t('eyes')}</SectionTitle>
      {row('eyes', EYES, look.eyeShape, 'eyeShape')}
      <SectionTitle>{t('brows')}</SectionTitle>
      {row('brows', BROWS, look.brows, 'brows')}
      <SectionTitle>{t('mouth')}</SectionTitle>
      {row('mouth', MOUTHS, look.mouth, 'mouth')}
    </div>
  );
}

function BackgroundPanel() {
  const { tx } = useT();
  const look = useGameStore((s) => s.look);
  const edit = useGameStore((s) => s.edit);
  return (
    <div className={GRID} onKeyDown={gridKeys}>
      {BACKGROUNDS.map((b) => (
        <Tile
          key={b.id}
          tall
          label={tx(b.name)}
          active={look.background === b.id}
          onClick={() => {
            edit((l) => ({ ...l, background: b.id }));
            play('pop');
          }}
        >
          <svg viewBox="-40 0 480 800" className="h-full w-full overflow-hidden rounded-xl" aria-hidden="true">
            <b.C uid={`bgt-${b.id}`} />
          </svg>
        </Tile>
      ))}
    </div>
  );
}

function ChallengeResult({ onClose, onNext }: { onClose: () => void; onNext: () => void }) {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const ch = useGameStore((s) => s.challenge);
  const challenge = CHALLENGES.find((c) => c.id === ch?.id);
  if (!ch || !challenge) return null;
  const { stars, matches } = scoreChallenge(look, ch.tag);
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {stars === 3 && <Confetti />}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="ch-title"
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="w-full max-w-sm rounded-3xl bg-card p-6 text-center shadow-2xl"
      >
        <p id="ch-title" className="text-sm font-bold text-muted">
          {tx(challenge.title)}
        </p>
        <div className="my-3 text-5xl" aria-label={`${stars} / 3`}>
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ scale: 0, rotate: -40 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2 + i * 0.18, type: 'spring' }}
            >
              {i < stars ? '⭐' : '☆'}
            </motion.span>
          ))}
        </div>
        <p className="text-2xl font-black text-accent">{stars === 3 ? t('great') : stars >= 1 ? t('good') : t('tryMore')}</p>
        <p className="mt-1 text-sm text-muted">
          {t('matches')}: {matches}
        </p>
        <div className="mt-5 flex justify-center gap-2">
          <button type="button" onClick={onClose} className="min-h-11 rounded-full border-2 border-line px-4 font-bold text-ink">
            {t('close')}
          </button>
          <button type="button" onClick={onNext} className="min-h-11 rounded-full bg-accent px-4 font-bold text-white">
            {t('newTask')}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Confetti() {
  const pieces = Array.from({ length: 40 }, (_, i) => i);
  const colors = ['#ff4f8b', '#ffd54f', '#7e57c2', '#4dd0e1', '#66bb6a'];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {pieces.map((i) => (
        <motion.span
          key={i}
          className="absolute top-0 block h-3 w-2 rounded-sm"
          style={{ left: `${(i * 37) % 100}%`, background: colors[i % colors.length] }}
          initial={{ y: -20, rotate: 0, opacity: 1 }}
          animate={{ y: '105vh', rotate: 360 * (i % 2 ? 1 : -1), opacity: 0.9 }}
          transition={{ duration: 1.8 + (i % 5) * 0.3, delay: (i % 10) * 0.05, ease: 'easeIn' }}
        />
      ))}
    </div>
  );
}

export default function Wardrobe() {
  const { t, tx } = useT();
  const look = useGameStore((s) => s.look);
  const category = useGameStore((s) => s.category);
  const setCategory = useGameStore((s) => s.setCategory);
  const challenge = useGameStore((s) => s.challenge);
  const setChallenge = useGameStore((s) => s.setChallenge);
  const svgRef = useRef<SVGSVGElement>(null);
  const [result, setResult] = useState(false);
  const doll = getDoll(look.dollId);
  const ch = CHALLENGES.find((c) => c.id === challenge?.id);

  const newChallenge = () => {
    const pool = CHALLENGES.filter((c) => c.id !== challenge?.id);
    const next = pool[Math.floor(Math.random() * pool.length)];
    setChallenge({ id: next.id, tag: next.tag });
    setResult(false);
  };

  return (
    <div className="flex h-dvh flex-col">
      <Toolbar
        onDownload={() => svgRef.current && downloadSvgAsPng(svgRef.current, `${tx(doll.name)}.png`)}
        onChallenge={() => (challenge ? setChallenge(null) : newChallenge())}
      />
      <main className="flex min-h-0 flex-1 flex-col md:flex-row">
        <section className="relative min-h-0 flex-[1] overflow-hidden md:flex-[1.3]" aria-label={tx(doll.name)}>
          {/* blurred copy of the scene fills the sides on wide screens */}
          <svg viewBox="-40 0 480 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full scale-110 opacity-70 blur-xl" aria-hidden="true">
            {(() => {
              const B = (BACKGROUNDS.find((b) => b.id === look.background) ?? BACKGROUNDS[0]).C;
              return <B uid="ambient" />;
            })()}
          </svg>
          <DollStage look={look} animate svgRef={svgRef} className="relative h-full w-full drop-shadow-xl" title={tx(doll.name)} />
          <AnimatePresence>
            {ch && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute inset-x-2 top-2 mx-auto flex max-w-md items-center gap-2 rounded-2xl bg-card/90 p-2 pl-3 shadow-lg backdrop-blur"
              >
                <span className="text-2xl" aria-hidden="true">
                  🏆
                </span>
                <p className="flex-1 text-sm font-bold leading-tight text-ink">{tx(ch.title)}</p>
                <button
                  type="button"
                  className="min-h-10 shrink-0 rounded-full bg-accent px-3 text-sm font-extrabold text-white"
                  onClick={() => {
                    setResult(true);
                    play(scoreChallenge(look, ch.tag).stars === 3 ? 'fanfare' : 'sparkle');
                  }}
                >
                  {t('check')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
        <aside className="flex min-h-0 flex-[1.15] flex-col rounded-t-3xl border-t border-line bg-card shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:w-[440px] md:flex-none md:rounded-none md:border-l md:border-t-0 lg:w-[500px]">
          <nav className="flex gap-1 overflow-x-auto px-2 pt-2 [scrollbar-width:thin] md:flex-wrap md:justify-center md:overflow-visible" role="tablist" aria-label={t('menu')}>
            {CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={category === c.id}
                onClick={() => {
                  setCategory(c.id);
                  play('click');
                }}
                className={`flex min-h-14 min-w-16 shrink-0 flex-col items-center justify-center rounded-2xl px-2 text-[11px] font-extrabold transition ${
                  category === c.id ? 'bg-accent text-white shadow-md shadow-accent/30' : 'text-muted hover:bg-chip'
                }`}
              >
                <span className="text-xl leading-none" aria-hidden="true">
                  {c.emoji}
                </span>
                {t(`cat_${c.id}` as Key)}
              </button>
            ))}
          </nav>
          <div className="min-h-0 flex-1 overflow-y-auto p-3 pb-6" role="tabpanel">
            {category === 'hair' && <HairPanel />}
            {category === 'face' && <FacePanel />}
            {category === 'background' && <BackgroundPanel />}
            {category !== 'hair' && category !== 'face' && category !== 'background' && <ItemsPanel cat={category} />}
          </div>
        </aside>
      </main>
      <AnimatePresence>{result && <ChallengeResult onClose={() => setResult(false)} onNext={newChallenge} />}</AnimatePresence>
    </div>
  );
}
