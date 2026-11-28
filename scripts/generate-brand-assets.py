#!/usr/bin/env python3
"""Regenerate logo / favicon / OG image / download pack from the official logo outlines.

Masters (vector outlines taken from "CRUSTORY Brand Identity Guidelines v2.0"):
  public/brand/wordmark.svg  CRUSTORY logo, one <path> per letter (p.3 Logo)
  public/brand/lockup.svg    logo + "• We bake stories •" tagline (p.11 Logo + Character Variation)

Colour pairs follow p.9 "Logo Color Usage": black logo on white / beige, white logo on black.
The standalone horseshoe "U" is the small-size symbol (envelope, note, mug in the guidelines);
below 64px its nail holes are dropped, as the guidelines allow when they cannot be reproduced.

Usage: python3 scripts/generate-brand-assets.py
Requires: Pillow
"""

from __future__ import annotations

import re
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "src" / "app"
BRAND = ROOT / "public" / "brand"
OUT = BRAND / "download"

BLACK = (0, 0, 0, 255)
WHITE = (255, 255, 255, 255)
BEIGE = (232, 215, 195, 255)  # #E8D7C3
TRANSPARENT = (0, 0, 0, 0)

SUPERSAMPLE = 4
CURVE_STEPS = 16
NAIL_HOLE_MIN_SIZE = 64  # px; smaller icons use the solid "U"

Point = tuple[float, float]
Subpath = list[Point]

PATH_TAG = re.compile(r"<path\b[^>]*>")
PATH_TOKEN = re.compile(r"[MLCZ]|-?\d+\.?\d*")


# ── SVG path parsing ─────────────────────────────────────────────────────────


def read_path_data(svg_file: Path, group_id: str | None = None, path_id: str | None = None) -> list[str]:
    """Return the `d` strings of <path> elements, optionally limited to one <g id> or one path id."""
    text = svg_file.read_text()
    if group_id:
        match = re.search(rf'<g id="{group_id}"[^>]*>(.*?)</g>', text, re.S)
        if not match:
            raise SystemExit(f"{svg_file.name}: missing <g id=\"{group_id}\">")
        text = match.group(1)

    data = []
    for tag in PATH_TAG.findall(text):
        if path_id and f'id="{path_id}"' not in tag:
            continue
        data.append(re.search(r'\sd="([^"]+)"', tag).group(1))
    if not data:
        raise SystemExit(f"{svg_file.name}: no matching <path>")
    return data


def cubic_points(p0: Point, p1: Point, p2: Point, p3: Point) -> list[Point]:
    points = []
    for step in range(1, CURVE_STEPS + 1):
        t = step / CURVE_STEPS
        u = 1 - t
        x = u**3 * p0[0] + 3 * u**2 * t * p1[0] + 3 * u * t**2 * p2[0] + t**3 * p3[0]
        y = u**3 * p0[1] + 3 * u**2 * t * p1[1] + 3 * u * t**2 * p2[1] + t**3 * p3[1]
        points.append((x, y))
    return points


def flatten(path_data: str) -> list[Subpath]:
    """Turn an absolute M/L/C/Z path into closed polylines."""
    tokens = PATH_TOKEN.findall(path_data)
    subpaths: list[Subpath] = []
    current: Subpath = []
    index = 0

    def take_point() -> Point:
        nonlocal index
        point = (float(tokens[index]), float(tokens[index + 1]))
        index += 2
        return point

    while index < len(tokens):
        command = tokens[index]
        index += 1
        if command == "M":
            if len(current) > 2:
                subpaths.append(current)
            current = [take_point()]
        elif command == "L":
            current.append(take_point())
        elif command == "C":
            control_1, control_2, end = take_point(), take_point(), take_point()
            current.extend(cubic_points(current[-1], control_1, control_2, end))
        elif command == "Z":
            if len(current) > 2:
                subpaths.append(current)
            current = []
        else:
            raise SystemExit(f"Unsupported path token: {command}")
    if len(current) > 2:
        subpaths.append(current)
    return subpaths


def bounds(subpaths: list[Subpath]) -> tuple[float, float, float, float]:
    xs = [x for subpath in subpaths for x, _ in subpath]
    ys = [y for subpath in subpaths for _, y in subpath]
    return min(xs), min(ys), max(xs), max(ys)


def without_small_subpaths(subpaths: list[Subpath], min_ratio: float = 0.2) -> list[Subpath]:
    """Drop details (the horseshoe nail holes) that are small compared with the whole shape."""
    left, _, right, _ = bounds(subpaths)
    min_width = (right - left) * min_ratio
    return [s for s in subpaths if bounds([s])[2] - bounds([s])[0] >= min_width]


# ── Shapes ───────────────────────────────────────────────────────────────────


def load_shapes() -> dict[str, list[Subpath]]:
    wordmark = [s for d in read_path_data(BRAND / "wordmark.svg") for s in flatten(d)]
    tagline = [s for d in read_path_data(BRAND / "lockup.svg", group_id="tagline") for s in flatten(d)]
    mark = [s for d in read_path_data(BRAND / "wordmark.svg", path_id="letter-u") for s in flatten(d)]
    return {
        "wordmark": wordmark,
        "lockup": wordmark + tagline,
        "mark": mark,
        "mark_solid": without_small_subpaths(mark),
    }


# ── Rendering ────────────────────────────────────────────────────────────────


def coverage_mask(subpaths: list[Subpath], width: int, height: int, shape_width: float) -> Image.Image:
    """Anti-aliased mask of the shape, centered, scaled so it is `shape_width` px wide."""
    left, top, right, bottom = bounds(subpaths)
    scale = shape_width / (right - left) * SUPERSAMPLE
    big_width, big_height = width * SUPERSAMPLE, height * SUPERSAMPLE
    offset_x = (big_width - (right - left) * scale) / 2 - left * scale
    offset_y = (big_height - (bottom - top) * scale) / 2 - top * scale

    mask = Image.new("1", (big_width, big_height), 0)
    for subpath in subpaths:
        layer = Image.new("1", (big_width, big_height), 0)
        points = [(x * scale + offset_x, y * scale + offset_y) for x, y in subpath]
        ImageDraw.Draw(layer).polygon(points, fill=1)
        # even-odd: counters and nail holes punch through the letter they sit in
        mask = ImageChops.logical_xor(mask, layer)
    return mask.convert("L").resize((width, height), Image.LANCZOS)


def render(subpaths: list[Subpath], width: int, height: int, background, ink, width_ratio: float) -> Image.Image:
    mask = coverage_mask(subpaths, width, height, width * width_ratio)
    if background == TRANSPARENT:
        image = Image.new("RGBA", (width, height), ink)
        image.putalpha(mask)
        return image
    image = Image.new("RGBA", (width, height), background)
    image.paste(Image.new("RGBA", (width, height), ink), (0, 0), mask)
    return image


def render_mark(shapes: dict[str, list[Subpath]], size: int, background=WHITE, ink=BLACK) -> Image.Image:
    shape = shapes["mark"] if size >= NAIL_HOLE_MIN_SIZE else shapes["mark_solid"]
    return render(shape, size, size, background, ink, width_ratio=0.56)


# ── SVG output ───────────────────────────────────────────────────────────────


def square_svg(path_data: list[str], subpaths: list[Subpath], width_ratio: float, label: str) -> str:
    """512x512 white square with the given paths centered at `width_ratio` of the side."""
    side = 512
    left, top, right, bottom = bounds(subpaths)
    scale = side * width_ratio / (right - left)
    offset_x = (side - (right - left) * scale) / 2 - left * scale
    offset_y = (side - (bottom - top) * scale) / 2 - top * scale
    paths = "\n".join(f'    <path d="{d}"/>' for d in path_data)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {side} {side}" role="img" aria-label="{label}">\n'
        f"  <title>{label}</title>\n"
        f'  <rect width="{side}" height="{side}" fill="#ffffff"/>\n'
        f'  <g fill="#000000" transform="translate({offset_x:.2f} {offset_y:.2f}) scale({scale:.4f})">\n'
        f"{paths}\n"
        "  </g>\n"
        "</svg>\n"
    )


def wordmark_module(path_data: list[str]) -> str:
    """TypeScript module that lets the <Wordmark /> component inline the logo outlines."""
    view_box = re.search(r'viewBox="([^"]+)"', (BRAND / "wordmark.svg").read_text()).group(1)
    return (
        "// Generated by scripts/generate-brand-assets.py from public/brand/wordmark.svg — do not edit by hand.\n"
        f'export const WORDMARK_VIEW_BOX = "{view_box}";\n'
        f'export const WORDMARK_PATH =\n  "{" ".join(path_data)}";\n'
    )


README = """CRUSTORY brand download pack
============================

Source: CRUSTORY Brand Identity Guidelines v2.0 (2026-11-10)
Logo: CRUSTORY wordmark with the horseshoe "U" (outlines, do not retype or redraw)
Colours: black #000000 on white #FFFFFF or beige #E8D7C3; white on black for the inverted lockup
Minimum size: 20px high on screen, 3mm in print. Keep 0.3x (x = logo height) clear space.

Small favicons (16/32/48) use the solid "U"; larger icons keep the horseshoe nail holes.

Files:
- crustory-wordmark-transparent-*.png  transparent logo
- crustory-1x1-*.png                   square lockup on white
- crustory-1x1-*-inverted.png          white on black
- crustory-mark-1x1-*.png              horseshoe "U" symbol
- crustory-4x3-*.png / crustory-3x4-*  photo / post ratios
- crustory-16x9-*.png                  widescreen
- crustory-og-1200x630.png             Open Graph (logo + "We bake stories" on beige)
- crustory-favicon-*.png               browser icons ("U" symbol)
- crustory-apple-180.png               apple touch icon ("U" symbol)
- crustory-pwa-*.png                   PWA icons ("U" symbol)

SVG masters live one level up in /brand/ (wordmark.svg, lockup.svg, mark.svg, logo-1x1.svg)
Web download page: /brand
"""


def main() -> None:
    shapes = load_shapes()
    OUT.mkdir(parents=True, exist_ok=True)

    # (width, height, background, ink, shape, logo width / canvas width, file name)
    logo_assets = [
        (512, 512, WHITE, BLACK, "wordmark", 0.72, "crustory-1x1-512.png"),
        (1024, 1024, WHITE, BLACK, "wordmark", 0.72, "crustory-1x1-1024.png"),
        (2048, 2048, WHITE, BLACK, "wordmark", 0.72, "crustory-1x1-2048.png"),
        (1024, 1024, BLACK, WHITE, "wordmark", 0.72, "crustory-1x1-1024-inverted.png"),
        (1200, 900, WHITE, BLACK, "wordmark", 0.6, "crustory-4x3-1200x900.png"),
        (1600, 1200, WHITE, BLACK, "wordmark", 0.6, "crustory-4x3-1600x1200.png"),
        (900, 1200, WHITE, BLACK, "wordmark", 0.7, "crustory-3x4-900x1200.png"),
        (1920, 1080, WHITE, BLACK, "wordmark", 0.46, "crustory-16x9-1920x1080.png"),
        (1280, 720, WHITE, BLACK, "wordmark", 0.46, "crustory-16x9-1280x720.png"),
        (1200, 630, BEIGE, BLACK, "lockup", 0.56, "crustory-og-1200x630.png"),
        (1600, 400, TRANSPARENT, BLACK, "wordmark", 0.88, "crustory-wordmark-transparent-1600x400.png"),
        (2400, 600, TRANSPARENT, BLACK, "wordmark", 0.88, "crustory-wordmark-transparent-2400x600.png"),
    ]
    for width, height, background, ink, shape, ratio, name in logo_assets:
        render(shapes[shape], width, height, background, ink, ratio).save(OUT / name, optimize=True)
        print("wrote", (OUT / name).relative_to(ROOT))

    mark_assets = [
        (16, "crustory-favicon-16.png"),
        (32, "crustory-favicon-32.png"),
        (48, "crustory-favicon-48.png"),
        (180, "crustory-apple-180.png"),
        (192, "crustory-pwa-192.png"),
        (512, "crustory-pwa-512.png"),
        (512, "crustory-mark-1x1-512.png"),
        (1024, "crustory-mark-1x1-1024.png"),
    ]
    for size, name in mark_assets:
        render_mark(shapes, size).save(OUT / name, optimize=True)
        print("wrote", (OUT / name).relative_to(ROOT))

    # previews used by /brand
    render(shapes["wordmark"], 512, 512, WHITE, BLACK, 0.72).save(BRAND / "logo-1x1.png", optimize=True)
    render(shapes["wordmark"], 1600, 400, TRANSPARENT, BLACK, 0.88).save(BRAND / "wordmark.png", optimize=True)

    # SVG companions of the masters
    mark_data = read_path_data(BRAND / "wordmark.svg", path_id="letter-u")
    (BRAND / "mark.svg").write_text(square_svg(mark_data, shapes["mark"], 0.56, "CRUSTORY horseshoe U"))
    logo_data = read_path_data(BRAND / "wordmark.svg")
    (BRAND / "logo-1x1.svg").write_text(square_svg(logo_data, shapes["wordmark"], 0.72, "CRUSTORY"))
    (ROOT / "src" / "components" / "brand" / "wordmark-path.ts").write_text(wordmark_module(logo_data))

    # Next.js metadata files
    render_mark(shapes, 32).convert("RGB").save(APP / "icon.png", optimize=True)
    render_mark(shapes, 180).convert("RGB").save(APP / "apple-icon.png", optimize=True)
    og = render(shapes["lockup"], 1200, 630, BEIGE, BLACK, 0.56).convert("RGB")
    og.save(APP / "opengraph-image.png", optimize=True)
    og.save(APP / "twitter-image.png", optimize=True)
    # Pillow scales the base image down for each size, unless a same-size image is appended:
    # save the largest one and append the smaller ones drawn at their own size.
    favicon_sizes = [48, 32, 16]
    favicons = [render_mark(shapes, size) for size in favicon_sizes]
    favicons[0].save(
        APP / "favicon.ico",
        format="ICO",
        sizes=[(size, size) for size in favicon_sizes],
        append_images=favicons[1:],
    )

    (OUT / "README.txt").write_text(README)
    print("updated app icons, OG images and the download pack")


if __name__ == "__main__":
    main()
