"""Paint the class game's round launch pad on the new Launch Bay floor.

Marc, 24 December: "I also like the floor better in the old one. It feels ... like the entire
room becomes the practice battle." The class game draws a dark ring with yellow dashes round a
six-part hatch, with twelve running lights. This is the same pad, bigger, lying on the painted
floor: it follows the floor tiles, and the light from the window still falls across it.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

# The painted floor lines give the ground: one tile is .376 of the height below the horizon
# (y -210), and each tile further back adds .000174 to one over that height.
HORIZON, WIDE, DEEP = -210, .376, .000174
MIDDLE = 6.27           # how far back the middle of the pad is, in tiles
OUT, IN, LIGHTS = 1.13, .69, 1.245


def ground(u, v):
    """Tiles right of the middle, and tiles back from us, to the 2000 x 1125 picture."""
    s = 1 / (np.asarray(v) * DEEP)
    return 1000 + np.asarray(u) * WIDE * s, HORIZON + s


def ring(r, a=0., b=2 * np.pi, n=240):
    t = np.linspace(a, b, n)
    return np.stack(ground(r * np.sin(t), MIDDLE - r * np.cos(t)), 1)


def lamps():
    """Where the twelve lights are. Each is a true circle on the floor: half its width, half its depth."""
    out = []
    for i in range(12):
        t = np.pi / 12 + i * np.pi / 6          # none in line with the doorway
        u, v = LIGHTS * np.sin(t), MIDDLE - LIGHTS * np.cos(t)
        x, y = ground(u, v)
        near, far = ground(u, v - .058)[1], ground(u, v + .058)[1]
        out.append(tuple(round(float(n), 1) for n in (x, (near + far) / 2, .058 * WIDE * (y - HORIZON), (near - far) / 2)))
    return out


def words(shape, k, top, edge=0):
    """LAUNCH behind the middle and PAD in front of it, painted flat on the hatch like the class game's."""
    H, W = shape
    n, tiles = 700, 1.4                                   # a square of floor, 1.4 tiles wide, seen from above
    flat = Image.new("L", (n, n))
    d = ImageDraw.Draw(flat)
    font = ImageFont.truetype("DejaVuSans-Bold.ttf", 100)
    for text, middle, tall, wide in (("LAUNCH", .325, .225, .92), ("PAD", -.33, .25, .56)):
        l, t, r, b = d.textbbox((0, 0), text, font=font)
        word = Image.new("L", (r - l, b - t))
        ImageDraw.Draw(word).text((-l, -t), text, font=font, fill=255)
        size = (round(wide * n / tiles), round(tall * n / tiles))
        flat.paste(word.resize(size, Image.LANCZOS), (round(n / 2 - size[0] / 2), round(n / 2 - middle * n / tiles - size[1] / 2)))
    flat = np.asarray(flat.filter(ImageFilter.MaxFilter(edge)) if edge else flat, float)
    s = 3
    y, x = np.mgrid[0:H * s, 0:W * s]
    x, y = (x + .5) / s / k, (y + .5) / s / k + top / k
    far = y - HORIZON
    u, v = (x - 1000) / (WIDE * far), 1 / (far * DEEP) - MIDDLE
    i, j = np.round(n / 2 - v * n / tiles).astype(int), np.round(n / 2 + u * n / tiles).astype(int)
    on = (i >= 0) & (i < n) & (j >= 0) & (j < n)
    out = np.zeros(on.shape)
    out[on] = flat[i[on], j[on]]
    return out.reshape(H, s, W, s).mean((1, 3))[..., None] / 255


def pad(picture):
    img = picture.convert("RGB")
    k, s = img.width / 2000, 4
    top, bottom = round(520 * k), round(950 * k)
    W, H = img.width, bottom - top
    data = np.array(img, float)
    floor = data[top:bottom]
    # The light on the floor, without the thin tile lines.
    glow = np.asarray(Image.fromarray(floor.astype("uint8")).convert("L").filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(7 * k)), float)
    light = (glow / 172)[..., None] ** 1.5
    part = floor.copy()

    def layer(draw, blur=0):
        big = Image.new("L", (W * s, H * s))
        draw(ImageDraw.Draw(big))
        small = big.resize((W, H), Image.LANCZOS)
        return np.asarray(small.filter(ImageFilter.GaussianBlur(blur * k)) if blur else small, float)[..., None] / 255
    big = lambda pts: [(x * k * s, (y * k - top) * s) for x, y in pts]
    fill = lambda pts, blur=0: layer(lambda d: d.polygon(big(pts), fill=255), blur)
    line = lambda pts, wide, blur=0: layer(lambda d: d.line(big(pts), fill=255, width=round(wide * k * s), joint="curve"), blur)
    def put(colour, mask, lit=True):
        nonlocal part
        tone = np.asarray(colour, float) * (light if lit else 1)
        part = part * (1 - mask) + np.clip(tone, 0, 255) * mask
    ink = (27, 44, 68)

    put((60, 74, 96), fill(ring(OUT * 1.035), 5) * .5)                      # it sits a little into the floor
    put((178, 190, 203), fill(ring(OUT * 1.022)))                           # a thin steel rim
    put(ink, line(ring(OUT * 1.022), 2.4), lit=False)
    put((66, 84, 111), fill(ring(OUT)))
    put(ink, line(ring(OUT), 2.6), lit=False)
    # Yellow dashes, twenty of them, as wide as the class game's.
    a, b = OUT * .80, OUT * .94
    for i in range(20):
        t = (i + .5) * np.pi / 10
        dash = np.concatenate([ring(b, t - .092, t + .092, 12), ring(a, t + .092, t - .092, 12)])
        put((238, 186, 72), fill(dash))
        put((150, 104, 34), line(np.concatenate([dash, dash[:1]]), 1.6) * .8)
        put((255, 226, 150), line(ring(b * .985, t + .08, t - .08, 10), 1.5) * .6)
    # The hatch: six steel leaves that meet in the middle.
    put((38, 53, 76), fill(ring(IN * 1.05)))
    put((133, 150, 170), fill(ring(IN)))
    put(ink, line(ring(IN), 2.6), lit=False)
    put((205, 216, 226), line(ring(IN * .965), 1.8) * .55)
    put((112, 129, 150), line(ring(IN * .74), 1.8) * .8)
    put(ink, words((H, W), k, top, 11) * .8, lit=False)
    put((248, 212, 124), words((H, W), k, top))
    for i in range(6):
        t = np.pi / 6 + i * np.pi / 3
        ends = [ground(r * np.sin(t), MIDDLE - r * np.cos(t)) for r in (.0, IN)]
        put((203, 214, 224), line([(x + 2.4, y) for x, y in ends], 2) * .6)
        put(ink, line(ends, 2.6) * .9, lit=False)
        m = t + np.pi / 6                                                   # one bolt on each leaf
        x, y = ground(IN * .86 * np.sin(m), MIDDLE - IN * .86 * np.cos(m))
        r = (y - HORIZON) * .0075
        spot = [(x + r * 1.25 * np.cos(q), y + r * .8 * np.sin(q)) for q in np.linspace(0, 2 * np.pi, 20)]
        put((92, 108, 130), fill(spot))
        put(ink, line(spot, 1.2) * .7, lit=False)
    put((96, 113, 136), fill(ring(IN * .13)))
    put(ink, line(ring(IN * .13), 2.2), lit=False)
    # The sockets the lights sit in, each with a dark bulb.
    for x, y, w, h in lamps():
        oval = lambda n, up=0.: [(x + w * n * np.cos(q), y - h * up + h * n * np.sin(q)) for q in np.linspace(0, 2 * np.pi, 40)]
        put((74, 90, 112), fill(oval(1)))
        put(ink, line(oval(1), 1.8), lit=False)
        put((150, 116, 66), fill(oval(.7)))
        put((214, 178, 118), fill(oval(.3, .16)) * .7)
    data[top:bottom] = part
    return Image.fromarray(np.clip(data + .5, 0, 255).astype("uint8"))


if __name__ == "__main__":
    import sys
    pad(Image.open(sys.argv[1])).save(sys.argv[2])
    print(lamps())
