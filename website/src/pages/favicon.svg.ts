import type { APIRoute } from 'astro';
import { iconSvg } from '../lib/icon';
export const GET: APIRoute = () =>
  new Response(iconSvg({ adaptive: true }), { headers: { 'Content-Type': 'image/svg+xml' } });
