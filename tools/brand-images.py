#!/usr/bin/env python3
"""The site's copies of each brand's marks and lettering, made from their sources (SITE1 and SITE2, 30 Nov 2026).

    python tools/brand-images.py           write every copy from its source
    python tools/brand-images.py --check   write nothing; fail if any copy differs from what it would write

Run --check before every push (tools/check.sh does). It needs Pillow, fontTools and brotli, pinned so the output is
the same every time (the venv brand-collateral/_make/README.md uses, plus brotli for WOFF2):

    /usr/bin/python3 -m venv /tmp/bs-venv && /tmp/bs-venv/bin/pip install fonttools==4.60.1 pillow==11.3.0 brotli==1.1.0
    /tmp/bs-venv/bin/python ~/Developer/PickleSoft-site/tools/brand-images.py --check

Marks: 512 px lossless WebP from each brand folder's current mark (SITE2), or the app icon where the brand's mark is
the icon; the check compares pixels, not encoder bytes. Element tiles: the brand folder's SVG master, byte for byte.
Fonts: each brand's lettering for its card's name and tagline, instanced (variable fonts), subset to Latin and saved
as WOFF2 in fonts/brand/, with each licence beside them; the check compares bytes (timestamps are kept, not renewed).
"""
import io
import sys
from pathlib import Path

from PIL import Image

SITE = Path(__file__).resolve().parent.parent
DEV = SITE.parent
SIZE = 512

MARKS = {  # images/<name> <- source
    "fcs-mark.webp": DEV / "tft-app/brand/fc-score-tile-1024.png",
    "ns-mark.webp": DEV / "netspend-app/brand/net-spend-tile-1024.png",
    "avdb-mark.webp": DEV / "avdb-site/public/brand/avdb-tile-1024.png",   # the av tile (BR20, 9 Dec 2026)
    "cord-mark.webp": DEV / "cord/brand/cord-tile-1024.png",               # the Cd tile (BR21; SITE3)
    "bty-icon.webp": DEV / "bty-app/assets/icon.png",
    "horologist-icon.webp": DEV / "Horologist/Brand/AppIcon/AppIcon-light-1024pt@1x-1024px.png",
}
TILES = {
    "growthmg-tile.svg": DEV / "brand-collateral/growthmg/growthmg-tile.svg",
    "businesshg-tile.svg": DEV / "brand-collateral/businesshg/businesshg-tile.svg",
}
BC, AV, HO = DEV / "brand-collateral/_make/fonts", DEV / "avdb-site/public/brand/fonts", DEV / "Horologist/Horologist/Resources/Fonts"
# fonts/brand/<name> <- (source, variable-font axis values or None). Only the weights the cards use.
# Inter Medium comes once, from the tile family's copy (Inter 4.001, the same release as AVDB's), for both uses.
FONTS = {
    "inter-400.woff2": (BC / "Inter-Regular.otf", None),        # tile family's taglines
    "inter-500.woff2": (BC / "Inter-Medium.otf", None),         # tile family's names; AVDB's tagline
    "inter-900.woff2": (AV / "Inter-Black.ttf", None),          # AVDB's name
    "oswald-700.woff2": (BC / "Oswald-Bold.ttf", None),         # Bigger Than You's name
    "jetbrains-mono-400.woff2": (BC / "JetBrainsMono-Regular.ttf", None),  # Bigger Than You's tagline
    "cinzel-600.woff2": (HO / "Cinzel.ttf", {"wght": 600}),     # Horologist's name (the nameplate)
    "cormorant-garamond-500.woff2": (HO / "CormorantGaramond.ttf", {"wght": 500}),  # Horologist's tagline
}
LICENCES = {
    "Inter-OFL.txt": BC / "Inter-OFL.txt",
    "Inter-OFL-avdb.txt": AV / "OFL.txt",
    "Oswald-OFL.txt": BC / "Oswald-OFL.txt",
    "JetBrainsMono-OFL.txt": BC / "JetBrainsMono-OFL.txt",
    "Cinzel-OFL.txt": HO / "OFL-Cinzel.txt",
    "CormorantGaramond-OFL.txt": HO / "OFL-CormorantGaramond.txt",
}
# Sources a brand has since removed, read as they were at the last commit that held them (9 Dec 2026: Horologist's Pot
# 197b dropped Cinzel for Inter; the site's card keeps its Cinzel nameplate until Jimmy says otherwise).
RETIRED = {
    HO / "Cinzel.ttf": ("Horologist", "7eb5204e", "Horologist/Resources/Fonts/Cinzel.ttf"),
    HO / "OFL-Cinzel.txt": ("Horologist", "7eb5204e", "Horologist/Resources/Fonts/OFL-Cinzel.txt"),
}


def read(src):
    """A source's bytes: the file, or for a retired one, git's copy at the commit named in RETIRED."""
    if src in RETIRED:
        import subprocess
        repo, commit, path = RETIRED[src]
        return subprocess.run(["git", "-C", str(DEV / repo), "show", f"{commit}:{path}"], capture_output=True, check=True).stdout
    return src.read_bytes()


def named(src):
    return f"{src.relative_to(DEV)}" + (f" (as at {RETIRED[src][0]}@{RETIRED[src][1]})" if src in RETIRED else "")


# Google Fonts' "latin" range, plus the curly quotes and dashes the cards use (inside U+2000-206F).
LATIN = ("U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,"
         "U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD")


def mark_pixels(src):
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


def woff2(src, axes):
    from fontTools.ttLib import TTFont
    from fontTools.subset import Options, Subsetter, parse_unicodes
    from fontTools.varLib.instancer import instantiateVariableFont

    font = TTFont(io.BytesIO(read(src)), recalcTimestamp=False)
    if axes:
        font = instantiateVariableFont(font, axes)
    opts = Options()
    opts.flavor = "woff2"
    opts.layout_features = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum", "lnum", "case"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    sub = Subsetter(opts)
    sub.populate(unicodes=parse_unicodes(LATIN))
    sub.subset(font)
    font.flavor = "woff2"
    buf = io.BytesIO()
    font.save(buf, reorderTables=True)
    return buf.getvalue()


def main(check):
    bad = []

    def put(out, data, src, label):
        if check:
            if not out.exists() or out.read_bytes() != data:
                bad.append(f"{label}: differs from {named(src)}")
            else:
                print(f"ok    {label}  <- {named(src)}")
        else:
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(data)
            print(f"wrote {label}  <- {named(src)}  ({len(data):,} bytes)")

    for name, src in MARKS.items():
        out, want = SITE / "images" / name, mark_pixels(src)
        if check:
            have = Image.open(out) if out.exists() else None
            if not have or have.size != want.size or have.mode != want.mode or have.tobytes() != want.tobytes():
                bad.append(f"images/{name}: differs from {src.relative_to(DEV)}")
            else:
                print(f"ok    images/{name}  <- {src.relative_to(DEV)}")
        else:
            out.write_bytes(encode(want))
            print(f"wrote images/{name}  <- {src.relative_to(DEV)}  ({out.stat().st_size:,} bytes)")
    for name, src in TILES.items():
        put(SITE / "images" / name, src.read_bytes(), src, f"images/{name}")
    for name, (src, axes) in FONTS.items():
        put(SITE / "fonts/brand" / name, woff2(src, axes), src, f"fonts/brand/{name}")
    for name, src in LICENCES.items():
        put(SITE / "fonts/brand" / name, read(src), src, f"fonts/brand/{name}")
    if bad:
        print("\nFAIL: run tools/brand-images.py (without --check) and commit the copies.\n  " + "\n  ".join(bad))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main("--check" in sys.argv[1:]))
