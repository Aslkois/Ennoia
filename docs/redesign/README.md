# Website redesign (v4) screenshots

Captured from production builds (`npm run build && npx astro preview`) with Playwright and Chromium, reduced
motion on. They document the review of the redesign pull request and can be removed once it is approved.

- `before/`: the live site before this change, home page at 1920 x 1080, 1440 x 900, 768 x 1024, 390 x 844 and
  320 x 700. The previous site had no dark appearance.
- `after/`: the home page at the same five sizes in light and dark (opening viewport and full page), and the
  Research, memory note, Models and About pages at 1440 x 900 and 390 x 844 in both appearances.
- `states/`: the appearance menu, the demonstration's Training tab, the open mobile menu, and the social preview
  with the app icons.

Files are named `<page>-<width>x<height>-<appearance>-<viewport|full>.png`.
