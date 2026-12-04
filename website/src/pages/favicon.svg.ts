import type { APIRoute } from 'astro';
import { tileSvg } from '../brand/mark';

// Browsers draw this at 16 to 32 px. The canonical 3.5 stroke falls under one
// device pixel there, so the stroke and focal point are optically adjusted
// (DESIGN.md, "Small sizes"). The path is unchanged.
export const GET: APIRoute = () =>
  new Response(tileSvg({ size: 64, background: '#FAF9F7', scale: 0.84, radius: 0.22, strokeWidth: 7, dotRadius: 5.5 }), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
