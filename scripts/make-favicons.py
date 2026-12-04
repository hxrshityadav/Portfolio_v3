"""Generate the pixel "H" favicon set in the site's dithered blue palette.

Writes public/favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png and
the two android-chrome PNGs. Run after changing the mark:

    python scripts/make-favicons.py
"""

from pathlib import Path

from PIL import Image

PUBLIC = Path(__file__).resolve().parent.parent / "public"

# Shades from the reference favicon: deep, ocean, light.
PALETTE = ["#133667", "#2370be", "#a9dcf9"]
TILE_BG = (14, 42, 82, 255)
BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
SIZE = 16


def inside(x: int, y: int) -> bool:
    if y < 2 or y > 14:
        return False
    left = 2 <= x <= 5
    right = 10 <= x <= 13
    bar = 7 <= y <= 9 and 2 <= x <= 13
    return left or right or bar


def shade(x: int, y: int) -> int | None:
    """Pixel colour index, or None for empty. Darker at the top, lighter low."""
    shadow = not inside(x, y) and inside(x - 1, y - 1)
    if shadow:
        return 0
    if not inside(x, y):
        return None
    threshold = (BAYER[(y % 4) * 4 + x % 4] + 0.5) / 16
    light = y / SIZE * 0.8 + x / SIZE * 0.2
    return min(2, int(0.35 + light * 2.2 + threshold * 0.9))


def pixels():
    return [[shade(x, y) for x in range(SIZE)] for y in range(SIZE)]


def write_svg(grid):
    paths = {i: [] for i in range(len(PALETTE))}
    for y, row in enumerate(grid):
        for x, value in enumerate(row):
            if value is not None:
                paths[value].append(f"M{x} {y}h1v1h-1z")
    body = "".join(
        f'<path d="{"".join(d)}" fill="{PALETTE[i]}"/>' for i, d in paths.items() if d
    )
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" '
        f'shape-rendering="crispEdges">{body}</svg>'
    )
    (PUBLIC / "favicon.svg").write_text(svg, encoding="utf-8")


def raster(grid, size: int, background=None, padding=0.0) -> Image.Image:
    image = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    for y, row in enumerate(grid):
        for x, value in enumerate(row):
            if value is not None:
                h = PALETTE[value].lstrip("#")
                image.putpixel((x, y), tuple(int(h[i : i + 2], 16) for i in (0, 2, 4)) + (255,))
    inner = round(size * (1 - padding * 2))
    mark = image.resize((inner, inner), Image.NEAREST)
    canvas = Image.new("RGBA", (size, size), background or (0, 0, 0, 0))
    offset = (size - inner) // 2
    canvas.alpha_composite(mark, (offset, offset))
    return canvas


def main():
    grid = pixels()
    write_svg(grid)
    raster(grid, 180, TILE_BG, padding=0.12).save(PUBLIC / "apple-touch-icon.png")
    raster(grid, 192, TILE_BG, padding=0.12).save(PUBLIC / "android-chrome-192x192.png")
    raster(grid, 512, TILE_BG, padding=0.12).save(PUBLIC / "android-chrome-512x512.png")
    raster(grid, 48).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("favicons written")


if __name__ == "__main__":
    main()
