/**
 * Icon geometry. Favicons cannot rely on non-scaling strokes, so their
 * line weights are set in box units for the size they are drawn at.
 */
import { noeticGeometry } from './fine';
import { NOETIC } from './marks';
import { smoothPath } from './spiral';

export function iconSvg(o: { stroke?: number; dot?: number; bg?: string; fg?: string; pad?: number; adaptive?: boolean } = {}) {
  const { stroke = 8, dot = 9, bg, fg = '#171815', pad = 8, adaptive = false } = o;
  const g = noeticGeometry({ ...NOETIC, end: 0.93, margin: pad });
  const d = smoothPath(g.pts, 8);
  const dark = adaptive
    ? `<style>path{stroke:${fg}}circle{fill:${fg}}@media (prefers-color-scheme:dark){path{stroke:#e9e5d9}circle{fill:#e9e5d9}}</style>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${dark}${
    bg ? `<rect width="100" height="100" fill="${bg}"/>` : ''
  }<path d="${d}" fill="none" stroke="${fg}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>${
    `<circle cx="${g.limit.x.toFixed(2)}" cy="${g.limit.y.toFixed(2)}" r="${dot}" fill="${fg}"/>`
  }</svg>`;
}

/** App icon: the display cut, finer line, on a colour field with generous margin. */
export function appIconSvg(o: { bg?: string; fg?: string } = {}) {
  const { bg = '#171815', fg = '#e9e5d9' } = o;
  const g = noeticGeometry({ ...NOETIC, end: 0.97, margin: 22 });
  const d = smoothPath(g.pts, 6);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${bg}"/><path d="${d}" fill="none" stroke="${fg}" stroke-width="2.6" stroke-linecap="round"/><circle cx="${g.limit.x.toFixed(2)}" cy="${g.limit.y.toFixed(2)}" r="3.4" fill="${fg}"/></svg>`;
}
