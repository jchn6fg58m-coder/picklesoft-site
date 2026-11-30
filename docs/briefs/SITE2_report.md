# SITE2 report: each brand's own mark and lettering on picklesoft.co.uk (30 Nov 2026)

Brief: `docs/briefs/SITE2_logos_and_fonts.md` (sha256 8db770f7…6d52d48a3e, checked before starting).
Commit `da6d992`, pushed; GitHub Pages built it. Checked live with cache-busting queries (`?cb=<time>`): the served
stylesheet has the brand `@font-face` rules, the page uses the three new marks (card and quick link each), and the
fonts and marks served are byte for byte the local files; the old `ns-icon.webp` now answers 404. `tools/check.sh`
clean. Nothing posted, nothing paid. Every section of the brief is built; nothing is left as a follow-up.

## A. Marks from the brand folders

| Card (and its quick link) | Site file | From |
|---|---|---|
| FC Score | `images/fcs-mark.webp` | `tft-app/brand/fc-score-tile-1024.png` (the Fc tile) |
| Net Spend | `images/ns-mark.webp` | `netspend-app/brand/net-spend-tile-1024.png` (the **Ns tile**, replacing the receipt icon) |
| AVDB | `images/avdb-mark.webp` | `avdb-site/public/brand/avdb-mark-square-1024.png` |
| Bigger Than You | `images/bty-icon.webp` (unchanged) | `bty-app/assets/icon.png` |
| Horologist | `images/horologist-icon.webp` (unchanged) | Horologist's light 1024 App Store icon |
| GrowthMg, BusinessHg | tiles as SITE1 | `brand-collateral/growthmg/`, `/businesshg/` |

- The three changed marks have new file names (`-mark`), and the old `-icon` copies of the App Store icons are
  deleted, so nothing serves the old Net Spend receipt. Size and corner radius are unchanged (72 px / 16 px on the
  cards, 60 px / 14 px in the quick links).
- **One addition:** the AVDB square is half claret, so on AVDB's own claret card that half disappeared and the mark
  read as a lone sky triangle. On AVDB cards the mark now has a faint light ring (55% cotton, 1.5 px), so its square
  shows (`card-avdb.webp`). The quick link on plum didn't need one.

## B. Lettering

| Card | Name | Tagline | Font file(s) |
|---|---|---|---|
| AVDB (and the avdb.co.uk card) | Inter Black | Inter Medium, 19 px | `inter-900`, `inter-500` |
| FC Score, Net Spend, GrowthMg, BusinessHg | Inter Medium | Inter Regular, 19 px | `inter-500`, `inter-400` |
| Bigger Than You | Oswald Bold, capitals ("BIGGER THAN YOU", as `BRAND.mark`) | JetBrains Mono, 16 px | `oswald-700`, `jetbrains-mono-400` |
| Horologist | Cinzel SemiBold, capitals | Cormorant Garamond **Medium**, 23 px | `cinzel-600`, `cormorant-garamond-500` |

- **Cormorant's weight:** the brief names no weight. The Horologist app uses Cormorant only in bold, for page titles
  (`KitStyle.swift`). The tagline is a sentence to read, so it's Medium (500); bold would look heavy over a full
  line. It's one setting in `tools/brand-images.py` and `styles.css` if Jimmy wants bold.
- **Inter Medium appears once:** the tile family's copy (`brand-collateral/_make/fonts/Inter-Medium.otf`) serves
  both the tile family's names and AVDB's tagline. It's the same Inter release (4.001) as avdb-site's copy, so it
  saves 28 KB. Inter Black comes from avdb-site, and both Inter licence files are included.
- Cinzel and Cormorant are variable fonts, instanced at 600 and 500 (fontTools). Every font is subset to Google's
  Latin range (curly quotes and dashes included), WOFF2, `font-display: swap`, family names prefixed "Brand", and
  fallbacks set. Nothing extra is preloaded.
- `tools/brand-images.py` makes the marks and fonts and copies the six OFL licences into `fonts/brand/`. `--check`
  guards all of them: pixels for marks, bytes for fonts, with font timestamps kept so the bytes repeat. It now also
  needs `brotli==1.1.0` in the venv (the setup line is in the script).
- The eyebrows, lists and small print are still Figtree and DM Mono, and the studio's own headings are still Young Serif.

**Weight added: 142 KB** of WOFF2 in total (Inter 400 26.1, Inter 500 27.8, Inter 900 20.1, Oswald 700 12.2,
JetBrains Mono 20.0, Cinzel 600 15.1, Cormorant 500 22.0). All seven are used on the Apps tab, so a first visit
loads all of them. Net image change: AVDB's mark is 256 bytes; the Fc and Ns tiles are 11 and 16 KB.

**Contrast:** no colours changed, so SITE1's AA table still holds for each card. The newly lettered lines are the
name (cotton or navy, 8.82 to 16.07) and the tagline (8.16 to 15.02). Both are at least AA; see SITE1_report.md.

## Checks (live)

`tools/shots-site.mjs` against picklesoft.co.uk:
- **Fonts:** all 7 brand font faces **loaded**, none fell back. The script fails if any face doesn't load or the
  count isn't 7.
- **Sideways scroll:** none of the three tabs scrolls sideways at 390 px.
- **Names at 390 px:** every name fits on one line except Bigger Than You. Its name breaks cleanly as "BIGGER /
  THAN YOU" (see `card-bigger-than-you-390.webp`). Horologist's Cinzel is sized down slightly
  (`clamp(30px,5.4vw,54px)`) to keep "HOROLOGIST" on one line on a phone.

The script now reloads the page between shots. A change to the `#` alone kept the old page, so the dark-option
style from the comparison shot leaked into the next card in the first local run. That was caught before the push.

Shots in `docs/briefs/SITE2_shots/`: `card-<id>.webp` and `card-<id>-390.webp` for all eight cards, the three tabs
at desktop, the Tools tab at 390 px, and the dark Tools option.

## Open

- Jimmy: Cormorant Medium or Bold for Horologist's tagline (Medium built).
- From SITE1, still open: light or dark Tools cards; avdb.co.uk's "Season page" link (404).
- The apps' own icons follow the new marks at their next builds (for the apps' repos, not this one). When they do,
  nothing changes here: the site reads the brand folders.
