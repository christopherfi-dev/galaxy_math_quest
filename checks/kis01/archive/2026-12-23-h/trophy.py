"""Fit Marc's H3 painting, the Trophy Room, to the one far point, room (1000, -200).

The wood on the side walls had a strip that sloped the wrong way, as if we looked up at the ceiling.
The bronze frame round the door stopped partway down the wall. The planks now run straight up out of the
picture, and the frame follows the door's own shape and stands on the floor.

It also lays the moon card flat on the floor.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
import arch, hang
import surround as frames

HERE = Path(__file__).resolve().parent
BRONZE = dict(side=(148, 103, 60), face=(206, 157, 94), line=(118, 80, 46), panel=(88, 126, 156), shade=(52, 84, 116), deep=(44, 72, 102))


def planks(picture):
    """The right wall's planks, reflected upwards from below the sloping strip."""
    img = np.array(picture.convert("RGB"), float)[:, ::-1]          # work from the picture's side
    done = np.array(hang.raise_walls(picture, skip=44), float)[:, ::-1]
    y, x = np.mgrid[0:200, 0:372].astype(float)
    lean = np.interp(x, [0, 104, 319, 372], [.125, .0945, .05, .045])       # as the seams lean
    low = 62 + .183 * x + 46
    for _ in range(4):
        low = 62 + .183 * (x + lean * (low - y)) + 46
    up = 2 * low - y
    src = np.stack([ndimage.map_coordinates(img[..., c], [up, x + lean * (up - y)], order=1, mode="nearest") for c in range(3)], -1)
    share = np.clip((low - y) / 6 + .5, 0, 1)[..., None] * np.clip((371 - .06 * (150 - y) - x) / 2, 0, 1)[..., None]
    done[:200, :372] = src * share * (1 - .10 * np.clip(1 - y / 121, 0, 1))[..., None] + done[:200, :372] * (1 - share)
    return done[:, ::-1]


def no_sill(data, soft=12):
    """The floor had the outline of a second door's sill, but this room has one door."""
    wall = lambda y: 1509 + (y - 450) * .782            # the skirting's bronze edge, which stays as painted
    for y in range(556, 896):                           # its long side, joined from clean floor left and right
        x = 1571 + 235 * (y - 560) / 330
        a, b = round(x - 9), min(round(x + 10), round(wall(y)) - 9)
        if b - a < 2:
            continue
        t = np.linspace(0, 1, b - a)[:, None]
        left = data[y, a - 5:a].mean(0)
        right = data[y, b:b + 3].mean(0) if b < wall(y) - 12 else left
        data[y, a:b] = left * (1 - t) + right * t
    own = data.copy()
    for top, low, start, move in ((555, 572, 1556, 19), (876, 897, 1782, 23)):
        # Its two ends touch the skirting. Slide the clean strip just below up along the wall.
        y, x = np.mgrid[top:low, start:start + 90].astype(float)
        clean = np.stack([ndimage.map_coordinates(own[..., c], [y + move, x + move * .782], order=1) for c in range(3)], -1)
        share = (np.clip((x - start) / soft, 0, 1) * np.clip(np.minimum(y - top + 1, low - y) / 4, 0, 1))[..., None]
        data[top:low, start:start + 90] = clean * share + own[top:low, start:start + 90] * (1 - share)
    return data


def room():
    raw = Image.open(HERE / "textures/H3.webp")
    img = hang.aim_tops(arch.straighten(raw, "left"), "left")
    wall = no_sill(planks(img))
    own = np.array(img, float)
    # The left wall is the right wall, seen in a mirror, with the door in front of it.
    frames.EDGE, frames.TOP, frames.METAL, frames.TOP_METAL = .088, .10, .046, .046
    try:
        at = frames.wall()
        frames.CUTS = frames.cuts(at)
        big = Image.new("L", (480 * 4, 960 * 4))
        d = ImageDraw.Draw(big)
        foot = at([(-frames.EDGE, 1), (1 + frames.EDGE, 1)])
        for shape in (frames.DOOR, [tuple(foot[0]), tuple(foot[1]), (480, foot[1][1]), (480, 960), (foot[0][0], 960)]):
            d.polygon([(px * 4, py * 4) for px, py in shape], fill=255)
        keep = np.asarray(big.resize((480, 960), Image.LANCZOS), float)[..., None] / 255
        out = wall.copy()
        left = wall[:, ::-1][:960, :480]
        join = np.clip((478 - np.arange(480)) / 6, 0, 1)[None, :, None]
        left = left * join + wall[:960, :480] * (1 - join)
        out[:960, :480] = own[:960, :480] * keep + left * (1 - keep)
        out[950:] = own[950:]
        base = Image.fromarray(np.clip(out + .5, 0, 255).astype("uint8"))
        framed = np.array(frames.surround(base, "left", BRONZE, None), float)
        # Only the frame itself comes from there, with a little shadow on the wood round it.
        big = Image.new("L", (480 * 4, 960 * 4))
        ImageDraw.Draw(big).polygon([(px * 4, py * 4) for px, py in at(frames.ring(1))], fill=255)
        shape = big.resize((480, 960), Image.LANCZOS)
        near = np.asarray(shape.filter(ImageFilter.MaxFilter(5)), float)[..., None] / 255
        soft = np.asarray(shape.filter(ImageFilter.GaussianBlur(6)), float)[..., None] / 255
        part = out[:960, :480]
        part = part * (1 - .32 * soft * (1 - keep))
        mix = np.maximum(near, keep)
        out[:950, :480] = (framed[:960, :480] * mix + part * (1 - mix))[:950]
    finally:
        frames.EDGE, frames.TOP, frames.METAL, frames.TOP_METAL = .135, .135, .066, .066
    return Image.fromarray(np.clip(out + .5, 0, 255).astype("uint8"))


if __name__ == "__main__":
    out = HERE / "doorways/H3.webp"
    room().save(out, quality=88, method=6)
    print("H3", out.stat().st_size)
