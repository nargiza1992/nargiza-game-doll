import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { DOLLS } from './data/dolls';
import type { Category } from './data/types';
import { useGameStore } from './store/useGameStore';

// Deep links: ?doll=mira opens the wardrobe with that doll, &cat=dresses opens a tab.
const params = new URLSearchParams(window.location.search);
const dollParam = params.get('doll');
if (dollParam && DOLLS.some((d) => d.id === dollParam)) {
  useGameStore.getState().pickDoll(dollParam);
  const cat = params.get('cat');
  if (cat) useGameStore.getState().setCategory(cat as Category);
  if (params.get('lang') === 'en') useGameStore.getState().setLang('en');
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
