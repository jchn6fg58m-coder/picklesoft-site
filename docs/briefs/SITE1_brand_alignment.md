# SITE1 — picklesoft.co.uk in line with the brand rules, and the placeholders filled

Read `~/Developer/CLAUDE.md`, this repo's CLAUDE.md and STATUS.md. Static site, GitHub Pages on push to `main`; the
repo is **public**. One pot: built, checked live, committed, pushed. Heavy jobs (browser runs) through
`~/Developer/heavy-lock.sh`; waiting is not a failure. Commit only this pot's files (BTY's 30 Nov "Coming soon" change
may be uncommitted: include it if it's still there and nothing else is).

## Why (Jimmy, 30 Nov 2026)

"bring everything into line and get the images in there"; "nothing live other than AVDB and avdb.co.uk". The review is
the claude.ai doc "picklesoft.co.uk — brand alignment (30 Nov 2026)"; the brand rules are each brand folder's README
(palette table, each file's role) and `brand-collateral/_make/` (29–30 Nov).

## A. Card colours from the brands' palettes

Replace the hand-picked card colours in `styles.css` (lines ~117–119, 194–195, 208) with each brand's palette colour;
the deep shade for each gradient is derived in CSS (`color-mix` with black), not picked. Keep every text/accent pair
at WCAG AA on its card (check and list the ratios).

| Card | Background | Accent |
|---|---|---|
| AVDB (`.app-avdb`) | Claret `#7F1733` | Sky `#91ABC2` |
| FC Score (`.app-fcs`) | Navy `#1F2A44` | Mint `#9FD4B4` |
| Net Spend (`.app-ns`) | Navy `#1F2A44` | Name blue `#D4E0F2` |
| Bigger Than You (`.app-bty`) | Ground `#101512` | White, line grey `#A9B3AC` (drop the green `#2fbf71`: it's in neither the brand nor the app) |
| Horologist | House green `#0F3324` | Gold `#C9A24E` (its own card class; the site's walnut and brass stay for the studio's own parts) |
| GrowthMg (`.app-tool`) | from wheat `#FFDEAD` | navy `#1F2A44`, small type `#6B5A3E` — no green |
| BusinessHg (`.app-hg`) | from pink `#FFC0C0` | navy `#1F2A44`, small type `#7A4A4A` — no grey |

The GrowthMg and BusinessHg cards may be light cards (wheat/pink ground, navy text) or dark cards with the tile as the
only colour; choose the one that reads best at AA and show both in the report's screenshots.

## B. Brand images in, by script

- `tools/brand-images.py` (Pillow; `--check` mode): writes the site's copies from their sources and, with `--check`,
  fails if any copy differs from what it would write. Run it before every push from now on (say so in STATUS.md).
  - App icons `images/<app>-icon.webp` (512) from each app's App Store icon file: `avdb-app/assets/icon.png`,
    `tft-app/assets/icon.png` (or the file its `app.json` names), `netspend-app` (its `app.json` icon),
    `bty-app/assets/icon.png`, `Horologist/Brand/AppIcon/AppIcon-light-1024pt@1x-1024px.png`. Net Spend's and
    AVDB's change only when their apps' icons do.
  - Tiles `images/growthmg-tile.svg` and `images/businesshg-tile.svg` from `brand-collateral/growthmg/` and
    `/businesshg/` (copied as they are).
- Replace the CSS element tiles (`index.html` ~274 and ~311, "12 Mg Magnesium", "80 Hg Mercury") with those tile
  images, same size and place. The "Mg is magnesium…" story line stays.

## C. Words

- Straplines: "Measured Growth. Know which businesses are ready to grow." → "Growth. Measured. Know which businesses are
  ready to grow."; "The Health Gauge. Understand any company at a glance." → "Health. Gauged. Understand any company at
  a glance."
- Store status: FC Score and Net Spend "Coming to the App Store" → "Coming soon to the App Store" (as Bigger Than You);
  Horologist stays "Coming soon"; AVDB stays "Out now on the App Store". Badges without links stay unlinked.

## D. avdb.co.uk on the Websites tab

- One-line description from the site's own description (`avdb-site/src/pages/index.astro`): "The Aston Villa Database:
  every player, every match and every appearance since 1874."
- Six screenshots, made by a repeatable script `tools/shots-avdb.mjs` (Playwright, headless Chromium, 1440 × 900,
  device scale 2, AdSense and other ad scripts blocked so no ads appear, cookie notice dismissed): the home page; a
  match page (Villa 2–2 Ipswich, 28 Nov 2026); a player page; on this day; a season page; Fixture IQ for the next
  fixture. Saved as `images/avdb-site-<n>.webp`, about 1600 px wide. Captions plain, a few words each (what the page
  is), no adjectives.
- If Playwright isn't installed: `npx playwright install chromium` (free). Don't capture from a signed-in browser.

## E. GrowthMg's screenshots

The only GrowthMg screenshots are from audits of live council records (real businesses, people and notes), which
can't go on a public site. Hide the two placeholder boxes (remove them, with a comment marking where demo-data shots
go later). No placeholder text may remain anywhere on the site: add a check (`grep -n "Placeholder" *.html */*.html`
must find nothing).

## Done when

Live on picklesoft.co.uk after the push (GitHub Pages; check the live page, not the local file, and purge nothing by
query string); `tools/brand-images.py --check` clean; AA ratios listed; no "Placeholder" anywhere; screenshots of
each card and the Websites and Tools tabs in `docs/briefs/SITE1_shots/`; report `docs/briefs/SITE1_report.md`;
STATUS.md updated; committed and pushed. Nothing posted anywhere; nothing paid.
