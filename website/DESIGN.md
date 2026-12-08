# Ennoia website design specification

The authoritative design specification for the Ennoia website and brand assets. Follow it for any
change to `website/`. When a change needs a rule to be different, change the rule here in the same
pull request and say why.

- Live site: https://aslkois.github.io/Ennoia/
- Source: `website/` (Astro, TypeScript, static output, deployed by `.github/workflows/pages.yml`)

## 1. Positioning

Ennoia is an independent AI research project focused on computational efficiency and model architecture.
Open-weight releases are the first step toward fully open-source models. The site explains the research,
its current status and the model release philosophy to researchers and developers. It never shows
hypothetical models, invented results or placeholder data.

Design read: **a precise hairline-and-quadtree editorial language**. Large confident type, hairline
structure, one violet, and one recurring unit: the square cell. Cells are the tessellation, the squares
of device memory in the explorer, the cells of the research diagrams, the experiment squares on the home
page and the nodes of the phase track. Every one of them stands for a real quantity or a real item.

It is not a philosophical journal, a scientific exhibition, a design agency, a SaaS startup or a
university department. The interface uses established conventions and earns its quality through
execution: type, spacing, hairlines, states, motion and content.

| Dial | Value | In practice |
| --- | --- | --- |
| Energy | 2 of 3 | A confident hero with the tessellation and its live cell count; the rest of the page is calm and dense with real content |
| Rhythm | 3 of 3 | One container and a shared 1:3 column skeleton; every section uses a different composition (statement, explorer, tabs, record band, track, rows) |
| Motion | 2 of 3 | A motion system with named tokens: page and appearance transitions, indicators that travel, diagrams that build once, disclosures that expand. Never decoration |

## 2. References

The redesign studied ten sites by examining them, and took one idea from each. Take the influence, not the
interface; Ennoia's identity comes from its own mark, color and cell language.

| Site | Take | Leave |
| --- | --- | --- |
| Apple | Choreography: one subject at a time, motion that explains a change of state, large figures set as type | Product theatre, scroll-jacking, pinned scenes |
| Duolingo | Onboarding asks only what changes the experience, one step at a time | Mascots, streaks, gamification. Ennoia has nothing to onboard yet (section 12) |
| Linear | Interface precision: hairlines, quiet surfaces, exact states, keyboard first | Dark-only gradients, glow, product screenshots as decoration |
| Pentagram | Typography as the layout; the sentence filter ("Showing experiments on [topic] from [phase]") | Image-led grids |
| Muji | Restraint: nothing added without a use, honest materials | Beige palette, product photography |
| Airbnb | Search that starts from the user's own words and shows the count before results | Map, date pickers, cards. Search is added only where a list needs it (section 12) |
| Aesop | Art direction through pacing: a statement held at a large size, then quiet text | Serif, photography, luxury tone |
| Notion | Dashboards as structured documents: labels, values and status in rows | Emoji, icons per row, block chrome |
| Stripe | Landing narrative; a live technical figure in the hero (the tessellation and its ledger); two-tone headline paragraphs | Gradient waves, invented metrics, logo walls |
| Framer | Interactions that respond directly: the segmented control's sliding thumb, the explorer's immediate redraw | Flashy page effects, everything animated |

Earlier craftsmanship references still hold: Obsidian (restrained violet on neutral surfaces) and Zed
(hairline-bordered technical structure).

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
- In running text the name is capitalized: "Ennoia". Model names follow the convention in the repository
  README: `Ennoia-[parameter count]`, such as Ennoia-7B, with a suffix such as `-Base` or `-Instruct` for variants.
- Every model uses this identity. There are no per-model logos, colors, icons or tier graphics; models are told
  apart by their names and published specifications.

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
rare: the mark, primary buttons, links, the current navigation item, focus rings and the active cells of
the tessellation. Backgrounds are neutral, never violet-tinted. There is no gold and no other
decorative accent.

Tokens live in `src/styles/global.css` as one list of semantic tokens. Each token holds both appearances
with `light-dark()`, so light and dark can never drift apart. Components use tokens only, never hex.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `--bg` | `#FAFAFA` | `#101010` | Page background |
| `--surface` | `#F0F0F2` | `#1B1B1D` | Raised surfaces: code, hover fills, the record band |
| `--surface-2` | `#E6E6EA` | `#252528` | Pressed fills, tracks, selected segments |
| `--text` | `#202020` | `#EEEEEE` | Primary text |
| `--text-2` | `#626268` | `#A0A0A0` | Secondary text |
| `--brand` | `#65508B` | `#A994CC` | Mark, links, current item, focus, tessellation fills |
| `--brand-hover` | `#493664` | `#C2B3DD` | Link hover |
| `--brand-fill` | `#65508B` | `#65508B` | Primary button background |
| `--brand-fill-hover` | `#493664` | `#7560A0` | Primary button hover |
| `--on-brand` | `#FFFFFF` | `#FFFFFF` | Text on brand fill |
| `--brand-soft` | `#EAE6F1` | `#231F2C` | Current item in the docs sidebar |
| `--brand-muted` | `#8A78AD` | `#7F6AA6` | Secondary data in research diagrams (3:1 against surfaces) |
| `--border` | `#DEDEE2` | `#303034` | Hairlines, row dividers, menu edges |
| `--border-strong` | `#C9C9CF` | `#45454B` | Secondary button and input edges, tessellation lines |
| `--control` | `#8C8C94` | `#6A6A72` | Edges that must meet 3:1 (radio, checkbox) |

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
  uses two token themes, the tessellation reads its colors from tokens and redraws when the appearance changes,
  and the browser `theme-color` updates with the appearance.
- One layout for both appearances. Light is not inverted dark: shadows are used only in light (menus),
  and dark separates surfaces with borders and lighter fills instead.


## 6. Typography

- Primary: **Schibsted Grotesk** (variable, 400 to 900, SIL OFL 1.1), self-hosted through
  `@fontsource-variable/schibsted-grotesk`. Chosen after comparing Instrument Sans, Mona Sans, Hanken
  Grotesk, Onest and IBM Plex Sans in both appearances: it holds confident display weights without
  looking generic and stays open at text sizes.
- Code and functional labels: the platform monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas,
  monospace`), through `.mono`. Only for code, experiment identifiers and evidence tags, never as decoration
  or for headings.
- No serif. It did not improve the composition.

| Role | Token | Size | Weight | Tracking | Leading |
| --- | --- | --- | --- | --- | --- |
| Display (hero `h1`) | `--fs-display` | `clamp(2.875rem, 1.4rem + 5.2vw, 6rem)` | 650 | -0.05em | 0.94 |
| Statement (home) | `--fs-statement` | `clamp(1.625rem, 1.15rem + 1.75vw, 2.625rem)` | 550 | -0.03em | 1.2 |
| Page title (`h1`) | `--fs-title` | `clamp(2.25rem, 1.6rem + 2.4vw, 3.25rem)` | 650 | -0.035em | 1.05 |
| Section (`h2`) | `--fs-h2` | `clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` | 620 | -0.03em | 1.1 |
| Subsection (`h3`) | `--fs-h3` | 1.125rem to 1.25rem | 600 | -0.01em | 1.3 |
| Lead | `--fs-lead` | `clamp(1.125rem, 1rem + 0.5vw, 1.375rem)` | 400 | -0.01em | 1.45 |
| Body | `--fs-body` | 1.0625rem | 400 | 0 | 1.65 |
| Small, labels | `--fs-small` | 0.875rem | 450 to 550 | 0 | 1.5 |

- Two-tone paragraphs (Stripe): the statement on the home page sets its first sentence in `--text` and the rest
  in `--text-2`. One per page at most.
- Large figures (Apple): a number the reader controls or must notice (the explorer's parameter count, the ledger)
  is set large with lining figures (`.num`). Schibsted's tabular figures space separators too widely, so numbers
  use lining figures only and are right-aligned in tables.
- Measure: 34 to 40em for prose, 22 to 28em for leads.
- Sentence case everywhere. No uppercase labels, no eyebrows above headings, no thin weights.

## 7. Layout and spacing

- Container: max 75rem (1200 px), gutter `clamp(1.25rem, 4vw, 2.5rem)`.
- Spacing scale (rem): 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8. Section padding is `clamp(3.5rem, 6vw, 5.5rem)`.
  Sections are as tall as their content, never forced to the viewport height.
- Skeleton (`.split`): from 64rem a heading column and a content column at 1:3, with the heading sticky
  under the navigation. Sections share the skeleton so their content edges line up, and each uses its own
  composition inside it. No two adjacent sections use the same composition, and none is a grid of equal cards.
- Structure comes from hairline borders (`--border`), not from shadows or rounded containers. Lists of related
  items are rows divided by 1 px hairlines. A band of `--surface` marks the one section that is reference
  material (the method).
- Radii: 6 px for buttons, inputs, segmented controls and menu items; 10 px for menus and code blocks; 3 px
  for the range thumb; 0 for rows, tables, figures and cells. Nothing is pill-shaped.
- Elevation: only menus are raised (border plus a shadow in light, border plus `--surface` in dark).

## 8. Components

All in `src/components/` or `src/styles/global.css`. Every component is rendered with placeholder data on the
dev-only specimen page, `/dev/components/` (`src/pages/dev/[page].astro`, built only by `npm run dev`;
production builds return no paths). Use it to check a component in both appearances before using it on a page.

### Interface

- **Buttons** (`.btn`): 2.75rem high, 0 1.125rem padding, weight 550, radius 6 px. Primary `--brand-fill`;
  secondary transparent with `--border-strong`, hover `--surface`; pressed scales to 0.98. A button names its
  action ("Read the research", "View on GitHub"). Icons only where they identify a destination (GitHub). No
  decorative arrows.
- **Links**: `--brand`, 1 px underline at 0.2em offset in running text; hover `--brand-hover`. `.more` is a
  standalone link at the end of a section; it is text, not a button.
- **Segmented control** (`.segmented`, `src/lib/segmented.ts`): a row of `aria-pressed` buttons in a 1 px
  frame. A `--surface-2` thumb slides to the pressed button with `--ease-snap` over `--t-slow`, and follows it
  when the row wraps. Arrow keys move between enabled buttons. Disabled buttons have a dashed frame. Without
  JavaScript the pressed button carries its own fill.
- **Range** (explorer): a 2 px hairline track with a violet run and a square 3 px-radius thumb.
- **Tabs** (`home/Directions.astro`): ARIA tabs with roving `tabindex`; arrows, Home and End. Vertical sticky
  list from 64rem, a scrolling row below. The current tab has a 2 px violet rule. A URL hash opens its panel.
  Without JavaScript every panel is shown.
- **Disclosure** (`<details>`): the content expands with `interpolate-size` and `::details-content` where
  supported; the summary is a plain button-like row.
- **Menus**: button with `aria-haspopup="menu"` and `aria-expanded`; items are `menuitemradio` with
  `aria-checked`. Arrow keys, Home, End, Escape and Tab work. Focus returns to the button.
- **Code blocks** (`CodeBlock.astro`): Shiki with the two token themes in `src/lib/code-themes.ts`; `--surface`
  background, 10 px radius, a bar with the file name (or language) and a Copy button. Copy reports "Copied";
  if the clipboard fails it selects the code; without a clipboard API the button is removed.
- **Tags** (`.tag`): a monospace functional label in a 1 px frame, for identifiers and evidence labels only.

### Research system (`src/components/research/`)

Built so that a release or a published result needs content, not new components. Each renders only what it
is given and shows nothing when given nothing.

| Component | Use |
| --- | --- |
| `Figure` | Numbered figure with caption and source line, in a hairline block |
| `Cite`, `References`, `references.ts` | Numbered in-text citations and a reference list; the cited entry highlights on `:target` |
| `Evidence` | Evidence label (S source, M measured, D derived, P reported, H hypothesis) as an `abbr` tag |
| `SpecList` | Grouped specification lists (`SpecGroup`) as definition lists |
| `ResultTable` | Results as mean ± standard deviation with n, the direction that is better, the baseline row, and "not measured" for gaps |
| `Comparison` | Interval bars against a dashed baseline, with a visually hidden table of the same values |
| `ExperimentRecord` | One experiment: identifier, title, question, phase and area, and the record fields once published |
| `ExperimentIndex` | The sentence filter over all experiments (section 12) |
| `ModelSpec` | A model release: name, date, summary, specification groups and document links |

Shared pieces outside that folder: `DirectionDiagram` (a schematic per research direction), `Phases` (the phase
track), `NameAnatomy` (the naming convention set as type), `home/MemoryExplorer` (section 9).

- **Diagrams** are drawn in the cell language: squares, hairlines, `--brand` for the subject and
  `--brand-muted` for the comparison. They illustrate a question and carry no data. Text in diagrams is 16 px
  at the drawing's own scale. Captions say what the drawing shows.
- **Content** lives in `src/lib/content.ts`: `directions`, `phases`, `areas`, `experiments`, `evidence`,
  `computeMeasures`, `principles`, `notes`, `models` and `releaseFields`. `models` is empty until a model is
  released; while it is empty pages show a one-line status, never placeholder cards.

States for every control: hover, active (pressed), `:focus-visible` (2 px `--brand` outline, 2 px
offset), disabled (`cursor: not-allowed`, 50% opacity or a dashed frame). `cursor: pointer` on every enabled
control, set once in the base layer.

## 9. Pages

### Home: a narrative in seven parts

1. **Hero**: the headline "Intelligence with less computation.", one sentence, two actions, and the tessellation
   at full bleed with its ledger.
2. **Statement**: what Ennoia is, as one two-tone paragraph at statement size, beside four facts (models,
   research, software license, repository). The facts are true today and change with the project.
3. **Why efficiency**: the memory explorer. Choose a model size, run or train, weight format and device memory;
   the picture fills device memory square by square (one square is 2^30 bytes) and the verdict says how many
   devices are needed. Arithmetic for dense models in general, from `src/lib/memory.ts`, linked to the note
   that explains it. Not a measurement of any Ennoia model.
4. **What the research studies**: the five directions as tabs, each with its summary, diagram, detail and open
   questions.
5. **Method**: the `--surface` band. What every experiment records (numbered, the outcome emphasized), the four
   principles, and the evidence labels.
6. **Progress**: the phase track, and one square per experiment performed. A square links to its record; hover
   or focus reads its question aloud in the line below. Questions are public; records and results are not yet.
7. **Close**: the models status with the naming convention, and how to follow and contribute (watch the
   repository, open an issue, read the research).

### Research (`/research/`)

Docs layout with a sidebar (`ResearchNav`: Research pages, Directions, Notes). The index shows the phases, the
five directions with their diagrams, and the notes. Sub-pages:

- `/research/method/`: the record, how comparisons are made, the four ways compute is measured (a ladder from
  analytic FLOPs to wall-clock time), and the evidence labels.
- `/research/experiments/`: every experiment by question, through the sentence filter.
- `/research/<note>/`: technical notes in `src/layouts/Article.astro`, with a publication line (`meta`),
  numbered figures, citations and references, and "On this page".

### Models and About

- **Models**: status (or the list of releases through `ModelSpec` once one exists), the naming convention through
  `NameAnatomy`, and the release philosophy, including planned materials for open-weight releases. No model cards,
  parameter targets, weights, benchmarks, release dates or specifications until they exist, and never a lineup of example sizes.
- **About**: article layout with "On this page". Includes the approach to access and hosting, licensing and brand assets.

### What the site publishes about the research

Phases 0 and 1 are complete. The site says so and describes what they covered: their topics and the questions
each experiment asked, written for the site. It publishes no numbers, results or findings from the research
repository, which is private, and does not link to it. Records and results appear only when they are published.

### The adaptive tessellation

The hero artwork and the motif of the site. A flat field of square cells that subdivides as a quadtree around a
moving focal point and merges again as the point moves on: computation spent where it is needed.

- **Ledger**: under the hero field, three figures of the drawing itself, updated as it moves: the cells drawn now
  (violet), the cells a uniform grid as fine as the finest cell would need, and the share. They describe the
  picture, not a model. Below 30rem the middle label shortens to "for a uniform grid this fine". This replaces
  the earlier rule that the field has no numbers: the ledger turns the motif from a decoration into a figure that
  states its own idea.
- Geometry: root cells of about 132 px, up to four levels of subdivision, smallest cells at least 7 px. A cell
  splits when its center is within a radius of the focal point that shrinks with depth (2.1, 1.25, 0.72, 0.4 root
  cells) and merges only beyond 1.15 times that radius, so cells near the boundary do not flicker.
- Order: a level only splits once its parent has fully split, and a cell only merges once its children have
  merged and cleared. Subdivision spreads inward and merging retracts outward.
- Lines: 1 px `--border-strong`, aligned to device pixels, fading in at full length over 320 ms as a cell splits.
- Fills: flat `--brand`, never a gradient, chosen by a stable hash of cell position (deepest cells within 0.36 root
  cells all filled; 45% one level up within 0.68; 14% two levels up within 1.15). A fill grows from the cell
  center over 260 ms, inset by 10% of the cell.
- Motion: the focal point follows a slow two-frequency path; a pointer or finger over the field draws it in, and it
  eases back when released.
- Layout: full bleed under the hero copy at every width, its height `clamp(15rem, 100svh - navigation - 31rem,
  26rem)` from 64rem so headline, field and ledger fit the first screen.
- Reduced motion: one resting frame at (0.6, 0.46), no animation, no pointer response; the ledger shows that frame.
- Performance: Canvas 2D at up to 2x device pixels; stops off screen and in hidden tabs. Measured at 1440 x 900:
  a steady 16.7 ms frame, no long tasks, about 2% of main-thread time in script.
- Reuse: the social preview uses a resting frame. Use the motif only where it carries the idea of adaptive
  computation; never as background texture or filler.

## 10. Navigation and responsive behavior

- Desktop navigation: logo, Research, Models, About; on the right GitHub and the appearance menu. Current page:
  `--text` weight 550 with a 2 px `--brand` indicator that travels between items on navigation.
- Below 48rem: logo, appearance menu and a labeled "Menu" button. The menu is a full-width panel with 44 px rows;
  Escape closes it and returns focus. The current item is marked with a violet square.
- Breakpoints: 30rem (compact labels), 48rem (two-column facts, horizontal phase track), 64rem (1:3 skeleton,
  vertical tabs, docs sidebar). Below 64rem the docs sidebar becomes a compact "Research pages" disclosure.
- Verify at 320, 390, 768, 1440 and 1920 px wide with no horizontal scrolling.

## 11. Motion

Motion explains a change of state, a change of place or an order. It is never ambient decoration.

| Token | Value | Use |
| --- | --- | --- |
| `--t-fast` | 120 ms | Hover, press |
| `--t-med` | 180 ms | Menus, small state changes |
| `--t-slow` | 320 ms | Panels, indicators, the segmented thumb, diagrams |
| `--t-page` | 260 ms | Page and appearance transitions |
| `--ease` | `cubic-bezier(0.2, 0, 0, 1)` | Settle: reveals and state changes |
| `--ease-move` | `cubic-bezier(0.65, 0, 0.35, 1)` | Travel: something moving from one place to another |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Leave: something disappearing |
| `--ease-snap` | a `linear()` spring with 6% overshoot | Direct manipulation: the segmented thumb |

- **Page transitions**: cross-document View Transitions (`@view-transition { navigation: auto }`). The old page
  fades out and the new one rises 6 px into place over `--t-page`. The header holds still, the navigation
  indicator travels to the new item (`--ease-move`), and an article title keeps its place.
- **Appearance**: choosing an appearance crossfades the whole page over `--t-page` through
  `document.startViewTransition`, instead of switching every color at once.
- **Controls**: hover and press over `--t-fast`; the segmented thumb slides with `--ease-snap`; disclosures expand
  their height with `--ease`.
- **Diagrams** build once, in the order their idea runs: layer by layer, token by token, pass by pass, seed by
  seed (22 to 45 ms steps).
- **Explorer**: memory fills device by device, each square delayed after the last, capped at 260 ms in total.
- **Tessellation**: the only continuous animation, decorative (`aria-hidden`), paused off screen and in hidden tabs.
- No scroll-jacking, parallax, cursor effects or loading screens. Text is visible on first paint, except during the
  homepage introduction.
- **Homepage introduction** (`HeroIntro.astro`, gated by `IntroGate.astro`), about 1.5 s, once per browser session
  (cookie `ennoia-intro`):
  1. The canonical mark path is traced, then its dot is set. This is the only animation of the mark.
  2. A 1 px frame grows from it to the box of the hero (the hero's own `clip-path`), landing on the rule below.
  3. The mark travels to the tessellation's focal point, the field opens from there and starts subdividing, the
     ledger counts up, and the headline, lead and actions settle in reading order; the rest of the page follows.
  - Only transform, opacity and clip-path change: no layout shift (measured CLS 0). Never under reduced motion, at
    an anchor, in a background tab, scrolled, or with cookies blocked; decided in `<head>` before first paint.
    Any input ends it at once; if its script never runs the page appears after 2.5 s.
- **Reduced motion**: every transition and view transition is removed, diagrams appear complete, the tessellation is
  a static frame and the introduction does not play. The site is complete without motion.

## 12. Search, filtering and onboarding

- **No site search yet.** The site has eight pages and one note; a search box would return almost nothing. Add search
  when notes and records make browsing slow, and index real content only.
- **Experiments filter**: the one list long enough to need narrowing. A sentence with two native selects, "Showing
  experiments on [topic] from [phase].", sized to their content, with a live count, the choice in the URL
  (`?topic=&phase=`), and an empty state with a reset. Without JavaScript the full list is shown.
- **No onboarding.** There is no account, product or model to set up. When a model release brings an interface that
  needs choices (a download format, a hardware target), ask only what changes the result, one question at a time,
  and allow skipping.

## 13. Accessibility

WCAG 2.2 AA. Landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, no skipped heading levels, a skip
link, visible focus on every control, 44 px touch targets, labels on every input, accessible names on icon buttons,
`aria-current="page"` in navigation, no information carried by color alone, text resizable to 200% without loss.
Live results (the explorer verdict, the experiment count) are announced politely. Diagrams are hidden from
assistive technology and described by their captions; comparisons carry a hidden table of their values.

## 14. Copywriting

- Write less. A heading does not need a subtitle, a visual needs a caption only when it shows something specific,
  a section does not need an introduction.
- Plain, specific sentences for researchers and developers. State what exists; do not apologize for what does not.
  Say once, where it matters, that no models or results have been released.
- No eyebrows, taglines, rhetorical questions, mission statements, em dashes, buzzwords ("revolutionary", "seamless",
  "powerful"), or explanations of the name or the mark.
- "Intelligence with less computation" is a research aim, never a performance claim.
- No invented numbers, testimonials, partners, newsletters, waitlists or model experiences. No hypothetical models,
  parameter targets or release dates. Figures on the site are either arithmetic shown with its method (the explorer)
  or counts of the drawing itself (the ledger).

## 15. Visual verification

A passing build is not evidence of good design. Before merging any visual change:

1. Build, run `npx astro preview`, and capture every changed page at 1920 x 1080, 1440 x 900, 768 x 1024,
   390 x 844 and 320 px wide, in light and dark. Look at every capture.
2. Check the logo geometry against the canonical SVG, text contrast, composition, spacing, component states, the
   mobile menu and the appearance menu.
3. Appearance: System follows an operating system change, explicit choices persist across pages and reloads, no
   flash on load, storage blocked does not break the page.
4. Keyboard-only pass: skip link, navigation, menus, tabs, segmented controls, range, selects, disclosures, copy.
5. Motion: page transitions, the appearance crossfade, the introduction, reduced motion.
6. Tessellation: movement, pointer entry and exit, frame time in a performance trace.
7. Check for horizontal overflow, layout shift and console errors.

## 16. Build and deploy

```sh
cd website
npm ci
npm run dev       # http://localhost:4321/Ennoia/ (also serves /dev/components/)
npm run build     # astro check, then static output in dist/
```

`.github/workflows/pages.yml` builds every pull request that touches `website/` and deploys `main` to GitHub
Pages. The base path comes from the Pages configuration (`BASE_PATH`, default `/Ennoia`); build internal links
with `url()` from `src/lib/url.ts`, never a hard-coded `/`.
