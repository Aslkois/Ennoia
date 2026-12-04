/**
 * The conceptual capability curve used in section III. It is a smooth
 * saturating function with no empirical basis: a drawing aid only.
 * x is position along a logarithmic compute axis, 0..1 (six decades).
 */
export const DECADES = 6;
export const base = (x: number) => 0.88 / (1 + Math.exp(-(x - 0.56) / 0.105)) + 0.04;
export const shifted = (x: number, k: number) => base(x + Math.log10(k) / DECADES);

export const PLOT = { x0: 70, x1: 960, y0: 530, y1: 40 };

export function toSvg(x: number, y: number) {
  return { X: PLOT.x0 + x * (PLOT.x1 - PLOT.x0), Y: PLOT.y0 - y * (PLOT.y0 - PLOT.y1) };
}

export function curvePath(f: (x: number) => number, steps = 120) {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const { X, Y } = toSvg(i / steps, f(i / steps));
    d += (i ? 'L' : 'M') + X.toFixed(1) + ' ' + Y.toFixed(1);
  }
  return d;
}

export function areaBetween(k: number, steps = 120) {
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    const a = toSvg(x, shifted(x, k));
    const b = toSvg(x, base(x));
    top.push(`${a.X.toFixed(1)} ${a.Y.toFixed(1)}`);
    bot.unshift(`${b.X.toFixed(1)} ${b.Y.toFixed(1)}`);
  }
  return `M${top.join('L')}L${bot.join('L')}Z`;
}
