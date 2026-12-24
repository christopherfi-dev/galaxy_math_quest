"""Fit Marc's J1 painting, the Engine Bay, to the one far point, room (1000, -200), like the rooms before it.

The window filled nearly the whole back wall, so there was nowhere to hang anything. It is narrower now,
with the same pipes behind it, and there is clear wall on both sides. A loose blue piece with bolts at the
left edge is gone. So is the outline of a second door on the floor.
"""
from pathlib import Path
import sys
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "2026-12-23-h"))
import arch, hang                       # noqa: E402
from surround import surround           # noqa: E402
from trophy import no_sill              # noqa: E402

LIP = lambda x: 911 - 1.1 * x         # the left skirting's top edge
INK = np.array([27, 44, 68.])


def loose_piece(picture):
    """Clean wall where the blue piece with bolts stood, down to the skirting."""
    data = np.array(picture.convert("RGB"), float)
    top = lambda x: np.interp(x, [0, 78, 118, 136, 146], [706, 660, 668, 690, 740])
    for x in range(0, 147):
        a, b = round(top(x)) - 8, round(LIP(x)) + 1
        if b <= a:
            continue
        t = np.linspace(0, 1, b - a)[:, None]
        data[a:b, x] = np.median(data[a - 64:a - 24, x], 0) * (1 - .05 * t)
    part = data[640:920, :150]
    soft = ndimage.gaussian_filter(part, (3, 0, 0))
    rows, cols = np.mgrid[640:920, :150]
    inside = ((rows > np.vectorize(top)(cols) - 14) & (rows < LIP(cols) - 1))[..., None]
    data[640:920, :150] = np.where(inside, soft, part)
    # The panel line that went behind the piece runs on to the upright seam.
    rows, cols = np.mgrid[640:920, :150].astype(float)
    down = rows - (-203 + .9943 * (1000 - cols))
    own_part = np.clip(127.5 - cols, 0, 1) * np.clip(cols - 42, 0, 1)
    light = np.clip(2.2 - abs(down - 4.8) * .72, 0, 1) * own_part
    line = np.clip(2.1 - abs(down) * .72, 0, 1) * own_part
    data[640:920, :150] += (np.array([240, 239, 226.]) - data[640:920, :150]) * light[..., None] * .8
    data[640:920, :150] *= 1 - .45 * line[..., None]
    rows, cols = np.mgrid[740:925, :150].astype(float)
    edge = np.clip(2.1 - abs(rows - LIP(cols)) * .67, 0, 1)[..., None]     # the painter's dark edge on the skirting
    data[740:925, :150] = data[740:925, :150] * (1 - edge) + INK * edge
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def panel_corner(picture):
    """The panel's top line sloped the wrong way. Its last piece and rounded corner go, and its upright runs on up."""
    data = np.array(picture.convert("RGB"), float)
    line = lambda y: 371.5 + .0725 * (y - 250)
    own = data.copy()
    for y in range(196, 262):                           # clean wall, joined from both sides
        a, b = 286, round(line(y)) + 9
        t = np.linspace(0, 1, b - a)[:, None]
        data[y, a:b] = own[y, a - 6:a].mean(0) * (1 - t) + own[y, b:b + 6].mean(0) * t
    off = np.arange(-8, 9.)
    cut = np.array([[np.interp(line(y) + off, np.arange(2000), own[y, :, c]) for c in range(3)] for y in range(285, 385)])
    shade = np.mean(cut / ((cut[..., :2].mean(-1) + cut[..., -2:].mean(-1)) / 2)[..., None], 0)
    for y in range(66, 262):
        x = np.arange(round(line(y)) - 7, round(line(y)) + 8)
        data[y, x] *= np.stack([np.interp(x - line(y), off, shade[c], left=1, right=1) for c in range(3)], 1)
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def narrow_window(picture, size=.88):
    """Shorten the straight middle of the pipes, draw the window a little smaller, and widen the plain wall."""
    data = np.array(picture.convert("RGB"), float)
    left, right, a, b = 597, 1410, 935, 1068            # the window's outline, and the stretch of pipe to leave out
    wide = (a - left + right - b) * size
    start = 1000 - wide / 2
    join = start + (a - left) * size
    x = np.arange(484, 1517).astype(float)
    first = np.interp(x, [484, start, join + 8], [484, left, a + 8 / size])
    second = np.interp(x, [join - 8, start + wide, 1516], [b - 8 / size, right, 1516])
    share = np.clip((x - join) / 10 + .5, 0, 1)[None, :, None]
    y = np.arange(0, 385).astype(float)
    pick = lambda at: np.stack([ndimage.map_coordinates(data[..., c], np.meshgrid(y, at, indexing="ij"), order=1) for c in range(3)], -1)
    data[:385, 484:1517] = pick(first) * (1 - share) + pick(second) * share
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def engine(picture):
    done = arch.straighten(picture, "right")
    done = arch.clear_line(arch.clear_line(done, "left", 290), "right")
    done = hang.aim_front(loose_piece(panel_corner(done)), "right")
    done = narrow_window(hang.raise_walls(hang.aim_tops(done, "right")))
    done = surround(done, "right")
    flip = no_sill(np.array(ImageOps.mirror(done), float), 34)
    return ImageOps.mirror(Image.fromarray(np.clip(flip + .5, 0, 255).astype("uint8")))


if __name__ == "__main__":
    out = HERE / "doorways"
    out.mkdir(exist_ok=True)
    engine(Image.open(HERE / "textures/J1.webp")).save(out / "J1.webp", quality=88, method=6)
    print("J1", (out / "J1.webp").stat().st_size)
