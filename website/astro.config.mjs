// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://aslkois.github.io/Ennoia/
// Override with SITE / BASE_PATH env vars when deploying elsewhere.
export default defineConfig({
  site: process.env.SITE ?? 'https://aslkois.github.io',
  base: process.env.BASE_PATH ?? '/Ennoia',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
