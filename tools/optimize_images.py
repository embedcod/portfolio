#!/usr/bin/env python3
"""
Optional helper: shrink photos before adding them to the portfolio.

Phone photos and KiCad renders are often 3–25 MB each. On the web that makes
pages slow, especially on mobile data. This script converts images to WebP,
caps the longest side at 1600 px, and gives the files clean, web-safe names.

Usage (from the repository root):

    pip install pillow
    python tools/optimize_images.py  path/to/raw/photos  assets/img/projects/my-new-project

Every .jpg / .jpeg / .png in the first folder is converted and written into
the second folder. Names are lower-cased and spaces become dashes, so
"OpenHap Front.png" becomes "openhap-front.webp". Originals are not touched.
"""
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Pillow is missing. Install it with:  pip install pillow")

MAX_SIDE = 1600
QUALITY = 80
EXTS = {".jpg", ".jpeg", ".png"}


def clean_name(stem: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")
    return s or "image"


def convert(src: Path, dst_dir: Path, max_side: int = MAX_SIDE, name: str | None = None) -> Path:
    dst_dir.mkdir(parents=True, exist_ok=True)
    im = Image.open(src)
    im = ImageOps.exif_transpose(im)  # respect phone rotation
    if im.mode in ("P", "LA"):
        im = im.convert("RGBA")
    if im.mode == "RGBA":
        # Flatten transparent renders onto white so they look right on the page
        bg = Image.new("RGB", im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    elif im.mode != "RGB":
        im = im.convert("RGB")
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    out = dst_dir / f"{name or clean_name(src.stem)}.webp"
    im.save(out, "WEBP", quality=QUALITY, method=6)
    return out


def main() -> None:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src_dir, dst_dir = Path(sys.argv[1]), Path(sys.argv[2])
    files = sorted(p for p in src_dir.iterdir() if p.suffix.lower() in EXTS)
    if not files:
        sys.exit(f"No .jpg or .png files found in {src_dir}")
    for f in files:
        out = convert(f, dst_dir)
        print(f"{f.name:45s} {f.stat().st_size // 1024:>7} KB  ->  {out.name:35s} {out.stat().st_size // 1024:>5} KB")


if __name__ == "__main__":
    main()
