# ennoia: website and brand prototype

This document records the design decisions behind the ennoia website prototype. The site is an
exploratory brand and website prototype, **not an official model announcement**. It presents no
results, specifications or release dates, because none exist.

- Live: https://aslkois.github.io/Ennoia/
- Source: `website/` in this repository
- Brand gallery: https://aslkois.github.io/Ennoia/brand/

---

## 1. Idea

ἔννοια (ennoia) is Ancient Greek for a thought or conception: *that which is in the mind*. The
project asks one question: **how much intelligence can emerge from a given amount of computation?**

The identity follows from that question. Thought is treated as a process that converges, which
gives the site its recurring image: a line that coils toward a point it never reaches. The site
reads like the catalogue of a scientific exhibition or a small independent journal, not a product
launch. It uses numbered rooms (I–VI), wall labels, a book-style index and plates.

The site should be recognisable without its logo because:

- every illustration on it is built from the same curvature law as the mark;
- oversized, high-contrast Didone type sits against hairline artwork;
- parchment, obsidian and a single olive field alternate as the page is read.

## 2. The noetic spiral

### Construction

The mark is not drawn by hand. It is a plane curve integrated from its curvature:

```
κ(u) = A / √(U − u) − C + w · sin(9.3u)
```

- Near the start, curvature is slightly negative, so the line enters with a faint counter-curve.
- Curvature then rises without bound as `u` approaches `U`. The line coils toward a point at
  finite length and never arrives.
- The **focal point** sits exactly at that limit. It is where the thought is converging.
- The small sinusoidal term makes the curve slightly irregular, so it is asymmetric by
  construction, not by decoration.

Parameters live in `src/lib/marks.ts` (`NOETIC`). The integrator is in `src/lib/spiral.ts`
(`clothoid`) and `src/lib/fine.ts`.

### Revision history

1. **Calligraphic direction (superseded).** The first mark was a broad-nib spiral. Its thick and
   thin strokes came from a simulated pen angle and pressure curve. After review, the direction
   changed to a delicate, fine-line symbol. Both calligraphic studies remain on the brand page,
   marked *superseded*.
2. **Fine-line direction (current).** One hairline of constant weight, smooth curvature,
   intentional asymmetry, generous negative space, and an optional focal point.

### Rules

- The stroke never tapers. Marks render with `vector-effect: non-scaling-stroke`, so the line has
  the same physical weight at every size (default 1.25 px).
- **Optical cuts.** At 32 px and below, `Mark.astro` switches to the small cut. The line stops at
  93% of its length and the focal point grows, so they never merge. Favicons use explicit stroke
  widths in box units, because browsers draw favicons without CSS.
- Monochrome only. The mark takes `currentColor`.
- The mark is never boxed, outlined, rotated or given effects. The app icon is the one exception:
  it puts the mark on a colour field.

### Other concepts kept for review

The brand page shows every concept with a verdict:

| Concept | Verdict | Note |
| --- | --- | --- |
| Noetic spiral | Primary | The curvature-law hairline with its focal point |
| Noetic spiral, level | Shortlisted | Enters level; closer to a shell spiral |
| Noetic spiral, no focal point | Shortlisted | Finest at large sizes, weak below 32 px |
| Contour | Exploring | Echoes the line about its own limit point |
| Fragmented spiral | Exploring | Monoline pieces; pattern and loading |
| Continuous thread | Exploring | Motion device |
| Orbit, Furrow, Growth rings, Tendril | Exploring | Non-spiral alternatives |
| Labyrinth, Fold | Retired | Read as a maze and a fin |
| Calligraphic spiral (×2) | Superseded | The first direction |

## 3. Tokens

### Colour

| Token | Hex | Role |
| --- | --- | --- |
| Obsidian | `#171815` | Ink, dark grounds |
| Parchment | `#E9E5D9` | Paper, light grounds |
| Olive | `#858B73` | One field per page, artwork |
| Stone | `#A8A79B` | Hairlines, secondary art |
| Olive ink | `#545A45` | Secondary text on parchment (5.7:1) |
| Lichen | `#C3C7B0` | Secondary text on obsidian (10.3:1) |
| Vellum | `#DDD8C8` | Plates on parchment |
| Moss | `#23251F` | Plates on obsidian |

Olive (2.8:1) and Stone (1.9:1) fail as text on parchment. They are used only for artwork and
fields. Obsidian text on an olive field passes at 5.0:1. The brand page computes every pair at
build time.

### Type

- **Bodoni Moda** (variable, optical sizes 6–96) for display and editorial text. Optical size is
  set deliberately: 96 for headlines, 24–28 for ledes, 11 for captions. The hairlines of a
  high-contrast Didone echo the hairline of the mark.
- **Commissioner** (variable) for body text and interface. A quiet humanist sans with good
  Greek support.
- **GFS Didot**, from the Greek Font Society, for Greek words.
- All fonts are self-hosted through Fontsource. No third-party font requests are made.
- Scale: perfect fourth from 17 px body, with fluid `clamp()` display sizes (`--t-0` to `--t-6`).

### Layout

- Asymmetric grids: a narrow margin column carries section numerals and names, set like
  exhibition labels.
- Headlines sit to one side; artwork takes the opposite side and bleeds off the page.
- Light and dark sections alternate to set the pace: parchment → obsidian → parchment →
  obsidian → parchment (the quiet section) → olive → obsidian.

## 4. The home page

| Section | Composition | Motion |
| --- | --- | --- |
| Hero | Headline lower left; a field of 34 curves, all obeying the noetic law and converging on one point, bleeds off the top right. Greek gloss runs vertically in the margin. | The field draws itself in once on load, and then the focal point arrives. Three layers then drift against each other very slowly (70–120 s), which reads as slow deformation. Pointer parallax for fine pointers only. Drift pauses off screen. |
| I. The question | The page turns dark along one sweeping curve. The question is set very large. | Sticky stage inside a tall section: each word brightens as you scroll, and a thread draws across the bottom. The page never takes over scrolling. |
| II. The approach | Editorial spread: a pinned plate on the left, staggered entries on the right. The five directions have five original diagrams. | The plate's figure changes as each entry crosses the middle of the screen, and its lines draw in. |
| III. Intelligence and computation | Conceptual sketch on obsidian. | Two range controls (compute budget, hypothetical efficiency gain); pointing at the plot sets the budget. A live text readout. |
| IV. The philosophy | One narrow column, smaller type, very wide margins: a deliberate change of pace. | None. |
| V. The model family | Olive field; the four Greek names climb as a staircase. | None. |
| VI. Closing | Obsidian; the mark at full width; "Twenty watts." | The mark is drawn by the visitor's own scrolling. |

### Honesty rules for content

- The curves in section III come from a formula (`src/lib/curve.ts`). The page labels them as
  conceptual in three places: the warning, the axis labels and the figure description.
- The model names, meanings and tiers come verbatim from the project README
  (`src/lib/family.ts`). Every other model field reads "Not established".
- The Research page lists interests and open questions only. It describes no experiments,
  results or architectures. The private research repository is not linked or quoted.
- "Twenty watts" is a commonly cited approximation of the human brain's power use, and the page
  phrases it as "roughly".

## 5. Motion and accessibility

- One orchestrated moment per section. There is no global fade-up on every element.
- `prefers-reduced-motion: reduce` removes the drawing, drift, parallax and sticky scroll
  sequences. All artwork renders complete and static, and the tall sticky sections collapse to
  normal height.
- Without JavaScript, the content still works: words show at full opacity, figures appear inline
  with their entries, and the chart is rendered at build time.
- Semantic landmarks, a skip link, a visible 2 px focus outline in the current colour, labelled
  range inputs, `aria-live` chart readout, and `lang="grc"` on Greek.
- Automated audit (axe-core, WCAG 2 A/AA plus best practice) on every page reports no violations.
  The only exceptions are two swatches on the brand page that intentionally show failing colour
  pairs; they are hidden from assistive technology and labelled as failing.

## 6. Performance

- Static Astro output. There is no client framework; the small inline scripts handle scroll
  progress, the plate, the chart and parallax.
- All artwork is generated at build time as inline SVG. Paths are decimated by turning angle
  (`decimate` in `spiral.ts`), so straight runs collapse and tight coils keep their detail.
- The home page is about 85 KB gzipped, including all its artwork.
- Scroll handlers are passive and batched with `requestAnimationFrame`. Only elements near the
  viewport are measured.
- Animated paths use user-unit strokes rather than non-scaling strokes, because Chromium
  computes `pathLength` dashes in screen space for non-scaling strokes.

## 7. Files

```
website/
  astro.config.mjs        site + base path (env SITE / BASE_PATH override)
  src/lib/spiral.ts       geometry: spirals, broad-nib outlines, clothoid, decimation
  src/lib/fine.ts         the noetic curvature law
  src/lib/marks.ts        every symbol concept and its review verdict
  src/lib/illustrations.ts  the five research-direction diagrams
  src/lib/curve.ts        the conceptual capability curve (section III)
  src/lib/family.ts       model names and tiers from the README
  src/lib/icon.ts         favicon / app icon geometry
  src/components/         Mark, Wordmark, Nav, Footer, Folio, Illustration, home/*
  src/pages/              index, research, models, about, brand, 404, favicon.svg, app-icon.svg, og
  scripts/icons.mjs       renders PNG icons and og.png (Playwright)
```

## 8. Build and deploy

```sh
cd website
npm ci
npm run dev        # http://localhost:4321/Ennoia/
npm run build      # astro check + static build into dist/
npm run preview
```

Raster icons and the social image are committed. After changing the mark, regenerate them
with the dev server running:

```sh
npm run build:fast && npm run icons
```

`.github/workflows/pages.yml` builds the site on every pull request that touches `website/`. On
pushes to `main`, it also deploys `website/dist` to GitHub Pages. The repository's Pages
source must be set to **GitHub Actions** (Settings → Pages). The base path is taken from
`actions/configure-pages`, so the site also works if the repository is renamed.

## 9. Remaining opportunities

- Variable-axis typography: animate Bodoni's optical-size axis as the question reveals.
- A printed specimen (A3 poster) of the hero field, generated from the same code.
- Translate the curvature law into a small interactive "draw your own noetic line" on the brand page.
- Proper research notes (MDX content collection) once findings exist, using the record template
  already shown on the Research page.
- A dark-mode variant of the light sections, if visitors ask for it.
- Self-subset the fonts to the glyphs actually used; this would roughly halve font weight.
