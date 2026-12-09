// picklesoft.co.uk's own cards and tabs, photographed, and every tab checked at phone width (SITE1, 30 Nov 2026).
//
//   ~/Developer/heavy-lock.sh "PickleSoft-site: page shots" node ~/Developer/PickleSoft-site/tools/shots-site.mjs [--base=https://picklesoft.co.uk] [--out=<dir>]
//
// Default base is the live site; for a local look, serve the folder (python3 -m http.server 8765) and pass
// --base=http://localhost:8765. Writes <out>/card-<id>.webp, tab-<name>.webp and, for comparison, the Tools cards
// drawn as dark cards (tools-dark.webp). Fails if any tab scrolls sideways at 390 px or a card's image is missing.
// Uses the iMac's Chrome, headless, with a new, empty profile (see shots-avdb.mjs).
import { chromium } from 'playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const BASE = (arg('base') || 'https://picklesoft.co.uk').replace(/\/$/, '');
const OUT = path.resolve(arg('out') || path.join(HERE, '..', 'docs', 'briefs', 'SITE1_shots'));
const CARDS = ['horologist', 'fc-score', 'net-spend', 'avdb', 'bigger-than-you', 'cord', 'avdb-website', 'growthmg', 'businesshg'];
const TABS = ['apps', 'websites', 'tools'];
// The other choice for GrowthMg and BusinessHg: navy cards, the element tile the only colour.
const DARK_TOOLS = `.game.app-tool,.game.app-tool.app-hg{--app-bg:#1F2A44;--app-bg-deep:color-mix(in srgb,#1F2A44 60%,#000);
  --app-accent:#CFD6E4;--app-ink:var(--app-bg-deep);--app-eyebrow:#CFD6E4;color:var(--cotton);
  background:linear-gradient(180deg,var(--app-bg) 0%,var(--app-bg-deep) 100%)}
  .app-tool :is(h3,h4){color:var(--cotton)} .app-tool .tag{color:color-mix(in srgb,var(--cotton) 88%,var(--app-accent))}
  .app-tool li{color:color-mix(in srgb,var(--cotton) 90%,var(--app-bg))}
  .app-tool .fine{color:color-mix(in srgb,var(--cotton) 72%,var(--app-bg))} .app-tool .fine a{color:var(--cotton)}`;

async function webp(enc, png, scale) {
  return Buffer.from(await enc.evaluate(async ([b64, k]) => {
    const img = new Image(); img.src = `data:image/png;base64,${b64}`; await img.decode();
    const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/webp', 0.84).split(',')[1];
  }, [png.toString('base64'), scale]), 'base64');
}

const browser = await chromium.launch(process.argv.includes('--bundled') ? {} : { channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const enc = await ctx.newPage();
await mkdir(OUT, { recursive: true });
let failed = 0;
const save = async (name, png, scale = 1) => {
  await writeFile(path.join(OUT, name), await webp(enc, png, scale));
  console.log(`ok   ${name}`);
};
const open = async (hash) => {
  await page.goto('about:blank'); // a hash-only change would keep the old document and any style added to it
  await page.goto(`${BASE}/#${hash}`, { waitUntil: 'networkidle' }); // a fresh profile: nothing cached
  await page.evaluate(async () => {
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
    await document.fonts.ready;
  });
  await page.addStyleTag({ content: 'header{position:static!important}' }); // the sticky bar would cover card tops
};

// Which build is being looked at: the stylesheet's palette line proves the new CSS is the one served.
await open('apps');
const css = await page.evaluate(() => getComputedStyle(document.querySelector('#avdb .game')).getPropertyValue('--app-bg').trim());
console.log(`AVDB card --app-bg as served: ${css}`);
if (css.toLowerCase() !== '#7f1733') { console.error('FAIL: the served stylesheet is not the SITE1 one'); failed++; }
// SITE2: every brand font is used on the Apps tab, so each must have loaded (not fallen back).
const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.family.replace(/"/g, '').startsWith('Brand '))
  .map((f) => `${f.family.replace(/"/g, '')} ${f.weight}: ${f.status}`));
for (const f of fonts) { if (f.endsWith('loaded')) console.log(`ok   ${f}`); else { console.error(`FAIL ${f}`); failed++; } }
if (fonts.length !== 7) { console.error(`FAIL: ${fonts.length} brand font faces, expected 7`); failed++; }

for (const id of CARDS) {
  const tab = id === 'avdb-website' ? 'websites' : ['growthmg', 'businesshg'].includes(id) ? 'tools' : 'apps';
  await open(id);
  const card = page.locator(`#${id} .game`);
  const broken = await card.locator('img').evaluateAll((is) => is.filter((i) => !i.naturalWidth).map((i) => i.getAttribute('src')));
  if (broken.length) { console.error(`FAIL card ${id} (${tab}): images not loading: ${broken.join(', ')}`); failed++; }
  await save(`card-${id}.webp`, await card.screenshot());
}
for (const t of TABS) {
  await open(t);
  await save(`tab-${t}.webp`, await page.screenshot({ fullPage: true }), 0.5);
}
await open('tools');
await page.addStyleTag({ content: DARK_TOOLS });
await save('tools-dark.webp', await page.locator('#tools').screenshot(), 0.5);

// Phone width: nothing may scroll sideways on any tab.
await page.setViewportSize({ width: 390, height: 844 });
for (const id of CARDS) {
  await open(id);
  const card = page.locator(`#${id} .game`);
  const lines = await card.locator('h3').evaluate((h) => Math.round(h.getBoundingClientRect().height / parseFloat(getComputedStyle(h).lineHeight)));
  console.log(`ok   ${id} at 390 px: name on ${lines} line(s)`);
  await save(`card-${id}-390.webp`, await card.screenshot());
}
for (const t of TABS) {
  await open(t);
  const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (over > 0) { console.error(`FAIL ${t} at 390 px: ${over} px wider than the screen`); failed++; } else console.log(`ok   ${t} at 390 px: no sideways scroll`);
  if (t === 'tools') await save('tab-tools-390.webp', await page.screenshot({ fullPage: true }), 0.6);
}
await browser.close();
process.exit(failed ? 1 : 0);
