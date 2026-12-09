# SITE4 report: Jimmy's answers of 9 Dec (TFT's card, Horologist as the app, Cord as built)

Code session, 9 Dec 2026, run with Brand Studio's BR22 (`brand-studio/docs/briefs/BR22_answers_9dec_report.md`).
Board: brand-studio, with PickleSoft-site, cord and brand-collateral marked.

## Built

- **TFT: a small card on the Websites tab** (after avdb.co.uk): the TFT logo, "Substack", "Two-Footed Tackle",
  "Football finance, by the books", "Read on Substack" (https://twofootedtackle.substack.com/, opened: 200, "Two-Footed
  Tackle | Substack") and TFT's Bluesky link. Every word and the address come from `brand-collateral/tft/brand.json`
  (6f557d3; `_make/check.py` fails if the address differs from tft-app's `SUBSTACK_URL`); `tools/site3.py` writes the
  card, `socials-check.py` now checks TFT's links on it. Paper `#F1F0EC` and TFT red `#B0403A` (5.06:1). The logo copy
  is `images/tft-mark.webp`, checked by `brand-images.py`. TFT isn't in the marks row (not asked).
- **Horologist's card follows the app** (its Pot 197b): the title in Cormorant Garamond Bold, the labels (eyebrow and
  status) in Inter SemiBold capitals, the tagline Cormorant Garamond Medium as before. Both new faces are made from
  Horologist's own font files. Cinzel is gone: its WOFF2, its licence, and `brand-images.py`'s read-from-git (`RETIRED`).
- **Cord stays on its night sky**: the yellow variant's CSS (`.cord-day`) and its shot are removed. No description (left
  off until Jimmy gives one). No new profiles dressed: `show` unchanged in socials.json.

## Checks

`tools/check.sh`: all passed. `tools/shots-site4.mjs` (new; through heavy-lock.sh): both cards shown at 1280 and 390,
no sideways scroll, pictures and both Horologist faces loaded. `tools/shots-site3.mjs`: all 16 pages at 1280 and 390,
no sideways scroll, 8 marks.

## Shots (`docs/briefs/SITE4_shots/`)

`tft-1280.png`, `tft-390.png`, `horologist-1280.png`, `horologist-390.png` (the sticky header unstuck for the shot only).
