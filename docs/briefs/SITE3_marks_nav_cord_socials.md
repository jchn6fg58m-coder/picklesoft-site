# SITE3 — the marks as a second nav, Cord, and social links (run after Brand Studio's BR20)

Written by the claude.ai chat that keeps Brand Studio, 8 Dec 2026 22:45, which now also keeps this site up to date
(Jimmy, 22:34: "ultimately i want this to be our HQ from which everything else runs so it makes sense to hold it in a
central place"). One pot. Findings first only where the code disagrees with this.

**Do not start until BR20 is done** (Jimmy, 22:37: "yes i think we need to wait, br20 won't be too long"): it makes
AVDB's "av" tile in `avdb-site/public/brand/` and Net Spend's new tile ground `#1D3A52`. Check the files exist and
`brand-collateral/_make/check.py` passes. The board: `~/Developer/now.sh start PickleSoft-site "Code session, SITE3"
"Marks nav, Cord, socials" also brand-collateral` before writing, `done` after pushing. If brand-collateral is busy,
stop and say so.

## Decided (Jimmy, 8 Dec 2026)

- "the use of your logos as an additional nav would add some real depth to the site."
- "we have the new social links etc which we should be mirroring plus new items like Cord."
- Wait for the "av" tile. Chat's defaults, taken unless Jimmy says otherwise: a brand's social links show only once
  its profile is dressed (picture and bio), switched per brand in the list below; FC Score and Net Spend stay "Coming
  soon to the App Store" until their v1.1 is live (Jimmy, 17:42: "unpromoted and don't have their v1.1").

## 1. The marks as a second nav

A row under the header, on every page that has the header: the brands' own marks, each a link to its card
(`/#fc-score` and so on), like a small periodic table of PickleSoft.
- Order: Fc (FC Score), Ns (Net Spend), av (AVDB), Cd (Cord), Mg (GrowthMg), Hg (BusinessHg), then Bigger Than You's
  and Horologist's app icons. The files come from each brand folder through `tools/brand-images.py` (add what's
  missing, `--check` covers them); never redrawn, never typed.
- Each mark about 44 px on desktop, a real link with the brand's name as its accessible name and a visible name on
  hover and focus; the current section's mark marked as current. At 390 px the row scrolls sideways inside itself (the
  page never does); the phone-width check passes.
- The existing quick links stay unless they now repeat the row exactly; if they do, say so in the report and keep one.

## 2. Cord

A card for Cord, with the others: the Cd tile, "Cord" in Inter as the tile family, the line "Everything links", status
"In development" (no store badge yet; App Store name "Cord: Your Universe" is held but not live, so not shown), card
colours from `cord/brand/brand.json` (cadmium yellow `#FFD23F` with navy ink, or Cord's night sky `#0B0E1C` with the
yellow tile: build the one that passes AA with the other cards, photograph both for Jimmy). One or two plain
sentences of what it is, from `cord/STATUS.md` or its README: only what the code and docs there say; if they don't
give a public description, leave the sentence out and ask. Never the metal: the symbol and the name only.
Read-only in `cord`: don't write there (a Cord session may be running; the board says).

## 3. Social links, from one list

- **The list:** `brand-collateral/socials.json`, new, one entry per brand: for each platform its handle, its address
  and `"show": true|false`. This file is the one place handles are written; `cord/brand/brand.json`'s socials must
  agree with it (a check in `_make/check.py`). Handles as claimed on 8 Dec:
  - PickleSoft: X picklesoftapps, Bluesky picklesoftapps.bsky.social, Instagram picklesoft
  - FC Score: X fcscoreapp, Bluesky fcscore.bsky.social, Instagram fcscoreapp
  - Net Spend: X netspendapp, Bluesky netspendapp.bsky.social, Instagram net.spendapp
  - Bigger Than You: X biggerthanyouhq, Bluesky biggerthanyouapp.bsky.social, Instagram biggerthanyouapp
  - Horologist: X horologistgame, Bluesky horologistgame.bsky.social, Instagram horologistgame
  - Cord: X everythinglinks, Bluesky everythinglinks.bsky.social, Instagram everything.links
  - AVDB: X avdb_co_uk, Bluesky avfchistory.bsky.social, Instagram avdb_history, Facebook facebook.com/avdb.co.uk
  - TFT: Bluesky two-footedtackle.bsky.social
  `show` starts true for AVDB and TFT (established accounts) and false for the rest, until Jimmy says a profile is
  dressed. TikTok and LinkedIn are not listed yet.
- **On the site:** each card shows its brand's links where `show` is true (small platform icons, drawn as simple
  inline SVG glyphs, each a real link with "FC Score on Bluesky" as its name, `rel="me noopener"`); PickleSoft's own in
  the footer. `tools/check.sh` fails if a link on the page isn't in the list or a shown one is missing.
- Open every shown link once (HTTP 200, the right profile) before pushing.

## Acceptance

Screenshots (desktop and 390 px) of the row, the Cord card (both colourings) and a card with social links, in
`docs/briefs/SITE3_shots/`; `tools/check.sh` clean; live check after GitHub Pages' cache (about 10 minutes) with a
cache-busting fetch; STATUS.md updated; report `docs/briefs/SITE3_report.md`. Screenshot scripts go through
heavy-lock.sh. Don't end your turn between steps.
