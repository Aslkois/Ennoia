/**
 * Regenerates the raster brand assets in public/ from the canonical mark
 * in src/brand/mark.ts:
 *
 *   favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, og.png
 *
 * Usage (og.png needs a running preview of the built site):
 *   npm run build && npx astro preview
 *   npm run icons [-- http://localhost:4321/Ennoia/]
 *
 * Requires Node 22.18+ (TypeScript type stripping) and Playwright with Chromium.
 * The PNGs are committed, so this only needs to run when the brand changes.
 */
import { createRequire } from 'node:module';
import { tileSvg } from '../src/brand/mark.ts';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const origin = process.argv[2] ?? 'http://localhost:4321/Ennoia/';
const out = (f) => new URL(`../public/${f}`, import.meta.url).pathname;
const CANVAS = '#FAF9F7';

const icons = [
  // 32 px: optically adjusted stroke and focal point (DESIGN.md, "Small sizes")
  { file: 'favicon-32.png', svg: tileSvg({ size: 32, background: CANVAS, scale: 0.84, radius: 0.22, strokeWidth: 7, dotRadius: 5.5 }) },
  // app icons: canonical stroke, full-bleed warm white, mark inside the maskable safe zone
  { file: 'apple-touch-icon.png', svg: tileSvg({ size: 180, background: CANVAS, scale: 0.6 }) },
  { file: 'icon-192.png', svg: tileSvg({ size: 192, background: CANVAS, scale: 0.6 }) },
  { file: 'icon-512.png', svg: tileSvg({ size: 512, background: CANVAS, scale: 0.6 }) },
];

const browser = await chromium.launch();
const page = await browser.newPage();
for (const { file, svg } of icons) {
  const size = Number(svg.match(/width="(\d+)"/)[1]);
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`);
  await page.screenshot({ path: out(file), omitBackground: true });
  console.log('wrote', file);
}

await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(new URL('og/', origin).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out('og.png') });
console.log('wrote og.png');
await browser.close();
