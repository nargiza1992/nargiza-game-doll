// Shared coordinate system for every doll layer: viewBox "0 0 400 800", doll centred on x = 200.
export type Pt = [number, number];
export type BodyType = 'slim' | 'curvy' | 'petite' | 'athletic';

export const CX = 200;

export const Y = {
  SHOULDER: 272,
  BUST: 312,
  WAIST: 372,
  HIP: 428,
  CROTCH: 462,
  KNEE: 596,
  CALF: 650,
  ANKLE: 726,
  SOLE: 766,
} as const;

/** Half-widths of the body at key heights. */
export interface Measures {
  S: number; // shoulders
  B: number; // bust
  W: number; // waist
  H: number; // hips
}

export const MEASURES: Record<BodyType, Measures> = {
  slim: { S: 56, B: 50, W: 36, H: 52 },
  curvy: { S: 58, B: 58, W: 42, H: 66 },
  petite: { S: 50, B: 46, W: 34, H: 48 },
  athletic: { S: 64, B: 54, W: 42, H: 55 },
};

const r = (n: number) => Math.round(n * 10) / 10;
export const pt = (p: Pt) => `${r(p[0])} ${r(p[1])}`;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Body half-width at height y (torso area). */
export function bodyWidthAt(m: Measures, y: number): number {
  if (y <= Y.BUST) return lerp(m.S, m.B, Math.max(0, (y - 286) / (Y.BUST - 286)));
  if (y <= Y.WAIST) return lerp(m.B, m.W, (y - Y.BUST) / (Y.WAIST - Y.BUST));
  if (y <= Y.HIP) return lerp(m.W, m.H, (y - Y.WAIST) / (Y.HIP - Y.WAIST));
  return m.H;
}

/** Smooth Catmull-Rom curve through points (returns only the " C …" segments). */
export function spline(pts: Pt[]): string {
  let d = '';
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${pt(c1)} ${pt(c2)} ${pt(p2)}`;
  }
  return d;
}

/**
 * Closed, mirror-symmetric shape from a profile of [y, halfWidth] pairs (top → bottom).
 * `hem` bows the bottom edge down (+) or up (−); `neck` dips the top edge.
 */
export function symShape(profile: [number, number][], opts: { hem?: number; neck?: number } = {}): string {
  const right = profile.map(([y, w]) => [CX + w, y] as Pt);
  const left = profile.map(([y, w]) => [CX - w, y] as Pt).reverse();
  const first = profile[0];
  const last = profile[profile.length - 1];
  let d = `M ${pt(right[0])}` + spline(right);
  d += ` Q ${pt([CX, last[0] + (opts.hem ?? 0) * 2])} ${pt(left[0])}`;
  d += spline(left);
  if (opts.neck) d += ` Q ${pt([CX, first[0] + opts.neck * 2])} ${pt(right[0])}`;
  return d + ' Z';
}

/** One side (1 = right, −1 = left) of a mirror shape split at the centre, for open jackets. */
export function halfShape(side: 1 | -1, outer: [number, number][], inner: [number, number][]): string {
  const o = outer.map(([y, w]) => [CX + side * w, y] as Pt);
  const i = inner.map(([y, w]) => [CX + side * w, y] as Pt).reverse();
  return `M ${pt(o[0])}` + spline(o) + ` L ${pt(i[0])}` + spline(i) + ' Z';
}

/** Leg-like shape: profile of [y, centreOffset, halfWidth]. */
export function legShape(side: 1 | -1, prof: [number, number, number][], cap = 4): string {
  const outer = prof.map(([y, c, w]) => [CX + side * (c + w), y] as Pt);
  const inner = prof.map(([y, c, w]) => [CX + side * (c - w), y] as Pt).reverse();
  const last = prof[prof.length - 1];
  let d = `M ${pt(outer[0])}` + spline(outer);
  d += ` Q ${pt([CX + side * last[1], last[0] + cap * 2])} ${pt(inner[0])}`;
  return d + spline(inner) + ' Z';
}

/** Leg profile of the body, optionally widened and cut at `untilY`. */
export function legProfile(m: Measures, extra = 0, untilY: number = Y.ANKLE): [number, number, number][] {
  const full: [number, number, number][] = [
    [Y.HIP - 4, m.H / 2, m.H / 2 + extra],
    [Y.CROTCH + 8, m.H * 0.47, m.H * 0.45 + extra],
    [Y.KNEE - 50, 22, 18 + extra],
    [Y.KNEE, 20, 14.5 + extra],
    [Y.CALF, 19.5, 15.5 + extra],
    [Y.ANKLE, 18, 8.5 + extra],
  ];
  const out: [number, number, number][] = [];
  for (let i = 0; i < full.length; i++) {
    const p = full[i];
    if (p[0] <= untilY) out.push(p);
    else {
      const prev = full[i - 1];
      const t = (untilY - prev[0]) / (p[0] - prev[0]);
      out.push([untilY, lerp(prev[1], p[1], t), lerp(prev[2], p[2], t)]);
      break;
    }
  }
  return out;
}

const unit = (a: Pt, b: Pt): Pt => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  return [dx / l, dy / l];
};

/** Closed outline around a poly-line axis with per-point half widths (arms, sleeves). */
export function limb(axis: Pt[], widths: number[], endCap = 1.3, startCap = 1.3): string {
  const n = axis.length;
  const normals = axis.map((_, i) => {
    const u = unit(axis[Math.max(0, i - 1)], axis[Math.min(n - 1, i + 1)]);
    return [-u[1], u[0]] as Pt;
  });
  const L = axis.map((p, i) => [p[0] + normals[i][0] * widths[i], p[1] + normals[i][1] * widths[i]] as Pt);
  const R = axis.map((p, i) => [p[0] - normals[i][0] * widths[i], p[1] - normals[i][1] * widths[i]] as Pt).reverse();
  const de = unit(axis[n - 2], axis[n - 1]);
  const ds = unit(axis[1], axis[0]);
  const ce: Pt = [axis[n - 1][0] + de[0] * widths[n - 1] * endCap, axis[n - 1][1] + de[1] * widths[n - 1] * endCap];
  const cs: Pt = [axis[0][0] + ds[0] * widths[0] * startCap, axis[0][1] + ds[1] * widths[0] * startCap];
  return `M ${pt(L[0])}` + spline(L) + ` Q ${pt(ce)} ${pt(R[0])}` + spline(R) + ` Q ${pt(cs)} ${pt(L[0])} Z`;
}

/** Arm joints for a side. */
export function armJoints(m: Measures, side: 1 | -1): Pt[] {
  return [
    [CX + side * (m.S - 9), 282],
    [CX + side * (m.S + 6), 378],
    [CX + side * (m.S + 13), 462],
  ];
}

/** Base arm half-width at parameter t (0 shoulder → 1 wrist). */
export const armWidth = (t: number) => (t < 0.5 ? lerp(12, 9.5, t * 2) : lerp(9.5, 7, (t - 0.5) * 2));

/** Sample `n` points of the arm axis between t0 and t1. Returns points and their t. */
export function armAxis(m: Measures, side: 1 | -1, t0 = 0, t1 = 1, n = 7): { pts: Pt[]; ts: number[] } {
  const j = armJoints(m, side);
  const l1 = Math.hypot(j[1][0] - j[0][0], j[1][1] - j[0][1]);
  const l2 = Math.hypot(j[2][0] - j[1][0], j[2][1] - j[1][1]);
  const total = l1 + l2;
  const at = (t: number): Pt => {
    const d = t * total;
    if (d <= l1) {
      const k = d / l1;
      return [lerp(j[0][0], j[1][0], k), lerp(j[0][1], j[1][1], k)];
    }
    const k = (d - l1) / l2;
    return [lerp(j[1][0], j[2][0], k), lerp(j[1][1], j[2][1], k)];
  };
  const ts = Array.from({ length: n }, (_, i) => lerp(t0, t1, i / (n - 1)));
  return { pts: ts.map(at), ts };
}

/** Sleeve outline from shoulder to t1. `puff` makes it balloon in the middle. */
export function sleevePath(m: Measures, side: 1 | -1, t1: number, extra = 3, puff = 0, t0 = 0): string {
  const { pts, ts } = armAxis(m, side, t0, t1);
  const widths = ts.map((t, i) => armWidth(t) + extra + puff * Math.sin((Math.PI * i) / (ts.length - 1)));
  return limb(pts, widths, 0.35, t0 > 0 ? 0.35 : 1.3);
}

/** Foot outline (barefoot, shoes grow it by `g`). */
export function footPath(side: 1 | -1, g = 0, top = 718): string {
  const fx = CX + side * 18;
  return (
    `M ${pt([fx - 8 - g, top])} L ${pt([fx - 9 - g, 748])} ` +
    `Q ${pt([fx - 10 - g, Y.SOLE + g])} ${pt([fx + side * 2, Y.SOLE + g])} ` +
    `Q ${pt([fx + 10 + g, Y.SOLE + g])} ${pt([fx + 9 + g, 748])} L ${pt([fx + 8 + g, top])} Z`
  );
}
