import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect } from 'react';
import Gallery from './screens/Gallery';
import Pick from './screens/Pick';
import Start from './screens/Start';
import Wardrobe from './screens/Wardrobe';
import { translate } from './i18n';
import { useGameStore } from './store/useGameStore';

const SCREENS = { start: Start, pick: Pick, wardrobe: Wardrobe, gallery: Gallery };

export default function App() {
  const screen = useGameStore((s) => s.screen);
  const theme = useGameStore((s) => s.theme);
  const lang = useGameStore((s) => s.lang);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate(lang, 'title');
  }, [lang]);

  const Screen = SCREENS[screen];
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          <Screen />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
