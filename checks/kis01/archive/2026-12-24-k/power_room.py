"""Fit Marc's K2 painting to the one far point, room (1000, -200), like the rooms before it.

The floor, the skirting and the two big wall frames already ran there. The ceiling didn't: slanted glass
and struts, seen from below, zigzagged over a floor seen from above. The side walls and the two corner
posts now run straight up out of the picture. The cable trays stay on the walls, aimed at the far point.
The doorway, the two floor recesses, the green insulators and the pipes are as painted.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

HERE = Path(__file__).resolve().parent
FAR = (1000, -200)


def line(x, a, b):
    """The straight line through a and b, at x."""
    return a[1] + (x - a[0]) * (b[1] - a[1]) / (b[0] - a[0])


def aimed(x, a):
    return line(x, a, FAR)


def post(y):
    """The corner post's left edge, right edge, and how far it leans, going up."""
    return 397 + .076 * (y - 133), 458 + .084 * (y - 133)


def left_wall(picture):
    data = np.array(picture.convert("RGB"), float)
    own = data.copy()
    H, W = 520, 470
    y, x = np.mgrid[0:H, 0:W].astype(float)

    # 1. Tilt the tray and the frame's top. Each painted line moves to its aimed height, and
    #    everything between two lines stretches with them.
    tray, foot = (0, 207), (0, 297)
    painted = [line(x, tray, (387, 73)), line(x, foot, (397, 131)), line(x, (100, 302), (322, 187)), line(x, (100, 338), (330, 214))]
    wanted = [aimed(x, tray), aimed(x, foot), painted[2] - .052 * (x - 100).clip(0), painted[3] - .062 * (x - 100).clip(0)]
    # The frame's far post keeps its place. Its rounded corner moves with the top.
    floor = painted[3] + 170
    src = np.zeros_like(y)
    knots = np.stack([wanted[0] - 400, *wanted, floor])
    olds = np.stack([painted[0] - 400, *painted, floor])
    for i in range(len(knots) - 1):
        share = (y - knots[i]) / (knots[i + 1] - knots[i])
        inside = (y >= knots[i]) & (y < knots[i + 1])
        src[inside] = (olds[i] + share * (olds[i + 1] - olds[i]))[inside]
    src[y >= floor] = y[y >= floor]
    left, right = post(y)
    wall = np.stack([ndimage.map_coordinates(own[..., c], [src, x], order=1, mode="nearest") for c in range(3)], -1)

    # 2. Clean wall above the tray, in the wall's own colour, with its one seam carried up.
    cream = np.zeros((W, 3))
    for px in range(W):
        a = int(line(min(px, 380), foot, (397, 131))) + 14
        cream[px] = np.median(own[a:a + 14, min(px, 380)], 0)
    cream[:57] = cream[57]
    cream = ndimage.gaussian_filter1d(cream, 30, axis=0, mode="nearest")
    seam = np.median(own[330:600, 34:54], 0)
    seam = np.minimum(seam / np.linspace(seam[0], seam[-1], 20), 1.012)
    clean = np.repeat(cream[None], H, 0) * (1 - .09 * np.clip(1 - y / 200, 0, 1))[..., None]
    clean[:, 34:54] *= seam[None]
    over = np.clip((wanted[0] - y) / 1.4 + .5, 0, 1)[..., None]
    # A light shadow line sits along the tray's top edge.
    clean *= 1 - .10 * np.exp(-((wanted[0] - y).clip(0) / 5))[..., None]
    wall = wall * (1 - over) + clean * over

    # 3. The post goes straight up. Its plain part, below the cable plates, is carried to the top.
    rows = np.arange(186, 236)
    u = np.arange(0, 66)
    strip = np.mean([np.stack([np.interp(post(r)[0] - 2 + u * (post(r)[1] - post(r)[0] + 4) / 65, np.arange(2000), own[r, :, c]) for c in range(3)], -1) for r in rows], 0)
    place = (x - left + 2) * 65 / (right - left + 4)
    upright = np.stack([np.interp(place, u, strip[:, c]) for c in range(3)], -1)
    upright *= (1 - .08 * np.clip(1 - y / 180, 0, 1))[..., None]
    grow = np.clip((186 - y) / 24, 0, 1)[..., None]

    # 4. The back wall behind the old strut, from the plain wall beside it on the same row.
    back = own[:H, :600].copy()
    cut = np.array([527 - .78 * r + 9 for r in range(98)])   # just past the strut's right edge and its ink
    cut[:44] = np.minimum(cut[:44], 526)                    # in the blue band, stop at the cables
    plain = np.array([np.median(own[r, 562:586], 0) if r < 44 else own[r, int(cut[r]) + 1:int(cut[r]) + 11].mean(0) for r in range(98)])
    plain[62:] = ndimage.gaussian_filter1d(plain[62:], 6, axis=0, mode="nearest")
    for r in range(98):
        cols = np.arange(int(post(r)[1]) - 2, int(cut[r]) + 5)
        t = np.clip((cut[r] + 4 - cols) / 4, 0, 1)[:, None]
        back[r, cols] = back[r, cols] * (1 - t) + plain[r] * (1 - .05 * np.clip((500 - cols) / 60, 0, 1))[:, None] * t
    out = data.copy()
    out[:134, 440:600] = back[:134, 440:600]
    on_wall = np.clip(left - x, 0, 1)[..., None] * (y < 510)[..., None]
    out[:H, :W] = wall * on_wall + out[:H, :W] * (1 - on_wall)
    on_post = (np.clip(x - left + 1.5, 0, 1) * np.clip(right + 1.5 - x, 0, 1))[..., None] * grow
    plate = fitting(own)
    shape = plate[:H, :W, None]
    out[:H, :W] = out[:H, :W] * (1 - on_post * (1 - shape)) + upright * on_post * (1 - shape)
    # The upper cable ran into the strut. It now ends in a copy of the lower cable's plate,
    # and the copy bends down a little to meet the painted cable.
    yy, xx = np.mgrid[0:134, 0:490].astype(float)
    bend = np.clip((xx - 440) / 34, 0, 1) ** 2
    top, foot = 107.2 + .6 * bend, 119.8 + 2.6 * bend                   # the cable's inked edges
    at = 150.2 + (yy - top) * (162.8 - 150.2) / (foot - top)
    lift = lambda c, rows: ndimage.map_coordinates(c, [rows, xx], order=1, mode="nearest")
    # The strut's last ink goes first, but not the cable itself.
    for r in range(93, 126):
        cols = np.arange(int(post(r)[1]) + 2, 476)
        near = np.where((r < top[r, cols] - 2.5) | (r > foot[r, cols] + 3), 1, 0) * np.clip((476 - cols) / 9, 0, 1)
        clean = out[96, 470:478].mean(0) if r < 112 else own[127, 470:478].mean(0)
        out[r, cols] = out[r, cols] * (1 - near[:, None]) + clean * near[:, None]
    cord = np.clip(yy - top + 1, 0, 1) * np.clip(foot + 1 - yy, 0, 1) * np.clip((xx - 434) / 2, 0, 1) * np.clip((478 - xx) / 8, 0, 1)
    tag = np.zeros(own.shape[:2])
    tag[142:172, 423:437] = 1
    for shape, rows in ((lift(ndimage.gaussian_filter(tag, .5), yy + 43), yy + 43), (cord, at)):
        copy = np.stack([lift(own[..., c], rows) for c in range(3)], -1)
        out[:134, :490] = out[:134, :490] * (1 - shape[..., None]) + copy * shape[..., None]
    return Image.fromarray(np.clip(out + .5, 0, 255).astype("uint8"))


def fitting(own):
    """Where the lower cable's plate and its end are, on the post."""
    shape = np.zeros(own.shape[:2])
    shape[142:172, 423:438] = 1
    shape[149:163, 434:464] = 1
    return ndimage.gaussian_filter(shape, .5)


def clean_tile(picture):
    """A rust stain framed one floor tile by the left wall. It looked like a loose tile, but nothing is there."""
    data = np.array(picture, float)
    y0, y1, x0, x1 = 770, 905, 300, 450
    part = data[y0:y1, x0:x1]
    rust = part[..., 0] - part[..., 2]
    plain = np.median(rust[:20])
    stain = ndimage.binary_dilation(rust > plain + 9, iterations=5)
    yy, xx = np.mgrid[y0:y1, x0:x1]
    # The tile's own lines stay: one across at 801 and one down, from (430, 800) to (350, 951).
    down = np.abs(xx - (430 - (yy - 800) * .53)) < 5
    across = np.abs(yy - 801.5) < 4
    soft = np.stack([ndimage.gaussian_filter(np.where(stain | down | across, 0, part[..., c]), 9) /
                     np.maximum(ndimage.gaussian_filter((~(stain | down | across)).astype(float), 9), 1e-3) for c in range(3)], -1)
    fixed = soft.copy()
    # Lines are copied from clean stretches of the same line, as light and dark on the plain tile.
    row = data[y0:y1, 500:560].mean(1) / data[y0:y1, 500:560].mean(1)[[8]]
    fixed[across] = (soft * (row / np.median(row[:20], 0))[:, None])[across]
    for y in range(y1 - y0):
        c = 430 - (y + y0 - 800) * .53
        far = [np.interp(np.arange(-6, 7) + 430 - (r - 800) * .53, np.arange(2000), data[r].mean(1)) for r in range(906, 940)]
        line = np.mean(far, 0) / np.mean(np.array(far)[:, [0, 1, -2, -1]])
        if y + y0 > 806:
            fixed[y] *= np.interp(np.arange(x0, x1) - c, np.arange(-6, 7), line, left=1, right=1)[:, None]
    share = ndimage.gaussian_filter(stain.astype(float), 1.5)[..., None]
    data[y0:y1, x0:x1] = part * (1 - share) + fixed * share
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def flat_board(tile):
    """The circuit board was painted lying back. Turn it to face us, so the wall can tilt it."""
    w, h = 420, 400
    quad = [(38, 1), (410, 1), (450, 229), (-2, 229)]
    rows, right = [], []
    for (u, v), (x, y) in zip([(0, 0), (w, 0), (w, h), (0, h)], quad):
        rows += [[u, v, 1, 0, 0, 0, -x * u, -x * v], [0, 0, 0, u, v, 1, -y * u, -y * v]]
        right += [x, y]
    turn = np.linalg.solve(np.array(rows, float), np.array(right, float))
    return tile.convert("RGBa").transform((w, h), Image.PERSPECTIVE, list(turn), Image.BICUBIC).convert("RGBA")


def power(picture):
    img = picture.convert("RGB")
    for _ in range(2):
        img = ImageOps.mirror(left_wall(img))
    return clean_tile(img)


if __name__ == "__main__":
    out = HERE / "doorways"
    power(Image.open(HERE / "textures/K2.webp")).save(out / "K2.webp", quality=88, method=6)
    flat_board(Image.open(HERE / "textures/K4_3.webp")).save(out / "K4_3.webp", quality=90, method=6)
    print("K2", (out / "K2.webp").stat().st_size)
