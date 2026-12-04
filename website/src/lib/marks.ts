/**
 * The brand's symbol concepts. Each concept is pure geometry in a 100×100
 * box; components decide colour and line weight.
 *
 * Stroke shapes are drawn with a non-scaling stroke, so a line is the same
 * physical width at every size: `w` is a multiplier on the base line weight
 * (1 = the brand hairline). Fill shapes (the focal point) scale with the box.
 */
import { spiral, nibOutline, smoothPath, fragments, circle, smooth, noise1, type Pt } from './spiral';
import { noeticGeometry, type NoeticParams } from './fine';

export type Shape = { d: string; kind: 'fill' | 'stroke'; w?: number; opacity?: number };
export type Concept = {
  id: string;
  name: string;
  family: 'spiral' | 'alternative' | 'superseded';
  idea: string;
  /** display cut */
  shapes: Shape[];
  /** optional optical cut for 32 px and below */
  small?: Shape[];
  verdict: 'primary' | 'shortlist' | 'explore' | 'retired' | 'superseded';
  note: string;
};

/* =========================================================
   I. The noetic spiral — fine line (primary)
   ========================================================= */

export const NOETIC: Partial<NoeticParams> = { A: 10.5, C: 8, U: 1.01, wob: -1.4, heading: 1.2 };

export function noeticShapes(q: Partial<NoeticParams> = {}, dot = 2.6): Shape[] {
  const g = noeticGeometry({ ...NOETIC, ...q });
  return [
    { d: smoothPath(g.pts, 6), kind: 'stroke' },
    ...(dot > 0 ? [{ d: circle(g.limit.x, g.limit.y, dot), kind: 'fill' as const }] : []),
  ];
}

/** The small cut stops the line earlier, so the focal point keeps clear space around it. */
export function noeticSmall(q: Partial<NoeticParams> = {}): Shape[] {
  const g = noeticGeometry({ ...NOETIC, end: 0.93, margin: 8, ...q });
  return [
    { d: smoothPath(g.pts, 8), kind: 'stroke', w: 1.25 },
    { d: circle(g.limit.x, g.limit.y, 5), kind: 'fill' },
  ];
}

/** Raw geometry, for artwork that animates or echoes the mark. */
export function noeticPoints(q: Partial<NoeticParams> = {}) {
  return noeticGeometry({ ...NOETIC, ...q });
}

/* ---------- fine-line studies ---------- */

function fragmentShapes(): Shape[] {
  const pts = spiral({
    cx: 50, cy: 50, r0: 4, R: 38, turns: 2.6, start: 0.4, dir: -1, growth: 1.05,
    sx: 1, sy: 0.94, driftX: 4, driftY: -2, wobble: 0.03, seed: 21, steps: 420,
  });
  const cuts = [0.2, 0.36, 0.5, 0.61, 0.71, 0.8, 0.88, 0.95];
  return [
    ...fragments(pts, cuts, 0.022).map((seg) => ({ d: smoothPath(seg, 3), kind: 'stroke' as const })),
    { d: circle(pts[0].x, pts[0].y, 2.2), kind: 'fill' as const },
  ];
}

function contourShapes(): Shape[] {
  // the noetic line echoed twice, scaled about its own limit point
  const g = noeticPoints();
  const { x: lx, y: ly } = g.limit;
  const lines: Shape[] = [0.56, 0.78, 1].map((k, i) => ({
    d: smoothPath(g.pts.filter((p) => p.t > 0.04 * (2 - i)).map((p) => ({ x: lx + (p.x - lx) * k, y: ly + (p.y - ly) * k })), 6),
    kind: 'stroke' as const,
    opacity: 0.45 + i * 0.275,
  }));
  return [...lines, { d: circle(lx, ly, 2.2), kind: 'fill' }];
}

function threadShapes(): Shape[] {
  const coil = spiral({
    cx: 56, cy: 44, r0: 3, R: 24, turns: 3.1, start: 1.1, dir: -1, growth: 0.85,
    sx: 1.08, sy: 0.92, rot: 0.2, wobble: 0.04, seed: 5, steps: 300,
  });
  const end = coil[coil.length - 1];
  const lead: Pt[] = [];
  for (let i = 1; i <= 40; i++) {
    const u = i / 40;
    lead.push({ x: end.x - u * 44 + Math.sin(u * 5) * 3, y: end.y + u * 36 + Math.sin(u * 3.2) * 6 * (1 - u), t: 1 + u });
  }
  return [{ d: smoothPath([...coil, ...lead], 3), kind: 'stroke' }];
}

function orbitShapes(): Shape[] {
  // two open ellipses that almost meet: a thought approaching another
  const n = noise1(44);
  const arc = (cx: number, cy: number, rx: number, ry: number, rot: number, a0: number, a1: number) => {
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 90; i++) {
      const a = a0 + (a1 - a0) * (i / 90);
      const r = 1 + 0.03 * n(a * 2);
      const x = Math.cos(a) * rx * r, y = Math.sin(a) * ry * r;
      pts.push({ x: cx + x * Math.cos(rot) - y * Math.sin(rot), y: cy + x * Math.sin(rot) + y * Math.cos(rot) });
    }
    return smoothPath(pts, 2);
  };
  return [
    { d: arc(46, 52, 36, 22, -0.5, 0.5, 5.6), kind: 'stroke' },
    { d: arc(56, 46, 20, 11, -0.5, 3.4, 8.9), kind: 'stroke' },
    { d: circle(58, 47, 2.4), kind: 'fill' },
  ];
}

function labyrinthShapes(): Shape[] {
  const n = noise1(33);
  const pts: { x: number; y: number }[] = [];
  const radii = [8, 15, 22, 29, 36];
  const gapA = 2.35;
  const span = Math.PI * 2 - 0.85;
  radii.forEach((r, k) => {
    const forward = k % 2 === 0;
    for (let i = 0; i <= 60; i++) {
      const u = forward ? i / 60 : 1 - i / 60;
      const th = gapA + 0.42 + u * span;
      const rr = r * (1 + 0.05 * n(th * 2 + k * 3));
      pts.push({ x: 50 + Math.cos(th) * rr * 1.02 + k * 0.6, y: 51 + Math.sin(th) * rr * 0.95 });
    }
  });
  return [{ d: smoothPath(pts, 2), kind: 'stroke' }];
}

/* ---------- alternative symbols ---------- */

function furrowShapes(): Shape[] {
  // boustrophedon: lines that turn at the margin like an ox ploughing
  const n = noise1(81);
  const pts: { x: number; y: number }[] = [];
  for (let k = 0; k < 4; k++) {
    const y = 26 + k * 16;
    const lr = k % 2 === 0;
    for (let i = 0; i <= 30; i++) {
      const u = lr ? i / 30 : 1 - i / 30;
      pts.push({ x: 20 + u * (60 - k * 6) + (lr ? 0 : k * 2), y: y + n(u * 4 + k * 2) * 1.8 });
    }
  }
  return [{ d: smoothPath(pts, 2), kind: 'stroke' }];
}

function ringsShapes(): Shape[] {
  const n = noise1(12);
  return [0, 1, 2, 3, 4].map((k) => {
    const r = 9 + k * 7.5;
    const open = 0.5 + k * 0.32;
    const pts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 80; i++) {
      const th = open + 0.5 + (i / 80) * (Math.PI * 2 - 1.0);
      const rr = r * (1 + 0.07 * n(th * 1.5 + k));
      pts.push({ x: 50 + k * 1.2 + Math.cos(th) * rr * 1.05, y: 50 - k * 0.8 + Math.sin(th) * rr * 0.9 });
    }
    return { d: smoothPath(pts, 2), kind: 'stroke' as const };
  });
}

function tendrilShapes(): Shape[] {
  const stem: Pt[] = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    stem.push({ x: 22 + u * 36 + Math.sin(u * 3) * 4, y: 88 - u * 46 - Math.sin(u * 2.2) * 6, t: u });
  }
  const end = stem[stem.length - 1];
  const curl = spiral({
    cx: end.x + 13, cy: end.y - 4, r0: 15, R: 3, turns: 1.6, start: Math.PI * 0.97, dir: 1, growth: 0.75, seed: 9, steps: 140,
  });
  return [
    { d: smoothPath([...stem, ...curl], 2), kind: 'stroke' },
    { d: 'M40 70C34 62 34 56 38 50', kind: 'stroke', opacity: 0.6 },
  ];
}

function foldShapes(): Shape[] {
  return [
    { d: 'M22 78C30 46 48 22 78 18', kind: 'stroke' },
    { d: 'M78 18C70 34 66 52 70 74C56 70 38 72 22 78', kind: 'stroke' },
    { d: 'M70 74C62 62 52 58 44 60', kind: 'stroke' },
  ];
}

/* =========================================================
   Superseded: the calligraphic direction
   ========================================================= */

type BrushParams = {
  r0: number; R: number; turns: number; start: number; growth: number; tail: number; tailFrom: number;
  width: number; min: number; angle: number; dot: number; dotX: number; dotY: number; inner: number;
};

const brushDefaults: BrushParams = {
  r0: 12, R: 34, turns: 1.75, start: 0.6, growth: 0.95, tail: 20, tailFrom: 0.7,
  width: 9, min: 1.1, angle: -0.72, dot: 3, dotX: -2, dotY: 4, inner: 0.35,
};

function brushShapes(q: Partial<BrushParams> = {}): Shape[] {
  const p = { ...brushDefaults, ...q };
  const pts = spiral({
    cx: 53, cy: 47, r0: p.r0, R: p.R, turns: p.turns, start: p.start, dir: 1,
    growth: p.growth, sx: 1.1, sy: 0.86, rot: -0.3, driftX: -5, driftY: 3,
    tail: p.tail, tailFrom: p.tailFrom, wobble: 0.022, wobbleFreq: 5, seed: 7, steps: 360,
  });
  const body = nibOutline(pts, {
    angle: p.angle, width: p.width, min: p.min,
    pressure: (t) =>
      (p.inner + (1 - p.inner) * smooth(0, 0.3, t)) *
      (1 - 0.3 * Math.exp(-(((t - 0.5) / 0.14) ** 2))) *
      (1 - 0.94 * smooth(0.82, 1, t)),
  });
  return [
    { d: body, kind: 'fill' },
    { d: circle(51 + p.dotX, 47.5 + p.dotY, p.dot), kind: 'fill' },
  ];
}

/* =========================================================
   The catalogue
   ========================================================= */

export const concepts: Concept[] = [
  {
    id: 'noetic', name: 'Noetic spiral', family: 'spiral', verdict: 'primary',
    shapes: noeticShapes(), small: noeticSmall(),
    idea: 'One unbroken hairline whose curvature rises steadily along its length. It enters almost straight, bends, and coils toward a point it can approach but never reach. The focal point marks that limit.',
    note: 'Drawn from an equation, not by hand, so its asymmetry is structural. A separate small cut stops the line earlier and enlarges the point, which keeps it legible at 16 px.',
  },
  {
    id: 'noetic-level', name: 'Noetic spiral, level', family: 'spiral', verdict: 'shortlist',
    shapes: noeticShapes({ A: 10, C: 7.5, U: 1.01, wob: 0.8, heading: -0.4 }),
    small: noeticSmall({ A: 10, C: 7.5, U: 1.01, wob: 0.8, heading: -0.4 }),
    idea: 'The same law entered from the left, so the line arrives level and turns down into the coil.',
    note: 'Calmer, and closer to a classical shell spiral. That familiarity is the risk.',
  },
  {
    id: 'noetic-unmarked', name: 'Noetic spiral, no focal point', family: 'spiral', verdict: 'shortlist',
    shapes: noeticShapes({}, 0), small: noeticSmall(),
    idea: 'The line alone. The limit is implied rather than shown.',
    note: 'The most restrained option and the finest at large sizes. Loses its centre of gravity below 32 px, so small sizes fall back to the marked cut.',
  },
  {
    id: 'contour', name: 'Contour', family: 'spiral', verdict: 'explore', shapes: contourShapes(),
    idea: 'The noetic line echoed at two smaller scales about its own limit point, like contour lines around a summit.',
    note: 'Rich at display sizes and in print. Too busy for an icon.',
  },
  {
    id: 'fragment', name: 'Fragmented spiral', family: 'spiral', verdict: 'explore', shapes: fragmentShapes(),
    idea: 'A spiral built from separate strokes with small gaps between them: an argument assembled one step at a time.',
    note: 'Good for pattern and loading states. Breaks apart below 24 px.',
  },
  {
    id: 'thread', name: 'Continuous thread', family: 'spiral', verdict: 'explore', shapes: threadShapes(),
    idea: 'A line that arrives from outside, coils tightly, and comes to rest. A train of thought, literally.',
    note: 'Too many turns for a mark. Useful as a motion device.',
  },
  {
    id: 'orbit', name: 'Orbit', family: 'alternative', verdict: 'explore', shapes: orbitShapes(),
    idea: 'Two open ellipses that nearly meet around a point: one idea approaching another.',
    note: 'Elegant, but drifts toward astronomy and atom diagrams.',
  },
  {
    id: 'furrow', name: 'Furrow', family: 'alternative', verdict: 'explore', shapes: furrowShapes(),
    idea: 'Boustrophedon, the early Greek writing that turns at the end of each line like an ox ploughing a field.',
    note: 'A good secondary device for dividers and the research index.',
  },
  {
    id: 'rings', name: 'Growth rings', family: 'alternative', verdict: 'explore', shapes: ringsShapes(),
    idea: 'Concentric rings, each left open where its growth began. Slow accumulation that never closes.',
    note: 'Close to the spiral in meaning; risks reading as a signal or radar icon.',
  },
  {
    id: 'tendril', name: 'Tendril', family: 'alternative', verdict: 'explore', shapes: tendrilShapes(),
    idea: 'A stem that ends in a curl: thought growing toward something it has not yet reached.',
    note: 'Warm and botanical. Pulls the brand away from mathematics.',
  },
  {
    id: 'labyrinth', name: 'Labyrinth', family: 'spiral', verdict: 'retired', shapes: labyrinthShapes(),
    idea: 'A single path folded back on itself, open at one corner: reasoning as a route rather than a circle.',
    note: 'Retired: reads as a maze or a fingerprint before it reads as thought.',
  },
  {
    id: 'fold', name: 'Fold', family: 'alternative', verdict: 'retired', shapes: foldShapes(),
    idea: 'A page turning over onto itself, the moment a thought becomes reflexive.',
    note: 'Retired: at a glance it reads as a fin, not a page.',
  },
  {
    id: 'brush', name: 'Calligraphic spiral', family: 'superseded', verdict: 'superseded', shapes: brushShapes(),
    idea: 'The first direction: a broad-nib spiral whose thick and thin strokes come from a simulated pen angle.',
    note: 'Set aside in favour of a fine line. Kept here for reference.',
  },
  {
    id: 'brush-upright', name: 'Calligraphic spiral, upright nib', family: 'superseded', verdict: 'superseded',
    shapes: brushShapes({ r0: 12.5, turns: 1.8, R: 33, width: 8.5, angle: -0.35, dot: 3, dotX: -4.5, dotY: 2.5, tail: 18, start: -2.5 }),
    idea: 'The same construction with the pen held more upright.',
    note: 'Set aside: heavy, and reads as a lowercase e.',
  },
];

export const primary = concepts[0];
export const byId = (id: string) => concepts.find((c) => c.id === id) ?? primary;
