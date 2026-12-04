import { clothoid, fit } from './spiral';

/**
 * The noetic spiral is integrated from its curvature rather than drawn.
 *
 *   κ(u) = A / √(U − u) − C  +  w·sin(9.3u)
 *
 * Near u = 0 the curvature is slightly negative, so the line enters with a
 * faint counter-curve. Curvature then rises without bound as u approaches U:
 * the line coils toward a point at finite length and never arrives. That
 * point is where the focal dot sits.
 */
export type NoeticParams = {
  A: number;
  C: number;
  /** singular length: how close the drawn line gets to its limit */
  U: number;
  /** slow wobble in curvature, for organic irregularity */
  wob: number;
  heading: number;
  /** drawn portion of normalised length */
  end: number;
  dot: number;
  margin: number;
};

export const noeticDefaults: NoeticParams = {
  A: 20, C: 20, U: 1.03, wob: 0.8, heading: -0.4, end: 1, dot: 2.4, margin: 9,
};

export function noeticGeometry(q: Partial<NoeticParams> = {}) {
  const p = { ...noeticDefaults, ...q };
  const { pts, limit } = clothoid({
    kappa: (u) => p.A / Math.sqrt(Math.max(1e-6, p.U - u)) - p.C + p.wob * Math.sin(u * 9.3 + 1.1),
    heading: p.heading,
    end: p.end,
    far: p.U - 2e-4,
    steps: 3000,
  });
  const f = fit(pts, [limit], 100, p.margin);
  return { pts: f.pts, limit: f.extra[0], p };
}

/** Raw curve with its limit point moved to the origin, unscaled (length ≈ 1). */
export function noeticRaw(q: Partial<NoeticParams> = {}) {
  const p = { ...noeticDefaults, ...q };
  const { pts, limit } = clothoid({
    kappa: (u) => p.A / Math.sqrt(Math.max(1e-6, p.U - u)) - p.C + p.wob * Math.sin(u * 9.3 + 1.1),
    heading: p.heading,
    end: p.end,
    far: p.U - 2e-4,
    steps: 1500,
  });
  return pts.map((pt) => ({ ...pt, x: pt.x - limit.x, y: pt.y - limit.y }));
}
