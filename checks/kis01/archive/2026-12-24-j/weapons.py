"""Fit Marc's J2 painting, the Weapons Bay, to the one far point, room (1000, -200), like the rooms before it.

The skirting and the padding already run to that point. The side ceilings sloped the other way, so the walls
now carry straight on up past the top of the picture, as they do in every other room.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageOps

HERE = Path(__file__).resolve().parent
RAIL = np.array([88, 40, 52.])                         # the red rail's dark edge
RED = lambda x: 107 - .5125 * (x - 455)                # the red rail's top edge on the left wall
CORNER = lambda y: 455 + .109 * (y - 110)              # where the left wall meets the back wall
CEILING = lambda x: 62 + .188 * x                      # the painted ceiling's lower edge


def side(picture):
    """The left wall, up to the top of the picture, and the back wall's top running on to the corner."""
    old = np.array(picture.convert("RGB"), float)
    data = old.copy()
    # The back wall's cream strip and blue beam run on to the corner.
    for y in range(0, 105):
        c = round(CORNER(y))
        end = 492 if y < 72 else 486
        if y < 72:
            data[y, c:end] = old[y, 1000 - 460 if 14 <= y <= 40 else 488:][:6].mean(0) if not 8 <= y <= 46 else old[7, 488:494].mean(0) * (1 - (y - 8) / 38) + old[47, 488:494].mean(0) * (y - 8) / 38
        else:
            data[y, c:end] = old[y, 488:496].mean(0)
    # The cream wall. Each seam carries on up, leaning as it leans below.
    for x in range(0, 470):
        for y in range(0, 210):
            if x >= CORNER(y) or y > RED(x) - 1:
                continue
            low = CEILING(x) + 19
            if y >= low and x < 326:
                continue
            from_x = min(x + .118 * (low - y), 322) if y < low else 322
            row = CEILING(from_x) + 19
            a, f = int(from_x), from_x % 1
            rows = slice(round(row), round(row) + 5)
            data[y, x] = (old[rows, a] * (1 - f) + old[rows, a + 1] * f).mean(0)
            data[y, x] *= (1 - .09 * max(0, 1 - y / 121)) * (1 - .06 * np.clip((x - 322) / 120, 0, 1))
    return data


def mask(shape, width=0, box=(330, 100, 470, 210), k=8):
    """A smooth-edged shape or line, as shares from 0 to 1."""
    l, t, r, b = box
    sheet = Image.new("L", ((r - l) * k, (b - t) * k))
    points = [((x - l) * k, (y - t) * k) for x, y in shape]
    pen = ImageDraw.Draw(sheet)
    pen.line(points, 255, round(width * k), joint="curve") if width else pen.polygon(points, 255)
    return np.array(sheet.resize((r - l, b - t), Image.BOX), float)[..., None] / 255


HOOK = [(369.3, 152), (370, 146.5), (377, 141), (386, 138), (394, 137.2), (399.5, 139.5), (402.5, 145), (404, 154)]


def edges(data, old):
    """The steel clamp hooks over the rail, and the rail's top edge runs to the corner. The ceiling cut both off."""
    part = data[100:210, 330:470]
    was = old[100:210, 330:470]

    def lay(share, colour):
        part[:] = part * (1 - share) + colour * share

    lay(mask([(330, RED(330) - .4), (372, RED(372) - .4), (372, 210), (330, 210)]), was)
    lay(mask([(330, RED(330) + 1.6), (371, RED(371) + .4)], 2.2), RAIL)
    lay(mask([(398, RED(398) + 1.5), (455, RED(455) + 1.5), (455, 210), (398, 210)]), was)
    lay(mask([(x, RED(x) + .4) for x in (400, 456)], 2.6), RAIL)
    lay(mask(HOOK + [(405, 176), (372, 176)]), was)
    lay(mask(HOOK, 2.2), np.array([62, 72, 90.]))
    corner = mask([(CORNER(y) - .5, y) for y in (-4, 108)], 2.4, (430, 0, 470, 110))
    part = data[0:110, 430:470]
    lay(corner, np.array([44, 66, 92.]))
    return data


def weapons(picture):
    img = picture.convert("RGB")
    for _ in range(2):                                  # the left wall, then its mirror
        old = np.array(img, float)
        data = edges(side(img), old)
        img = ImageOps.mirror(Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8")))
    return img


if __name__ == "__main__":
    out = HERE / "doorways"
    out.mkdir(exist_ok=True)
    weapons(Image.open(HERE / "textures/J2.webp")).save(out / "J2.webp", quality=88, method=6)
    print("J2", (out / "J2.webp").stat().st_size)
