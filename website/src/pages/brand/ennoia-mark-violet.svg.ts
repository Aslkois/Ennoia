import type { APIRoute } from 'astro';
import { markSvg, VIOLET } from '../../brand/mark';

export const GET: APIRoute = () => new Response(markSvg(VIOLET), { headers: { 'Content-Type': 'image/svg+xml' } });
