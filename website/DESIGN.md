# Ennoia website design specification

This is the authoritative design specification for the Ennoia website and brand assets. Any change to
the site should follow it. If a change needs a rule to be different, update this document in the same
pull request.

- Live site: https://aslkois.github.io/Ennoia/
- Source: `website/` (Astro, TypeScript, static output)

## 1. Positioning

Ennoia is an independent AI research project and a planned open-source model family focused on
computational efficiency and model architecture.

The site should read as a mature, well-maintained open-source project: established, recognizable,
approachable and technically credible. The reference point is the grounded character of long-lived
open-source projects such as Debian, not their branding or interfaces.

Ennoia is not a philosophical institution, a scientific exhibition, a luxury brand or a design agency.
Originality comes from the identity (the mark, violet and gold, the activation field) and from the
research, not from unconventional interface design.

Design dials (used to judge whether a change fits):

| Dial | Value | Meaning here |
| --- | --- | --- |
| Energy | 2 of 3 | Confident hero and color blocks; everything else calm |
| Rhythm | 2 of 3 | Consistent containers and spacing, with a different composition per section |
| Motion | 1 to 2 of 3 | Hover and menu transitions, plus one hero sequence that plays once |

## 2. Logo

### Canonical SVG

The Noetic Spiral is final. This is its exact source:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <path
    d="M87 30 C37 3 6 72 50 95 C73 108 101 88 96 66 C92 42 58 34 45 53 C33 72 61 90 73 69"
    stroke="#65508B"
    stroke-width="3.5"
    fill="none"
    stroke-linecap="round"
  />
  <circle cx="61" cy="62" r="3" fill="#D9AE55"/>
</svg>
```

In code, the geometry exists in one place: `src/brand/mark.ts`. The navigation, favicons, app icons,
social preview, the downloadable `brand/ennoia-mark.svg` and the hero artwork all read it from there.
Never copy the path into another file.

Measured path bounds (without stroke): x 28.93 to 96.59, y 23.83 to 99.12, center (62.76, 61.47).
Use these to center the mark optically in tiles (`MARK_BOUNDS`).

### Rules

- Preserve the path, proportions, stroke width (3.5 in a 120 box) and focal point exactly.
- Never regenerate, redraw, simplify, smooth or reinterpret the spiral.
- Never add curves, outlines, shadows, glows or other elements to it.
- Never rotate, skew, mirror, distort or animate the mark. It is asymmetric on purpose; do not "fix" it.
- Never use calligraphic or tapered strokes.
- Colors are fixed: violet line `#65508B`, gold point `#D9AE55`. No monochrome or reversed versions.
- Use the mark on warm white, white or soft violet. On charcoal or violet, place it on a warm white plate
  with rounded corners (as in the app icon). Violet on charcoal is too low in contrast.
- Clear space: at least a quarter of the mark's width on every side.
- The symbolism (the spiral as thought, the gold point as discovery) is internal guidance. Do not explain
  it on the site.

### Wordmark and lockup

- The wordmark is lowercase `ennoia`, set in IBM Plex Sans at weight 560, letter-spacing -0.03em.
- Lockup (`src/components/Logo.astro`): mark at 2.6rem, gap 0.3rem, wordmark at 1.5rem. The wordmark is
  raised 0.12em so its x-height centers on the mark.
- In running text the project name is capitalized: "Ennoia", "Ennoia Doxa". Lowercase is reserved for
  the wordmark.

### Small sizes

At 32 px and below the canonical 3.5 stroke renders under one device pixel. For `favicon.svg` and
`favicon-32.png` only, the stroke is raised to 7 and the focal point radius to 5.5 (box units). The path
itself is unchanged, so the silhouette is the same. Every icon of 180 px and above uses the canonical
stroke.

### Brand assets

| File | Source | Notes |
| --- | --- | --- |
| `favicon.svg` | `src/pages/favicon.svg.ts` | 64 box, warm white rounded tile, small-size stroke |
| `favicon-32.png` | `scripts/icons.mjs` | Small-size stroke |
| `apple-touch-icon.png` (180) | `scripts/icons.mjs` | Canonical stroke, full-bleed warm white |
| `icon-192.png`, `icon-512.png` | `scripts/icons.mjs` | Canonical stroke, mark at 60% height, maskable-safe |
| `og.png` (1200 x 630) | `src/pages/og/index.astro` | Rendered by `scripts/icons.mjs` |
| `brand/ennoia-mark.svg` | `src/pages/brand/ennoia-mark.svg.ts` | The canonical SVG, byte for byte |
| `site.webmanifest` | `public/` | Warm white theme |

Regenerate the PNGs after any brand change:

```sh
npm run build && npx astro preview        # serves http://localhost:4321/Ennoia/
npm run icons -- http://localhost:4321/Ennoia/
npm run build                              # copy the new PNGs into dist/
```

## 3. Color

### Tokens

Defined in `src/styles/global.css`. Use the tokens, never raw hex values, in components.

| Token | Hex | Role |
| --- | --- | --- |
| `--violet` | `#65508B` | Primary brand color: primary buttons, links, active navigation, hero panel |
| `--violet-dark` | `#493664` | Hover and pressed states, emphasized lead text |
| `--gold` | `#D9AE55` | Accent (see restrictions) |
| `--canvas` | `#FAF9F7` | Default page background |
| `--charcoal` | `#19171D` | Dark sections |
| `--ink` | `#242228` | Primary text |
| `--violet-soft` | `#EAE5F0` | Light surfaces, notices, hover fills |
| `--on-dark` | `#F5F3F7` | Text on charcoal and violet |
| `--violet-light` | `#B19BCF` | Violet on dark backgrounds |

Supporting neutrals, added for hierarchy and accessibility:

| Token | Hex | Role |
| --- | --- | --- |
| `--ink-muted` | `#5C5763` | Secondary text on light surfaces |
| `--line` | `#DDD8E3` | Rules and card borders |
| `--line-strong` | `#C9C2D3` | Secondary button borders, list rules on soft violet |
| `--on-dark-muted` | `#BDB6C6` | Secondary text on charcoal |
| `--charcoal-raised` | `#231F29` | Cards on charcoal |
| `--line-dark` | `#3A3443` | Borders on charcoal |

### Usage

- Deep violet dominates the identity. Pages are light (warm white). Charcoal and violet blocks are used
  selectively, at most one of each per page, where they improve contrast and pacing.
- Gold is selective. Allowed: the logo's focal point, the focal point of the hero artwork, focus rings on
  dark and violet surfaces, and link underline hover on dark surfaces. Not allowed: body text, small text
  on light backgrounds (1.97:1 on warm white), buttons, icons, borders, backgrounds or section labels.
- Prefer solid colors. No gradients, glows, neon violet, glassmorphism, or purple-blue "AI" washes.
- No dark mode. The light theme is part of the identity; dark sections are compositional, not a theme.

### Contrast (WCAG 2.x, measured)

All text must meet AA: 4.5:1 for normal text, 3:1 for large text (24 px, or 18.5 px bold).

| Pair | Ratio | Use |
| --- | --- | --- |
| ink on canvas | 14.96 | Body text |
| ink-muted on canvas | 6.66 | Secondary text |
| ink-muted on violet-soft | 5.66 | Secondary text on soft surfaces |
| violet on canvas | 6.49 | Links, active nav |
| violet on violet-soft | 5.52 | Links on soft surfaces |
| on-dark on violet | 6.20 | Primary button, violet band |
| on-dark on violet-dark | 9.55 | Primary button hover |
| violet-soft on violet | 5.52 | Paragraphs in the violet band |
| on-dark on charcoal | 16.12 | Dark section text |
| on-dark-muted on charcoal | 9.03 | Secondary text on dark |
| violet-light on charcoal | 7.16 | Tier labels on dark |
| gold on charcoal | 8.58 | Focus ring on dark |
| gold on violet | 3.30 | Focus ring on violet (non-text, 3:1) |
| gold on canvas | 1.97 | Never for text or essential UI |

Check every new pairing with a contrast tool before using it. Do not estimate.

## 4. Typography

One family: **IBM Plex Sans** (variable, self-hosted through `@fontsource-variable/ibm-plex-sans`,
SIL Open Font License). Chosen over Inter and Geist for its engineered, slightly humanist character,
which reads as technical and established, and for its strong semibold weights at display sizes.

| Role | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- |
| Hero headline | `clamp(2.5rem, 1.45rem + 3.3vw, 4.25rem)` | 650 | 1.03 | -0.032em |
| Page title (h1) | `clamp(2.25rem, 1.6rem + 2.2vw, 3.5rem)` | 600 | 1.08 | -0.025em |
| Section heading (h2) | `clamp(1.875rem, 1.45rem + 1.5vw, 2.75rem)` | 600 | 1.15 | -0.02em |
| Subheading (h3) | `clamp(1.1875rem, 1.1rem + 0.3vw, 1.375rem)` | 600 | 1.3 | -0.01em |
| Lead | `clamp(1.125rem, 1.02rem + 0.4vw, 1.3125rem)` | 400 to 500 | 1.55 | 0 |
| Body | 1.0625rem (1rem below 48rem) | 400 | 1.6 | 0 |
| Navigation, buttons | 0.975rem to 1rem | 500 (nav), 600 (buttons) | 1.2 | 0 |
| Small, metadata | 0.9375rem | 400 to 600 | 1.5 | 0 |

Rules:

- Keep paragraphs to 40 rem or less (about 70 characters).
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Size differences carry hierarchy. Do not use all-caps labels, letter-spaced eyebrows, italics for
  emphasis inside headlines, or a colored word inside a headline.
- No serif, Didone, monospace-as-decoration or Greek display type.
- Do not enlarge text to fill space.

## 5. Layout and spacing

- Container: 75 rem content width, gutter `clamp(1.25rem, 0.6rem + 2.6vw, 2.5rem)` (`.container`).
- Content is left-aligned. Centre-aligned text is not used.
- Spacing scale (`--s-1` to `--s-9`): 4, 8, 12, 16, 24, 32, 48, 64, 96 px.
- Section padding: `--section` = `clamp(4rem, 2.5rem + 5.5vw, 7.5rem)`. Bands (violet CTA, page footers
  of content) use less.
- Grids are 12-column in spirit but written as named fractions, for example `5fr 7fr` for an intro
  column beside a list. Every grid collapses to one column on small screens.
- Corner radii: 6 px for buttons and inputs, 12 px for cards and panels, 20 px for the hero artwork panel.
  Nothing is pill-shaped.
- Shadows: none, except the open mobile menu, which sits above the page.

### Homepage structure

| Section | Surface | Composition |
| --- | --- | --- |
| Navigation | canvas, sticky | Logo left, links right |
| Hero | canvas | Two columns: copy and CTA left, activation field right |
| Research directions | violet-soft | Intro column left, ruled list of five directions right |
| Model family | charcoal | Heading and summary, then four tier cards |
| About | canvas | Text left, facts panel right |
| Closing | violet | Heading and sentence left, two buttons right |
| Footer | canvas | Logo and one-line description, links, license line |

Supporting pages (Research, Models, About, Brand, 404) start with `PageHeader` (h1 and lead, bottom rule)
and use documentation layouts: a sticky "On this page" list on Research, a facts panel on About.

## 6. Components

All components live in `src/components/`.

- **Buttons** (`.button`): min height 48 px, radius 6 px, weight 600.
  - Primary: violet fill, off-white text; hover dark violet. One primary button per view.
  - Secondary: transparent, `--line-strong` border, ink text; hover soft violet fill and violet border.
  - On violet: `button-light` (off-white fill) and `button-outline-light`.
  - Pressed state moves 1 px down. No arrows or icons, except the GitHub mark on GitHub links.
- **Links**: violet, underlined at 1 px with 0.2em offset; hover dark violet. Standalone "more" links are
  weight 600 and at least 44 px tall.
- **Cards**: only for parallel items with real content (model tiers, facts). White on canvas or
  `--charcoal-raised` on charcoal, 1 px border, 12 px radius, no shadow.
- **Tier meter** (`TierMeter.astro`): four short bars showing a tier's position from lightest to flagship.
  It is an ordering from the README, not a measurement, and its label says "Tier n of 4".
- **Status line** (`.status`): a small hollow circle plus text, used only to state that something is not
  released or not published.
- **Facts panel**: a `dl` in a bordered white panel, for project status, license and source.
- **Activation field** (`ActivationField.astro`): the hero artwork. A square violet panel holding a field
  of small units. Units lying on the canonical spiral are lit off-white, units near it are lit light
  violet, the rest stay idle; the gold focal point and a thin gold ring sit at the mark's focal point.
  Geometry is computed at build time in `src/brand/field.ts` from the canonical path. It is the brand's
  illustration motif: reuse it (hero, social preview) rather than inventing new artwork. Do not place
  text over it.

## 7. Navigation

- Conventional horizontal bar, sticky, warm white, with a hairline border once the page scrolls.
- Left: logo lockup linking home. Right: Research, Models, About, then GitHub (outlined, with the GitHub
  mark). GitHub links only to the public repository `Aslkois/Ennoia`. The research repository is private
  and must not be linked.
- The current page is shown with violet text, weight 600, a 2 px underline and `aria-current="page"`.
- Below 48 rem: a labelled "Menu" button (hamburger icon plus text, changes to "Close") opens a panel below
  the bar. It uses `aria-expanded` and `aria-controls`, closes on Escape (returning focus to the button),
  on link click and when the viewport widens.
- The footer repeats the main links and adds Brand.
- No mega menus, overlays, side drawers or experimental navigation.

## 8. Responsive behaviour

Breakpoints are where the content breaks, not device widths:

| Width | Change |
| --- | --- |
| below 30 rem | Model tier cards in one column |
| below 40 rem | Research list items stack title above description; research detail columns stack |
| below 48 rem | Mobile menu, body 1rem, nav height 3.75rem |
| 48 to 60 rem | Hero stays two columns with a narrower artwork |
| below 60 rem | Hero, research and about grids become one column; hero artwork moves below the CTA |
| below 64 rem | Model tier cards in two columns (home) |
| below 70 rem | Model tier cards in two columns (Models page) |

Requirements: no horizontal scrolling at any width from 320 px, tap targets at least 44 x 44 px, text
resizable to 200% without clipping.

## 9. Copywriting

- Direct, factual and plain. Every paragraph must carry information.
- Headlines stand on their own. Add a paragraph under a heading only when it adds facts.
- Never introduce sections with eyebrow labels, small uppercase captions or a sentence restating the
  headline.
- Use American spelling (optimization, organized).
- Be honest about status. Ennoia has released no models, weights, benchmarks or results. "Intelligence
  with less computation" is a research ambition; copy near it must say that the project is early and
  nothing has been released.
- Never invent parameter counts, capabilities, benchmarks, release dates, users, partners or
  testimonials. Model information comes only from the README: names, tiers, meanings.
- Never disclose private experiments, unpublished results or architectural findings.
- Prohibited: forced poetic language, pseudo-intellectual statements, explanations of the logo's
  symbolism, rhetorical questions, repeated mission statements, generic AI marketing words (revolutionary,
  seamless, cutting-edge, unlock, empower), claims of superiority, and em dashes.
- CTAs say what happens: "View research", "Open the repository", "Follow progress on GitHub". Not "Get
  started", "Learn more" or "Explore".
- No sign-up forms, waitlists, newsletters or fake product experiences.

## 10. Motion

| Motion | Duration | Purpose |
| --- | --- | --- |
| Hero activation sequence | about 2.4 s, once | Units light in order along the spiral, then the gold point arrives |
| Link and button hover | 140 ms | Interaction feedback |
| Button press | 140 ms, 1 px | Confirms the press |
| Header border on scroll | 240 ms | Separates the bar from content |
| Mobile menu open and close | 240 ms fade and 8 px slide | Shows what changed |

Rules:

- Content is readable immediately. Headlines and text never animate in.
- The canonical mark never animates. The hero sequence lights the field's units, not the logo.
- Nothing loops. No scroll-triggered reveals, parallax, scroll hijacking, pinned sequences, cursor
  effects or loading screens.
- Under `prefers-reduced-motion: reduce` the hero shows its final state with no animation, smooth scrolling
  is off, and transitions are effectively instant.

## 11. Accessibility

- WCAG 2.1 AA contrast for all text (section 3).
- Semantic HTML: one `h1` per page, no skipped heading levels, `header`, `nav`, `main` and `footer`
  landmarks, `lang="en"`, unique titles.
- Skip link to `#main` as the first focusable element.
- Visible focus on every interactive element: 2 px violet outline offset 3 px on light surfaces, gold on
  charcoal and violet.
- All controls are native `a` or `button` elements, have accessible names and show `cursor: pointer`.
- Decorative SVGs are `aria-hidden`; the hero artwork has a text description.
- Minimal JavaScript: only the mobile menu and the header border.

## 12. Prohibited patterns

- The previous identity: the generated curvature-law spiral, calligraphic or brush marks, Didone type,
  Greek display lettering, parchment and olive palettes, Roman-numeral sections, exhibition "rooms",
  wall labels, plates and book indexes.
- Generic AI styling: purple-blue gradients, glows, neon, glassmorphism, sparkles, robot or orb icons,
  fake terminal windows, background grids used as texture, bento grids, decorative badges and pills,
  arrows on every button, colored left stripes used as decoration.
- Template sections without content: logo walls, testimonials, statistics, pricing, FAQ, "how it works".
- Manufactured charts, benchmark comparisons or conceptual diagrams presented as results.
- Oversized empty sections, oversized text used as filler, excessive minimalism.
- Animated, rotated or redrawn logos.

## 13. Visual verification

A successful build is not evidence of a successful design change. Before merging any visual change:

1. Build: `npm run build` (runs `astro check` then `astro build`). Zero errors.
2. Serve the build (`npx astro preview`) and capture each changed page at **1920 x 1080, 1440 x 900,
   768 x 1024 and 390 x 844**, both the first viewport and the full page.
3. Inspect: logo geometry and colors, hero composition and CTA visibility, text contrast, hierarchy,
   spacing and section rhythm, responsive layout, no horizontal overflow, and animation (capture
   frames of the hero sequence; confirm the final state under reduced motion).
4. Check interaction: every navigation item, CTA and footer link reaches a real destination; the mobile
   menu opens, closes on Escape and returns focus; keyboard order follows the visual order.
5. Run an automated accessibility check (for example axe-core) on every page. No violations.
6. Attach before and after screenshots to the pull request.

## 14. Build and deployment

- Astro 7 with TypeScript (strict). Static output in `dist/`.
- `astro.config.mjs` reads `SITE` and `BASE_PATH`; the defaults deploy to
  `https://aslkois.github.io/Ennoia/`. Always build internal URLs with `url()` from `src/lib/url.ts`.
- `.github/workflows/pages.yml` builds on pull requests and deploys to GitHub Pages on pushes to `main`.

```sh
cd website
npm ci
npm run dev          # http://localhost:4321/Ennoia/
npm run build        # type-check and build to dist/
```

### Source map

| Path | Contents |
| --- | --- |
| `src/brand/mark.ts` | Canonical mark geometry, colors, tile generator |
| `src/brand/field.ts` | Hero artwork geometry |
| `src/styles/global.css` | Tokens, base styles, buttons, surfaces |
| `src/lib/content.ts` | Research directions, model family, record fields (public information only) |
| `src/lib/url.ts` | Base-path helper, repository URLs |
| `src/components/` | Mark, Logo, Nav, Footer, PageHeader, ActivationField, TierMeter, GitHubIcon |
| `src/components/home/` | Homepage sections |
| `src/pages/` | Pages, favicon and SVG endpoints, social preview template |
| `scripts/icons.mjs` | PNG icon and social preview generator |
