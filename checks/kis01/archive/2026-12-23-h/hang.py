"""Hang the painted side window and plant box so their edges aim at one far point.

Marc, 24 December: "did you not disappear into a single point of the distance, which is
also what I learned when I was drawing in grade 4". In the paintings the skirting, bands
and door sills meet near (1000, -200). The Old Store's side window and the Dining Hall's
plant box didn't. The window is now the Dining Hall's own window frame, seen from the side.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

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
    from scipy import ndimage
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
        for px in range(round((x - 4) * k), round((x + 5) * k)):
            b = round(bottom(px / k) * k)
            for y in range(b - round(34 * k), b + 1):
                c = round(px + .085 * (b - y))
                data[y, c] = data[b + 3, px]


def window(dining):
    """The Dining Hall window, shorter, flat, on a clear sheet. Earth is turned round, so it sits level."""
    k = dining.width / 2000
    cut = lambda *box: dining.crop([round(v * k) for v in box])
    left, right = np.array(cut(598, 55, 788, 321), float), np.array(cut(1217, 55, 1407, 321), float)
    join = round(50 * k)
    t = np.linspace(0, 1, join)[None, :, None]
    out = Image.fromarray(np.concatenate([left[:, :-join], left[:, -join:] * (1 - t) + right[:, :join] * t, right[:, join:]], 1).astype("uint8"))
    wide = out.width / k
    glass = Image.new("L", out.size)
    ImageDraw.Draw(glass).rounded_rectangle([v * k for v in (40, 33, wide - 39, 236)], 56 * k, fill=255)
    view = cut(1010, 55, 1010 + wide, 321).transpose(Image.FLIP_LEFT_RIGHT).resize(out.size)
    out.paste(view, (0, 0), glass)
    shape = Image.new("L", out.size)
    ImageDraw.Draw(shape).rounded_rectangle([v * k for v in (4, 2, wide - 1, 264)], 80 * k, fill=255)
    out.putalpha(shape)
    return out


def hang(img, flat, quad, k):
    """Put a flat thing on the wall with a little shadow."""
    shade = Image.new("RGBA", flat.size, (40, 52, 70, 0))
    shade.putalpha(flat.getchannel("A").point(lambda v: v * .28))
    for sheet, move in ((shade, 6), (flat, 0)):
        done = lay(sheet, [((x + move) * k, (y + move) * k) for x, y in quad], img.size)
        img.paste(done, (0, 0), done)


def ceiling(x):
    return 62 + .183 * (2000 - x)


def store(picture, dining):
    img = picture.convert("RGB")
    k = img.width / 2000
    data = np.array(img, float)
    wash(data, (1622, 1930), lambda x: ceiling(x) + 15, lambda x: 262 + .525 * (x - 1622), k, (1663, 1849))
    for y in range(round(88 * k), round(426 * k)):      # the old frame's last edge, beside the post
        data[y, round(1928 * k):round((1957 - .074 * (y / k - 60)) * k)] = data[y, round(1920 * k):round(1927 * k)].mean(0)
    for y in range(round(245 * k), round(260 * k)):     # the end of the old panel line, by the other post
        data[y, round(1617 * k):round(1626 * k)] = data[y - round(16 * k), round(1624 * k):round(1628 * k)].mean(0)
    img = Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))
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
    # The doorway's top is right below, so this follows the same slope.
    hang(img, box(k), corners(1738, 1894, 128, 204, far=(1000, -128)), k)
    return img


if __name__ == "__main__":
    import sys
    a, b, out = sys.argv[1:4]
    hall = Image.open(b).convert("RGB")
    store(Image.open(a), hall).save(out)
    dining_hall(hall).save(sys.argv[4])
