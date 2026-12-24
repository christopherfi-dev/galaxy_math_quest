"""Straighten the painted side doorway.

Marc, 24 December: "Left door doesn't align with the blue outline." The near
post leaned into the room and had a kink. It now runs beside the blue panel and
meets the floor on the same line as the sill. Nothing else in the picture moves.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageOps
from scipy import ndimage, spatial

# (from, to) in the 2000 x 1125 room, for a doorway on the left wall.
MOVE = [((137, 379), (131, 346)), ((111, 470), (109, 402)), ((178, 859), (120, 929)),   # post, outer edge
        ((174, 403), (168, 374)), ((153, 478), (149, 428)), ((206, 825), (151, 896))]   # post, inner edge
KEEP = [(334, 235), (373, 280), (403, 568), (384, 595), (318, 288), (345, 584), (330, 440)]
FLOOR = [((214, 832), (159, 903)), ((392, 602), (392, 602))]     # a little floor beside the sill


def straighten(picture, sides="left"):
    img = picture.convert("RGB")
    if sides == "right":
        return ImageOps.mirror(straighten(ImageOps.mirror(img)))
    if sides == "both":
        return straighten(straighten(img), "right")
    k = img.width / 2000        # Dining Hall's painting is larger
    old = np.array([a for a, _ in MOVE] + KEEP + [a for a, _ in FLOOR], float) * k
    new = np.array([b for _, b in MOVE] + KEEP + [b for _, b in FLOOR], float) * k
    kept = new[len(MOVE):]
    sill = np.array([1.7, 1.4]) * k         # keep the whole of the dark line under the sill
    outline = np.array([new[i] for i in (0, 1, 2)] + [new[5] + sill, kept[3] + sill] + [kept[i] for i in (2, 1, 0)])
    x0, y0, x1, y1 = (round(v * k) for v in (60, 200, 420, 950))
    ys, xs = np.mgrid[y0:y1, x0:x1]
    at = np.stack([xs.ravel(), ys.ravel()], 1).astype(float)
    mesh = spatial.Delaunay(new)
    tri = mesh.find_simplex(at)
    t = mesh.transform[tri]
    b = np.einsum("nij,nj->ni", t[:, :2], at - t[:, 2])
    w = np.c_[b, 1 - b.sum(1)]
    back = np.einsum("ni,nij->nj", w, old[mesh.simplices[tri]])
    data = np.array(img, float)
    moved = np.stack([ndimage.map_coordinates(data[..., c], [back[:, 1], back[:, 0]], order=1, mode="nearest") for c in range(3)], 1)
    here = np.s_[y0:y1, x0:x1]

    def layer(draw):
        big = Image.new("L", ((x1 - x0) * 4, (y1 - y0) * 4))
        draw(ImageDraw.Draw(big), lambda points: [((x - x0) * 4, (y - y0) * 4) for x, y in points])
        return np.asarray(big.resize((x1 - x0, y1 - y0), Image.LANCZOS), float)[..., None] / 255

    # The old foot left a thin mark on the floor. Use the floor right beside it.
    foot = layer(lambda d, at: d.line(at([(180 * k, 867 * k), (226 * k, 808.5 * k)]), fill=255, width=round(54 * k)))
    along = data[y0 + round(6 * k):y1 + round(6 * k), x0 + round(8 * k):x1 + round(8 * k)]
    data[here] = data[here] * (1 - foot) + along * foot
    # The old post left its shadow on the wall. Continue the clean wall beside it.
    for y in range(round(385 * k), round(590 * k)):
        fade = min(1, (y - 385 * k) / (25 * k), (590 * k - y) / (30 * k))
        near = np.interp(y, [402 * k, 929 * k], [109 * k, 120 * k]) if y > 402 * k else np.interp(y, [346 * k, 402 * k], [131 * k, 109 * k])
        a, b = round(98 * k), round(near + 2 * k)
        clean = data[y, a - round(2 * k):a + 1].mean(0)
        t = fade * np.clip((np.arange(a, b) - a + 1) / (3 * k), 0, 1)[:, None]
        data[y, a:b] = data[y, a:b] * (1 - t) + clean * t
    # The moved doorway, then one dark edge like the painter's.
    inside = layer(lambda d, at: d.polygon(at(outline), fill=255)) * (tri >= 0).reshape(y1 - y0, x1 - x0, 1)
    data[here] = data[here] * (1 - inside) + moved.reshape(y1 - y0, x1 - x0, 3) * inside
    edge = layer(lambda d, at: d.line(at([(332 * k, 235 * k)] + [tuple(new[i]) for i in (0, 1, 2, 5)]), fill=255, width=round(14 * k), joint="curve"))
    edge = edge * np.clip((322 * k - np.arange(x0, x1)) / (45 * k), 0, 1)[None, :, None]     # join the painter's own line
    data[here] = data[here] * (1 - edge) + np.array([27, 44, 68.]) * edge
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def clear_line(picture, side, end=None, over_door=False):
    """Paint out the thin panel line high on a side wall, and run its uprights up to the ceiling.

    Marc, 24 December: "The 3-D depth perspective seems off with how they're drawing the
    lines?" This line fell towards the back wall. The door tops, bands and floor all rise.
    """
    img = picture.convert("RGB")
    if side == "right":
        return ImageOps.mirror(clear_line(ImageOps.mirror(img), "left", end, over_door))
    k = img.width / 2000
    data = np.array(img, float)
    line = lambda x: 138 + .2138 * x
    ceiling = lambda x: 62 + .183 * x
    door = (lambda x: 337.5 - .46 * x) if end is None or end < 200 else (lambda x: 2000)
    def bridge(row, a, b):          # join both sides of a gap in one row or column
        t = np.linspace(0, 1, b - a + 1)[:, None]
        row[a:b + 1] = row[max(0, a - 2):a + 1].mean(0) * (1 - t) + row[b:b + 3].mean(0) * t
    def upright(x_at, sample, top, bottom):     # copy the painter's own upright line higher
        reach = round(9 * k)
        off = np.arange(-reach, reach + 1.)
        cut = []
        for y in range(round(sample[0] * k), round(sample[1] * k)):
            x = x_at(y / k) * k
            strip = np.stack([np.interp(x + off, np.arange(img.width), data[y, :, c]) for c in range(3)], 1)
            cut.append(strip / ((strip[:2].mean(0) + strip[-2:].mean(0)) / 2))
        shade = np.mean(cut, 0)
        for y in range(round(top * k), round(bottom * k)):
            x = x_at(y / k) * k
            a, b = int(x) - reach, int(x) + reach + 1
            bridge(data[y], a, b)
            here = np.stack([np.interp(np.arange(a, b + 1) - x, off, shade[:, c]) for c in range(3)], 1)
            data[y, a:b + 1] *= 1 + (here - 1) * min(1, (y - top * k) / (6 * k))
    # The first upright gets out of the way while the line goes.
    for y in range(round(134 * k), round(168 * k)):
        bridge(data[y], round(33 * k), round(53 * k))
    for px in range(0, round((end or 306) * k)):
        x = px / k
        top, bottom = round((line(x) - 8) * k), round(min(line(x) + 8, door(x) - 1.6) * k)
        if bottom <= top:
            break
        if door(x) > line(x) + 14:
            bridge(data[:, px], top, bottom)
        else:
            data[top:bottom + 1, px] = data[top - 2:top + 1, px].mean(0)
    upright(lambda y: 43, (175, 215), ceiling(43) + 2, 168)
    if end and end > 200:           # the Shield wall's line turned a corner here
        for y in range(round(190 * k), round((236 if over_door else 240) * k)):
            bridge(data[y], round(296 * k), round((340 + .095 * (y / k - 225)) * k))
        if not over_door:
            upright(lambda y: 330 + .095 * (y - 225), (250, 330), ceiling(320) + 2, 240)
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


# Walls whose panel line goes: (side, where it stops if a doorway doesn't end it, whether it bends down to a door).
LINES = {"breakfast": [("left", None), ("right", 134)], "F1": [("left", None), ("right", None)],
         "G1": [("left", 304), ("right", 304, True)], "H1": [("left", None), ("right", None)], "H2": [("left", None)]}

# Which side doorways each finished painting has. J1 (right) and K1 (left) come with their rooms.
ROOMS = {"breakfast": "both", "F1": "both", "G1": "right", "H1": "both", "H2": "left", "H3": "left"}

if __name__ == "__main__":
    from io import BytesIO
    from pathlib import Path
    import base64, re
    import hang
    from surround import surround
    from pad import pad
    here = Path(__file__).resolve().parent
    html = (here.parent / "2026-12-23-fg/Station.html").read_text()
    (here / "doorways").mkdir(exist_ok=True)
    for name, side in ROOMS.items():
        found = re.search(r'["\s,{]' + name + r'"?:\s*"data:image/\w+;base64,([^"]+)"', html)
        source = BytesIO(base64.b64decode(found[1])) if found else here / "textures" / f"{name}.webp"
        out = here / "doorways" / f"{name}.webp"
        done = straighten(Image.open(source), side)
        for wall in LINES.get(name, []):
            done = clear_line(done, *wall)
        if name == "breakfast":
            done = hang.dining_hall(done)
            hall = Image.open(source).convert("RGB")
            done = surround(done, side)
        else:
            if name in ("F1", "H1", "H2"):
                done = hang.aim_front(done, side)
            done = hang.raise_walls(hang.aim_tops(done, side, framed=name != "G1"), beam=536 if name == "F1" else 508)
            if name in ("F1", "H1", "H2"):      # the Trophy Room's bronze frame waits for its room
                done = surround(done, side)
            if name == "H2":
                done = pad(done)
        done.save(out, quality=88, method=6)
        print(name, side, out.stat().st_size)
    found = re.search(r'["\s,{]G3"?:\s*"data:image/\w+;base64,([^"]+)"', html)
    hang.store(Image.open(BytesIO(base64.b64decode(found[1]))), hall).save(here / "doorways/G3.webp", quality=88, method=6)
