#!/usr/bin/env python3
"""Convert 1128 new goods mockups + calendar PDFs into public/products webp.

Usage: python3 scripts/import-1128-goods.py
Requires: Pillow (WebP), and calendar/story PNGs already rasterized under /tmp/crustory_cal
         (or set CAL_DIR / STORY_PNG env).
"""

from __future__ import annotations

import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
GOODS = ROOT / "참고" / "디자인" / "1128신규" / "굿즈"
PUBLIC = ROOT / "public"
CAL_DIR = Path(os.environ.get("CAL_DIR", "/tmp/crustory_cal"))


def save_webp(image: Image.Image, relative: str, quality: int = 84) -> None:
    target = PUBLIC / relative
    target.parent.mkdir(parents=True, exist_ok=True)
    if image.mode == "RGBA":
        # Keep alpha for stickers; flatten otherwise to smaller RGB.
        if image.getchannel("A").getextrema() == (255, 255):
            image = image.convert("RGB")
    elif image.mode != "RGB":
        image = image.convert("RGB")
    image.save(target, "WEBP", quality=quality, method=6)
    print(f"{relative:52} {image.width}x{image.height}  {target.stat().st_size // 1024} KB")


def fit(image: Image.Image, max_w: int, max_h: int) -> Image.Image:
    scale = min(max_w / image.width, max_h / image.height, 1)
    if scale == 1:
        return image
    return image.resize(
        (round(image.width * scale), round(image.height * scale)), Image.LANCZOS
    )


def from_goods(filename: str) -> Image.Image:
    return Image.open(GOODS / filename).convert("RGB")


def main() -> None:
    # 16 non-calendar goods (exclude logo assets 7.48.13 / 7.48.34 and calendar screenshot)
    mapping = [
        ("스크린샷 2026-11-27 오후 7.47.15.png", "products/mug-peek.webp", 1000, 1000),
        ("스크린샷 2026-11-27 오후 7.47.22.png", "products/bottle-opener.webp", 900, 900),
        ("스크린샷 2026-11-27 오후 7.47.29.png", "products/apron-red.webp", 900, 1200),
        ("스크린샷 2026-11-27 오후 7.47.37.png", "products/sweat-navy-dolhareubang.webp", 1000, 1200),
        ("스크린샷 2026-11-27 오후 7.47.44.png", "products/cap-beige.webp", 1000, 1000),
        ("스크린샷 2026-11-27 오후 7.47.50.png", "products/cap-terracotta.webp", 1000, 1000),
        ("스크린샷 2026-11-27 오후 7.47.58.png", "products/tote-knot.webp", 900, 1200),
        ("스크린샷 2026-11-27 오후 7.48.05.png", "products/hoodie-gray-logo.webp", 1000, 1200),
        ("스크린샷 2026-11-27 오후 7.48.24.png", "products/pouch-zip.webp", 1000, 800),
        ("스크린샷 2026-11-27 오후 7.48.42.png", "products/business-card.webp", 1200, 700),
        ("스크린샷 2026-11-27 오후 7.48.48.png", "products/sticker-heart-red.webp", 900, 900),
        ("스크린샷 2026-11-27 오후 7.48.54.png", "products/sticker-heart-orange.webp", 900, 900),
        ("스크린샷 2026-11-27 오후 7.49.08.png", "products/shot-glass.webp", 800, 1000),
        ("스크린샷 2026-11-27 오후 7.49.14.png", "products/can-glass.webp", 800, 1100),
        ("스크린샷 2026-11-27 오후 7.49.26.png", "products/sweat-black-chest.webp", 1000, 1200),
        ("스크린샷 2026-11-27 오후 7.49.33.png", "products/hoodie-black-peek.webp", 1000, 1200),
    ]

    for src, dest, mw, mh in mapping:
        save_webp(fit(from_goods(src), mw, mh), dest)

    # Calendar #17 — two print designs from PDF
    jeju = Image.open(CAL_DIR / "calendar-jeju-1.png").convert("RGB")
    face = Image.open(CAL_DIR / "calendar-face-1.png").convert("RGB")
    save_webp(fit(jeju, 1200, 1700), "products/calendar-2027-jeju.webp", quality=82)
    save_webp(fit(face, 1200, 1700), "products/calendar-2027-face.webp", quality=82)

    # Runie story comic (not a product) → public/images/story
    story = Image.open(CAL_DIR / "runie-story-1.png").convert("RGB")
    save_webp(fit(story, 1400, 2000), "images/story/runie-story-comic.webp", quality=82)

    print("done")


if __name__ == "__main__":
    main()
