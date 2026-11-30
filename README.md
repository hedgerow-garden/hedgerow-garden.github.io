# hedgerow-garden.github.io

The website for [Hedgerow](https://github.com/hedgerow-garden/hedgerow), a garden
planner guided by extension research: <https://hedgerow-garden.github.io>.

One hand-written page, `index.html`, with its styles inline and no build step or
dependencies. GitHub Pages serves `main` as it is (`.nojekyll` turns off Jekyll).

- `assets/today.png`, `tasks.png`, `calendar.png`, `plant.png`: screenshots of
  the app at 1280×800, taken with Playwright from a seeded local stack
  (`npm run e2e:stack` in the app repository).
- `assets/social.png`: the 1200×630 preview shown when the site is shared.
- `assets/mark.svg`, `apple-touch-icon.png`, and `favicon.ico`: copied from the
  app (`apps/web/src/assets/`, CC0).

To preview, open `index.html` in a browser.
