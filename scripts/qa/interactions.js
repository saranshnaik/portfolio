// Interaction checks. Exits 1 if any check fails.
// Mobile menu (open, Escape, outside tap, link tap), active-section highlight, Read more, "Show N more projects",
// copy email, tap-to-call link, skip link and keyboard focus.
// Note: uses real taps (page.touchscreen). Puppeteer's click(selector) stalls on elements inside the
// fixed header, and a tap at a fixed coordinate can land on an external link and freeze the tab.
// Usage: node interactions.js [url]
const { launch, wait, DEFAULT_URL } = require('./common');

const url = process.argv[2] || DEFAULT_URL;
const results = [];
const check = (name, ok, detail = '') => { results.push(ok); console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail ? `  (${detail})` : ''}`); };
const tap = async (page, sel) => {
  const box = await (await page.$(sel)).boundingBox();
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
};

(async () => {
  const browser = await launch();
  const origin = new URL(url).origin;
  await browser.defaultBrowserContext().overridePermissions(origin, ['clipboard-read', 'clipboard-write', 'clipboard-sanitized-write']);
  const page = await browser.newPage();

  // --- Mobile menu (390px) ---
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(url, { waitUntil: 'networkidle0' });
  const menu = () => page.evaluate(() => {
    const t = document.querySelector('button[aria-controls=mobile-menu]');
    return { expanded: t.getAttribute('aria-expanded'), open: !!document.getElementById('mobile-menu'), focusOnToggle: document.activeElement === t };
  });
  await tap(page, 'button[aria-controls=mobile-menu]'); await wait(200);
  let m = await menu(); check('menu opens', m.open && m.expanded === 'true');
  await page.keyboard.press('Escape'); await wait(200);
  m = await menu(); check('Escape closes menu and returns focus', !m.open && m.focusOnToggle);
  await tap(page, 'button[aria-controls=mobile-menu]'); await wait(200);
  await tap(page, 'h1'); await wait(200);
  m = await menu(); check('tap outside closes menu', !m.open);
  await tap(page, 'button[aria-controls=mobile-menu]'); await wait(200);
  await tap(page, '#mobile-menu a[href="#experience"]'); await wait(1500);
  m = await menu();
  const expTop = await page.evaluate(() => Math.round(document.getElementById('experience').getBoundingClientRect().top));
  check('menu link scrolls to section and closes menu', !m.open && Math.abs(expTop) < 120, `section top ${expTop}px`);

  // --- Active-section highlight (desktop) ---
  await page.setViewport({ width: 1280, height: 800 });
  const ids = await page.evaluate(() => [...document.querySelectorAll('header nav a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)));
  for (const id of ids) {
    await page.evaluate((i) => document.getElementById(i).scrollIntoView({ behavior: 'instant' }), id); await wait(300);
    const cur = await page.evaluate(() => [...document.querySelectorAll('header nav a[aria-current]')].map((a) => a.getAttribute('href')).join(','));
    check(`nav highlights #${id}`, cur === `#${id}`, cur || 'none');
  }

  // --- Projects: Read more + Show more ---
  await page.goto(url, { waitUntil: 'networkidle0' });
  const readMore = await page.$('#projects button[aria-expanded]');
  check('Read more button present', !!readMore);
  if (readMore) {
    const h0 = await page.evaluate((b) => b.previousElementSibling.clientHeight, readMore);
    await readMore.click(); await wait(200);
    const after = await page.evaluate((b) => ({ h: b.previousElementSibling.clientHeight, exp: b.getAttribute('aria-expanded'), label: b.textContent }), readMore);
    check('Read more expands text', after.h > h0 && after.exp === 'true' && after.label === 'Show less', `${h0}px -> ${after.h}px`);
  }
  const summary = await page.$('#projects summary');
  if (summary) {
    const before = await page.$$eval('#projects details li', (els) => els.filter((e) => e.checkVisibility()).length);
    await summary.click(); await wait(200);
    const afterCount = await page.$$eval('#projects details li', (els) => els.filter((e) => e.checkVisibility()).length);
    check('"Show more projects" reveals the list', before === 0 && afterCount > 0, `${before} -> ${afterCount}`);
  }

  // --- Contact: copy email + tap-to-call ---
  const copyBtn = await page.$('#contact button[aria-label="Copy email address"]');
  if (copyBtn) {
    await copyBtn.click(); await wait(200);
    const label = await page.evaluate((b) => b.textContent, copyBtn);
    const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    check('Copy email copies to clipboard', label.includes('Copied') && clip.includes('@'));
  }
  const tel = await page.$eval('#contact a[href^="tel:"]', (a) => a.getAttribute('href')).catch(() => null);
  check('phone is a tel: link', !!tel && /^tel:\+?\d+$/.test(tel), tel || 'missing');

  // --- Keyboard: skip link + focus ring ---
  await page.goto(url, { waitUntil: 'networkidle0' });
  const focused = () => page.evaluate(() => { const e = document.activeElement; return { tag: e.tagName, id: e.id, text: e.textContent.trim().slice(0, 20), outline: getComputedStyle(e).outlineStyle }; });
  await page.keyboard.press('Tab');
  let f = await focused(); check('first Tab focuses "Skip to content" with a visible ring', f.text === 'Skip to content' && f.outline === 'solid');
  await page.keyboard.press('Enter'); await wait(300);
  f = await focused(); check('skip link moves focus to <main>', f.tag === 'MAIN');
  await page.keyboard.press('Tab'); await wait(300);
  f = await focused(); check('next Tab shows a focus ring', f.outline === 'solid', f.text);

  await browser.close();
  const ok = results.every(Boolean);
  console.log(ok ? 'INTERACTIONS: PASS' : 'INTERACTIONS: FAIL');
  process.exit(ok ? 0 : 1);
})();
