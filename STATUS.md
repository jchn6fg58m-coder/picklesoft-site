# Where things stand

First draft written from the code and git history on 17 Nov 2026. Jimmy to correct anything wrong.
Update this file at the end of every pot: where things stand, the next step, open decisions. Newest first.
Rules for every repo: `~/Developer/CLAUDE.md`.

## 30 Nov 2026

**SITE1, brand alignment (commit 033959c, live):** every card takes its brand's palette (deep shade and ink derived
in CSS; AA ratios in `docs/briefs/SITE1_report.md`). Horologist has its own green and gold card; GrowthMg and
BusinessHg are light cards (wheat and pink) with their element tiles as images. The straplines are "Growth. Measured." and
"Health. Gauged.", and FC Score and Net Spend say "Coming soon to the App Store". The Websites tab has avdb.co.uk's description and
six screenshots. No placeholders remain.
**Before every push, run `~/Developer/PickleSoft-site/tools/check.sh`:** it checks for placeholders,
`tools/brand-images.py --check` (icons and tiles against their sources) and duplicate ids. Remake the images with
`/tmp/bs-venv/bin/python tools/brand-images.py`; remake the screenshots with `tools/shots-avdb.mjs` and `tools/shots-site.mjs`
(Playwright, using the iMac's Chrome headless with a fresh profile; through heavy-lock.sh).
- [ ] Jimmy: light (built) or dark Tools cards. Compare `docs/briefs/SITE1_shots/tab-tools.webp` with `tools-dark.webp`.
- [ ] avdb-site: the home page's "Season page →" link goes to `/aston-villa/season/<season>`, which is a 404 live.
- [ ] GrowthMg screenshots once there is demo data (never live council records).

**Bigger Than You:** its status and quick-link tile say "Coming soon" again in place of "November 2026", still
waiting on Apple (Jimmy, 30 Nov). Its App Store badge slot is unchanged.

## 25 Nov 2026

**Tools tab:** the Growth IQ placeholder card is replaced by two filled cards, **GrowthMg** ("Measured Growth", for
councils and public bodies, In development) and **BusinessHg** ("The Health Gauge", for SMEs, In planning), each with
its element as a periodic-table tile (Mg 12, Hg 80). GrowthMg keeps the two screenshot placeholders. New CSS appended
only (`.app-hg`, `.element`, the green card's status pill). The names: claude.ai doc "GrowthMg and BusinessHg — the
names and their story".

## 17 Nov 2026

**What it is:** picklesoft.co.uk, the studio site. Static HTML, no build step, no analytics or cookies. GitHub Pages
serves `main` (custom domain from `CNAME`). Repo under jchn6fg58m-coder. Holds every app's privacy, terms and support
pages, which the App Store listings link to, plus `app-ads.txt` for AdMob.

**Where it stands:** last change 15 Nov (AVDB in the menu). App Store badges for FC Score, Net Spend and Bigger Than
You; Horologist "Coming soon"; licensing and sponsorship pages.

**Next / open:**
- [ ] The MacBook holds 3 uncommitted changes to this site, and six `picklesoft-*.patch` files. Check them before the
  MacBook's Developer folder is retired.
- [ ] PROPOSALS.md items 4–7 (page margin, current-page style, sharper 512 px icon, sitemap and robots.txt) await
  Jimmy's say-so.
