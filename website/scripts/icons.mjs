/**
 * Regenerates the raster icons and the social preview image in public/.
 *
 *   npm run build:fast && npm run dev   (in another terminal)
 *   npm run icons [-- http://localhost:4321/Ennoia/]
 *
 * Requires Playwright with a Chromium browser. The PNGs are committed, so
 * this only needs to run when the mark changes.
 */
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const origin = process.argv[2] ?? 'http://localhost:4321/Ennoia/';
const fav = await readFile(new URL('../dist/favicon.svg', import.meta.url), 'utf8');
const app = await readFile(new URL('../dist/app-icon.svg', import.meta.url), 'utf8');
const out = (f) => new URL(`../public/${f}`, import.meta.url).pathname;

const browser = await chromium.launch();
const page = await browser.newPage();
async function svgToPng(svg, size, file, bg = 'transparent') {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<style>html,body{margin:0;background:${bg}}svg{width:${size}px;height:${size}px;display:block}</style>${svg}`);
  await page.screenshot({ path: out(file), omitBackground: bg === 'transparent' });
}
await svgToPng(fav.replace(/<style>.*?<\/style>/, ''), 32, 'favicon-32.png');
await svgToPng(app, 180, 'apple-touch-icon.png');
await svgToPng(app, 192, 'icon-192.png');
await svgToPng(app, 512, 'icon-512.png');

await page.setViewportSize({ width: 1200, height: 630 });
await page.goto(new URL('og/', origin).href, { waitUntil: 'networkidle' });
await page.screenshot({ path: out('og.png') });
await browser.close();
console.log('icons written to public/');
