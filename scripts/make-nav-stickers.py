"""Generate the Blog and Resume navigation stickers.

They imitate the reference's paper-cutout stickers: a few jittery
polygons per object in shades of one colour, no filters. Deterministic
(seeded), so re-running produces identical files.

    python scripts/make-nav-stickers.py
"""

import math
import random
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "public/images/portfolio-stickers"


def rough_rect(rng, x, y, w, h, r=6, step=5, jitter=1.3, rot=0.0):
    """Rounded rectangle traced with small, uneven steps."""
    pts = []
    # corners: (cx, cy, start_angle)
    corners = [
        (x + w - r, y + r, -90),
        (x + w - r, y + h - r, 0),
        (x + r, y + h - r, 90),
        (x + r, y + r, 180),
    ]
    for i, (cx, cy, a0) in enumerate(corners):
        for k in range(4):
            a = math.radians(a0 + k * 30)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        # straight edge to next corner
        nx, ny, _ = corners[(i + 1) % 4]
        na = math.radians(corners[(i + 1) % 4][2])
        ex, ey = nx + r * math.cos(na), ny + r * math.sin(na)
        sx, sy = pts[-1]
        n = max(2, int(math.hypot(ex - sx, ey - sy) / step))
        for j in range(1, n):
            t = j / n
            pts.append((sx + (ex - sx) * t, sy + (ey - sy) * t))
    cx0, cy0 = x + w / 2, y + h / 2
    out = []
    for px, py in pts:
        px += rng.uniform(-jitter, jitter)
        py += rng.uniform(-jitter, jitter)
        if rot:
            a = math.radians(rot)
            dx, dy = px - cx0, py - cy0
            px, py = cx0 + dx * math.cos(a) - dy * math.sin(a), cy0 + dx * math.sin(a) + dy * math.cos(a)
        out.append((px, py))
    return out


def rough_circle(rng, cx, cy, r, n=18, jitter=0.9):
    return [
        (
            cx + (r + rng.uniform(-jitter, jitter)) * math.cos(2 * math.pi * k / n),
            cy + (r + rng.uniform(-jitter, jitter)) * math.sin(2 * math.pi * k / n),
        )
        for k in range(n)
    ]


def stroke_line(rng, x1, y1, x2, y2, width, step=4, jitter=0.7):
    """A crayon-ish stroke as a thin closed polygon."""
    n = max(2, int(math.hypot(x2 - x1, y2 - y1) / step))
    ang = math.atan2(y2 - y1, x2 - x1)
    nx, ny = -math.sin(ang), math.cos(ang)
    top, bot = [], []
    for j in range(n + 1):
        t = j / n
        px, py = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
        hw = width / 2 + rng.uniform(-jitter, jitter) * 0.5
        top.append((px + nx * hw, py + ny * hw))
        bot.append((px - nx * hw, py - ny * hw))
    return top + bot[::-1]


def path(pts, fill):
    d = "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"
    return f'  <path d="{d}" fill="{fill}" fill-rule="evenodd"/>'


def svg(parts):
    body = "\n".join(parts)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" '
        'width="256" height="256" fill="none">\n' + body + "\n</svg>\n"
    )


def blog_sticker():
    """Notebook with a spiral binding and a pencil."""
    rng = random.Random(7)
    p = []
    rot = -6
    # shadow / back cover
    p.append(path(rough_rect(rng, 50, 46, 150, 176, r=14, rot=rot), "#b2503f"))
    # cover
    p.append(path(rough_rect(rng, 44, 38, 150, 176, r=14, rot=rot), "#e46f55"))
    p.append(path(rough_rect(rng, 52, 46, 134, 160, r=12, rot=rot, jitter=1.6), "#ee8a6c"))
    # cream page
    p.append(path(rough_rect(rng, 72, 52, 112, 148, r=8, rot=rot), "#f4e6c8"))
    p.append(path(rough_rect(rng, 78, 58, 100, 136, r=7, rot=rot, jitter=1.6), "#fbf2de"))
    # writing lines
    for i, length in enumerate([74, 64, 78, 52, 70, 40]):
        y = 82 + i * 19
        x0 = 92 + (rot * -0.5)
        pts = stroke_line(rng, x0 - i * 2, y, x0 - i * 2 + length, y - length * math.tan(math.radians(-rot)) * -1, 5)
        p.append(path(pts, "#c9b48f" if i % 2 else "#b9a27c"))
    # spiral rings
    for i in range(7):
        cy = 64 + i * 22
        cx = 64 - i * 2.2
        p.append(path(rough_circle(rng, cx, cy, 7.5), "#3a3550"))
        p.append(path(rough_circle(rng, cx + 1, cy - 1, 4.2), "#8d87a6"))
    # pencil
    pr = random.Random(11)
    shaft = stroke_line(pr, 196, 70, 150, 190, 20, step=6, jitter=1)
    p.append(path(shaft, "#e0a72e"))
    p.append(path(stroke_line(pr, 199, 72, 155, 186, 8, step=6, jitter=0.8), "#f4c64e"))
    # tip
    tip = [(141, 186), (159, 194), (138, 214)]
    p.append(path(tip, "#f1d9a8"))
    p.append(path([(140, 205), (146, 208), (138, 214)], "#3a3550"))
    # eraser
    p.append(path(stroke_line(pr, 205, 52, 197, 72, 21, step=4, jitter=1), "#ef8fa9"))
    p.append(path(stroke_line(pr, 199, 67, 195, 77, 22, step=3, jitter=0.6), "#a9a3b8"))
    return svg(p)


def resume_sticker():
    """A CV sheet with a profile photo, text lines and a paper clip."""
    rng = random.Random(19)
    p = []
    rot = 5
    # back sheet
    p.append(path(rough_rect(rng, 58, 40, 146, 186, r=10, rot=rot + 4), "#8db7c9"))
    # front sheet
    p.append(path(rough_rect(rng, 48, 34, 146, 186, r=10, rot=rot), "#e8dcc2"))
    p.append(path(rough_rect(rng, 54, 40, 134, 174, r=9, rot=rot, jitter=1.7), "#fbf4e2"))
    # photo block
    p.append(path(rough_rect(rng, 72, 60, 46, 50, r=7, rot=rot), "#6fa8dc"))
    p.append(path(rough_circle(rng, 96, 79, 9), "#f2c7a5"))
    p.append(path(rough_rect(rng, 80, 92, 32, 16, r=7, rot=rot, jitter=0.8), "#3d5f8c"))
    # name + title lines next to photo
    p.append(path(stroke_line(rng, 128, 70, 172, 74, 7), "#3a3550"))
    p.append(path(stroke_line(rng, 128, 88, 160, 91, 5), "#9b93ad"))
    # body lines
    lens = [96, 82, 98, 70, 90, 60]
    for i, length in enumerate(lens):
        y = 130 + i * 15
        x0 = 72 - i * 1.3
        p.append(path(stroke_line(rng, x0, y, x0 + length, y + length * 0.087, 5), "#b9ac93" if i % 3 else "#e07c63"))
    # paper clip
    clip = stroke_line(random.Random(3), 170, 22, 170, 76, 12, step=5, jitter=0.6)
    p.append(path(clip, "#5a6b86"))
    p.append(path(stroke_line(random.Random(4), 170, 26, 170, 70, 5, step=5, jitter=0.4), "#c4d0e2"))
    return svg(p)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "nav-blog.svg").write_text(blog_sticker(), encoding="utf-8")
    (OUT / "nav-resume.svg").write_text(resume_sticker(), encoding="utf-8")
    print("wrote nav-blog.svg and nav-resume.svg")
