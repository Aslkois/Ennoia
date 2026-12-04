# Website refinement screenshots

Captured from a production build (`npm run build`, served under `/Ennoia/`) with Playwright and Chromium. They
document the review of the refinement pull request and can be removed once it is approved.

- `before/`: the site before this change: the memory calculator hero, the research card grid, the experiment
  YAML and the four named model tiers (home and Models page, 1x).
- `after/`: the home page at 1920 x 1080, 1440 x 900, 768 x 1024, 390 x 844 and 320 x 700 in light and dark
  (opening viewport, 2x), full pages at 1440 and 390 wide, the Models page, and the static frame shown under
  `prefers-reduced-motion: reduce`.
- `states/`: the tessellation following a pointer in both appearances, and the new social preview (`og.png`).
- `hero-light.mp4`, `hero-dark.mp4`: the hero tessellation cropped, about 19 seconds: the build-up from the coarse
  grid, autonomous movement, the pointer entering and moving, and the return to the path after it leaves.
  `hero-light-page.mp4` and `hero-dark-page.mp4` show the same run with the whole first screen.
  `hero-light.gif` is a small preview of the cropped light recording.

![The hero tessellation](hero-light.gif)

Files are named `<page>-<width>x<height>-<appearance>-<viewport|full|state>.png`.
