function toRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex([r, g, b]: [number, number, number]): string {
  return '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
}

/** Mix two colours, t = 0 → a, t = 1 → b. */
export function mix(a: string, b: string, t: number): string {
  const A = toRgb(a);
  const B = toRgb(b);
  return toHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}

/** Outline colour: a deep plum mixed in, warmer than plain black. */
export const ink = (c: string) => mix(c, '#3b1f2b', 0.55);
export const darker = (c: string, t = 0.2) => mix(c, '#2a1626', t);
export const lighter = (c: string, t = 0.35) => mix(c, '#ffffff', t);

export function isLight(c: string): boolean {
  const [r, g, b] = toRgb(c);
  return 0.299 * r + 0.587 * g + 0.114 * b > 160;
}
