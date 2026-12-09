#!/usr/bin/env python3
"""SITE3: every social link on the site against brand-collateral/socials.json, the one list. A FAIL for a link that isn't
in the list, isn't shown there, or has another address, name or rel; and for a shown account missing from its brand's
card (the home page) or, for PickleSoft, from a page's footer. A brand with no card on the site is named, not failed.
    python3 tools/socials-check.py   (tools/check.sh runs it)"""
import json, re, sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
LIST = json.loads((SITE.parent / "brand-collateral/socials.json").read_text())["brands"]
CARD = {"fc-score": "fc-score", "net-spend": "net-spend", "avdb": "avdb", "bty": "bigger-than-you", "horologist": "horologist", "cord": "cord", "tft": "tft"}
PLATFORM = {"x": "X", "bluesky": "Bluesky", "instagram": "Instagram", "facebook": "Facebook"}
LINK = re.compile(r'<a href="([^"]*)" rel="([^"]*)" data-social="([^":]+):([^"]+)" aria-label="([^"]*)">')
bad, notes = [], []
pages = [f for f in sorted(SITE.rglob("*.html")) if not str(f.relative_to(SITE)).startswith(("node_modules", "docs/"))]
for f in pages:
    s, rel = f.read_text(), str(f.relative_to(SITE))
    if s.count("data-social=") != len(LINK.findall(s)):
        bad.append(f"{rel}: a social link not in the list's form (href, rel, data-social, aria-label)")
    for href, r, slug, p, label in LINK.findall(s):
        a = LIST.get(slug, {}).get("accounts", {}).get(p)
        if not a: bad.append(f"{rel}: {slug} {p} isn't in socials.json")
        elif not a["show"]: bad.append(f"{rel}: {slug} {p} is shown, but socials.json says show: false")
        elif href != a["url"]: bad.append(f"{rel}: {slug} {p} goes to {href}, socials.json says {a['url']}")
        elif r != "me noopener" or label != f"{LIST[slug]['name']} on {PLATFORM[p]}": bad.append(f"{rel}: {slug} {p}: rel or name not as agreed")
    if "<footer>" in s:
        foot = s[s.index("<footer>"):]
        for p, a in LIST["picklesoft"]["accounts"].items():
            if a["show"] and f'data-social="picklesoft:{p}"' not in foot: bad.append(f"{rel}: PickleSoft {p} is shown in the list, not in the footer")
home = (SITE / "index.html").read_text()
for slug, b in LIST.items():
    shown = [p for p, a in b["accounts"].items() if a["show"]]
    if slug == "picklesoft" or not shown: continue
    if slug not in CARD: notes.append(f"{b['name']}: {', '.join(shown)} shown in the list, but the site has no {b['name']} card"); continue
    m = re.search(rf'<section class="wrap" id="{CARD[slug]}".*?</section>', home, re.S)
    for p in shown:
        if not m or f'data-social="{slug}:{p}"' not in m.group(0): bad.append(f"index.html: {b['name']} {p} is shown in the list, missing from its card")
for n in notes: print("note ", n)
for b in bad: print("FAIL:", b)
print("ok    every social link is in brand-collateral/socials.json, and every shown one is on its card" if not bad else "FAIL: social links differ from brand-collateral/socials.json")
sys.exit(1 if bad else 0)
