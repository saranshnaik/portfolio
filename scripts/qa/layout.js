// Layout checks at several widths. Exits 1 if any check fails.
// - every section shares one content box (same left edge and width)
// - one label-column position for the shared Row grid
// - no text below 4.5:1 contrast, no tap target under 24px, no horizontal overflow, no console errors
// Usage: node layout.js [url]
const { launch, wait, DEFAULT_URL } = require('./common');

const url = process.argv[2] || DEFAULT_URL;
const WIDTHS = [1280, 768, 390, 360, 320];

(async () => {
  const browser = await launch();
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on('console', (m) => m.type() === 'error' && consoleErrors.push(m.text()));
  page.on('response', (r) => r.status() >= 400 && consoleErrors.push(`${r.status()} ${r.url()}`));
  let failed = false;

  for (const w of WIDTHS) {
    await page.setViewport({ width: w, height: 900, isMobile: w < 500, hasTouch: w < 500 });
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    await wait(300);

    const r = await page.evaluate(() => {
      const contentBox = (e) => {
        const b = e.getBoundingClientRect();
        const cs = getComputedStyle(e);
        return `${Math.round(b.left + parseFloat(cs.paddingLeft))}/${Math.round(b.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight))}`;
      };
      const boxes = [...new Set([...document.querySelectorAll('header > div, main section > div, footer > div')].map(contentBox))];
      const labelCols = [...new Set([...document.querySelectorAll('main li.grid > div:first-child, main dl.flex > div > dt')]
        .map((e) => `${Math.round(e.getBoundingClientRect().left)}:${Math.round(e.nextElementSibling.getBoundingClientRect().left)}`))];

      const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m.length > 3 ? m[3] : 1 }; };
      const lum = ({ r, g, b }) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const bgOf = (e) => {
        for (; e; e = e.parentElement) {
          const c = getComputedStyle(e).backgroundColor;
          if (!c.startsWith('rgb')) continue;
          const p = parse(c);
          if (p.a > 0.9) return p;
        }
        return parse(getComputedStyle(document.body).backgroundColor);
      };
      const hasText = (e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      const lowContrast = [];
      const fontSizes = new Set();
      document.querySelectorAll('body *').forEach((e) => {
        if (!e.checkVisibility() || !hasText(e)) return;
        const s = getComputedStyle(e);
        fontSizes.add(s.fontSize);
        const a = lum(parse(s.color)), c = lum(bgOf(e));
        const ratio = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
        if (ratio < 4.5) lowContrast.push(`${ratio.toFixed(2)} "${e.textContent.trim().slice(0, 30)}"`);
      });
      // Width <= 2 skips the visually hidden "Skip to content" link until it's focused.
      const smallTargets = [...document.querySelectorAll('a, button, summary')]
        .filter((e) => { const b = e.getBoundingClientRect(); return e.checkVisibility() && b.width > 2 && (b.width < 24 || b.height < 24); })
        .map((e) => e.textContent.trim().slice(0, 30));
      return {
        boxes, labelCols, lowContrast, smallTargets,
        fontSizes: [...fontSizes].sort((x, y) => parseFloat(x) - parseFloat(y)),
        overflowX: document.documentElement.scrollWidth - innerWidth,
      };
    });

    const problems = [];
    if (r.boxes.length !== 1) problems.push(`content boxes differ: ${r.boxes.join(' ')}`);
    if (w >= 640 && r.labelCols.length !== 1) problems.push(`label column moves: ${r.labelCols.join(' ')}`);
    if (r.lowContrast.length) problems.push(`low contrast: ${r.lowContrast.join('; ')}`);
    if (r.smallTargets.length) problems.push(`tap targets < 24px: ${r.smallTargets.join('; ')}`);
    if (r.overflowX > 0) problems.push(`horizontal overflow ${r.overflowX}px`);
    console.log(`${problems.length ? 'FAIL' : 'ok  '} ${w}px  box ${r.boxes.join(' ')}  sizes ${r.fontSizes.join(' ')}`);
    problems.forEach((p) => console.log(`       ${p}`));
    if (problems.length) failed = true;
  }

  if (consoleErrors.length) { failed = true; console.log('FAIL console/network errors:', [...new Set(consoleErrors)]); }
  await browser.close();
  console.log(failed ? 'LAYOUT: FAIL' : 'LAYOUT: PASS');
  process.exit(failed ? 1 : 0);
})();
