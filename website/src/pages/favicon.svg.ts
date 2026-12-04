import type { APIRoute } from 'astro';
import { tileSvg, VIOLET, VIOLET_LIGHT } from '../brand/mark';

// Browsers draw this at 16 to 32 px, where the canonical 3.5 stroke falls under
// one device pixel, so the stroke and focal point are optically adjusted
// (DESIGN.md, "Small sizes"). The path is unchanged. The violet follows the
// browser's color scheme.
const head = `<style>.mark path{stroke:${VIOLET}}.mark circle{fill:${VIOLET}}@media (prefers-color-scheme:dark){.mark path{stroke:${VIOLET_LIGHT}}.mark circle{fill:${VIOLET_LIGHT}}}</style>`;

export const GET: APIRoute = () =>
  new Response(tileSvg({ size: 64, background: 'none', scale: 0.92, strokeWidth: 7, dotRadius: 5.5, head }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
