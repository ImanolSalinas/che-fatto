"""Recorta el fondo blanco de las fotos generadas y las exporta como WebP transparentes.

Uso: python3 scripts/cutout_images.py <carpeta_origen>
"""

import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

MARKER = (255, 0, 255)
OUTPUT_DIR = Path(__file__).resolve().parent.parent / "public" / "pizza"

# nombre de archivo -> (tamaño final en px, ¿tiene un agujero blanco en el centro?)
IMAGES = {
    "pizza-base": (1000, False),
    "topping-pepperoni": (220, False),
    "topping-albahaca": (220, False),
    "topping-tomate": (220, False),
    "topping-aceitunas": (160, True),
    "topping-champinones": (220, False),
    "topping-jamon": (240, False),
    "topping-pimiento": (240, False),
    "topping-cebolla": (220, True),
}


def background_mask(image: Image.Image, has_hole: bool, threshold: int = 38) -> Image.Image:
    work = image.convert("RGB").copy()
    width, height = work.size
    seeds = [(x, 0) for x in range(0, width, 16)] + [(x, height - 1) for x in range(0, width, 16)]
    seeds += [(0, y) for y in range(0, height, 16)] + [(width - 1, y) for y in range(0, height, 16)]
    if has_hole:
        seeds.append((width // 2, height // 2))

    for seed in seeds:
        if work.getpixel(seed) != MARKER and min(work.getpixel(seed)) > 225:
            ImageDraw.floodfill(work, seed, MARKER, thresh=threshold)

    marker_layer = Image.new("RGB", work.size, MARKER)
    difference = ImageChops.difference(work, marker_layer).convert("L")
    return difference.point(lambda value: 255 if value > 0 else 0)


def cutout(source: Path, size: int, has_hole: bool) -> Image.Image:
    image = Image.open(source).convert("RGBA")
    alpha = background_mask(image, has_hole)
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    image.putalpha(alpha)
    image = image.crop(alpha.getbbox())
    image.thumbnail((size, size), Image.LANCZOS)
    return image


def main() -> None:
    source_dir = Path(sys.argv[1])
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for name, (size, has_hole) in IMAGES.items():
        source = next(source_dir.glob(f"{name}.*"))
        output = OUTPUT_DIR / f"{name.removeprefix('topping-')}.webp"
        cutout(source, size, has_hole).save(output, "WEBP", quality=86, method=6)
        print(f"{output.name}: {output.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
