import type { APIRoute } from 'astro';
import { markSvg, VIOLET_LIGHT } from '../../brand/mark';

export const GET: APIRoute = () => new Response(markSvg(VIOLET_LIGHT), { headers: { 'Content-Type': 'image/svg+xml' } });
