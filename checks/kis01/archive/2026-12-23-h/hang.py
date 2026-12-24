"""Hang the painted side window and plant box so their edges aim at one far point.

Marc, 24 December: "did you not disappear into a single point of the distance, which is
also what I learned when I was drawing in grade 4". In the paintings the skirting, bands
and door sills meet near (1000, -200). The Old Store's side window and the Dining Hall's
plant box didn't. The window is now the Dining Hall's own window frame, seen from the side.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps
from scipy import ndimage

FAR = (1000, -200)


def aim(x, start, far=FAR):
    """Height at x of the line that runs from `start` to the far point."""
    return far[1] + (start[1] - far[1]) * (x - far[0]) / (start[0] - far[0])


def corners(left, right, top, bottom, far=FAR, lean=0.):
    """A flat thing on a side wall: its four corners, from the heights of its left edge."""
    points = [(left, top), (right, aim(right, (left, top), far)), (right, aim(right, (left, bottom), far)), (left, bottom)]
    return [(x + lean * (y - top), y) for x, y in points]


def lay(flat, quad, size):
    """The flat picture as the wall shows it, on a clear sheet of the given size."""
    w, h = flat.size
    rows, right = [], []
    for (x, y), (u, v) in zip(quad, [(0, 0), (w, 0), (w, h), (0, h)]):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        right += [u, v]
    turn = np.linalg.solve(np.array(rows, float), np.array(right, float))
    big = flat.convert("RGBa").transform((size[0] * 2, size[1] * 2), Image.PERSPECTIVE,
                                         [turn[0] / 2, turn[1] / 2, turn[2], turn[3] / 2, turn[4] / 2, turn[5], turn[6] / 2, turn[7] / 2], Image.BICUBIC)
    return big.resize(size, Image.LANCZOS).convert("RGBA")


def calm(data, xs, top, bottom, k):
    """The two joined edges, smoothed sideways, so no fine stripes show."""
    rows, cols = {}, range(round(xs[0] * k), round(xs[1] * k))
    for name, edge, step in (("a", top, -1), ("b", bottom, 1)):
        rows[name] = np.array([data[round(edge(px / k) * k) + step * 1, px] for px in cols])
        rows[name] = ndimage.median_filter(rows[name], (round(9 * k), 1))
        rows[name] = ndimage.gaussian_filter1d(rows[name], 5 * k, axis=0)
    return rows["a"], rows["b"]


def wash(data, xs, top, bottom, k, keep=()):
    """Clean wall between two heights in each column, joined from the wall above and below.

    `keep` names columns whose upright line should carry on up.
    """
    above, below = calm(data, xs, top, bottom, k)
    start = round(xs[0] * k)
    for px in range(start, round(xs[1] * k)):
        a, b = round(top(px / k) * k), round(bottom(px / k) * k)
        t = np.linspace(0, 1, b - a + 1)[:, None]
        mix = above[px - start] * (1 - t) + below[px - start] * t
        edge = np.clip(np.minimum(np.arange(b - a + 1), np.arange(b - a, -1, -1)) / (10 * k), 0, 1)[:, None]
        own = data[a - 2:a + 1, px].mean(0) * (1 - t) + data[b:b + 3, px].mean(0) * t
        data[a:b + 1, px] = own * (1 - edge) + mix * edge
    for x in keep:                  # an upright line comes down from under the window
        cols = np.arange(round((x - 5) * k), round((x + 6) * k))
        foot = round(bottom(x) * k) + round(6 * k)
        line = data[foot:foot + round(12 * k), cols].mean(0)
        line = line / np.linspace(line[0], line[-1], len(cols))
        for y in range(round((ceiling(x) + 14) * k), foot + 1):
            move = .076 * (foot - y)
            here = np.arange(int(cols[0] + move), int(cols[-1] + move) + 2)
            for c in range(3):
                data[y, here, c] *= np.interp(here - move, cols, line[:, c], left=1, right=1)


def window(dining):
    """A side window like the Dining Hall's, flat, on a clear sheet.

    The corners are tighter than the painted ones. Seen from the side, big round corners
    stretch until the window looks like a leaning oval. Earth is turned round, so it sits level.
    """
    k, s = dining.width / 2000, 3
    wide, high = 340, 266
    out = Image.new("RGBA", (wide * s, high * s))
    d = ImageDraw.Draw(out)
    ring = lambda inset, radius, colour: d.rounded_rectangle([inset * s, inset * s, (wide - inset) * s, (high - inset) * s], radius * s, fill=colour)
    ring(2, 46, "#4a5662")
    ring(5, 43, "#b3b9bf")
    ring(20, 34, "#e3e6e8")
    ring(23, 32, "#3f4c59")
    ring(26, 30, "#8b97a0")
    ring(35, 24, "#364453")
    # Soft light across the metal, as in the paintings.
    y, x = np.mgrid[0:high * s, 0:wide * s] / s
    shine = 14 * np.sin((x * .8 + y * .5) / 34) ** 3 - 10 * (y > high / 2) * (y / high - .5)
    metal = np.array(out).astype(float)
    metal[..., :3] = np.clip(metal[..., :3] + shine[..., None], 0, 255)
    out = Image.fromarray(metal.astype("uint8"), "RGBA")
    glass = Image.new("L", out.size)
    ImageDraw.Draw(glass).rounded_rectangle([38 * s, 38 * s, (wide - 38) * s, (high - 38) * s], 22 * s, fill=255)
    view = dining.crop([round(v * k) for v in (1010, 72, 1350, 300)]).transpose(Image.FLIP_LEFT_RIGHT).resize(out.size, Image.BICUBIC)
    out.paste(view, (0, 0), glass)
    return out.resize((round(wide * k), round(high * k)), Image.LANCZOS)


def hang(img, flat, quad, k):
    """Put a flat thing on the wall with a little shadow."""
    shade = Image.new("RGBA", flat.size, (40, 52, 70, 0))
    shade.putalpha(flat.getchannel("A").point(lambda v: v * .28))
    for sheet, move in ((shade, 6), (flat, 0)):
        done = lay(sheet, [((x + move) * k, (y + move) * k) for x, y in quad], img.size)
        img.paste(done, (0, 0), done)


def aim_tops(picture, sides="left", framed=True):
    """Lift the far end of a side doorway's top, so its edges run to the far point.

    Marc, 24 December: "Arrival bay doors still seem off? Why? The top part." The painted
    tops were 3 to 6 degrees too flat. Everything moves straight up, so the posts stay put.
    `framed` doors have the second, wider frame round them.
    """
    img = picture.convert("RGB")
    if sides == "both":
        return aim_tops(aim_tops(img, "left", framed), "right", framed)
    if sides == "right":
        return ImageOps.mirror(aim_tops(ImageOps.mirror(img), "left", framed))
    k = img.width / 2000
    data = np.array(img, float)
    end = 323                                       # the far corner of the doorway
    ys, xs = np.mgrid[round(100 * k):round(560 * k), 0:round(440 * k)] / k
    # Four painted lines: outer frame, blue panel, door frame, opening. Each is `deep` below the first.
    deep, near, lift = ([-70, 0, 26, 52, 100, 150, 250], [100, 100, 115, 130, 168, 168, 168], [0, 9.9, 8.5, 10, 15, 13, 0])
    if not framed:
        lift = [0, 0, 6, 10, 15, 13, 0]
        near = [130, 130, 130, 130, 168, 168, 168]
    first = 303 - .515 * (np.minimum(xs, end) - 100)
    side = (390 + .09 * (ys - 280)) if framed else (372 + .11 * (ys - 290))      # the far post's outer edge
    own = np.clip((side + (5 if framed else 9) - xs) / 3, 0, 1)
    src = ys.copy()
    for _ in range(6):
        v = src - first
        x0 = np.interp(v, deep, near)
        src = ys + np.interp(v, deep, lift) * np.clip((xs - x0) / (end - x0), 0, 1) * own
    top = round(100 * k)
    for c in range(3):
        data[top:top + ys.shape[0], :ys.shape[1], c] = ndimage.map_coordinates(data[..., c], [src * k, xs * k], order=1, mode="nearest")
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def aim_front(picture, sides="left", store=False):
    """The blue panel nearest us: its top was 6 degrees too flat. Lift its back end."""
    img = picture.convert("RGB")
    if sides == "both":
        return aim_front(aim_front(img, "left", store), "right", store)
    if sides == "right":
        return ImageOps.mirror(aim_front(ImageOps.mirror(img), "left", store))
    k = img.width / 2000
    data = np.array(img, float)
    ys, xs = np.mgrid[round(560 * k):round(830 * k), 0:round(80 * k)] / k
    post = 53.5 + .088 * (ys - 620) if store else 60.
    src = ys.copy()
    for _ in range(6):
        v = src - (718 - .72 * xs)
        src = ys + .2 * xs * np.interp(v, [-90, -4, 8, 100], [0, 1, 1, 0]) * np.clip((post - xs) * k, 0, 1)
    top = round(560 * k)
    for c in range(3):
        data[top:top + ys.shape[0], :ys.shape[1], c] = ndimage.map_coordinates(data[..., c], [src * k, xs * k], order=1, mode="nearest")
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


def ceiling(x):
    return 62 + .183 * (2000 - x)


def store(picture, dining):
    img = picture.convert("RGB")
    k = img.width / 2000
    data = np.array(img, float)
    wash(data, (1628, 1930), lambda x: ceiling(x) + 15, lambda x: 262 + .525 * (x - 1622), k, (1663, 1849))
    for y in range(round(88 * k), round(426 * k)):      # the old frame's last edge, beside the post
        data[y, round(1928 * k):round((1945.4 - .067 * (y / k - 240)) * k)] = data[y, round(1920 * k):round(1927 * k)].mean(0)
    for y in range(round(245 * k), round(260 * k)):     # the end of the old panel line, by the other post
        data[y, round(1613 * k):round(1630 * k)] = data[y - round(17 * k), round(1614 * k):round(1614 * k) + round(1630 * k) - round(1613 * k)]
    img = Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))
    img = aim_front(raise_walls(img, store=True), "both", store=True)
    hang(img, window(dining), corners(1660, 1884, 145, 288, lean=-.06), k)
    return img


def leaf(d, foot, tip, wide, s, fill):
    """One pointed leaf with the painter's dark edge and a light middle."""
    (x0, y0), (x1, y1) = foot, tip
    dx, dy = x1 - x0, y1 - y0
    long = (dx * dx + dy * dy) ** .5
    nx, ny = -dy / long * wide, dx / long * wide
    side = lambda sign: [(x0 + dx * t + sign * nx * np.sin(np.pi * t ** .8), y0 + dy * t + sign * ny * np.sin(np.pi * t ** .8)) for t in np.linspace(0, 1, 14)]
    edge = [(x * s, y * s) for x, y in side(1) + side(-1)[::-1]]
    d.polygon(edge, fill=fill)
    d.line(edge + edge[:1], fill="#2f5333", width=round(1.5 * s), joint="curve")
    d.line([((x0 + dx * .15) * s, (y0 + dy * .15) * s), ((x0 + dx * .8) * s, (y0 + dy * .8) * s)], fill="#a9d187", width=s)


def box(k):
    """The planter and its four plants, flat, on a clear sheet."""
    w, h, s = 190, 96, 4
    big = Image.new("RGBA", (w * s, h * s))
    d = ImageDraw.Draw(big)
    at = lambda *v: [n * s for n in v]
    d.rounded_rectangle(at(2, 2, w - 2, h - 2), 13 * s, fill="#8f9a9f", outline="#26364b", width=3 * s)
    d.polygon(at(24, 18, w - 5, 18, w - 5, h - 20, 24, h - 20), fill="#b9c1c1")
    d.polygon(at(5, 13, 24, 18, 24, h - 20, 5, h - 9), fill="#a4aeb1")
    d.line(at(24, 18, 24, h - 20), fill="#5d6b78", width=s)
    d.line(at(24, 18, w - 4, 18), fill="#5d6b78", width=s)
    d.rounded_rectangle(at(6, h - 23, w - 6, h - 11), 5 * s, fill="#75503d", outline="#3a2a28", width=s)
    d.line(at(9, h - 7, w - 9, h - 7), fill="#dfe3e2", width=4 * s)
    for i, (x, tall) in enumerate(((36, 1), (76, .9), (117, 1.06), (156, .94))):
        y = h - 17
        for tx, ty, wide, fill in ((-19, -20, 5, "#5f9149"), (20, -19, 5, "#5f9149"), (-10, -42, 6, "#73a653"), (12, -44, 6, "#73a653"), (1, -30, 6, "#85b663")):
            leaf(d, (x, y), (x + tx * tall, y + ty * tall), wide, s, fill)
    return big.resize((round(w * k), round(h * k)), Image.LANCZOS)


def dining_hall(picture):
    img = picture.convert("RGB")
    k = img.width / 2000
    data = np.array(img, float)
    arch = lambda x: 183 + .487 * (x - 1672)
    wash(data, (1694, 1876), lambda x: ceiling(x) + 13, lambda x: min(arch(x) - 8, 260), k)
    img = Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))
    img = raise_walls(aim_front(aim_tops(img, "both"), "both"))
    hang(img, box(k), corners(1738, 1890, 112, 183, lean=-.05), k)
    return img


def raise_walls(picture, sides="both", store=False, beam=508, skip=None):
    """Carry the side walls straight up past the top of the picture.

    Kaem, 24 December: "The problem is the ceiling. It goes zig zag." The far point is above
    the picture, so we look down into the room. The painted ceiling was seen from below. Its
    edge ran down to the back and jumped up at the corner. A wall's top edge would have to run
    to the far point too, so from here the walls simply leave the picture. The blue beam stays
    on the back wall and ends at the corner.
    """
    img = picture.convert("RGB")
    if sides == "both":
        return raise_walls(raise_walls(img, "left", store, beam, skip), "right", store, beam, skip)
    if sides == "right":
        return ImageOps.mirror(raise_walls(ImageOps.mirror(img), "left", store, beam, skip))
    k = img.width / 2000
    data = np.array(img, float)
    old = data.copy()
    edge = lambda x: min(62 + .183 * x, 135 if x < 399 else 135 - .42 * (x - 399))    # the painted ceiling's lower edge
    corner = lambda y: 455.3 + .083 * (y - 118)                                        # where the two walls meet
    # The beam (or the Dock's roof window) runs on to the corner. `beam` is where it's plain.
    for y in range(0, round(168 * k)):
        c, end = round(corner(y / k) * k), round((beam if y / k < 74 else 508) * k)
        t = np.clip((168 - y / k) / 44, 0, 1)
        data[y, c:end] = old[y, end:end + round(12 * k)].mean(0) * t + data[y, c:end] * (1 - t)
    # Each upright strip of wall carries on up, leaning as the seams lean.
    # The Store has posts, with a rivet near the top of each, so its strips start lower.
    # `skip` is for a painting with one more band under its ceiling.
    skip = skip or (36 if store else 17)
    lean = lambda x: np.interp(x, *(([10, 307, 380, 400, 458], [.07, .074, .055, .063, .083]) if store else
                                    ([43, 322, 398, 458], [0, .1, .063, .083])))
    wide = round(470 * k)
    for y in range(0, round((135 + skip) * k)):
        c = corner(y / k)
        for px in range(0, min(wide, round(c * k))):
            x = px / k
            low = edge(x) + skip
            if y / k >= low:
                continue
            low = edge(x + lean(x) * (low - y / k)) + skip
            at = (x + lean(x) * (low - y / k)) * k
            a = int(at)
            f = at - a
            rows = slice(round(low * k), round((low + 5) * k))
            data[y, px] = (old[rows, a] * (1 - f) + old[rows, min(a + 1, img.width - 1)] * f).mean(0)
    # A little shade towards the top, and the corner line carried up in the painter's colour.
    line = np.median([old[y, round((corner(y / k) - 4) * k):round((corner(y / k) + 5) * k)][np.argmin(old[y, round((corner(y / k) - 4) * k):round((corner(y / k) + 5) * k)].sum(1))]
                      for y in range(round(180 * k), round(240 * k))], 0)
    for y in range(0, round(168 * k)):
        c = corner(y / k) * k
        shade = 1 - .10 * max(0, 1 - y / (121 * k))
        data[y, :round(c)] *= shade
        for px in range(round(c - 3 * k), round(c + 3 * k) + 1):
            t = np.clip(1.6 - abs(px - c) / k, 0, 1) * .95
            data[y, px] = data[y, px] * (1 - t) + line * t
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


if __name__ == "__main__":
    import sys
    a, b, out = sys.argv[1:4]
    hall = Image.open(b).convert("RGB")
    store(Image.open(a), hall).save(out)
    dining_hall(hall).save(sys.argv[4])
