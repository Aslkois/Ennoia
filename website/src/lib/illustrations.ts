/**
 * Abstract illustrations for the five research directions, 400×400 each.
 * They are diagrams of ideas, not of data: nothing here encodes a result.
 */
import { smoothPath, rng, noise1, circle } from './spiral';
import { noeticRaw } from './fine';

export type Stroke = { d: string; tone?: 'ink' | 'olive' | 'stone'; w?: number; o?: number };
export type Illustration = { strokes: Stroke[]; dots?: { x: number; y: number; r: number; tone?: Stroke['tone'] }[] };

type P = { x: number; y: number };

/** Model architecture: parallel strata that twist into an organised vortex around one centre. */
export function architecture(): Illustration {
  const cx = 214, cy = 196;
  const strokes: Stroke[] = [];
  for (let k = 0; k < 30; k++) {
    const y0 = 20 + k * 12.4;
    const pts: P[] = [];
    for (let i = 0; i <= 120; i++) {
      const x0 = -10 + i * (420 / 120);
      const dx = x0 - cx, dy = y0 - cy;
      const r = Math.hypot(dx, dy);
      const a = 2.6 * Math.exp(-(r * r) / (2 * 78 * 78));
      pts.push({ x: cx + dx * Math.cos(a) - dy * Math.sin(a), y: cy + dx * Math.sin(a) + dy * Math.cos(a) });
    }
    strokes.push({ d: smoothPath(pts, 2), tone: k % 5 === 2 ? 'ink' : 'stone', o: k % 5 === 2 ? 0.9 : 0.9 });
  }
  return { strokes, dots: [{ x: cx, y: cy, r: 3.2 }] };
}

/** Adaptive computation: threads that loop where a problem is hard and run straight where it is easy. */
export function adaptive(): Illustration {
  const rows = 7;
  const r = rng(4);
  const strokes: Stroke[] = [];
  for (let k = 0; k < rows; k++) {
    const y0 = 62 + k * 46;
    const c1 = 80 + r() * 240, c2 = 80 + r() * 240;
    const h1 = k === 2 || k === 5 ? 0 : 0.5 + r() * 0.7;
    const h2 = k % 2 === 0 ? 0.35 + r() * 0.6 : 0;
    const x0 = 14 + r() * 30;
    const pts: P[] = [];
    let phase = 0;
    for (let i = 0; i <= 1200; i++) {
      const s = x0 + (i / 1200) * (386 - x0);
      const hard = h1 * Math.exp(-(((s - c1) / 40) ** 2)) + h2 * Math.exp(-(((s - c2) / 30) ** 2));
      const rad = 30 * Math.min(1, hard);
      phase += 0.004 + hard * 0.085;
      pts.push({ x: s + rad * Math.sin(phase), y: y0 - rad * (1 - Math.cos(phase)) * 0.62 });
    }
    strokes.push({ d: smoothPath(pts, 3), tone: h1 + h2 > 0.9 ? 'ink' : 'stone', w: h1 + h2 > 0.9 ? 1.1 : 1 });
  }
  return { strokes };
}

/** Training efficiency: a basin of contour lines and two routes to its floor, one wandering, one direct. */
export function training(): Illustration {
  const cx = 236, cy = 228;
  const strokes: Stroke[] = [];
  for (let k = 1; k <= 11; k++) {
    const R = k * 17;
    const pts: P[] = [];
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * Math.PI * 2;
      const rr = R * (1 + 0.1 * Math.sin(th * 2 + k * 0.7) + 0.06 * Math.sin(th * 3 + k) + 0.04 * Math.cos(th * 5 - k * 0.3));
      pts.push({ x: cx + Math.cos(th) * rr * 1.18 - k * 2.2, y: cy + Math.sin(th) * rr * 0.86 + k * 1.4 });
    }
    strokes.push({ d: smoothPath(pts, 2) + 'Z', tone: 'stone' });
  }
  // the wandering route
  const r = rng(9);
  const wander: P[] = [{ x: 44, y: 70 }];
  let x = 44, y = 70;
  for (let i = 1; i <= 26; i++) {
    const t = i / 26;
    x += (cx - x) * 0.14 + (r() - 0.5) * 46 * (1 - t);
    y += (cy - y) * 0.14 + (r() - 0.5) * 46 * (1 - t);
    wander.push({ x, y });
  }
  strokes.push({ d: smoothPath(wander, 1), tone: 'olive', w: 1 });
  // the direct route: a single gentle curve down the slope
  const direct: P[] = [];
  const s0 = { x: 372, y: 352 }, c0 = { x: 352, y: 238 };
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t;
    direct.push({ x: u * u * s0.x + 2 * u * t * c0.x + t * t * cx, y: u * u * s0.y + 2 * u * t * c0.y + t * t * cy });
  }
  strokes.push({ d: smoothPath(direct, 1), tone: 'ink', w: 1.4 });
  return { strokes, dots: [{ x: cx, y: cy, r: 3.2 }, { x: 44, y: 70, r: 2.2, tone: 'olive' }, { x: 372, y: 352, r: 2.2 }] };
}

/** Information representation: scattered points that settle onto a few smooth curves. */
export function representation(): Illustration {
  const r = rng(23);
  const curves = [
    (x: number) => 120 + 40 * Math.sin(x / 70) + x * 0.08,
    (x: number) => 220 + 30 * Math.sin(x / 55 + 2),
    (x: number) => 300 - 46 * Math.sin(x / 90 + 1) - x * 0.06,
  ];
  const dots: NonNullable<Illustration['dots']> = [];
  for (let i = 0; i < 340; i++) {
    const x = 20 + r() * 360;
    const c = curves[Math.floor(r() * 3)];
    const spread = Math.pow(1 - (x - 20) / 360, 1.6) * 120;
    const y = c(x) + (r() - 0.5) * 2 * spread;
    if (y < 14 || y > 386) continue;
    dots.push({ x, y, r: 1.1 + r() * 0.9, tone: x > 260 ? 'ink' : 'stone' });
  }
  const strokes: Stroke[] = curves.map((c) => {
    const pts: P[] = [];
    for (let x = 250; x <= 390; x += 5) pts.push({ x, y: c(x) });
    return { d: smoothPath(pts, 1), tone: 'ink' as const, w: 1 };
  });
  return { strokes, dots };
}

/** Accessible computing: the same idea, carried at many small scales. */
export function accessible(): Illustration {
  const r = rng(31);
  const strokes: Stroke[] = [];
  const dots: NonNullable<Illustration['dots']> = [];
  const big = noeticRaw({ A: 10.5, C: 8, U: 1.01, wob: -1.4, heading: 1.2, end: 0.99 });
  const place = (pts: P[], cx: number, cy: number, s: number, rot: number) =>
    pts.map((p) => ({ x: cx + (p.x * Math.cos(rot) - p.y * Math.sin(rot)) * s, y: cy + (p.x * Math.sin(rot) + p.y * Math.cos(rot)) * s }));
  strokes.push({ d: smoothPath(place(big, 150, 160, 300, 0), 8), tone: 'stone', w: 1 });
  dots.push({ x: 150, y: 160, r: 3, tone: 'stone' });
  const spots: [number, number][] = [];
  let guard = 0;
  while (spots.length < 22 && guard++ < 2000) {
    const x = 30 + r() * 340, y = 30 + r() * 340;
    if (spots.every(([a, b]) => Math.hypot(a - x, b - y) > 52) && Math.hypot(x - 150, y - 160) > 70) spots.push([x, y]);
  }
  for (const [x, y] of spots) {
    const s = 26 + r() * 30;
    const small = noeticRaw({ A: 10.5, C: 8, U: 1.01, wob: -1.4, heading: 1.2, end: 0.93 });
    strokes.push({ d: smoothPath(place(small, x, y, s, (r() - 0.5) * 1.2), 18), tone: 'ink', w: 1 });
    dots.push({ x, y, r: 1.8 });
  }
  return { strokes, dots };
}

export { circle };
