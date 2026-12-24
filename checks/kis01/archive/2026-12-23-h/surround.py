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
    near, far, top, floor = ((109, 402), (120, 929)), ((372, 268), (402, 566)), ((131, 346), FAR), ((151, 896), FAR)
    quad = [meet(*near, *top), meet(*far, *top), meet(*far, *floor), meet(*near, *floor)]
    rows, right = [], []
    for (u, v), (x, y) in zip([(0, 0), (1, 0), (1, 1), (0, 1)], quad):
        rows += [[u, v, 1, 0, 0, 0, -u * x, -v * x], [0, 0, 0, u, v, 1, -u * y, -v * y]]
        right += [x, y]
    h = np.append(np.linalg.solve(np.array(rows, float), np.array(right, float)), 1).reshape(3, 3)
    def at(points):
        p = np.c_[np.array(points, float), np.ones(len(points))] @ h.T
        return p[:, :2] / p[:, 2:]
    return at


def ring(side, top, cut):
    """One line round the door, `side` and `top` away from it, with softly cut corners."""
    a, b = (cut * .92, cut * .8)
    pts = [(-side, 1), (-side, -top + b), (-side + a, -top), (1 + side - a, -top), (1 + side, -top + b), (1 + side, 1)]
    out = [pts[0]]
    for i in (1, 2, 3, 4):      # soften each bend a little
        p, q, r = np.array(pts[i - 1]), np.array(pts[i]), np.array(pts[i + 1])
        soft = .022
        s, e = q + (p - q) / np.linalg.norm(p - q) * soft, q + (r - q) / np.linalg.norm(r - q) * soft
        out += [tuple((1 - t) ** 2 * s + 2 * t * (1 - t) * q + t * t * e) for t in np.linspace(0, 1, 8)]
    return out + [pts[-1]]


def surround(picture, sides="left"):
    img = picture.convert("RGB")
    if sides == "both":
        return surround(surround(img, "left"), "right")
    if sides == "right":
        return ImageOps.mirror(surround(ImageOps.mirror(img), "left"))
    k, s = img.width / 2000, 4
    at = wall()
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

    outer = at(ring(EDGE, TOP, .115))
    inner = at(ring(EDGE - METAL, TOP - TOP_METAL, .083))
    door = fill(DOOR)
    # Clean wall where the old round frame showed past the new one.
    old = [(50, 640), (50, 372), (60, 328), (82, 300), (318, 171), (352, 169), (376, 184), (388, 212), (400, 330), (60, 640)]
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
    for _ in range(60):
        soft = np.stack([ndimage.uniform_filter(fixed[..., c], 5) for c in range(3)], -1)
        fixed[gone] = soft[gone]
    part = np.where(gone[..., None], fixed, part)

    painted = np.array(img, float)[:H, :W]
    put([84, 92, 108], fill([(x - 3, y + 2) for x, y in outer], 3) * .3 * (1 - fill(outer)))
    # The metal: a dark side edge, then a bright face with soft bands of light along it.
    put([112, 120, 132], fill(outer))
    face = at(ring(EDGE - .017, TOP - .012, .11))
    y, x = np.mgrid[0:H, 0:W] / k
    glow = 15 * np.sin((x * .55 + y) / 47) ** 3 + 7 * np.sin((x - y * .4) / 90)
    put(np.clip(np.array([194, 196, 200]) + glow[..., None], 0, 246), fill(face))
    put([88, 99, 118], line(face, 1.6) * .7)
    # The blue panel between the frame and the door, darker close to the metal.
    blue = fill(inner)
    put([66, 113, 170], blue)
    put([36, 66, 112], blue * np.clip(1 - fill(inner, 5) ** 1.0, 0, 1) * 1.1)
    put([30, 56, 98], blue * fill(DOOR, 5) * .55)
    ink = [27, 44, 68]
    put(ink, line(inner, 2.6))
    put(ink, line(list(outer), 3))
    foot = at([(-EDGE, 1), (1 + EDGE, 1)])
    put(ink, line(foot, 2.6))
    # The door goes back exactly as it was painted, with everything on the room side of the wall.
    keep = np.maximum(door, fill([tuple(foot[0]), tuple(foot[1]), (480, foot[1][1]), (480, 950), (foot[0][0], 950)]))
    part = part * (1 - keep) + painted * keep
    data[:H, :W] = part
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


if __name__ == "__main__":
    import sys
    surround(Image.open(sys.argv[1]), sys.argv[3] if len(sys.argv) > 3 else "left").save(sys.argv[2])
