// SITE4 (Jimmy, 9 Dec 2026): TFT's small card on the Websites tab (from brand-collateral/tft/brand.json, with its Bluesky
// link), Horologist's card as the app (Cormorant Garamond Bold title, Inter SemiBold labels, no Cinzel), at 1280 and
// 390 px; fails if either card, or its page, is wider than the screen, or a face the card names hasn't loaded.
// Serve the folder first (python3 -m http.server 8765), then:
//   ~/Developer/heavy-lock.sh "PickleSoft-site: SITE4 shots" node ~/Developer/PickleSoft-site/tools/shots-site4.mjs [--base=…]
import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const BASE = (arg('base') || 'http://localhost:8765').replace(/\/$/, '');
const OUT = path.resolve(arg('out') || path.join(HERE, '..', 'docs', 'briefs', 'SITE4_shots'));
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
let failed = 0;
const say = (ok, line) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${line}`); };
for (const width of [1280, 390]) {
  for (const [hash, faces] of [['tft', []], ['horologist', ['600 12px "Brand Inter"', '700 40px "Brand Cormorant"']]]) {
    const page = await (await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 2 })).newPage();
    await page.goto(`${BASE}/#${hash}`); await page.evaluate(() => document.fonts.ready);
    await page.addStyleTag({ content: 'header{position:static!important}' });   // the sticky header would cover the card's top in its shot
    await page.waitForTimeout(400);
    const r = await page.evaluate(async ({ hash, faces }) => {
      const sec = document.getElementById(hash); const box = sec.getBoundingClientRect();
      await Promise.all(faces.map((f) => document.fonts.load(f)));
      const img = sec.querySelector('img');
      return { over: document.documentElement.scrollWidth - innerWidth, visible: box.height > 0, right: box.right - innerWidth,
        img: img.complete && img.naturalWidth > 0, faces: faces.map((f) => document.fonts.check(f)),
        h3: getComputedStyle(sec.querySelector('h3')).fontFamily, eyebrow: getComputedStyle(sec.querySelector('.eyebrow')).fontFamily,
        links: [...sec.querySelectorAll('a')].map((a) => a.href) };
    }, { hash, faces });
    say(r.over <= 0 && r.right <= 0 && r.visible && r.img && r.faces.every(Boolean),
      `#${hash} at ${width}: shown ${r.visible}, ${r.over > 0 ? `${r.over} px wider than the screen` : 'no sideways scroll'}, picture loaded ${r.img}, faces ${r.faces.join(',') || 'n/a'}; title ${r.h3}; eyebrow ${r.eyebrow}; links ${r.links.join(' ')}`);
    await page.locator(`#${hash}`).screenshot({ path: path.join(OUT, `${hash}-${width}.png`) });
    console.log('wrote', `${hash}-${width}.png`);
    await page.context().close();
  }
}
await browser.close();
if (failed) { console.error(`${failed} FAIL`); process.exit(1); }
console.log('TFT and Horologist cards: shown, no sideways scroll at 1280 or 390, pictures and faces loaded.');
