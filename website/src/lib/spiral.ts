/**
 * Noetic spiral geometry.
 *
 * Every spiral on the site — the brand mark, the hero vortex, the section
 * illustrations — comes from these few functions, evaluated at build time.
 * Nothing here runs in the browser.
 *
 * The calligraphic marks are modelled on a broad-nib pen: stroke width
 * depends on the angle between the path and a fixed nib angle, multiplied
 * by a pressure profile. That is what makes them thick-thin and
 * asymmetrical without any hand-tuned control points.
 */

export type Pt = { x: number; y: number; t: number };

/* ---------- deterministic randomness ---------- */

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Smooth 1-D value noise in [-1, 1]. */
export function noise1(seed: number, size = 64) {
  const r = rng(seed);
  const v = Array.from({ length: size }, () => r() * 2 - 1);
  return (x: number) => {
    const i = Math.floor(x);
    const f = x - i;
    const a = v[((i % size) + size) % size];
    const b = v[(((i + 1) % size) + size) % size];
    const s = f * f * (3 - 2 * f);
    return a + (b - a) * s;
  };
}

export const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/* ---------- centreline ---------- */

export type SpiralOpts = {
  cx?: number;
  cy?: number;
  /** inner radius */
  r0?: number;
  /** outer radius before the tail unwinds */
  R?: number;
  /** total sweep in turns */
  turns?: number;
  /** starting angle (radians) */
  start?: number;
  /** +1 clockwise, -1 counter-clockwise (in SVG space) */
  dir?: 1 | -1;
  /** radius growth exponent: <1 opens early, >1 stays tight then opens */
  growth?: number;
  /** horizontal / vertical squash */
  sx?: number;
  sy?: number;
  /** rotation of the whole figure (radians) */
  rot?: number;
  /** drift of the centre over the sweep — breaks rotational symmetry */
  driftX?: number;
  driftY?: number;
  /** extra radius added over the last part of the sweep (the unwinding tail) */
  tail?: number;
  tailFrom?: number;
  /** organic wobble */
  wobble?: number;
  wobbleFreq?: number;
  seed?: number;
  steps?: number;
};

export function spiral(o: SpiralOpts = {}): Pt[] {
  const {
    cx = 50, cy = 50, r0 = 4, R = 40, turns = 2.4, start = 0, dir = 1,
    growth = 1, sx = 1, sy = 1, rot = 0, driftX = 0, driftY = 0,
    tail = 0, tailFrom = 0.8, wobble = 0, wobbleFreq = 6, seed = 1, steps = 320,
  } = o;
  const n = noise1(seed);
  const n2 = noise1(seed + 101);
  const cr = Math.cos(rot), sr = Math.sin(rot);
  const pts: Pt[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const th = start + dir * t * turns * Math.PI * 2;
    let r = r0 + (R - r0) * Math.pow(t, growth);
    r += tail * Math.pow(smooth(tailFrom, 1, t), 1.6);
    r *= 1 + wobble * n(t * wobbleFreq);
    const lx = Math.cos(th) * r * sx + driftX * t * t + wobble * 6 * n2(t * 3);
    const ly = Math.sin(th) * r * sy + driftY * t * t;
    pts.push({ x: cx + lx * cr - ly * sr, y: cy + lx * sr + ly * cr, t });
  }
  return pts;
}

/* ---------- calligraphic outline ---------- */

export type NibOpts = {
  /** nib angle (radians) */
  angle?: number;
  /** maximum width when stroke runs perpendicular to the nib */
  width?: number;
  /** hairline width when stroke runs parallel to the nib */
  min?: number;
  /** pressure profile, t -> [0..1] */
  pressure?: (t: number) => number;
};

/** Returns a closed path describing the inked area of a broad-nib stroke. */
export function nibOutline(pts: Pt[], o: NibOpts = {}): string {
  const { angle = -0.6, width = 6, min = 0.5, pressure = () => 1 } = o;
  const L: [number, number][] = [];
  const Rr: [number, number][] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(pts.length - 1, i + 1)];
    const dx = b.x - a.x, dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const phi = Math.atan2(dy, dx);
    const w = pressure(pts[i].t) * (min + width * Math.abs(Math.sin(phi - angle)));
    const nx = -dy / len, ny = dx / len;
    L.push([pts[i].x + nx * w / 2, pts[i].y + ny * w / 2]);
    Rr.push([pts[i].x - nx * w / 2, pts[i].y - ny * w / 2]);
  }
  const ring = [...L, ...Rr.reverse()];
  return 'M' + ring.map(([x, y]) => `${r2(x)} ${r2(y)}`).join('L') + 'Z';
}

/* ---------- smooth open path for monoline threads ---------- */

/**
 * Drops points that add no visible information: a point is kept once the
 * heading has turned by more than `tol` radians since the last kept point.
 * Straight runs collapse to their ends; tight coils keep their detail.
 */
export function decimate<T extends { x: number; y: number }>(p: T[], tol = 0.12): T[] {
  if (p.length < 3) return p;
  const out: T[] = [p[0]];
  let last = p[0];
  let h0 = Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x);
  for (let i = 1; i < p.length - 1; i++) {
    const h = Math.atan2(p[i + 1].y - p[i].y, p[i + 1].x - p[i].x);
    let d = Math.abs(h - h0);
    if (d > Math.PI) d = 2 * Math.PI - d;
    if (d > tol) {
      out.push(p[i]);
      last = p[i];
      h0 = h;
    }
  }
  if (out[out.length - 1] !== p[p.length - 1]) out.push(p[p.length - 1]);
  void last;
  return out;
}

/**
 * Catmull-Rom through points, emitted as cubic Béziers. `every` thins the
 * input first; `tol` then decimates by turning angle (0 disables).
 */
export function smoothPath(pts: Pt[] | { x: number; y: number }[], every = 1, tol = 0.12): string {
  const thinned = (pts as { x: number; y: number }[]).filter((_, i) => i % every === 0 || i === pts.length - 1);
  const p = tol > 0 ? decimate(thinned, tol) : thinned;
  if (p.length < 2) return '';
  const big = p.some((q) => Math.abs(q.x) > 200 || Math.abs(q.y) > 200);
  const f = (n: number) => (big ? Math.round(n * 10) / 10 : r2(n));
  let d = `M${f(p[0].x)} ${f(p[0].y)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
    d += `C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(p2.x)} ${f(p2.y)}`;
  }
  return d;
}

/** Split a point list into fragments separated by gaps (for the fragmented spiral). */
export function fragments(pts: Pt[], cuts: number[], gap: number): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] = [];
  for (const p of pts) {
    const inGap = cuts.some((c) => p.t > c - gap / 2 && p.t < c + gap / 2);
    if (inGap) {
      if (cur.length > 1) out.push(cur);
      cur = [];
    } else cur.push(p);
  }
  if (cur.length > 1) out.push(cur);
  return out;
}

export function circle(cx: number, cy: number, r: number) {
  return `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0Z`;
}

/** Approximate path length of a point list (for stroke-dash animation). */
export function length(pts: { x: number; y: number }[]) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return Math.ceil(s);
}

/* ---------- clothoid (Euler spiral) ---------- */

export type ClothoidOpts = {
  /** curvature as a function of normalised arc length u in [0, 1] (may be evaluated beyond 1) */
  kappa: (u: number) => number;
  /** heading at u = 0 (radians) */
  heading?: number;
  /** drawn portion, in normalised arc length */
  end?: number;
  steps?: number;
  /** how far to integrate when estimating the limit point */
  far?: number;
};

/**
 * Integrates a plane curve from its curvature. When curvature keeps growing,
 * the curve coils toward a limit point it never reaches; `limit` estimates
 * that point by integrating far past the drawn end.
 */
export function clothoid(o: ClothoidOpts): { pts: Pt[]; limit: { x: number; y: number } } {
  const { kappa, heading = 0, end = 1, steps = 1600, far: farIn } = o;
  const ds = 1 / steps;
  let x = 0, y = 0, th = heading;
  const pts: Pt[] = [{ x, y, t: 0 }];
  const far = farIn ?? end * 8;
  let lx = 0, ly = 0, ln = 0;
  for (let u = ds; u <= far; u += ds) {
    th += kappa(u) * ds;
    x += Math.cos(th) * ds;
    y += Math.sin(th) * ds;
    if (u <= end) pts.push({ x, y, t: u / end });
    if (u > far * 0.9) { lx += x; ly += y; ln++; }
  }
  return { pts, limit: { x: lx / ln, y: ly / ln } };
}

/** Scale and translate points (and extra anchor points) to fit a square box with a margin. */
export function fit<T extends { x: number; y: number }>(pts: T[], extra: { x: number; y: number }[], size = 100, margin = 10) {
  const all = [...pts, ...extra];
  const minX = Math.min(...all.map((p) => p.x)), maxX = Math.max(...all.map((p) => p.x));
  const minY = Math.min(...all.map((p) => p.y)), maxY = Math.max(...all.map((p) => p.y));
  const s = (size - 2 * margin) / Math.max(maxX - minX, maxY - minY);
  const ox = (size - (maxX - minX) * s) / 2 - minX * s;
  const oy = (size - (maxY - minY) * s) / 2 - minY * s;
  const tf = <P extends { x: number; y: number }>(p: P): P => ({ ...p, x: p.x * s + ox, y: p.y * s + oy });
  return { pts: pts.map(tf), extra: extra.map(tf), scale: s };
}
