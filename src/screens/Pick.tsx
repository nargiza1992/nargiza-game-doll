import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { DollStage } from '../components/DollStage';
import { IconButton } from '../components/ui';
import { DOLLS } from '../data/dolls';
import { useT } from '../i18n';
import { play } from '../lib/sound';
import { useGameStore } from '../store/useGameStore';

export default function Pick() {
  const { t, tx } = useT();
  const go = useGameStore((s) => s.go);
  const pickDoll = useGameStore((s) => s.pickDoll);
  return (
    <div className="mx-auto min-h-dvh max-w-5xl px-4 pb-10 pt-3">
      <header className="mb-4 flex items-center gap-2">
        <IconButton label={t('back')} onClick={() => go('start')}>
          <ArrowLeft />
        </IconButton>
        <h1 className="text-3xl font-black text-ink">{t('chooseDoll')}</h1>
      </header>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-5">
        {DOLLS.map((d, i) => (
          <motion.button
            key={d.id}
            type="button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              play('pop');
              pickDoll(d.id);
            }}
            className="group overflow-hidden rounded-3xl border-2 border-line bg-card text-left shadow-sm transition hover:border-accent hover:shadow-xl hover:shadow-accent/15"
          >
            <div className="aspect-[3/4] w-full">
              <DollStage look={d.look} viewBox="-10 20 420 780" className="h-full w-full" title={tx(d.name)} />
            </div>
            <div className="p-3">
              <p className="text-xl font-black text-ink">{tx(d.name)}</p>
              <p className="text-sm leading-snug text-muted">{tx(d.personality)}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
