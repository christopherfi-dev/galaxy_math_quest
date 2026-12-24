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


# Which side doorways each finished painting has. J1 (right) and K1 (left) come with their rooms.
ROOMS = {"breakfast": "both", "F1": "both", "G1": "right", "H1": "both", "H2": "left", "H3": "left"}

if __name__ == "__main__":
    from io import BytesIO
    from pathlib import Path
    import base64, re
    here = Path(__file__).resolve().parent
    html = (here.parent / "2026-12-23-fg/Station.html").read_text()
    (here / "doorways").mkdir(exist_ok=True)
    for name, side in ROOMS.items():
        found = re.search(r'["\s,{]' + name + r'"?:\s*"data:image/\w+;base64,([^"]+)"', html)
        source = BytesIO(base64.b64decode(found[1])) if found else here / "textures" / f"{name}.webp"
        out = here / "doorways" / f"{name}.webp"
        straighten(Image.open(source), side).save(out, quality=88, method=6)
        print(name, side, out.stat().st_size)
