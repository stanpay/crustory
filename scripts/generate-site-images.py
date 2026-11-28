#!/usr/bin/env python3
"""Build the web images (public/) from the original design assets in 참고/디자인.

Usage: python3 scripts/generate-site-images.py
Requires: Pillow (with WebP support)
"""

from __future__ import annotations

from collections import Counter
from pathlib import Path
from statistics import median

from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "참고" / "디자인"
PUBLIC = ROOT / "public"

CHARACTER = SRC / "러니(RUNIE)기본캐릭터"
GOODS = SRC / "러니굿즈"
STORY = SRC / "러니스토리"
PIZZA = SRC / "크러스토리 피자 박스"
SAUCE = SRC / "크러스토리 멜젓소스"

BACKGROUND_SEED = 128


def open_rgba(path: Path) -> Image.Image:
    return Image.open(path).convert("RGBA")


def trim_transparent(image: Image.Image) -> Image.Image:
    """Crop away fully transparent margins."""
    bbox = image.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    return image.crop(bbox) if bbox else image


def fit_within(image: Image.Image, max_width: int, max_height: int) -> Image.Image:
    """Downscale (never upscale) to fit inside max_width x max_height."""
    scale = min(max_width / image.width, max_height / image.height, 1)
    if scale == 1:
        return image
    size = (round(image.width * scale), round(image.height * scale))
    return image.resize(size, Image.LANCZOS)


def border_connected_mask(candidates: Image.Image) -> Image.Image:
    """Keep only the candidate pixels (255) that are connected to the image border."""
    mask = candidates.copy()
    width, height = mask.size
    step = 16
    seeds = [(x, y) for x in range(0, width, step) for y in (0, height - 1)]
    seeds += [(x, y) for y in range(0, height, step) for x in (0, width - 1)]
    for seed in seeds:
        if mask.getpixel(seed) == 255:
            ImageDraw.floodfill(mask, seed, BACKGROUND_SEED)
    return mask.point(lambda v: 255 if v == BACKGROUND_SEED else 0)


def neutral_bright_mask(image: Image.Image, min_value: int, max_spread: int) -> Image.Image:
    """255 where a pixel is bright and near-gray (white / light-gray backdrop)."""
    red, green, blue = image.convert("RGB").split()
    darkest = ImageChops.darker(ImageChops.darker(red, green), blue)
    lightest = ImageChops.lighter(ImageChops.lighter(red, green), blue)
    spread = ImageChops.subtract(lightest, darkest)
    bright = darkest.point(lambda v: 255 if v >= min_value else 0)
    neutral = spread.point(lambda v: 255 if v <= max_spread else 0)
    return ImageChops.multiply(bright, neutral)


def cut_out_checkerboard(image: Image.Image) -> Image.Image:
    """Remove a baked-in white/gray "transparency" checkerboard around a subject."""
    backdrop = border_connected_mask(neutral_bright_mask(image, min_value=228, max_spread=10))
    # Grow the backdrop slightly so the light fringe around the subject goes away.
    backdrop = backdrop.filter(ImageFilter.MaxFilter(5))
    alpha = ImageChops.invert(backdrop).filter(ImageFilter.GaussianBlur(0.8))
    result = image.convert("RGBA")
    result.putalpha(alpha)
    return trim_transparent(result)


def checker_tile_size(luminance: Image.Image) -> int:
    """Side of one checkerboard square, measured as the typical run length along the top edge."""
    row = luminance.crop((0, 2, luminance.width, 3)).point(lambda v: 255 if v > 246 else 0)
    values = list(row.getdata())
    runs, length = [], 1
    for previous, current in zip(values, values[1:]):
        if current == previous:
            length += 1
        else:
            runs.append(length)
            length = 1
    return round(median(runs))


def value_near(luminance: Image.Image, value: int, tolerance: int) -> Image.Image:
    return luminance.point(lambda v: 255 if abs(v - value) <= tolerance else 0)


def shift_difference(luminance: Image.Image, dx: int, dy: int, low: int, high: int) -> Image.Image:
    """255 where a pixel differs from the pixel (dx, dy) away by low..high levels."""
    difference = ImageChops.difference(luminance, ImageChops.offset(luminance, dx, dy))
    return difference.point(lambda v: 255 if low <= v <= high else 0)


def checkerboard_mask(image: Image.Image) -> Image.Image:
    """255 where the baked-in checkerboard shows, found by its pattern rather than its colour.

    A pixel belongs to the checkerboard when it has one of the two square colours, the pixel
    one square to the side and one square up/down has the other colour, and the diagonal
    neighbour has the same colour again. A white mug or clear glass does not repeat like that.
    """
    luminance = image.convert("L")
    tile = checker_tile_size(luminance)
    top_edge = Counter(luminance.crop((0, 0, luminance.width, 6)).getdata())
    light = max(top_edge, key=lambda v: top_edge[v] if v > 246 else 0)
    dark = max(top_edge, key=lambda v: top_edge[v] if v <= 246 else 0)
    low, high = light - dark - 6, light - dark + 6

    square_colour = ImageChops.lighter(value_near(luminance, light, 3), value_near(luminance, dark, 3))
    neutral = neutral_bright_mask(image, min_value=dark - 6, max_spread=6)
    sideways = ImageChops.lighter(
        shift_difference(luminance, tile, 0, low, high), shift_difference(luminance, -tile, 0, low, high)
    )
    up_down = ImageChops.lighter(
        shift_difference(luminance, 0, tile, low, high), shift_difference(luminance, 0, -tile, low, high)
    )
    diagonal = ImageChops.lighter(
        shift_difference(luminance, tile, tile, 0, 4), shift_difference(luminance, -tile, -tile, 0, 4)
    )

    mask = square_colour
    for condition in (neutral, sideways, up_down, diagonal):
        mask = ImageChops.multiply(mask, condition)
    mask = mask.filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.MinFilter(7))  # close the seams between squares
    mask = mask.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9))  # drop specks
    # smooth the outline: where white meets a white square the edge is only known per square
    return mask.filter(ImageFilter.GaussianBlur(5)).point(lambda v: 255 if v >= 128 else 0)


def cut_out_patterned_checkerboard(image: Image.Image) -> Image.Image:
    """Remove a baked-in checkerboard around a white or see-through subject (mug, glass bowl).

    Unlike cut_out_checkerboard this also clears enclosed areas such as a mug handle, and it
    does not eat into a subject that is as bright as the backdrop.
    """
    backdrop = checkerboard_mask(image).filter(ImageFilter.MaxFilter(3))
    # keep only the subject itself (the part connected to the image centre)
    subject = ImageChops.invert(backdrop)
    ImageDraw.floodfill(subject, (image.width // 2, image.height // 2), BACKGROUND_SEED)
    subject = subject.point(lambda v: 255 if v == BACKGROUND_SEED else 0)
    result = image.convert("RGBA")
    result.putalpha(subject.filter(ImageFilter.GaussianBlur(0.8)))
    return trim_transparent(result)


def white_backdrop_to_alpha(image: Image.Image) -> Image.Image:
    """Turn a white studio backdrop transparent while keeping the soft drop shadow."""
    backdrop = border_connected_mask(neutral_bright_mask(image, min_value=205, max_spread=8))
    luminance = image.convert("L")
    # Inside the backdrop: white -> transparent, gray shadow -> translucent black.
    # The first few levels are dropped so an almost-white backdrop (254) stays fully clear.
    shadow_alpha = ImageChops.invert(luminance).point(lambda v: min(255, max(0, v - 4) * 3))
    subject_alpha = ImageChops.invert(backdrop)
    alpha = ImageChops.lighter(subject_alpha, ImageChops.multiply(shadow_alpha, backdrop))
    black = Image.new("RGB", image.size, (30, 27, 23))
    color = Image.composite(black, image.convert("RGB"), backdrop)
    result = color.convert("RGBA")
    result.putalpha(alpha)
    return trim_transparent(result)


def pad_to_square(image: Image.Image, padding_ratio: float = 0.04) -> Image.Image:
    side = round(max(image.size) * (1 + padding_ratio * 2))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.alpha_composite(image, ((side - image.width) // 2, (side - image.height) // 2))
    return canvas


def save_webp(image: Image.Image, relative_path: str, quality: int = 82) -> None:
    target = PUBLIC / relative_path
    target.parent.mkdir(parents=True, exist_ok=True)
    if image.mode == "RGBA" and image.getchannel("A").getextrema() == (255, 255):
        image = image.convert("RGB")
    image.save(target, "WEBP", quality=quality, method=6)
    print(f"{relative_path:44} {image.width}x{image.height}  {target.stat().st_size // 1024} KB")


def build_runie() -> None:
    standing = trim_transparent(open_rgba(CHARACTER / "서있는러니.png"))
    sitting = trim_transparent(open_rgba(CHARACTER / "앉은러니.png"))
    resting = trim_transparent(open_rgba(CHARACTER / "엎드린러니.png"))

    # front = head + chest, meant to rise from the bottom edge of a tile
    front = standing.crop((0, 0, standing.width, round(standing.height * 0.56)))
    # peek = eyes-up crop, meant to peek over the bottom edge of the footer
    peek = standing.crop((0, 0, standing.width, round(standing.height * 0.215)))

    save_webp(front, "images/runie/runie-front.webp")
    save_webp(fit_within(standing, 900, 1200), "images/runie/runie-stand.webp")
    save_webp(fit_within(sitting, 900, 1200), "images/runie/runie-sit.webp")
    save_webp(fit_within(resting, 1000, 1000), "images/runie/runie-rest.webp")
    save_webp(fit_within(peek, 480, 480), "images/runie/runie-peek.webp")

    # 헤더 메뉴 버튼용 — 난간 너머로 올려다보는 2D 러니
    menu = trim_transparent(open_rgba(CHARACTER / "졸린 주황색 털복숭이 말 캐릭터.png"))
    save_webp(fit_within(menu, 200, 160), "images/runie/runie-menu.webp", quality=86)


def build_pizza() -> None:
    pizzas = {
        "흑돼지.png": "images/pizza/pizza-heukdwaeji.webp",
        "당근.png": "images/pizza/pizza-danggeun.webp",
        "러니피자.png": "images/pizza/pizza-banban.webp",  # half 흑돼지 / half 당근
    }
    for source, target in pizzas.items():
        pizza = cut_out_checkerboard(open_rgba(PIZZA / source))
        save_webp(fit_within(pizza, 1000, 1000), target)


def build_sauce() -> None:
    dip = cut_out_patterned_checkerboard(open_rgba(SAUCE / "멜젓디핑.png"))
    save_webp(fit_within(dip, 900, 900), "images/pizza/sauce-dip.webp")

    # Already transparent, with a soft glow meant for a dark backdrop.
    tube = trim_transparent(open_rgba(SAUCE / "제주 멜젓 갈릭 소스 튜브.png"))
    save_webp(fit_within(tube, 800, 1200), "images/pizza/sauce-tube.webp", quality=86)


def build_story() -> None:
    letter = Image.open(STORY / "크러스토리 복사본.png").convert("RGB")
    save_webp(fit_within(letter, 1000, 1400), "images/story/runie-letter.webp", quality=84)


def build_products() -> None:
    plush = Image.open(GOODS / "스크린샷 2026-06-08 오전 9.55.10.png").convert("RGB")
    save_webp(plush, "products/plush-keyring.webp", quality=86)

    # The only source is a 340px screenshot — upscale 2x so it is not stretched by the browser.
    acrylic = Image.open(GOODS / "스크린샷 2026-06-08 오전 9.52.58.png").convert("RGB")
    acrylic = acrylic.resize((acrylic.width * 2, acrylic.height * 2), Image.LANCZOS)
    save_webp(acrylic, "products/acrylic-keyring.webp", quality=86)

    sticker = white_backdrop_to_alpha(open_rgba(CHARACTER / "ChatGPT 이미지 2026년 11월 23일 오후 09_13_41.png"))
    save_webp(fit_within(pad_to_square(sticker), 1000, 1000), "products/sticker.webp", quality=86)

    postcard = Image.open(STORY / "크러스토리 복사본.png").convert("RGB")
    save_webp(fit_within(postcard, 960, 1200), "products/postcard.webp", quality=84)

    # T-shirts: product shot first, then the worn shot, then the print artwork.
    charcoal_tee = Image.open(GOODS / "스크린샷 2026-07-03 오후 4.53.20.png").convert("RGB")
    save_webp(charcoal_tee, "products/tee-charcoal.webp", quality=86)
    charcoal_tee_worn = Image.open(GOODS / "KakaoTalk_Photo_2026-11-05-18-02-02.jpeg").convert("RGB")
    save_webp(fit_within(charcoal_tee_worn, 960, 1200), "products/tee-charcoal-wear.webp", quality=84)
    tee_print = trim_transparent(open_rgba(GOODS / "러니티셔츠.png"))
    save_webp(fit_within(pad_to_square(tee_print), 1000, 1000), "products/tee-charcoal-print.webp", quality=86)

    white_tee = Image.open(GOODS / "crustory흰티.png").convert("RGB")
    save_webp(fit_within(white_tee, 960, 1200), "products/tee-white.webp", quality=86)
    white_tee_worn = Image.open(GOODS / "KakaoTalk_Photo_2026-11-05-18-02-08.jpeg").convert("RGB")
    save_webp(fit_within(white_tee_worn, 960, 1280), "products/tee-white-wear.webp", quality=84)

    mug = cut_out_patterned_checkerboard(open_rgba(GOODS / "머그컵.png"))
    save_webp(fit_within(pad_to_square(mug), 1000, 1000), "products/mug.webp", quality=86)


def build_goods() -> None:
    lineup = Image.open(GOODS / "크러스토리 굿즈 세로버전.png").convert("RGB")
    save_webp(fit_within(lineup, 1122, 1402), "images/goods/goods-lineup.webp", quality=84)


def main() -> None:
    build_runie()
    build_pizza()
    build_sauce()
    build_story()
    build_products()
    build_goods()


if __name__ == "__main__":
    main()
