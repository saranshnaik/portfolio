# QA toolkit

Browser checks for the portfolio. These scripts have their own dependencies (Puppeteer and Lighthouse), and the site build, CI and Docker don't use them. They need Chrome, Edge or Chromium; set `CHROME_PATH` if it isn't found automatically.

```bash
cd scripts/qa
npm ci                              # once
bash build-static.sh                # Pages-identical static export -> .site/portfolio (working tree untouched)
node serve.js &                     # gzip server, http://127.0.0.1:8766/portfolio/
node layout.js                      # alignment, contrast, tap targets, overflow, console errors
node interactions.js                # menu, nav highlight, Read more, Show more, copy, tel, skip link, focus
npm run lighthouse:mobile           # HTML report in .site/
npm run lighthouse:desktop
```

Check the live site instead of the local build by passing its URL:

```bash
node layout.js https://saranshnaik.github.io/portfolio/
node interactions.js https://saranshnaik.github.io/portfolio/
```

| Script | Fails when |
|---|---|
| `layout.js` | sections differ in left edge or width; the label column moves (≥640px); any text is below 4.5:1 contrast; any link or button is under 24px; there's horizontal overflow; there's any console or 4xx/5xx error. It runs at 1280 / 768 / 390 / 360 / 320px. |
| `interactions.js` | any of 18 checks fails: the mobile menu opens, Escape closes it and returns focus, an outside tap closes it, a menu link scrolls to its section; the nav highlights each section; Read more expands; "Show more projects" reveals the list; Copy writes the email to the clipboard; the phone is a `tel:` link; the skip link and focus rings work. |

Notes:
- `build-static.sh` copies the repo to a staging folder (`$QA_STAGE_DIR`, default `$TMPDIR/portfolio-qa-stage`), removes admin/API like the Pages workflow, seeds a fresh DB and builds with `PAGES_BASE_PATH=/portfolio`. The first run installs packages there (about 1 minute).
- **Performance scores** vary by a few points between runs; run Lighthouse 2–3 times. The first run against a freshly deployed site can be low while the CDN cache is cold.
- The checks use real taps, not `page.click(selector)`, which stalls on elements inside the fixed header.
