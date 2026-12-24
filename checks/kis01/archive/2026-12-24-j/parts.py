"""Finish the Engine Bay's painted things from Marc's J3 sheet.

The open cupboard had a craft knife with its blade out, so that is painted off.
The cooling unit had two bent pipes. The task has four straight ones, so the same copper pipe is laid
four times across the same navy plate. A second picture shows the pipes once water has cooled them.
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

ART = Path(__file__).resolve().parent / "textures"
SEAT = (50, 398)                                 # the first and last ring, across the plate
ROWS = (67, 142, 217, 292)


def load(name):
    return np.array(Image.open(ART / f"{name}.webp").convert("RGBA"), float)


def save(name, data):
    Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8")).save(ART / f"{name}.webp", quality=90, method=6)
    print(name, data.shape[:2], (ART / f"{name}.webp").stat().st_size)


def cupboard():
    data = load("J3_2")
    own = data.copy()
    y, x = np.mgrid[240:356, 303:347].astype(float)
    src = np.where(y >= 278, y, y + 39)          # the peg holes repeat every 20.65 across and 19.5 down
    clean = np.stack([ndimage.map_coordinates(own[..., c], [src, x - 41.3], order=1) for c in range(3)], -1)
    side = lambda v, a, b: np.clip(np.minimum(v - a, b - v) / 4, 0, 1)
    share = (side(x, 302, 347) * side(y, 239, 356))[..., None]
    data[240:356, 303:347, :3] = clean * share + own[240:356, 303:347, :3] * (1 - share)
    save("J3_2b", data)


def cooling():
    data = load("J3_4")
    rgb = data[..., :3]
    h, w = rgb.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(float)
    # The plate's own colour, fitted from the clean metal between the pipes.
    near = np.abs(rgb - np.array([72, 98, 134.])).max(-1) < 26
    inner = (x > 16) & (x < w - 18) & (y > 22) & (y < h - 20)
    clean = ndimage.binary_erosion(near & inner, iterations=3)
    terms = lambda a, b: np.stack([np.ones_like(a), a, b, a * a, a * b, b * b], -1)
    u, v = x / w - .5, y / h - .5
    plate = np.stack([terms(u, v) @ np.linalg.lstsq(terms(u, v)[clean], rgb[..., c][clean], rcond=None)[0] for c in range(3)], -1)
    screws = np.zeros((h, w), bool)
    for cx, cy in ((30, 38), (w - 30, 38), (30, h - 25), (w - 30, h - 25)):
        screws |= np.hypot(x - cx, y - cy) < 14
    keep = np.clip(ndimage.gaussian_filter((~inner | screws).astype(float), 1.2) * 1.6, 0, 1)[..., None]
    base = rgb * keep + plate * (1 - keep)
    # One end of the copper pipe, with its ring and its shadow, as a change to the plate below it.
    top, end = 38, 124
    piece = (rgb - plate)[top:end, 128:300]
    ring = 164 - 128                             # the ring's middle in the piece
    middle = 74 - top
    straight = piece[:, 96:130].mean(1)          # plain pipe
    row = np.zeros((end - top, w, 3))
    left = SEAT[0] - ring
    for px in range(w):
        near_left, near_right = px - left, (SEAT[1] + ring) - px
        at = min(near_left, near_right)
        if 0 <= at < 110:
            row[:, px] = piece[:, at]
        elif at >= 110:
            row[:, px] = straight
    wave = 1 + .05 * np.sin(np.arange(w) / 23) + .03 * np.sin(np.arange(w) / 9)
    row = np.where(np.abs(row).max(-1, keepdims=True) > 40, row * wave[None, :, None], row)
    fade = np.clip(np.minimum(np.arange(end - top), np.arange(end - top)[::-1]) / 5, 0, 1)[:, None, None]
    hot = base.copy()
    for cy in ROWS:
        a = cy - middle
        b = min(h, a + end - top)
        hot[a:b] += (row * fade)[:b - a]
    hot = np.clip(hot, 0, 255)
    # Cooled: the same pipes in the painter's own blue, matched shade for shade.
    copper = lambda p: (p[..., 0] - p[..., 2] > 25)
    blue = (rgb[..., 2] - rgb[..., 0] > 85) & inner
    shade = lambda p: p @ np.array([.3, .59, .11])
    blues = rgb[blue]
    blues = blues[np.argsort(shade(blues))]
    mask = copper(hot) & inner
    order = np.argsort(np.argsort(shade(hot)[mask])) / max(1, mask.sum() - 1)
    cool = hot.copy()
    steps = np.stack([np.interp(np.linspace(0, 1, 200), np.linspace(0, 1, len(blues)), ndimage.uniform_filter1d(blues[:, c], 401)) for c in range(3)], 1)
    cool[mask] = np.stack([np.interp(order, np.linspace(0, 1, 200), steps[:, c]) for c in range(3)], 1)
    for name, body in (("Pipes_hot", hot), ("Pipes_cool", cool)):
        save(name, np.dstack([body, data[..., 3]]))


if __name__ == "__main__":
    cupboard()
    cooling()
