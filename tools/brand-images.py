#!/usr/bin/env python3
"""The site's copies of each brand's images, made from their sources (SITE1, 30 Nov 2026).

    python tools/brand-images.py           write every copy from its source
    python tools/brand-images.py --check   write nothing; fail if any copy differs from what it would write

Run --check before every push. It needs Pillow (the same venv as brand-collateral/_make/README.md):

    /usr/bin/python3 -m venv /tmp/bs-venv && /tmp/bs-venv/bin/pip install fonttools==4.60.1 pillow==11.3.0
    /tmp/bs-venv/bin/python ~/Developer/PickleSoft-site/tools/brand-images.py --check

App icons: 512 px lossless WebP from each app's App Store icon, so the check compares pixels, not encoder bytes.
Element tiles: the brand folder's SVG master, copied byte for byte.
"""
import io
import json
import sys
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parent.parent
DEV = SITE.parent
SIZE = 512


def expo_icon(repo):
    """The icon file an Expo app's app.json names (what the App Store build uses)."""
    cfg = json.loads((DEV / repo / "app.json").read_text())
    return DEV / repo / cfg["expo"]["icon"]


ICONS = {
    "avdb-icon.webp": lambda: expo_icon("avdb-app"),
    "fcs-icon.webp": lambda: expo_icon("tft-app"),
    "ns-icon.webp": lambda: expo_icon("netspend-app"),
    "bty-icon.webp": lambda: expo_icon("bty-app"),
    "horologist-icon.webp": lambda: DEV / "Horologist/Brand/AppIcon/AppIcon-light-1024pt@1x-1024px.png",
}
TILES = {
    "growthmg-tile.svg": DEV / "brand-collateral/growthmg/growthmg-tile.svg",
    "businesshg-tile.svg": DEV / "brand-collateral/businesshg/businesshg-tile.svg",
}


def icon_pixels(src):
    im = Image.open(src).convert("RGBA")
    if im.size != (SIZE, SIZE):
        im = im.resize((SIZE, SIZE), Image.LANCZOS)
    # Drop alpha when nothing uses it (FC Score's and Net Spend's tiles keep theirs), so the copy stays small.
    if im.getchannel("A").getextrema() == (255, 255):
        im = im.convert("RGB")
    return im


def encode(im):
    buf = io.BytesIO()
    im.save(buf, "WEBP", lossless=True, exact=True, quality=100, method=6)
    return buf.getvalue()


def main(check):
    bad = []
    for name, find in ICONS.items():
        src, out = find(), SITE / "images" / name
        want = icon_pixels(src)
        if check:
            if not out.exists():
                bad.append(f"{name}: missing (source {src.relative_to(DEV)})")
                continue
            have = Image.open(out)
            if have.size != want.size or have.mode != want.mode or have.tobytes() != want.tobytes():
                bad.append(f"{name}: differs from {src.relative_to(DEV)}")
            else:
                print(f"ok    {name}  <- {src.relative_to(DEV)}")
        else:
            out.write_bytes(encode(want))
            print(f"wrote {name}  <- {src.relative_to(DEV)}  ({out.stat().st_size:,} bytes)")
    for name, src in TILES.items():
        out = SITE / "images" / name
        data = src.read_bytes()
        if check:
            if not out.exists() or out.read_bytes() != data:
                bad.append(f"{name}: differs from {src.relative_to(DEV)}")
            else:
                print(f"ok    {name}  <- {src.relative_to(DEV)}")
        else:
            out.write_bytes(data)
            print(f"wrote {name}  <- {src.relative_to(DEV)}")
    if bad:
        print("\nFAIL: run tools/brand-images.py (without --check) and commit the copies.\n  " + "\n  ".join(bad))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv[1:]))
