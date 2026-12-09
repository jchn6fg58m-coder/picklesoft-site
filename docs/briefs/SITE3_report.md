# SITE3 report: the marks as a second nav, Cord, social links

Code session, 9 Dec 2026, 02:50–03:20 UTC. Brief `SITE3_marks_nav_cord_socials.md` (sha256 16b3e65e…). Run after BR20
(the av tile `avdb-site/public/brand/avdb-tile-1024.png` and Net Spend's `#1D3A52` ground exist; `_make/check.py`
passes). Board: PickleSoft-site and brand-collateral marked for this session.

## Built

**1. The marks row.** Under the header on every page that has one (16 pages): Fc, Ns, av, Cd, Mg, Hg, then Bigger Than
You's and Horologist's app icons, each a link to its card (`/#fc-score` … `/#cord`), 44 px, alt empty with the brand's
name as the link's text (shown on hover and focus, so always its accessible name). The current one is ringed in pickle
green: on a brand's own pages (`/fc-score/privacy/` marks Fc), and on the home page the card the address is in
(`/#avdb` marks av). At 390 px the row scrolls inside itself; no page scrolls sideways (`tools/shots-site3.mjs`, all 16
pages at 1280 and 390). The row is written by `tools/site3.py`, never by hand; the files come through
`tools/brand-images.py` (AVDB's copy now the av tile; Cord's Cd tile added; `--check` covers both).
- The quick links stay: they don't repeat the row (five with a line each and a call to action; AVDB's goes to the App
  Store; no Cord, Mg or Hg).

**2. Cord.** A card with the apps: the Cd tile, "Cord" and "Everything links" in Inter as the tile family, "Also from
PickleSoft · iPhone and Mac" (cord/STATUS.md: "iOS and macOS"), status "In development", no badge, no metal name.
Built on Cord's night sky `#0B0E1C` with the yellow tile; the yellow colouring is photographed beside it. Both pass AA:

| | night sky (built) | cadmium yellow |
|---|---|---|
| name and line | cotton on night 16.7 | navy on yellow 9.9 |
| eyebrow | yellow on night 13.3 | `#6B5400` on yellow 5.0 |
| status | night ink on yellow 13.8 | yellow on navy 9.9 |

**3. Social links.** `brand-collateral/socials.json` (06b0a0e) holds every handle in the brief, `show` true for AVDB and
TFT only; `_make/check.py` checks its form and Cord's `brand.json` against it (fails on a wrong handle: tried). AVDB's
card shows X, Bluesky, Instagram and Facebook as simple inline SVG glyphs in the card's accent, each "AVDB on X" and
so on, `rel="me noopener"`. `tools/socials-check.py`, run by `tools/check.sh`, fails on a link not in the list, an
address that differs, or a shown one missing (both tried). PickleSoft's own go in the footer once shown (none now).

Links opened: X `avdb_co_uk` 200, "AVDB (@avdb_co_uk)"; Bluesky `avfchistory` 200, "AVDB"; TFT's Bluesky 200,
"Two-footed Tackle"; Instagram `avdb_history` 200 (Instagram shows only its sign-in page to a script). Facebook
refuses scripts (400), and a second try was blocked in this session, so `facebook.com/avdb.co.uk` was checked against
Brand Studio's AVDB record instead: the same address saved as the Page's handle, Page ID 1531239480066956, which posts
there nightly. **Jimmy: open it once in Chrome.**

Also: Net Spend's card takes the new ground `#1D3A52` with the tint `#CFE3EA` (BR20), and its copy of the Ns tile is
remade.

## Findings

- **TFT has no card on the site**, so its Bluesky link (`show` true) has nowhere to go. `socials-check.py` names it
  and doesn't fail. A TFT card, or TFT's link in the footer? Jimmy to say.
- **Cord's description:** cord's STATUS and README give no public sentence of what it is, so the card has none. Ask.
- **Cord's `brand.json` lists TikTok, Facebook and LinkedIn** (everythinglinks); the brief says those aren't listed yet,
  so `socials.json` leaves them out and `check.py` warns (3 WARN).
- **The site's image check was already failing before this pot:** Horologist dropped Cinzel in its Pot 197b, so
  `brand-images.py` couldn't read it. It now reads a dropped source from git at the last commit that held it
  (`RETIRED`, Horologist@7eb5204e), and the site's Cinzel copy is unchanged byte for byte. Whether Horologist's card
  moves to Inter is Jimmy's call.

## Shots (`docs/briefs/SITE3_shots/`)

`row-1280.png`, `row-1280-hover-cord.png`, `row-1280-fc-score-privacy-current.png`, `row-390.png`,
`row-390-scrolled.png`, `home-390-top.png`, `cord-night-{1280,390}.png`, `cord-yellow-{1280,390}.png`,
`avdb-card-socials-{1280,390}.png`. Made by `tools/shots-site3.mjs` through heavy-lock.sh.

## Live (aa2fe70, pushed 03:05 UTC)

Checked at 03:13 with a cache-busting fetch: 8 marks on `/`, `/licensing/` and `/fc-score/privacy/`; the Cord card and
AVDB's links on the home page; `avdb-mark.webp`, `ns-mark.webp`, `cord-mark.webp` and `styles.css` byte for byte the
repo's (sha256 904f8f73…, af29a97c…, bf25e661…, 5767fbfb…).
