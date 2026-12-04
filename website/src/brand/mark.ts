/**
 * The canonical ennoia mark (the Noetic Spiral).
 *
 * The only source of the mark's geometry. The navigation, footer, favicons,
 * app icons, social preview and downloadable SVGs are generated from these
 * constants. Do not edit the path, stroke width, focal point or viewBox.
 * See website/DESIGN.md, section 3.
 */
export const MARK_VIEWBOX = '0 0 120 120';
export const MARK_PATH =
  'M87 30 C37 3 6 72 50 95 C73 108 101 88 96 66 C92 42 58 34 45 53 C33 72 61 90 73 69';
export const MARK_STROKE_WIDTH = 3.5;
export const MARK_DOT = { cx: 61, cy: 62, r: 3 } as const;

/** Measured bounds of the path (without stroke), in mark units. */
export const MARK_BOUNDS = { x: 28.93, y: 23.83, width: 67.66, height: 75.29, cx: 62.76, cy: 61.47 } as const;

/** Deep violet, for light surfaces. The canonical brand color. */
export const VIOLET = '#65508B';
/** Light violet, for dark surfaces. */
export const VIOLET_LIGHT = '#A994CC';

/** The canonical SVG with a given paint (default currentColor). */
export function markSvg(color = 'currentColor') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${MARK_VIEWBOX}">
  <path
    d="${MARK_PATH}"
    stroke="${color}"
    stroke-width="${MARK_STROKE_WIDTH}"
    fill="none"
    stroke-linecap="round"
  />
  <circle cx="${MARK_DOT.cx}" cy="${MARK_DOT.cy}" r="${MARK_DOT.r}" fill="${color}"/>
</svg>
`;
}

/** The canonical SVG exactly as specified in DESIGN.md. */
export const CANONICAL_SVG = markSvg();

type TileOptions = {
  /** Canvas size in px of the square output. */
  size: number;
  /** Tile background, or 'none' for transparent. */
  background: string;
  /** Mark color. */
  color?: string;
  /** Fraction of the canvas height the mark's visible height occupies. */
  scale: number;
  /** Corner radius as a fraction of size (0 for a full-bleed square). */
  radius?: number;
  /**
   * Stroke width in mark units. Only raise above the canonical 3.5 for icons
   * of 32 px and below (DESIGN.md, "Small sizes").
   */
  strokeWidth?: number;
  /** Focal point radius in mark units, for the same small sizes only. */
  dotRadius?: number;
  /** Extra markup inserted before the tile (for example a <style>). */
  head?: string;
};

/**
 * The mark placed, unchanged, on a square tile. The geometry is translated
 * and scaled as a whole; it is never rotated, skewed or redrawn.
 */
export function tileSvg({
  size,
  background,
  color = VIOLET,
  scale,
  radius = 0,
  strokeWidth = MARK_STROKE_WIDTH,
  dotRadius = MARK_DOT.r,
  head = '',
}: TileOptions) {
  const k = (size * scale) / (MARK_BOUNDS.height + strokeWidth);
  const tx = size / 2 - MARK_BOUNDS.cx * k;
  const ty = size / 2 - MARK_BOUNDS.cy * k;
  const rect =
    background === 'none' ? '' : `<rect width="${size}" height="${size}" rx="${radius * size}" fill="${background}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  ${head}${rect}
  <g class="mark" transform="translate(${tx.toFixed(3)} ${ty.toFixed(3)}) scale(${k.toFixed(5)})">
    <path d="${MARK_PATH}" stroke="${color}" stroke-width="${strokeWidth}" fill="none" stroke-linecap="round"/>
    <circle cx="${MARK_DOT.cx}" cy="${MARK_DOT.cy}" r="${dotRadius}" fill="${color}"/>
  </g>
</svg>
`;
}
