// Tiny synthesised sound effects (Web Audio) — no audio files to license or download.
import { useGameStore } from '../store/useGameStore';

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined' || !('AudioContext' in window)) return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + start;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

const SOUNDS = {
  click: () => tone(660, 0, 0.08, 'triangle', 0.08),
  pop: () => {
    tone(520, 0, 0.09, 'sine');
    tone(880, 0.05, 0.12, 'sine', 0.08);
  },
  off: () => tone(380, 0, 0.1, 'triangle', 0.07),
  sparkle: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.07, 0.25, 'sine', 0.08)),
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.35, 'triangle', 0.1)),
};

export function play(name: keyof typeof SOUNDS) {
  if (!useGameStore.getState().sound) return;
  try {
    SOUNDS[name]();
  } catch {
    /* audio is optional */
  }
}
