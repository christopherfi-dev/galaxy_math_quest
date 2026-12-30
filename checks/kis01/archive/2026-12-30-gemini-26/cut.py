"""Cut the 26 pictures and the four weapons out of their sheets, at the sizes KIS draws them.

    python3 -B cut.py

Reads originals/ and the weapons sheet. Writes textures/ and textures/sizes.json, which revision/paintings.py uses.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).resolve().parent
OUT = HERE / "textures"
WEAPONS = HERE.parent / "2026-12-29-ship-weapons/fit/cannons.jpeg"
sizes = {}


def clear(image):
    """Take the flat magenta away, and its tint off every soft edge."""
    a = np.asarray(image.convert("RGB")).astype(float)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    pink = np.clip((np.minimum(r, b) - g - 25) / 200, 0, 1)
    alpha = np.where(pink < .08, 1, 1 - pink)
    alpha[pink > .85] = 0
    solid = np.clip(alpha, .05, 1)[..., None]
    colour = np.clip((a - (1 - solid) * np.array([255, 0, 255.])) / solid, 0, 255)
    return Image.fromarray(np.dstack([colour, alpha * 255]).astype("uint8"))


def cell(sheet, columns, rows, n):
    w, h = sheet.width // columns, sheet.height // rows
    x, y = n % columns * w, n // columns * h
    return clear(sheet.crop((x, y, x + w, y + h)))


def bounds(image):
    solid = np.asarray(image)[..., 3] > 60
    ys, xs = np.where(solid.sum(1) > 3)[0], np.where(solid.sum(0) > 3)[0]
    return int(xs[0]), int(ys[0]), int(xs[-1]) + 1, int(ys[-1]) + 1


def together(*images):
    """One box round both of a pair, so nothing jumps when the picture changes."""
    b = [bounds(i) for i in images]
    return min(x[0] for x in b), min(x[1] for x in b), max(x[2] for x in b), max(x[3] for x in b)


def save(name, image, width, quality=88):
    image = image.resize((width, round(width * image.height / image.width)), Image.LANCZOS)
    image.save(OUT / f"{name}.webp", quality=quality, method=4)
    sizes[name] = image.size


def keep(image, shape, inside=True):
    """Keep only what is inside (or outside) a shape."""
    mask = Image.new("L", image.size, 0 if inside else 255)
    ImageDraw.Draw(mask).polygon(shape, fill=255 if inside else 0)
    a = np.asarray(image).copy()
    a[..., 3] = np.minimum(a[..., 3], np.asarray(mask))
    return Image.fromarray(a)


OUT.mkdir(exist_ok=True)
sheet = {n: Image.open(HERE / f"originals/{n}.jpg") for n in ("L1", "L2", "L3", "L4", "M1", "M2", "M3", "M4")}

# Weapons Bay.
for a, b, width, first in (("Drone_rusty", "Drone_awake", 340, 0), ("Ammo_shut", "Ammo_open", 320, 2)):
    pair = [cell(sheet["L1"], 3, 2, first + i) for i in (0, 1)]
    box = together(*pair)
    save(a, pair[0].crop(box), width)
    save(b, pair[1].crop(box), width)
model = cell(sheet["L1"], 3, 2, 4)
save("Model_ship", model.crop(bounds(model)), 260)

# Power Bay. Lamp Bot's four battery lights go on the dark window on its front.
pair = [cell(sheet["L2"], 3, 2, i) for i in (0, 1)]
box = together(*pair)
for name, bot, light in (("LampBot_off", pair[0], "#496784"), ("LampBot_on", pair[1], "#7ef9bb")):
    bot = bot.crop(box)
    draw = ImageDraw.Draw(bot)
    w, h = bot.size
    for i in range(4):
        x = w * (.352 + i * .079)
        draw.rounded_rectangle((x, h * .768, x + w * .056, h * .818), radius=8, fill=light)
    # The same space round him as the drawn one had, so he stays the size he is now.
    tall = round(h / .865)
    frame = Image.new("RGBA", (round(tall * 228 / 199), tall))
    frame.paste(bot, ((frame.width - w) // 2, round(tall * .925) - h))
    save(name, frame, 460)
for name, n, width in (("Tank", 2, 170), ("Fuse_box", 3, 220), ("Steam_pipe", 4, 380), ("Steam", 5, 230)):
    one = cell(sheet["L2"], 3, 2, n)
    save(name, one.crop(bounds(one)), width)

# Launch Bay. The painted targets face left. The practice cannons are on that side, so they turn round.
one = cell(sheet["L3"], 3, 2, 0)
save("Targets", one.crop(bounds(one)).transpose(Image.FLIP_LEFT_RIGHT), 160)

# Shield Bay. The body, the loose arm and the mended arm are three pictures, so the arm can move at the shoulder.
loose, mended = cell(sheet["L3"], 3, 2, 1), cell(sheet["L3"], 3, 2, 2)
u = 1.04
arm = [(x * u, y * u) for x, y in ((593, 428), (610, 413), (630, 270), (745, 270), (745, 442), (650, 462), (602, 480), (592, 474))]
body = keep(mended, arm, inside=False)
box = bounds(body)
save("Bot_body", body.crop(box), 400)
W, H = box[2] - box[0], box[3] - box[1]
hang = [(x * u, y * u) for x, y in ((606, 425), (645, 430), (695, 458), (752, 530), (752, 616), (672, 616), (664, 575), (667, 540), (667, 520), (655, 492), (630, 478), (608, 473))]
for name, image, shape, shoulder in (("Bot_arm_loose", loose, hang, (606, 446)), ("Bot_arm_mended", mended, arm, (590, 452))):
    part = keep(image, shape)
    b = bounds(part)
    save(name, part.crop(b), 170)
    # Where the arm sits, measured from the shoulder in hundredths of the body.
    sizes[name + "_from"] = [round((b[0] - shoulder[0] * u) / W * 100, 2), round((b[1] - shoulder[1] * u) / H * 100, 2),
                             round((b[2] - b[0]) / W * 100, 2), round((b[3] - b[1]) / H * 100, 2)]
sizes["Bot_shoulder"] = [round((590 * u - box[0]) / W * 100, 2), round((452 * u - box[1]) / H * 100, 2)]


# Old Store. The hatch leans back along the left wall, on the same lines as the drawn one it replaces.
def on_left_wall(u, v):
    left, right = 150, 276
    near, far = 1000 - left, 1000 - right
    x = left + (right - left) * u * near / ((1 - u) * far + u * near)
    k = (668 + 141 * v) / (1000 - left)
    y = (-200 + k * (1033.6 - x)) / (1 + .08 * k)
    return x + .08 * (y - 420) - 150, y - 370


def lean(image, scale=2, pad=6):
    corners = [on_left_wall(*c) for c in ((0, 0), (1, 0), (1, 1), (0, 1))]
    left, top = min(x for x, _ in corners) - pad, min(y for _, y in corners) - pad
    right, bottom = max(x for x, _ in corners) + pad, max(y for _, y in corners) + pad
    to = [((x - left) * scale, (y - top) * scale) for x, y in corners]
    w, h = image.size
    rows, want = [], []
    for (x, y), (px, py) in zip(to, ((0, 0), (w, 0), (w, h), (0, h))):
        rows += [[x, y, 1, 0, 0, 0, -px * x, -px * y], [0, 0, 0, x, y, 1, -py * x, -py * y]]
        want += [px, py]
    size = round((right - left) * scale), round((bottom - top) * scale)
    # Shrink first, so the slats stay clean.
    out = image.transform((size[0] * 2, size[1] * 2), Image.PERSPECTIVE,
                          np.linalg.solve(np.array(rows), np.array(want)) * [.5, .5, 1, .5, .5, 1, .5, .5], Image.BICUBIC)
    return out, [round(left, 1), round(top, 1), round(right - left, 1), round(bottom - top, 1)], size[0]


pair = [cell(sheet["L3"], 3, 2, i) for i in (3, 4)]
box = together(*pair)
shut, up = (i.crop(box) for i in pair)
# The yellow switch is what a child presses, so it is drawn larger than it was painted.
w, h = shut.size
part = shut.crop((round(w * .68), round(h * .505), round(w * .818), round(h * .69)))
part = part.resize((round(part.width * 1.55), round(part.height * 1.45)), Image.LANCZOS)
shut.alpha_composite(part, (round(w * .735 - part.width / 2), round(h * .615 - part.height / 2)))
for name, image in (("Hatch_shut", shut), ("Hatch_open", up)):
    out, sizes["Hatch_at"], width = lean(image)
    save(name, out, width, 92)

# Navigation Bay.
one = cell(sheet["L3"], 3, 2, 5)
save("Trolley", one.crop(bounds(one)), 560)

# The Bag.
for n, name in enumerate(("Star_chart", "Oil_can", "Fuse")):
    one = cell(sheet["L4"], 3, 1, n)
    one = one.crop(bounds(one))
    side = round(max(one.size) * 1.04)
    square = Image.new("RGBA", (side, side))
    square.paste(one, ((side - one.width) // 2, (side - one.height) // 2))
    save(name, square, 260)

# The opening. The station's wheel and its two panels are separate, so only the wheel turns.
save("Earth_help", sheet["M1"], 1600, 80)
save("Second_home", sheet["M2"], 1600, 80)
W, H = sheet["M3"].size
station = clear(sheet["M3"].crop((0, 0, W, H // 2 - 20)))
station = station.crop(bounds(station))
w, h = station.size
yy, xx = np.mgrid[0:h, 0:w]
away = np.hypot(xx - w / 2 + .5, yy - h / 2 + .5)
a = np.asarray(station)
wheel, panels = a.copy(), a.copy()
wheel[..., 3] = np.minimum(a[..., 3], np.clip((h / 2 + 1 - away) * 255, 0, 255)).astype("uint8")
panels[..., 3] = np.where(away < h / 2 + 4, 0, a[..., 3])
save("Station_wheel", Image.fromarray(wheel).crop(((w - h) // 2, 0, (w + h) // 2, h)), 560)
save("Station_panels", Image.fromarray(panels), 1190)
for name, box, width in (("Shuttle", (0, H // 2 - 20, W // 2, H), 460), ("Earth", (W // 2, H // 2 - 20, W, H), 820)):
    one = clear(sheet["M3"].crop(box))
    save(name, one.crop(bounds(one)), width)

# Five galaxies, each lifted off its dark sky, so the game can put one above each name.
W, H = sheet["M4"].size
q = round(W * .125)
yy, xx = np.mgrid[0:2 * q, 0:2 * q]
edge = np.clip((1 - np.hypot(xx - q, yy - q) / q) * 5, 0, 1)
for name, (x, y) in {"numerix": (.2, .313), "databa": (.6, .222), "patternox": (.835, .388), "geometrica": (.243, .745), "metrica": (.735, .755)}.items():
    x, y = round(x * W), round(y * H)
    a = np.zeros((2 * q, 2 * q, 3))
    part = np.asarray(sheet["M4"].crop((x - q, y - q, x + q, y + q)).convert("RGB")).astype(float)
    a[:part.shape[0], :part.shape[1]] = part
    glow = np.clip(np.max(a - np.array([14, 20, 44]), axis=2) / 70, 0, 1) * edge
    save("Galaxy_" + name, Image.fromarray(np.dstack([a, glow * 255]).astype("uint8")), 340, 82)

# The four ship weapons: red, green, blue, gold. The far one shows only its front, a little darker, behind the hull.
sheet = Image.open(WEAPONS)
for n in range(4):
    one = cell(sheet, 2, 2, n)
    one = one.crop(bounds(one))
    save(f"Weapon_{n}", one, 420)
    far = np.asarray(one.crop((round(one.width * .72), 0, one.width, one.height))).copy()
    far[..., :3] = (far[..., :3] * .83).astype("uint8")
    save(f"Weapon_{n}_far", Image.fromarray(far), 118)

(OUT / "sizes.json").write_text(json.dumps(sizes, indent=1) + "\n", encoding="utf8")
print(len(list(OUT.glob("*.webp"))), "pictures,", sum(p.stat().st_size for p in OUT.glob("*.webp")) // 1024, "KB")
