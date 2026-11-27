import { motion } from 'motion/react';
import { Languages, Moon, Sun } from 'lucide-react';
import { DollStage } from '../components/DollStage';
import { IconButton, PrimaryButton, SecondaryButton } from '../components/ui';
import { DOLLS } from '../data/dolls';
import { useT } from '../i18n';
import { useGameStore } from '../store/useGameStore';

export default function Start() {
  const { t, lang } = useT();
  const s = useGameStore();
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-4 py-8">
      <div className="absolute right-2 top-2 flex gap-1">
        <IconButton label={t('theme')} onClick={s.toggleTheme}>
          {s.theme === 'light' ? <Moon /> : <Sun />}
        </IconButton>
        <IconButton label={t('language')} onClick={() => s.setLang(lang === 'ru' ? 'en' : 'ru')}>
          <Languages />
        </IconButton>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,var(--chip),transparent_45%),radial-gradient(circle_at_80%_70%,color-mix(in_oklab,var(--accent-2)_25%,transparent),transparent_50%)]" />
      <div className="flex w-full max-w-4xl flex-col items-center gap-6 md:flex-row md:justify-between">
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-5xl font-black leading-tight text-transparent sm:text-6xl"
          >
            {t('title')}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-3 max-w-md text-lg text-muted">
            {t('subtitle')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start"
          >
            <PrimaryButton onClick={() => s.go('pick')}>✨ {t('play')}</PrimaryButton>
            <SecondaryButton onClick={() => s.go('gallery')}>🖼️ {t('gallery')}</SecondaryButton>
          </motion.div>
        </div>
        <div className="flex items-end">
          {[DOLLS[1], DOLLS[0], DOLLS[3]].map((d, i) => (
            <motion.div
              key={d.id}
              className={i === 1 ? 'z-10 w-44 sm:w-56' : '-mx-8 w-32 opacity-90 sm:w-40'}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
            >
              <DollStage look={d.look} background={false} viewBox="40 20 320 770" className="w-full drop-shadow-xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
