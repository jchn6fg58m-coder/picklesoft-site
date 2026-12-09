// SITE3 (Jimmy, 8 Dec 2026): the marks row (desktop, 390 px, a name on hover, a page's own brand marked), Cord's card in
// both colourings, and AVDB's card with its social links; and at 390 px no page scrolls sideways while the row scrolls
// inside itself. Serve the folder first (python3 -m http.server 8765), then:
//   ~/Developer/heavy-lock.sh "PickleSoft-site: SITE3 shots" node ~/Developer/PickleSoft-site/tools/shots-site3.mjs [--base=…]
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const BASE = (arg('base') || 'http://localhost:8765').replace(/\/$/, '');
const OUT = path.resolve(arg('out') || path.join(HERE, '..', 'docs', 'briefs', 'SITE3_shots'));
await mkdir(OUT, { recursive: true });
const PAGES = ['/', '/licensing/', '/sponsorship/', '/support/', '/privacy/', '/terms/', '/fc-score/privacy/', '/fc-score/support/', '/net-spend/privacy/',
  '/net-spend/support/', '/horologist/privacy/', '/horologist/support/', '/horologist/terms/', '/bigger-than-you/privacy/', '/bigger-than-you/support/'];
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = 0;
const shot = async (page, name, loc) => { await (loc ?? page).screenshot({ path: path.join(OUT, name) }); console.log('wrote', name); };
async function open(url, width) {
  const page = await (await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2 })).newPage();
  await page.goto(BASE + url); await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].filter((i) => i.closest('.marks')).every((i) => i.complete && i.naturalWidth > 0));
  return page;
}
for (const width of [1280, 390]) {
  for (const url of PAGES) {
    const page = await open(url, width);
    const r = await page.evaluate(() => {
      const row = document.querySelector('.marks-row'); const marks = [...document.querySelectorAll('.mk')];
      return { over: document.documentElement.scrollWidth - innerWidth, marks: marks.length, names: marks.map((m) => m.textContent.trim()),
        named: marks.every((m) => m.querySelector('img').alt === '' && m.textContent.trim().length > 0), size: marks.map((m) => m.querySelector('img').getBoundingClientRect().width),
        rowScrolls: row.scrollWidth > row.clientWidth, current: marks.filter((m) => m.hasAttribute('aria-current')).map((m) => m.dataset.mark) };
    });
    const bad = r.over > 0 || r.marks !== 8 || !r.named || r.size.some((s) => s !== 44);
    if (bad) failed++;
    console.log(`${bad ? 'FAIL' : 'ok  '} ${url} at ${width}: ${r.over > 0 ? `${r.over} px wider than the screen; ` : ''}${r.marks} marks, 44 px, named; row scrolls inside: ${r.rowScrolls}; current: ${r.current.join(',') || 'none'}`);
    await page.context().close();
  }
}
// the row, desktop and phone; a name on hover; a page's own brand marked; the address's card marked on the home page
let page = await open('/', 1280);
await shot(page, 'row-1280.png', page.locator('header + .marks'));
await page.hover('.mk[data-mark="cord"]'); await page.waitForTimeout(300);
await shot(page, 'row-1280-hover-cord.png', page.locator('header + .marks'));
await page.goto(BASE + '/#avdb'); await page.waitForTimeout(400);
console.log('home /#avdb current:', await page.evaluate(() => [...document.querySelectorAll('.mk[aria-current]')].map((m) => m.dataset.mark).join(',')));
await page.context().close();
page = await open('/fc-score/privacy/', 1280);
await shot(page, 'row-1280-fc-score-privacy-current.png', page.locator('header + .marks'));
await page.context().close();
page = await open('/', 390);
await shot(page, 'row-390.png', page.locator('header + .marks'));
await page.locator('.marks-row').evaluate((r) => { r.scrollLeft = r.scrollWidth; }); await page.waitForTimeout(200);
await shot(page, 'row-390-scrolled.png', page.locator('header + .marks'));
await shot(page, 'home-390-top.png');
await page.context().close();
// Cord, both colourings; AVDB with its links
for (const width of [1280, 390]) {
  page = await open('/#cord', width);
  await shot(page, `cord-night-${width}.png`, page.locator('#cord'));
  await page.evaluate(() => document.querySelector('#cord .game').classList.add('cord-day'));
  await shot(page, `cord-yellow-${width}.png`, page.locator('#cord'));
  await page.goto(BASE + '/#avdb'); await page.waitForTimeout(400);
  await shot(page, `avdb-card-socials-${width}.png`, page.locator('#avdb'));
  await page.context().close();
}
await browser.close();
if (failed) { console.error(`${failed} FAIL`); process.exit(1); }
console.log('All pages: no sideways scroll at 390 px, 8 marks at 44 px, each named.');
