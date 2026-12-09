#!/usr/bin/env python3
"""SITE3 (Jimmy, 8 Dec 2026): the marks row under the header on every page that has one, and each card's social links
from brand-collateral/socials.json (the one place a handle is written). Writes the HTML in place; run again after the
list changes, then tools/check.sh (which fails if a link on a page isn't in the list, or a shown one is missing).
    python3 tools/site3.py"""
import html, json, re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
DEV = SITE.parent
SOCIALS = json.loads((DEV / "brand-collateral/socials.json").read_text())["brands"]

# the row's order (the brief): Fc, Ns, av, Cd, Mg, Hg, then Bigger Than You's and Horologist's app icons
MARKS = [("fc-score", "FC Score", "/images/fcs-mark.webp"), ("net-spend", "Net Spend", "/images/ns-mark.webp"),
         ("avdb", "AVDB", "/images/avdb-mark.webp"), ("cord", "Cord", "/images/cord-mark.webp"),
         ("growthmg", "GrowthMg", "/images/growthmg-tile.svg"), ("businesshg", "BusinessHg", "/images/businesshg-tile.svg"),
         ("bigger-than-you", "Bigger Than You", "/images/bty-icon.webp"), ("horologist", "Horologist", "/images/horologist-icon.webp")]
# which card a brand's links go on: its section's id on the home page (TFT has no card: its links aren't shown)
CARD = {"fc-score": "fc-score", "net-spend": "net-spend", "avdb": "avdb", "bty": "bigger-than-you", "horologist": "horologist", "cord": "cord"}
PLATFORM = {"x": "X", "bluesky": "Bluesky", "instagram": "Instagram", "facebook": "Facebook"}
# simple glyphs, drawn in the text's colour (no platform's artwork)
GLYPH = {
    "x": '<path d="M5 5l14 14M19 5L5 19"/>',
    "bluesky": '<path d="M12 11c-2-4-5-6-7-6-1.5 0-2 1-2 2.5S4 13 7 13c-2 1-3 3-1 5s4 0 6-4c2 4 4 6 6 4s1-4-1-5c3 0 4-4 4-5.5S20.5 5 19 5c-2 0-5 2-7 6z"/>',
    "instagram": '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.6"/><circle cx="17" cy="7" r=".6"/>',
    "facebook": '<path d="M14.5 20v-7h2.5l.5-3h-3V8.3c0-.9.3-1.5 1.6-1.5H17.6V4.2c-.3 0-1.2-.2-2.3-.2-2.3 0-3.8 1.4-3.8 3.9V10H9v3h2.5v7"/>',
}


def current_of(rel):
    first = rel.split("/")[0]
    return first if first in {m[0] for m in MARKS} else None


def row(current):
    items = []
    for slug, name, src in MARKS:
        cur = ' aria-current="true"' if slug == current else ""
        items.append(f'<a class="mk" href="/#{slug}" data-mark="{slug}"{cur}><img src="{src}" width="44" height="44" alt=""><span class="mk-name">{html.escape(name)}</span></a>')
    return ('<nav class="marks" aria-label="Our brands"><div class="wrap marks-row">\n  ' + "\n  ".join(items) + "\n</div></nav>")


def links(slug):
    b = SOCIALS[slug]
    out = []
    for p, a in b["accounts"].items():
        if not a["show"]:
            continue
        out.append(f'<a href="{html.escape(a["url"])}" rel="me noopener" data-social="{slug}:{p}" aria-label="{html.escape(b["name"])} on {PLATFORM[p]}">'
                   f'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{GLYPH[p]}</svg></a>')
    return f'<p class="socials">{"".join(out)}</p>' if out else ""


ROW_RE = re.compile(r'\n<nav class="marks" aria-label="Our brands">.*?</nav>', re.S)
SOC_RE = re.compile(r'\n *<p class="socials">.*?</p>', re.S)

for f in sorted(SITE.rglob("*.html")):
    rel = str(f.relative_to(SITE))
    if rel.startswith(("node_modules", "docs/")):
        continue
    s = f.read_text()
    if "</header>" not in s:
        continue
    s = ROW_RE.sub("", s)
    s = s.replace("</header>", "</header>\n" + row(current_of(rel)), 1)
    s = SOC_RE.sub("", s)
    if rel == "index.html":
        for slug, card in CARD.items():
            ln = links(slug)
            if not ln:
                continue
            # after the card's store line (or its status, where it has no store line)
            m = re.search(rf'<section class="wrap" id="{card}".*?</section>', s, re.S)
            sec = m.group(0)
            anchor = re.search(r'(\n( *)<p class="store">.*?</p>)', sec) or re.search(r'(\n( *)<span class="status">.*?</span>)', sec)
            new = sec.replace(anchor.group(1), anchor.group(1) + f"\n{anchor.group(2)}{ln}", 1)
            s = s.replace(sec, new, 1)
    ps = links("picklesoft")
    if ps:
        s = s.replace('<div class="wrap foot">', '<div class="wrap foot">\n    ' + ps, 1)
    f.write_text(s)
    print("wrote", rel)
