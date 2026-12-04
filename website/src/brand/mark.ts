/**
 * The canonical ennoia mark (the Noetic Spiral).
 *
 * This file is the only source of the mark's geometry. Every brand
 * application (navigation, favicons, app icons, social preview, the
 * downloadable SVG) is generated from these constants.
 *
 * Do not edit the path, the stroke width, the focal point or the viewBox.
 * See website/DESIGN.md, "Logo".
 */
export const MARK_VIEWBOX = '0 0 120 120';
export const MARK_PATH =
  'M87 30 C37 3 6 72 50 95 C73 108 101 88 96 66 C92 42 58 34 45 53 C33 72 61 90 73 69';
export const MARK_STROKE_WIDTH = 3.5;
export const MARK_DOT = { cx: 61, cy: 62, r: 3 } as const;

/** Measured bounds of the path (without stroke), in mark units. */
export const MARK_BOUNDS = { x: 28.93, y: 23.83, width: 67.66, height: 75.29, cx: 62.76, cy: 61.47 } as const;

export const VIOLET = '#65508B';
export const GOLD = '#D9AE55';

/** The canonical SVG, byte for byte as specified in DESIGN.md. */
export const CANONICAL_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}">
  <path
    d="${MARK_PATH}"
    stroke="${VIOLET}"
    stroke-width="${MARK_STROKE_WIDTH}"
    fill="none"
    stroke-linecap="round"
  />
  <circle cx="${MARK_DOT.cx}" cy="${MARK_DOT.cy}" r="${MARK_DOT.r}" fill="${GOLD}"/>
</svg>
`;

type TileOptions = {
  /** Canvas size in px of the square output. */
  size: number;
  /** Background color of the tile. */
  background: string;
  /** Fraction of the canvas height the mark's visible height occupies. */
  scale: number;
  /** Corner radius as a fraction of size (0 for a full-bleed square). */
  radius?: number;
  /**
   * Stroke width in mark units. Only raise above the canonical 3.5 for
   * raster icons of 32 px and below, where the canonical line falls under
   * one device pixel (DESIGN.md, "Small sizes").
   */
  strokeWidth?: number;
  /** Focal point radius in mark units, for the same small sizes only. */
  dotRadius?: number;
};

/**
 * The mark placed, unchanged, on a square tile. Used for favicons and app
 * icons. The geometry is translated and scaled as a whole; it is never
 * rotated, skewed or redrawn.
 */
export function tileSvg({
  size,
  background,
  scale,
  radius = 0,
  strokeWidth = MARK_STROKE_WIDTH,
  dotRadius = MARK_DOT.r,
}: TileOptions) {
  // the path's bounds are x 28.9..96.6, y 23.8..99.1 (MARK_BOUNDS)
  const k = (size * scale) / (MARK_BOUNDS.height + strokeWidth);
  const cx = MARK_BOUNDS.cx;
  const cy = MARK_BOUNDS.cy;
  const tx = size / 2 - cx * k;
  const ty = size / 2 - cy * k;
  const r = radius * size;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="${size}" height="${size}" rx="${r}" fill="${background}"/>
  <g transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(5)})">
    <path d="${MARK_PATH}" stroke="${VIOLET}" stroke-width="${strokeWidth}" fill="none" stroke-linecap="round"/>
    <circle cx="${MARK_DOT.cx}" cy="${MARK_DOT.cy}" r="${dotRadius}" fill="${GOLD}"/>
  </g>
</svg>
`;
}
