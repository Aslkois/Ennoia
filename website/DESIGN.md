# Ennoia website design specification

The authoritative design specification for the Ennoia website and brand assets. Follow it for any
change to `website/`. When a change needs a rule to be different, change the rule here in the same
pull request and say why.

- Live site: https://aslkois.github.io/Ennoia/
- Source: `website/` (Astro, TypeScript, static output, deployed by `.github/workflows/pages.yml`)

## 1. Positioning

Ennoia is an independent AI research project and a planned open-source model family focused on
computational efficiency and model architecture. The site should read as a mature, independent
technology project: precise, calm, approachable to researchers, developers and contributors.

It is not a philosophical journal, a scientific exhibition, a design agency, a SaaS startup or a
university department. The brand is the distinctive part. The interface uses established conventions
and earns its quality through execution: type, spacing, borders, states and content.

Design dials:

| Dial | Value | In practice |
| --- | --- | --- |
| Energy | 2 of 3 | A confident hero and one working demonstration; everything else quiet |
| Rhythm | 2 of 3 | One container and spacing scale, a different composition per section |
| Motion | 2 of 3 | Hover and menu transitions, the demonstration's bars responding to input, and a 1.5 s homepage introduction once per session |

## 2. References

These set the quality bar. Take the listed influence, not the interface.

| Site | Take | Leave |
| --- | --- | --- |
| [obsidian.md](https://obsidian.md/) | Neutral dark surfaces, restrained violet, large confident sans headlines, product-first compositions | The gem logo style, purple gradients |
| [zed.dev](https://zed.dev/) | Hairline-bordered cells, clear hierarchy, technical presentation, careful spacing | Column rails with crosshairs, serif display, monospace body |
| [fmhy.net](https://fmhy.net/) | Approachable open-source tone, visible appearance setting, practical organization | Emoji, gradients, pill buttons |
| [antislop.ai.id](https://antislop.ai.id/) | Interaction that demonstrates something real, concise copy | Black-and-white hero treatment |
| [starlight.astro.build](https://starlight.astro.build/) | Docs layout: sidebar, "On this page", readable article width | Illustrated hero |
| [opencode.ai](https://opencode.ai/), [bun.sh](https://bun.sh/), [ui.shadcn.com](https://ui.shadcn.com/) | Component states, code blocks, buttons with real actions | Monospace as decoration |

## 3. Logo

### Canonical SVG

The Noetic Spiral is final. Its exact source:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <path
    d="M87 30 C37 3 6 72 50 95 C73 108 101 88 96 66 C92 42 58 34 45 53 C33 72 61 90 73 69"
    stroke="currentColor"
    stroke-width="3.5"
    fill="none"
    stroke-linecap="round"
  />
  <circle cx="61" cy="62" r="3" fill="currentColor"/>
</svg>
```

The geometry exists in one file: `src/brand/mark.ts`. The navigation, footer, favicons, app icons,
social preview and downloadable SVGs all read it from there. Never copy the path elsewhere.

Measured path bounds (without stroke): x 28.93 to 96.59, y 23.83 to 99.12, center (62.76, 61.47).
`MARK_BOUNDS` uses these to center the mark optically in square tiles.

### Rules

- Preserve the path, stroke width (3.5 in a 120 box), round caps and focal point exactly.
- Never regenerate, redraw, simplify, rotate, mirror, skew, distort or animate the mark. The one exception
  is the homepage introduction (section 11), which traces the canonical path, unchanged, from its outer end
  inward and then sets the focal point. Nothing else about the mark moves or changes.
- Never add curves, outlines, glows, gradients, shadows or calligraphic strokes.
- The whole symbol is one color. There is no accent color in the mark.
- Deep violet `#65508B` on light surfaces; light violet `#A994CC` on dark surfaces. In the site the mark
  uses `currentColor` and takes `--brand`, so it switches with the appearance.
- Clear space: at least a quarter of the mark's width on every side.
- Do not explain the symbol on the site.

### Wordmark and lockup

- Lowercase `ennoia`, Schibsted Grotesk weight 600, letter-spacing -0.035em, in `--text`. The mark
  carries the color; the wordmark stays neutral.
- Lockup (`src/components/Logo.astro`): mark at 1.75em of the wordmark size, gap 0.2em.
- In running text the name is capitalized: "Ennoia", "Ennoia Doxa".

### Small sizes

At 32 px and below the canonical stroke falls under one device pixel. For `favicon.svg` and
`favicon-32.png` only, the stroke is drawn at 7 and the focal point at radius 5.5 (box units). The path
is unchanged. Every asset of 180 px and above uses the canonical stroke and focal point.

### Brand assets

All generated from `src/brand/mark.ts`. Download links live in the "Brand assets" section of the About
page (`/about/#brand`). There is no separate brand page.

| File | Source | Notes |
| --- | --- | --- |
| `brand/ennoia-mark.svg` | `src/pages/brand/ennoia-mark.svg.ts` | Canonical SVG, `currentColor` |
| `brand/ennoia-mark-violet.svg` | `src/pages/brand/ennoia-mark-violet.svg.ts` | `#65508B`, for light surfaces |
| `brand/ennoia-mark-light.svg` | `src/pages/brand/ennoia-mark-light.svg.ts` | `#A994CC`, for dark surfaces |
| `favicon.svg` | `src/pages/favicon.svg.ts` | Transparent, small-size stroke, switches violet with `prefers-color-scheme` |
| `favicon-32.png` | `scripts/icons.mjs` | `#FAFAFA` rounded tile, small-size stroke |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | `scripts/icons.mjs` | `#FAFAFA` full bleed, canonical stroke, mark at 60% height (maskable safe zone) |
| `og.png` (1200 x 630) | `src/pages/og/index.astro` | Dark appearance, rendered by `scripts/icons.mjs` |

Regenerate the PNGs after any brand change:

```sh
npm run build && npx astro preview        # http://localhost:4321/Ennoia/
npm run icons -- http://localhost:4321/Ennoia/
npm run build
```

## 4. Color

Neutral foundations with deep violet as the only brand color. Violet is recognizable because it is
rare: the mark, primary buttons, links, the current navigation item, focus rings and the selected data
in the demonstration. Backgrounds are neutral, never violet-tinted. There is no gold and no other
decorative accent.

Tokens live in `src/styles/global.css` as one list of semantic tokens. Each token holds both appearances
with `light-dark()`, so light and dark can never drift apart. Components use tokens only, never hex.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--bg` | `#FAFAFA` | `#101010` | Page background |
| `--surface` | `#F0F0F2` | `#1B1B1D` | Raised surfaces: panels, code, hover fills |
| `--surface-2` | `#E6E6EA` | `#252528` | Pressed fills, tracks, selected segments |
| `--text` | `#202020` | `#EEEEEE` | Primary text |
| `--text-2` | `#626268` | `#A0A0A0` | Secondary text |
| `--brand` | `#65508B` | `#A994CC` | Mark, links, current item, focus, selected data |
| `--brand-hover` | `#493664` | `#C2B3DD` | Link hover |
| `--brand-fill` | `#65508B` | `#65508B` | Primary button background |
| `--brand-fill-hover` | `#493664` | `#7560A0` | Primary button hover |
| `--on-brand` | `#FFFFFF` | `#FFFFFF` | Text on brand fill |
| `--brand-soft` | `#EAE6F1` | `#231F2C` | Current item in the docs sidebar |
| `--brand-muted` | `#8A78AD` | `#7F6AA6` | Secondary data in diagrams (3:1 against surfaces) |
| `--border` | `#DEDEE2` | `#303034` | Hairlines, cell dividers, panel edges |
| `--border-strong` | `#C9C9CF` | `#45454B` | Secondary button and input edges |
| `--control` | `#8C8C94` | `#6A6A72` | Edges that must meet 3:1 (slider track, radio) |

Measured contrast (WCAG 2.x): text 15.6:1 light, 16.4:1 dark; secondary text 5.8:1 and 7.3:1;
brand on background 6.6:1 and 7.1:1; white on `--brand-fill` 6.8:1; `--control` 3.2:1 and 3.6:1.
Semantic colors for errors or warnings may be added when a real state needs one. They are not part of
the brand palette.

## 5. Appearance

Three options: System (default), Light, Dark.

- An inline script in `<head>` (`src/components/ThemeScript.astro`) runs before first paint. It reads
  the stored preference, resolves System with `prefers-color-scheme`, and sets `data-theme="light|dark"`
  and `data-theme-pref` on `<html>`. No flash of the wrong appearance.
- `color-scheme` follows `data-theme`, so form controls and scrollbars match. Without JavaScript the page
  follows the operating system through `color-scheme: light dark`.
- The preference is stored in `localStorage` under `ennoia-appearance`. If storage is unavailable, the
  choice applies to the current page and the site falls back to System on the next load. No errors.
- With System selected, the site follows operating system changes immediately.
- The selector (`src/components/ThemeMenu.astro`) is a menu button in the navigation, on every page and
  every width. Its icon shows the current choice; the menu marks it with a check and `aria-checked`.
- Everything themes through tokens: illustrations and the mark use `currentColor`, code highlighting
  uses two token themes, and the browser `theme-color` updates with the appearance.
- One layout for both appearances. Light is not inverted dark: shadows are used only in light (menus),
  and dark separates surfaces with borders and lighter fills instead.

## 6. Typography

- Primary: **Schibsted Grotesk** (variable, 400 to 900, SIL OFL 1.1), self-hosted through
  `@fontsource-variable/schibsted-grotesk`. Chosen after comparing Instrument Sans, Mona Sans, Hanken
  Grotesk, Onest and IBM Plex Sans in both appearances: it holds confident display weights without
  looking generic and stays open at text sizes.
- Code: the platform monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`). Only
  for code and code-like values, never as decoration.
- No serif. It did not improve the composition.

| Role | Size | Weight | Tracking | Leading |
| --- | --- | --- | --- | --- |
| Display (`h1` hero) | `clamp(2.5rem, 1.5rem + 3.6vw, 4.5rem)` | 650 | -0.04em | 1.0 |
| Page title (`h1`) | `clamp(2.25rem, 1.6rem + 2.4vw, 3.25rem)` | 650 | -0.035em | 1.05 |
| Section (`h2`) | `clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` | 620 | -0.03em | 1.1 |
| Subsection (`h3`) | 1.125rem to 1.25rem | 600 | -0.01em | 1.3 |
| Lead | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` | 400 | -0.01em | 1.45 |
| Body | 1.0625rem | 400 | 0 | 1.65 |
| Small, labels | 0.875rem | 450 to 550 | 0 | 1.5 |

- Measure: 34 to 40em for prose, 28em for leads.
- Numbers in tables and the demonstration are right-aligned with lining figures (Schibsted's tabular figures space the decimal point too widely).
- Sentence case everywhere. No uppercase labels, no eyebrows above headings, no thin weights.

## 7. Layout and spacing

- Container: max 75rem (1200 px), gutter `clamp(1.25rem, 4vw, 2.5rem)`.
- Spacing scale (rem): 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8. Section padding is `clamp(4rem, 8vw, 7.5rem)`.
  Sections are as tall as their content, never forced to the viewport height.
- Structure comes from hairline borders (`--border`), not from shadows or rounded containers. Grids of
  related items are cells that share 1 px dividers.
- Radii: 6 px for buttons, inputs and menu items; 10 px for panels, menus and code blocks; 0 for cells and
  tables. Nothing is pill-shaped except the slider thumb.
- Elevation: only menus are raised (border plus a shadow in light, border plus `--surface` in dark).

## 8. Components

All in `src/components/` or `src/styles/global.css`.

- **Buttons** (`.btn`): 2.75rem high, 0 1.125rem padding, weight 550, radius 6 px.
  Primary: `--brand-fill`. Secondary: transparent with `--border-strong`, hover `--surface`. A button
  names its action ("Read the research", "View on GitHub"). Icons only where they identify a destination
  (GitHub). No decorative arrows.
- **Links**: `--brand`, underline offset 0.2em with a 1 px underline in running text; hover
  `--brand-hover`. Navigation and cell links have no underline.
- **Cells** (`.cells`): hairline grid of linked items. Hover fills `--surface`. Used for research
  directions and the model family.
- **Panels** (`.panel`): `--bg` with a `--border` edge and 10 px radius. Used for the demonstration.
- **Menus and dropdowns**: button with `aria-haspopup="menu"` and `aria-expanded`; items are
  `menuitemradio` with `aria-checked`. Arrow keys, Home, End, Escape and Tab work. Focus returns to the button.
- **Tabs**: `role="tablist"` with roving `tabindex`, arrow keys move and select. The selected tab has a
  2 px `--brand` underline and `--text` color.
- **Tables**: full width, `--border` row dividers, header in `--text-2` weight 550, numbers right-aligned
  and tabular. Wide tables scroll inside their own container.
- **Code blocks**: Shiki with the two token themes in `src/lib/code-themes.ts`; `--surface` background,
  10 px radius, a file name row when the content is a file. Keywords and numbers in `--brand`, comments
  in `--text-2`, everything else `--text`.
- **Demonstration** (`MemoryDemo.astro`): see section 9.
- **Research entries**: `h2` title, paragraph, "Open questions" list, "What results will include".
- **Model information**: one table for the family; each future release gets the same fields
  (`releaseFields` in `src/lib/content.ts`).
- **Appearance control**: see section 5.

States for every control: hover, active (pressed), `:focus-visible` (2 px `--brand` outline, 2 px
offset), disabled (`cursor: not-allowed`, 50% opacity). `cursor: pointer` on every enabled control,
set once in the base layer.

## 9. Pages

- **Home**: hero (headline, two sentences, research and GitHub actions, the memory demonstration),
  research directions as cells, the experiment record beside its description, the model family, a closing
  GitHub action.
- **Research** (`/research/`): docs layout with a sidebar. Directions, then notes. Article pages
  (`/research/<slug>/`) use `src/layouts/Article.astro`: sidebar, readable column, "On this page".
  Add search once there are enough notes to need it.
- **Models**: family table, then what each release will include. Do not show model cards, weights,
  benchmarks or specifications until they exist.
- **About**: article layout with "On this page"; includes licensing and brand assets.

### The memory demonstration

A real calculation, not a measured result. Weights take parameters x bytes per parameter
(FP32 4, BF16 2, FP8 1, INT4 4.125 bits including one 16-bit scale per group of 128). Training state
with Adam in mixed precision takes 16 bytes per parameter (Rajbhandari et al., 2020). Activations, the
KV cache and runtime overhead are excluded and the panel says so. The note at
`/research/memory-estimates/` documents every assumption. Never present these numbers as Ennoia's.

## 10. Navigation and responsive behavior

- Desktop navigation: logo, Research, Models, About; on the right GitHub and the appearance menu.
  Current page: `--text` weight 550 with a 2 px `--brand` underline.
- Below 48rem: logo, appearance menu and a labeled "Menu" button. The menu is a full-width panel with
  44 px rows; Escape closes it and returns focus.
- Hero: two columns from 64rem, stacked below. Cells: 3 columns from 64rem, 2 from 40rem, 1 below.
  Docs sidebar from 64rem; below that it becomes a compact "Research pages" disclosure.
- Verify at 320, 390, 768, 1440 and 1920 px wide with no horizontal scrolling.

## 11. Motion

- Durations: 120 ms (hover, press), 180 ms (menus), 320 ms (demonstration bars). Easing
  `cubic-bezier(0.2, 0, 0, 1)`.
- The demonstration bars animate between values because the change is the information.
- No scroll-triggered reveals, parallax, looping animation, cursor effects or loading screens. Text is
  visible on first paint, except during the homepage introduction below.
- Homepage introduction (`src/components/HeroIntro.astro`, gated by `IntroGate.astro`), about 1.5 s:
  1. The mark is traced along its path in the center of the window, then the focal point is set.
  2. A 1 px `--border` frame appears around it and grows, width then height, to the exact box of the hero
     section. The frame is the hero's own `clip-path`, so it becomes the hero instead of being swapped
     for it. Its bottom edge lands on the section rule below the hero; the other edges then fade out.
  3. The mark travels into the memory demonstration, which opens from where it lands, while the
     headline, lead and actions settle in (12 px rise and fade, in reading order). The navigation and
     the rest of the page fade in last.
  - Moves use `cubic-bezier(0.65, 0, 0.35, 1)`; reveals use the site easing. Only transform, opacity
    and clip-path change, so there is no layout shift, and the settled page is identical to the page
    without the introduction. Positions are measured every frame, so font loading and resizing cannot
    leave the frame short of the hero.
  - Plays once per browser session (a session cookie, `ennoia-intro`). Never under
    `prefers-reduced-motion`, when the page opens at an anchor, in a background tab, scrolled, or with
    cookies blocked. The decision is made in `<head>` before first paint, so nothing flashes.
  - Any scroll, key, pointer or touch input ends it at once. If its script never runs, the page appears
    after 2.5 s anyway.
- Under `prefers-reduced-motion: reduce` every transition is removed and the introduction does not play.
  The site is complete without motion.

## 12. Accessibility

WCAG 2.2 AA. Landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, no skipped heading levels,
a skip link, visible focus on every control, 44 px touch targets, labels on every input, accessible
names on icon buttons, `aria-current="page"` in navigation, no information carried by color alone,
text resizable to 200% without loss.

## 13. Copywriting

- Write less. A heading does not need a subtitle, a visual does not need a caption, a section does not
  need an introduction.
- Plain, specific sentences for researchers and developers. State what exists; do not apologize for
  what does not. Say once, where it matters, that no models or results have been released.
- No eyebrows, taglines, rhetorical questions, mission statements, em dashes, buzzwords
  ("revolutionary", "seamless", "powerful"), or explanations of the name or the mark.
- "Intelligence with less computation" is a research aim, never a performance claim.
- No invented numbers, testimonials, partners, newsletters, waitlists or model experiences.

## 14. Visual verification

A passing build is not evidence of good design. Before merging any visual change:

1. Build, run `npx astro preview`, and capture every changed page at 1920 x 1080, 1440 x 900,
   768 x 1024, 390 x 844 and 320 px wide, in light and dark, viewport and full page.
2. Check the logo geometry against the canonical SVG, text contrast, hero composition, spacing,
   component states, the mobile menu and the appearance menu.
3. Check appearance behavior: System follows an operating system change, explicit choices persist across
   pages and reloads, no flash on load, storage blocked does not break the page.
4. Keyboard-only pass: skip link, navigation, menus, tabs, slider.
5. Check for horizontal overflow and console errors.
6. Compare against Obsidian and Zed for craftsmanship, then fix what falls short.

## 15. Build and deploy

```sh
cd website
npm ci
npm run dev       # http://localhost:4321/Ennoia/
npm run build     # astro check, then static output in dist/
```

`.github/workflows/pages.yml` builds every pull request that touches `website/` and deploys `main` to GitHub
Pages. The base path comes from the Pages configuration (`BASE_PATH`, default `/Ennoia`); build internal links
with `url()` from `src/lib/url.ts`, never a hard-coded `/`.
