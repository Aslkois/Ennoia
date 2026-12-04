import type { APIRoute } from 'astro';
import { CANONICAL_SVG } from '../../brand/mark';

export const GET: APIRoute = () => new Response(CANONICAL_SVG, { headers: { 'Content-Type': 'image/svg+xml' } });
