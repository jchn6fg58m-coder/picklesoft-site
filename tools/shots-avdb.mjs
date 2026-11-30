// avdb.co.uk's screenshots for the Websites tab (SITE1, 30 Nov 2026).
//
//   cd ~/Developer/PickleSoft-site/tools && npm install     (once; free)
//   ~/Developer/heavy-lock.sh "PickleSoft-site: avdb.co.uk shots" node ~/Developer/PickleSoft-site/tools/shots-avdb.mjs
//
// The browser is the iMac's Google Chrome (Playwright's channel "chrome"), run headless with a new, empty profile, so
// nothing signed-in is used: Playwright's own Chromium download stalled twice on 30 Nov 2026. If
// `npx playwright install chromium` has worked, `--bundled` uses that instead.
//
// Headless, 1440 × 900 at device scale 2, a fresh profile (never a signed-in browser), with AdSense and
// every other ad script blocked so no ads appear and the cookie notice dismissed. Each page is written as
// images/avdb-site-<n>.webp, 1600 × 1000. Change a page or its caption here and in index.html together.
//
// Options: --only=2,6  remake those shots only.   --out=<dir>  write somewhere else (to compare before replacing).
import { chromium } from 'playwright';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://avdb.co.uk';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const arg = (k) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const OUT = arg('out') ? path.resolve(arg('out')) : path.join(HERE, '..', 'images');
const ONLY = arg('only')?.split(',').map(Number);

// The next fixture is read from the home page's own "next fixture" link (filled in the browser at view time), so shot 6
// follows the fixture list; if the link is missing, the Fixture IQ index is used. A season has no page of its own:
// Season IQ opens one from the address (#2025-26), the last complete season. (The home page's own "Season page" link,
// /aston-villa/season/<season>, answered 404 on 30 Nov 2026.)
const SHOTS = [
  { n: 1, what: 'home page', url: '/' },
  { n: 2, what: 'match: Ipswich Town 2-2 Aston Villa, 28 Nov 2026', url: '/aston-villa/matches/first-team/2026-27-villa-2-2-ipswich-town-a' },
  { n: 3, what: 'player: Gary Shaw', url: '/aston-villa/first-team/player/gary-shaw' },
  { n: 4, what: 'on this day', url: 'on-this-day' },
  { n: 5, what: 'season: 2025-26 in Season IQ', url: '/aston-villa/seasons/season-iq/first-team#2025-26', wait: 2500 },
  { n: 6, what: 'Fixture IQ for the next fixture', url: 'next-fixture' },
];

const AD_HOSTS = /(googlesyndication|doubleclick|googleadservices|adservice\.google|googletagservices|fundingchoicesmessages|adtrafficquality|amazon-adsystem|taboola|outbrain|criteo|pubmatic|rubiconproject)\./i;
const HIDE_ADS = `ins.adsbygoogle,.adsbygoogle,[id^="google_ads"],[id^="aswift"],iframe[src*="googlesyndication"],
  .ad,.ads,.ad-slot,.advert,[data-ad-slot],[data-ad-client]{display:none!important}`;

const ukDay = () => { // today in Britain, as the site's slug: 30-november
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', day: 'numeric', month: 'long' })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.day}-${p.month.toLowerCase()}`;
};

async function dismissCookies(page) {
  // Whatever the notice is called, press its accept or dismiss button if one is showing.
  const btn = page.getByRole('button', { name: /^(accept|accept all|allow|allow all|ok|okay|got it|i agree|agree|dismiss|close)$/i });
  for (const b of await btn.all()) if (await b.isVisible().catch(() => false)) await b.click().catch(() => {});
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  await dismissCookies(page);
  await page.addStyleTag({ content: HIDE_ADS });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200); // charts and fade-ins
}

async function toWebp(page, png) {
  // Chromium encodes WebP itself: draw the 2880 × 1800 capture onto a 1600 × 1000 canvas and export it.
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = 1600; c.height = 1000;
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/webp', 0.86).split(',')[1];
  }, png.toString('base64'));
}

const browser = await chromium.launch(process.argv.includes('--bundled') ? {} : { channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, locale: 'en-GB', timezoneId: 'Europe/London' });
await ctx.route('**/*', (r) => (AD_HOSTS.test(new URL(r.request().url()).hostname) ? r.abort() : r.continue()));
const page = await ctx.newPage();
const blank = await ctx.newPage(); // encodes the WebP files
await mkdir(OUT, { recursive: true });
let failed = 0;

for (const s of SHOTS) {
  if (ONLY && !ONLY.includes(s.n)) continue;
  let url = s.url;
  if (url === 'on-this-day') url = `/aston-villa/on-this-day/${ukDay()}`;
  if (url === 'next-fixture') {
    await page.goto(SITE + '/', { waitUntil: 'domcontentloaded' });
    await settle(page);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    url = (hrefs.find((h) => /\/fixture-iq\/[^/]+\/(home|away)/.test(h)) || '/aston-villa/matches/fixture-iq').replace(SITE, '');
  }
  const res = await page.goto(SITE + url, { waitUntil: 'domcontentloaded' });
  if (!res || res.status() >= 400) { console.error(`FAIL ${s.n} ${s.what}: ${url} answered ${res?.status()}`); failed++; continue; }
  await settle(page);
  if (s.wait) await page.waitForTimeout(s.wait); // a smooth scroll to the opened season
  const ads = await page.locator('ins.adsbygoogle:visible, iframe[src*="googlesyndication"]:visible').count();
  if (ads) { console.error(`FAIL ${s.n} ${s.what}: ${ads} ad slot(s) still visible`); failed++; continue; }
  const png = await page.screenshot({ type: 'png' });
  const file = path.join(OUT, `avdb-site-${s.n}.webp`);
  await writeFile(file, Buffer.from(await toWebp(blank, png), 'base64'));
  console.log(`ok   ${s.n} ${s.what}  ${SITE}${url}  -> ${path.relative(process.cwd(), file)}`);
}
await browser.close();
process.exit(failed ? 1 : 0);
