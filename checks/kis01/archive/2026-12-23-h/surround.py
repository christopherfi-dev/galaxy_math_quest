"""Redraw the outer frame of a side doorway, so it sits evenly round the door and stands on the floor.

Marc, 24 December: "Why is the left door off?" and "The top left corner of the door looked weird".
The painted outer frame stopped partway down the wall. Its gap was wide on the near side and thin
on the far side, and its round corners didn't match the door's cut corners. The door itself stays.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy import ndimage

FAR = (1000, -200)
RAIL = 950              # the front rail hides anything lower
# The door's own frame, as painted: near foot, near post, cut corner, top, cut corner, far post, far foot.
DOOR = [(120, 929), (109, 402), (131, 346), (326, 226), (343, 232), (372, 268), (402, 566), (388, 594), (152, 897)]
EDGE, METAL = .135, .066        # how far the frame reaches past the door, and how wide its metal is
TOP, TOP_METAL = .135, .066


def meet(p, q, r, s):
    a = np.array([[q[1] - p[1], p[0] - q[0]], [s[1] - r[1], r[0] - s[0]]], float)
    return np.linalg.solve(a, [a[0] @ np.array(p, float), a[1] @ np.array(r, float)])


def wall():
    """Turns a place on the flat wall into a place in the picture. The door is (0,0) to (1,1)."""
    near, far, top, floor = ((109, 402), (120, 929)), ((372, 268), (402, 566)), ((131, 346), FAR), ((120, 930), FAR)
    quad = [meet(*near, *top), meet(*far, *top), meet(*far, *floor), meet(*near, *floor)]
    rows, right = [], []
    for (u, v), (x, y) in zip([(0, 0), (1, 0), (1, 1), (0, 1)], quad):
        rows += [[u, v, 1, 0, 0, 0, -u * x, -v * x], [0, 0, 0, u, v, 1, -u * y, -v * y]]
        right += [x, y]
    h = np.append(np.linalg.solve(np.array(rows, float), np.array(right, float)), 1).reshape(3, 3)
    def at(points):
        p = np.c_[np.array(points, float), np.ones(len(points))] @ h.T
        return p[:, :2] / p[:, 2:]
    at.h = h
    return at


# The door's own cut corners, on the flat wall: how far in along the top, and how far down the post.
CUTS = None


def cuts(at):
    """Read both cut corners off the painted door, so the frame's corners run beside them."""
    flat = np.linalg.inv(at.h)
    def back(x, y):
        p = flat @ [x, y, 1]
        return p[0] / p[2], p[1] / p[2]
    (a, b), (c, d) = back(131, 346), back(109, 402)
    (e, f), (g, h) = back(343, 232), back(372, 268)
    # Carry the far cut on to the door's top line and far post.
    return (a, d), (1 - e - f * (e - g) / (f - h) * -1 if abs(f) > .002 else 1 - e, h + (1 - g) * (h - f) / (g - e))


def ring(t, near=0., far=0., top=0.):
    """One line round the door. `t` is 1 at the frame's outer edge and 0 at the door.

    Every edge and both cut corners move out by the same share, so the gap stays even.
    `near`, `far` and `top` pull one side in, to show the thickness of the metal.
    """
    pts = [(-EDGE * t + near, 1)]
    corner = []
    for a, b in CUTS:
        a, b = a / EDGE, b / TOP                    # in frame widths
        reach = 1 - t * np.hypot(1 / a, 1 / b)
        corner.append((a * (reach + t / b) * EDGE, b * (reach + t / a) * TOP))
    (na, nb), (fa, fb) = corner
    up = -TOP * t + top
    pts += [(-EDGE * t + near, nb), (na, up), (1 - fa, up), (1 + EDGE * t - far, fb), (1 + EDGE * t - far, 1)]
    out = [pts[0]]
    for i in (1, 2, 3, 4):                          # soften each bend a little
        p, q, r = np.array(pts[i - 1]), np.array(pts[i]), np.array(pts[i + 1])
        soft = .016
        s, e = q + (p - q) / np.linalg.norm(p - q) * soft, q + (r - q) / np.linalg.norm(r - q) * soft
        out += [tuple((1 - w) ** 2 * s + 2 * w * (1 - w) * q + w * w * e) for w in np.linspace(0, 1, 8)]
    return out + [pts[-1]]


GREY = dict(side=(112, 120, 132), face=(184, 187, 193), line=(88, 99, 118), panel=(70, 110, 162), shade=(36, 66, 112), deep=(30, 56, 98))


def surround(picture, sides="left", paint=GREY, lip=lambda x: 917 - 1.117 * x):
    """`paint` is the frame's colours. `lip` is the near skirting's top, or None to leave it as painted."""
    img = picture.convert("RGB")
    if sides == "both":
        return surround(surround(img, "left", paint, lip), "right", paint, lip)
    if sides == "right":
        return ImageOps.mirror(surround(ImageOps.mirror(img), "left", paint, lip))
    k, s = img.width / 2000, 4
    global CUTS
    at = wall()
    CUTS = cuts(at)
    W, H = round(480 * k), round(RAIL * k)
    data = np.array(img, float)
    part = data[:H, :W].copy()

    def layer(draw, blur=0):
        big = Image.new("L", (W * s, H * s))
        draw(ImageDraw.Draw(big))
        small = big.resize((W, H), Image.LANCZOS)
        return np.asarray(small.filter(ImageFilter.GaussianBlur(blur * k)) if blur else small, float)[..., None] / 255
    big = lambda pts: [(x * k * s, y * k * s) for x, y in pts]
    fill = lambda pts, blur=0: layer(lambda d: d.polygon(big(pts), fill=255), blur)
    line = lambda pts, wide: layer(lambda d: d.line(big(pts), fill=255, width=round(wide * k * s), joint="curve"))
    def put(colour, mask):
        nonlocal part
        part = part * (1 - mask) + np.asarray(colour, float) * mask

    hole = 1 - METAL / EDGE
    outer = at(ring(1))
    inner = at(ring(hole))
    door = fill(DOOR)
    # Clean wall where the old round frame showed past the new one.
    old = [(47, 690), (47, 360), (52, 316), (76, 286), (300, 166), (330, 152), (360, 156), (384, 174), (394, 206), (402, 330), (60, 690)]
    new = fill(outer)[..., 0]
    gone = (fill(old)[..., 0] > .02) & (new < .98)
    fixed = part.copy()
    for y in np.where(gone.any(1))[0]:               # start from the clean wall on the row's own side
        xs = np.where(gone[y])[0]
        for run in np.split(xs, np.where(np.diff(xs) > 1)[0] + 1):
            left = part[y, max(0, run[0] - 4):max(1, run[0] - 1)].mean(0)
            right = part[y, run[-1] + 2:run[-1] + 5].mean(0)
            clear = new[y, run[-1] + 2:run[-1] + 5].max() < .02
            fixed[y, run] = left if run[0] < W * .4 or not clear else right
    for _ in range(90):
        soft = np.stack([ndimage.uniform_filter(fixed[..., c], 5) for c in range(3)], -1)
        fixed[gone] = soft[gone]
    part = np.where(gone[..., None], fixed, part)

    # Beside the near leg the painted skirting stood twice as tall as it does past the far leg.
    # Its top now runs to the far point too. The wall carries on down to it.
    for px in range(0, round(60 * k) if lip else 0):
        x = px / k
        a, b = round((min(718 - .72 * x, 700) - 34) * k), round(lip(x) * k)
        clean = part[a - round(6 * k):a, px].mean(0)
        part[a:b, px] = clean * (1 - .05 * np.linspace(0, 1, b - a)[:, None])
    painted = np.array(img, float)[:H, :W]
    if lip:
        part = part * (1 - (edge := line([(-4, lip(-4) + 1), (62, lip(62) + 1)], 3))) + np.array([27, 44, 68.]) * edge
        painted = np.where(fill([(-4, 600), (60, 600), (60, lip(60) + 3), (-4, lip(-4) + 3)]) > 0, part, painted)
    # The metal: a dark side edge, then a bright face with soft bands of light along it.
    put(paint["side"], fill(outer))
    # We see the side of the metal that faces us: the near edge, the top, and inside the far leg.
    face = at(ring(1, near=.017, top=.012))
    y, x = np.mgrid[0:H, 0:W] / k
    glow = 17 * np.sin((x * .55 + y) / 47) ** 3 + 7 * np.sin((x - y * .4) / 90) + 9 * np.sin((x * 1.3 + y * .4) / 23) ** 5
    put(np.clip(np.array(paint["face"]) + glow[..., None], 0, 246), fill(face))
    put(paint["line"], line(face, 1.6) * .7)
    # The blue panel between the frame and the door, darker close to the metal.
    blue = fill(inner)
    put(paint["panel"], blue)
    put(paint["shade"], blue * np.clip(1 - fill(inner, 5) ** 1.0, 0, 1) * 1.1)
    put(paint["deep"], blue * fill(DOOR, 5) * .55)
    ink = [27, 44, 68]
    put(ink, line(inner, 2.6))
    put(ink, line(list(outer), 3))
    # Inside the far leg we see a little of its thickness.
    strip = [p for p, (u, v) in zip(inner, ring(hole)) if u > .9]
    put(paint["side"], line([(x + 2.6, y) for x, y in strip], 2.6) * .9)
    put(ink, line(strip, 2.2))
    foot = at([(-EDGE, 1), (1 + EDGE, 1)])
    # The door goes back exactly as it was painted, with everything on the room side of the wall.
    keep = np.maximum(door, fill([tuple(foot[0]), tuple(foot[1]), (480, foot[1][1]), (480, 950), (foot[0][0], 950)]))
    part = part * (1 - keep) + painted * keep
    put(ink, line([(371.5, 268), (401.5, 566)], 2.2))
    for a, b in ((foot[0], (118, 932.5)), ((403, 567), foot[1])):     # the frame's feet meet the floor
        put(ink, line([a, b], 3.2) * (np.mgrid[0:H, 0:W][0][..., None] < (RAIL - 1) * k))
    data[:H, :W] = part
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


if __name__ == "__main__":
    import sys
    surround(Image.open(sys.argv[1]), sys.argv[3] if len(sys.argv) > 3 else "left").save(sys.argv[2])
