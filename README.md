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

## Checks

CI (`.github/workflows/ci.yml`) runs on every pull request, on pushes to
`main`, and weekly, so a change in the app shows up here even when this
repository is quiet:

- **check:** Prettier, html-validate, and `scripts/check-install.mjs`, which
  fails when the install commands differ from the app README's.
- **page:** Playwright at desktop and phone widths. axe finds no WCAG 2.2 AA
  violations, every image loads, nothing scrolls sideways, and the
  Content-Security-Policy blocks nothing the page uses.
- **dependencies:** Dependency Review fails on a new package with a known
  high or critical vulnerability or a malware advisory, and the lockfile check
  keeps every package on the npm registry with a sha512 hash.
- **links:** every link in the page and this README resolves (lychee).
- **workflows:** actionlint and zizmor, as in the app.

Locally: `npm ci`, then `npm run check` and `npm test` (after
`npx playwright install chromium`).

## Keeping it current

The app's Prepare release pull request asks whether this page still matches:
install steps, features, and screenshots. To refresh the screenshots, run the
app's screenshot script (`apps/web-e2e/screenshots/`) and copy them into
`assets/`.
