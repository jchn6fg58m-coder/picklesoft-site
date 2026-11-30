# SITE1 report: picklesoft.co.uk in line with the brand rules (30 Nov 2026)

Brief: `docs/briefs/SITE1_brand_alignment.md` (sha256 62dc7c09…c3c808, checked before starting).
Commit `033959c`, pushed to `main`; GitHub Pages built that commit and picklesoft.co.uk serves it (checked live:
the served stylesheet carries `#7F1733`, the page has the new straplines and status lines, no "Placeholder", and
image files served match the local ones byte for byte). Nothing posted anywhere; nothing paid.

Every section of the brief is built. Nothing is left over as a follow-up.

## A. Card colours

All the hand-picked card colours are gone from `styles.css`. Each card sets only its brand's `--app-bg` and
`--app-accent`; one shared rule derives the gradient's deep end (`color-mix(in srgb, bg 60%, #000)`) and the ink
(the deep shade) for every card. Every colour was checked in its source repo first (avdb-site, tft-app/brand,
netspend-app/brand, bty-app/assets/brand, Horologist/Brand and KitStyle.swift, brand-collateral).

- Horologist has its own card class, `.app-horo` (house green `#0F3324`, gold `#C9A24E`). The site's walnut and
  brass stay on the base `.game` block and the studio's own parts.
- Bigger Than You: line grey `#A9B3AC` for the eyebrow, bullets and border; white for the status pill. The green
  `#2fbf71` is gone.
- **GrowthMg and BusinessHg: light cards** (wheat `#FFDEAD`, pink `#FFC0C0`, navy type, the brand's small-type
  colour). Chosen because dark cards would be navy, the same as FC Score and Net Spend, and the light ones read
  well. They are flat, not graded: BusinessHg's small type `#7A4A4A` passes AA on its pink (4.66) but not on any
  darker shade of it (4.37 at 97%). Both options are in the shots: `tab-tools.webp` (light, as built) and
  `tools-dark.webp` (navy, the tile the only colour, tile grey `#CFD6E4` for accents).
- **One adjustment:** AVDB's sky `#91ABC2` on claret is 4.25, below AA for the small eyebrow. The eyebrow takes
  sky lifted 15% toward the site's white (`color-mix(in srgb,#91ABC2 85%,cotton)`, 4.79). Sky itself stays for the
  bullets, border, status pill and Visit button, where the ratio is either not text or sky is the background.
- The placeholder CSS (`.ph…`) and the old CSS element tile (`.element`, `.el-…`) are removed: nothing uses them.

### AA ratios (WCAG 2; each the worse of the gradient's two ends; AA is 4.5 for normal text)

| Card | Name (cotton) | Eyebrow | Strapline | List text | Small print, captions | Status pill |
|---|---|---|---|---|---|---|
| AVDB (#7F1733 → #4c0e1f) | 8.82 | 4.79 | 8.16 | 7.36 | 5.24 | 6.34 |
| FC Score (#1F2A44 → #131929) | 12.42 | 8.52 | 11.90 | 10.32 | 7.18 | 10.47 |
| Net Spend (#1F2A44 → #131929) | 12.42 | 10.69 | 12.17 | 10.32 | 7.18 | 13.13 |
| Bigger Than You (#101512 → #0a0d0b) | 16.07 | 8.55 | 15.02 | 13.07 | 8.68 | 19.53 |
| Horologist (#0F3324 → #091f16) | 12.04 | 5.77 | 11.12 | 10.00 | 6.94 | 7.19 |
| GrowthMg, light, flat (#FFDEAD) | 11.07 (navy) | 5.16 | 11.07 | 11.07 | 5.16 | 11.07 |
| BusinessHg, light, flat (#FFC0C0) | 9.20 (navy) | 4.66 | 9.20 | 9.20 | 4.66 | 9.20 |
| Dark Tools option, not built (#1F2A44) | 12.42 | 9.77 | 12.08 | 10.32 | 7.18 | 12.01 |

The website card (avdb.co.uk) uses the AVDB card's colours; its Visit button is deep claret on sky, 6.34.

## B. Brand images, by script

`tools/brand-images.py` writes the copies and, with `--check`, fails if any differs from what it would write.
Icons are 512 px **lossless** WebP, so the check compares pixels and doesn't break on an encoder upgrade (it keeps
transparent pixels exact, which FC Score's and Net Spend's tiles need). Sources: each Expo app's `app.json` icon
(FC Score `tft-app/brand/fcscore-square-1024.png`, Net Spend `netspend-app/brand/netspend-square-1024.png`, AVDB and
BTY `assets/icon.png`) and Horologist's light 1024 App Store icon. Tiles are copied byte for byte from
`brand-collateral/growthmg/` and `/businesshg/`.

- All five icons look the same as before (compared side by side); AVDB's copy went from 256 to 512.
- Horologist's lossless copy is 119 KB (was 12 KB lossy); the rest are 1–16 KB.
- Pillow comes from the same venv brand-collateral uses (`/tmp/bs-venv`, Pillow 11.3.0; the setup line is in the script).
- `tools/check.sh` runs before every push: no "Placeholder" in any page, `brand-images.py --check`, and no duplicate
  ids. It was shown to fail on a planted placeholder.
- The CSS element tiles are replaced by `<img class="element-tile">` of the two SVGs, 84 × 84, same place. The
  "Mg is magnesium…" and "Hg is mercury…" lines stay.

## C. Words

Straplines are now "Growth. Measured. Know which businesses are ready to grow." and "Health. Gauged. Understand any
company at a glance." FC Score and Net Spend say "Coming soon to the App Store". Horologist and AVDB are unchanged,
and badges with no link stay unlinked.

## D. avdb.co.uk on the Websites tab

Description: "The Aston Villa Database: every player, every match and every appearance since 1874."
Six shots by `tools/shots-avdb.mjs` (1440 × 900 at scale 2, saved 1600 × 1000 WebP, 52–155 KB each). Ad hosts are
blocked and ad slots hidden, and the script fails if any ad slot is still visible. No cookie notice appeared, but the
script presses one if it does. The site's own "AVDB is now on the App Store" bar is left in.

| # | Caption | Page |
|---|---|---|
| 1 | The home page | `/` |
| 2 | A match: Ipswich Town 2–2 Villa | `/aston-villa/matches/first-team/2026-27-villa-2-2-ipswich-town-a` (28 Nov 2026, away, so the page puts Ipswich first) |
| 3 | A player: Gary Shaw | `/aston-villa/first-team/player/gary-shaw` (the same player as the app card) |
| 4 | On this day | `/aston-villa/on-this-day/<today>` (30 November) |
| 5 | A season: 2025-26 | `/aston-villa/seasons/season-iq/first-team#2025-26` |
| 6 | Fixture IQ: the next fixture | read from the home page's next-fixture link: Villa v Everton, `/fixture-iq/everton/home` |

Changes from the brief, and why:
- **Browser:** Playwright's own Chromium download stalled twice: once in the download, once half-extracted with no
  CPU use. Both were stopped and their files removed. Both scripts therefore use the iMac's **Google Chrome through
  Playwright** (`channel: 'chrome'`), headless, with a new, empty profile each run. That is a fresh profile, never
  the signed-in one. `--bundled` switches to Playwright's Chromium if a later install works.
- **Season page:** a season has no page of its own. Season IQ opens one from the address, so shot 5 is 2025-26
  (the last complete season) opened there.

**Found on avdb.co.uk (not fixed here; it's another repo):** the home page's "Season page →" link
(`home.html` line 650 sets it to `/aston-villa/season/<season>`) answers **404** live. The natural target is
`/aston-villa/seasons/season-iq/first-team#<season>`. This is for avdb-site's next pot.

## E. GrowthMg's screenshots

The two placeholder boxes are removed. A comment marks where demo-data shots go and says none may come from live
council records. `grep -n "Placeholder" *.html */*.html` finds nothing, and `tools/check.sh` enforces it.

## Checks

- `tools/check.sh`: all passed (no placeholders, brand images match sources, no duplicate ids).
- `tools/shots-site.mjs` against the **live** site: the served stylesheet is the SITE1 one, every card's images
  load, and none of the three tabs scrolls sideways at 390 px.
- Shots in `docs/briefs/SITE1_shots/` (from the live site): `card-<id>.webp` for each of the eight cards,
  `tab-apps/websites/tools.webp`, `tools-dark.webp` (the option not chosen), `tab-tools-390.webp` (phone).
  In the full-page tab shots the header is unstuck for the photo only.

## Open

- Jimmy: light or dark Tools cards (light built; compare `tab-tools.webp` with `tools-dark.webp`).
- avdb-site: the 404 "Season page" link above.
- Shot 6 follows the fixture list, so re-run `tools/shots-avdb.mjs --only=6` when the next fixture changes
  (the caption doesn't name the opponent, so only the image changes).
