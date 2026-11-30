# SITE2 — each brand's own logo and lettering on picklesoft.co.uk

Run after SITE1 (live, 033959c / dfe3b9c). Read `~/Developer/CLAUDE.md`, this repo's CLAUDE.md, STATUS.md and
`docs/briefs/SITE1_report.md`. One pot: built, `tools/check.sh` clean, checked live, committed, pushed.

## Why (Jimmy, 30 Nov 2026)

"we haven't got the new net spend logo in there nor the fonts by brand".

SITE1 copied each app's App Store icon. Only AVDB is live, and the brand marks were redrawn on 29 Nov, so the site
should show each brand's **current mark** from its brand folder (the apps' icons follow at their next builds), and
each card's name in its brand's own lettering.

## A. Marks from the brand folders

Change `tools/brand-images.py` so each card's image comes from its brand folder (and `--check` still guards it):

| Card | Image | From |
|---|---|---|
| FC Score | the Fc tile | `tft-app/brand/fc-score-tile-1024.png` |
| Net Spend | the **Ns tile** | `netspend-app/brand/net-spend-tile-1024.png` |
| AVDB | the square mark | `avdb-site/public/brand/avdb-mark-square-1024.png` |
| Bigger Than You | the app icon (the mouth on its ground; unchanged) | `bty-app/assets/icon.png` |
| Horologist | the app icon (unchanged) | `Horologist/Brand/AppIcon/AppIcon-light-1024pt@1x-1024px.png` |
| GrowthMg, BusinessHg | their tiles (as SITE1) | `brand-collateral/growthmg/`, `/businesshg/` |

Same size and corner radius as now. Update the quick-link tiles at the top of the Apps tab the same way.

## B. Each brand's lettering for its name

The card's **name** (the `h3`) and its **tagline** line take the brand's lettering; everything else (eyebrow, lists,
small print) stays in the site's Figtree and DM Mono, for reading. The studio's own headings stay Young Serif.

| Card | Name | Tagline | Source of the font files |
|---|---|---|---|
| AVDB | Inter Black | Inter Medium | `avdb-site/public/brand/fonts/` |
| FC Score, Net Spend, GrowthMg, BusinessHg (the tile family) | Inter Medium | Inter Regular | `brand-collateral/_make/fonts/` (the tiles' Inter) |
| Bigger Than You | Oswald Bold, capitals as `BRAND.mark` ("BIGGER THAN YOU") | JetBrains Mono | `brand-collateral/_make/fonts/` |
| Horologist | Cinzel SemiBold, capitals (as the nameplate) | Cormorant Garamond | `Horologist/Horologist/Resources/Fonts/` |

- `tools/brand-images.py` also copies these fonts into `fonts/`, converted to WOFF2 (fontTools), subset to Latin, with
  each licence file beside them (all SIL OFL); `--check` covers them. Only the weights used.
- `@font-face` with `font-display: swap`; preload nothing extra; total added weight listed in the report.
- Contrast stays AA on every card; the 390 px check still passes; headings don't wrap badly at 390 px (screenshot).

## Done when

Live (check with a cache-busting query, as GitHub Pages caches ~10 minutes); `tools/check.sh` clean; screenshots of
every card at desktop and 390 px in `docs/briefs/SITE2_shots/`; report `docs/briefs/SITE2_report.md`; STATUS.md
updated; committed and pushed. Nothing posted, nothing paid.
