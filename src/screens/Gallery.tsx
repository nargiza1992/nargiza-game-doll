import { ArrowLeft, Download, Pencil, Trash2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { DollStage } from '../components/DollStage';
import { IconButton, PrimaryButton } from '../components/ui';
import { getDoll } from '../data/dolls';
import { useT } from '../i18n';
import { downloadSvgAsPng } from '../lib/exportPng';
import { useGameStore } from '../store/useGameStore';

export default function Gallery() {
  const { t, tx, lang } = useT();
  const saved = useGameStore((s) => s.saved);
  const go = useGameStore((s) => s.go);
  const loadSaved = useGameStore((s) => s.loadSaved);
  const deleteSaved = useGameStore((s) => s.deleteSaved);
  return (
    <div className="mx-auto min-h-dvh max-w-5xl px-4 pb-10 pt-3">
      <header className="mb-4 flex items-center gap-2">
        <IconButton label={t('back')} onClick={() => go('start')}>
          <ArrowLeft />
        </IconButton>
        <h1 className="text-3xl font-black text-ink">🖼️ {t('gallery')}</h1>
      </header>
      {saved.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-5 text-center">
          <p className="text-6xl" aria-hidden="true">
            👗
          </p>
          <p className="max-w-xs text-lg text-muted">{t('emptyGallery')}</p>
          <PrimaryButton onClick={() => go('pick')}>✨ {t('play')}</PrimaryButton>
        </div>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence>
            {saved.map((s) => {
              const name = tx(getDoll(s.look.dollId).name);
              return (
                <motion.li key={s.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}>
                  <article className="overflow-hidden rounded-3xl border-2 border-line bg-card shadow-sm">
                    <button type="button" className="block aspect-[3/4] w-full" onClick={() => loadSaved(s.id)} aria-label={`${t('open')}: ${name}`}>
                      <DollStage look={s.look} className="h-full w-full" title={name} />
                    </button>
                    <div className="flex items-center gap-1 p-2">
                      <div className="min-w-0 flex-1 pl-1">
                        <p className="truncate font-black text-ink">{name}</p>
                        <p className="text-xs text-muted">{new Date(s.createdAt).toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-US')}</p>
                      </div>
                      <IconButton label={t('open')} onClick={() => loadSaved(s.id)}>
                        <Pencil size={18} />
                      </IconButton>
                      <IconButton
                        label={t('download')}
                        onClick={(e) => {
                          const svg = (e.currentTarget.closest('article') as HTMLElement).querySelector('svg');
                          if (svg) void downloadSvgAsPng(svg, `${name}.png`);
                        }}
                      >
                        <Download size={18} />
                      </IconButton>
                      <IconButton label={t('remove')} onClick={() => deleteSaved(s.id)}>
                        <Trash2 size={18} />
                      </IconButton>
                    </div>
                  </article>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
