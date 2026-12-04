import { MARK_PATH, MARK_BOUNDS } from './mark';

/**
 * Geometry for the hero illustration ("the activation field").
 *
 * A field of small units stands for the computation a model could spend.
 * Only the units that lie along the canonical spiral are active; the rest
 * stay idle. The spiral itself is the unchanged canonical path, so the
 * illustration and the mark always agree.
 *
 * Everything here runs at build time. The browser receives plain SVG.
 */

type Pt = { x: number; y: number };

function parsePath(d: string) {
  const nums = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const start = { x: nums[0], y: nums[1] };
  const segs: [Pt, Pt, Pt, Pt][] = [];
  let p0 = start;
  for (let i = 2; i + 5 < nums.length; i += 6) {
    const c1 = { x: nums[i], y: nums[i + 1] };
    const c2 = { x: nums[i + 2], y: nums[i + 3] };
    const p1 = { x: nums[i + 4], y: nums[i + 5] };
    segs.push([p0, c1, c2, p1]);
    p0 = p1;
  }
  return segs;
}

function bezier([a, b, c, d]: [Pt, Pt, Pt, Pt], t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  };
}

/** Points along the canonical path with their cumulative length. */
function samplePath(steps = 240) {
  const pts: (Pt & { s: number })[] = [];
  let s = 0;
  let prev: Pt | null = null;
  for (const seg of parsePath(MARK_PATH)) {
    for (let i = 0; i <= steps; i++) {
      const p = bezier(seg, i / steps);
      if (prev) s += Math.hypot(p.x - prev.x, p.y - prev.y);
      pts.push({ ...p, s });
      prev = p;
    }
  }
  return { pts, length: s };
}

export type Unit = {
  x: number;
  y: number;
  /** 2 on the path, 1 near it, 0 idle. */
  level: 0 | 1 | 2;
  /** Position along the path, 0..1, of the nearest path point. */
  t: number;
};

/** The field is centered on the spiral. */
export const FIELD_CENTRE = { x: MARK_BOUNDS.cx, y: MARK_BOUNDS.cy };

/**
 * A square field of units centered on the spiral. Units within `reach` of
 * the path are active; units within `halo` are partly active.
 */
export function activationField({ step = 4.5, rings = 12, reach = 2.3, halo = 4.9 } = {}) {
  const { pts, length } = samplePath();
  const units: Unit[] = [];
  for (let j = -rings; j <= rings; j++) {
    for (let i = -rings; i <= rings; i++) {
      const x = FIELD_CENTRE.x + i * step;
      const y = FIELD_CENTRE.y + j * step;
      let best = Infinity;
      let at = 0;
      for (const p of pts) {
        const d = Math.hypot(p.x - x, p.y - y);
        if (d < best) {
          best = d;
          at = p.s;
        }
      }
      const level = best <= reach ? 2 : best <= halo ? 1 : 0;
      units.push({ x, y, level, t: at / length });
    }
  }
  return { units, half: rings * step };
}
