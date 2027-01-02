"""Makes the game's pictures of space from Marc's Gemini originals, in a few seconds.   OMP_NUM_THREADS=1 python3 fit.py [tally four voltara ...]      They go into ../../trip/art
Flat maps are wrapped round a ball in the light the game already uses (../../art/bake.js): warm from the upper left, cool shadow. Pink is cut away.
Nothing here changes an original. turn: which side faces the child (0 is the middle of the map). tilt: how far the planet leans, in degrees."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
HERE = Path(__file__).resolve().parent.parent / 'originals'; OUT = HERE.parents[1] / 'trip/art'; TAU = 2 * np.pi; rng = np.random.default_rng
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def sm(a, b, x): x = np.clip((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x)
def mix(a, b, t): t = np.clip(t, 0, 1); t = t[..., None] if np.ndim(t) == 2 else t; return a + (np.asarray(b, float) - a) * t
def look(a, x, y, z, turn, tilt):
    """the map's colour at each place on the ball"""
    h, w = a.shape[:2]; t = np.radians(tilt); X, Y = x * np.cos(t) + y * np.sin(t), -x * np.sin(t) + y * np.cos(t)
    u = (np.arctan2(X, z) / TAU + .5 + turn) % 1; v = .5 + np.arcsin(np.clip(Y, -1, 1)) / TAU * w / h; fx, fy = u * w - .5, np.clip(v * h - .5, 0, h - 1.001)
    x0, y0 = np.floor(fx).astype(int), np.floor(fy).astype(int); dx, dy = (fx - x0)[..., None], (fy - y0)[..., None]; X0, X1, Y1 = x0 % w, (x0 + 1) % w, np.minimum(y0 + 1, h - 1)
    return (a[y0, X0] * (1 - dx) + a[y0, X1] * dx) * (1 - dy) + (a[Y1, X0] * (1 - dx) + a[Y1, X1] * dx) * dy
def ball(a, D, rim, turn=0., tilt=0., glow=None, over=None):
    """glow: a second map that gives off its own light, so it also shows on the dark side. over(c, x, y, z): paints on the ball before the light falls on it"""
    S = D * 2; R = S / 2 - 4; i, j = np.meshgrid(np.arange(S), np.arange(S)); x, y = (i - S / 2 + .5) / R, (j - S / 2 + .5) / R; q = x * x + y * y; z = np.sqrt(np.clip(1 - q, 0, 1)); c = look(a, x, y, z, turn, tilt)
    if over: c = over(c, x, y, z)
    l = x * -.55 + y * -.5 + z * .67; t = sm(-.35, .75, l)[..., None]; c = c * (np.array([.42, .40, .5]) + np.array([.66, .67, .54]) * t); dark = mix(c, [26, 22, 62], .72); c = dark + (c - dark) * sm(-.32, .3, l)[..., None]
    c = mix(c, hx(rim), np.power(1 - z, 2.6) * .75 * sm(-.25, .6, l)); c = mix(c, [255, 255, 255], np.power(np.clip(l, 0, 1), 14) * .16)
    if glow is not None: c = c + look(glow, x, y, z, turn, tilt)
    r = np.sqrt(q); c = mix(c, [16, 16, 40], sm(.972, .995, r) * .85); al = np.clip((1 - r) * R + .5, 0, 1); im = np.dstack([np.clip(c, 0, 255), al * 255]).astype('uint8'); return Image.fromarray(im, 'RGBA').resize((D, D), Image.LANCZOS)
def read(n): return np.asarray(Image.open(HERE / f'{n}.jpg').convert('RGB'), float)
RIM = dict(brindaro='#8fe0dc', xylophora='#9fe8d8', voltara='#ffb0e0', chronosia='#ffc9b0', tamber='#ffb870', zephyron='#d8ffb0'); MAP = dict(brindaro='S3', xylophora='S4', voltara='S5', chronosia='S6', tamber='S7', zephyron='S8')
# ---- cut-outs: the pink goes, also the pink that mixed into the edges. The soft red light round Tally's lamp stays, see-through ----
def grow(s, m, n):
    for _ in range(n):
        t = s.copy(); t[1:] |= s[:-1]; t[:-1] |= s[1:]; t[:, 1:] |= s[:, :-1]; t[:, :-1] |= s[:, 1:]; t &= m
        if (t == s).all(): break
        s = t
    return s
def cutout(c):
    p = np.minimum(c[..., 0], c[..., 2]) - c[..., 1]; back = grow(p > 205, p > 22, 90); near = grow(back, np.ones_like(back), 3); al = np.where(back, 1 - np.clip((p - 10) / 240, 0, 1), 1.)
    c = np.where(back[..., None], (c - (1 - al[..., None]) * [255, 0, 255]) / np.maximum(al, .06)[..., None], c); p = np.clip(np.minimum(c[..., 0], c[..., 2]) - c[..., 1], 0, 255) * near; c = np.dstack([c[..., 0] - p, c[..., 1], c[..., 2] - p])
    return np.dstack([np.clip(c, 0, 255), al * 255 * (al > .03)]).astype('uint8')
def box(a, m=10): y, x = np.where(a[..., 3] > 128); return max(0, x.min() - m), max(0, y.min() - m), min(a.shape[1], x.max() + m), min(a.shape[0], y.max() + m)
def small(a, b, w): im = Image.fromarray(a, 'RGBA').crop(b); return im.resize((w, round(w * im.height / im.width)), Image.LANCZOS)
# ---- the four unsafe planets, and the colours each galaxy gives them (the same colours as today, from bake.js) ----
RAMP = {'numerix': dict(airless=('#4a2822', '#7a4630', '#a8643f', '#d09a6c', '#ecbe92'), molten=('#1e1828', '#423242', '#7d1620', '#d8331c', '#ff8a2a', '#ffd76a'), cloudy=('#4c3f8f', '#7a63b8', '#8f78cc', '#b59be0', '#e9dcff'), frozen=('#287a74', '#70baac', '#7cc4b4', '#b8ead8', '#effff6')),
    'databa': dict(airless=('#22283c', '#3d4a66', '#5c6c8c', '#8f9fba', '#a8b8d6'), molten=('#381e1a', '#684230', '#c2410c', '#f97316', '#fcd34d', '#fff3b0'), cloudy=('#9a7a2c', '#b08f38', '#d0ab46', '#f2dc8a', '#fff8cf'), frozen=('#96527a', '#d296b6', '#d79ab8', '#f2c9dc', '#fff3f9')),
    'geometrica': dict(airless=('#544e3e', '#8a8468', '#b5ae8c', '#dcd6b8', '#f4eed6'), molten=('#1a2c2a', '#38544a', '#9a1f3a', '#e2444a', '#ff9a5c', '#ffe0a0'), cloudy=('#1f6f74', '#3c9c9a', '#58b4ac', '#86d4c4', '#dafcf0'), frozen=('#5c50aa', '#9e94d8', '#9a92d8', '#c8c2f2', '#f5f2ff'))}
EDGE = {'': dict(airless='#aeb4c8', molten='#ff9a5a', cloudy='#ffe2c0', frozen='#d6f4ff'), 'numerix': dict(airless='#e8b890', molten='#ff7a4a', cloudy='#d9c8ff', frozen='#d2ffe9'), 'databa': dict(airless='#9fb6d8', molten='#ffb04a', cloudy='#fff0b0', frozen='#ffe2f0'), 'geometrica': dict(airless='#e6e0c8', molten='#ff8f6a', cloudy='#b8fff0', frozen='#e6dcff')}
SIDE = {'': (0, 0), 'numerix': (.27, 12), 'databa': (-.2, -10), 'geometrica': (.5, 18)}
def four():
    c = read('S10'); p = (np.minimum(c[..., 0], c[..., 2]) - c[..., 1]) > 120; runs = lambda f: [(a + 4, b - 4) for a, b in zip(*[np.where(np.diff(np.r_[1, f, 1].astype(int)) == s)[0] for s in (-1, 1)]) if b - a > 200]
    X, Y = runs(p.mean(0) > .9), runs(p.mean(1) > .9); return {n: c[Y[j][0]:Y[j][1], X[i][0]:X[i][1]] for n, i, j in (('airless', 0, 0), ('molten', 1, 0), ('cloudy', 0, 1), ('frozen', 1, 1))}
def colour(c, cols):
    L = c @ [.3, .59, .11]; lo, hi = np.percentile(L, (2, 98)); t = np.clip((L - lo) / (hi - lo), 0, .9999) * (len(cols) - 1); i = t.astype(int); R = np.array([hx(h) for h in cols]); return R[i] + (R[i + 1] - R[i]) * (t - i)[..., None]
def hash1(x, y, z): h = np.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - np.floor(h)
def ringed(b, D, front, back):
    """the ring from bake.js: behind the planet and in front of it"""
    W, H = round(D * 1.9), round(D * 1.16); S = 2; i, j = np.meshgrid(np.arange(W * S), np.arange(H * S)); x, y = (i + .5) / S - W / 2, (j + .5) / S - H / 2; c, s = np.cos(.2), np.sin(.2); u, v = x * c - y * s, x * s + y * c; r = np.hypot(u, v / .22) / D; k = np.floor((r - .5974) / .0052).astype(int)
    a = np.where((k >= 0) & (k < 60) & ~((k > 33) & (k < 39)), .16 + .6 * hash1(k, 9, 2), 0.); lay = lambda col, on: Image.fromarray(np.dstack([np.full(a.shape + (3,), col), a * on * 255]).astype('uint8'), 'RGBA').resize((W, H), Image.LANCZOS)
    out = lay(back, v < 0); out.alpha_composite(b, ((W - D) // 2, (H - D) // 2)); out.alpha_composite(lay(front, v >= 0)); return out
# ---- what the game adds: Voltara's city lights, and the crack in Chronosia's sky ----
def citylights(a):
    from PIL import ImageFilter
    h, w = a.shape[:2]; j, i = np.mgrid[:h, :w]; near = np.hypot((i / w - .5435) / .066, (j / h - .49) / .128) < 1; town = near & (a[..., 1] < 78) & (a[..., 2] - a[..., 1] > 22); ys, xs = np.where(town); g = np.zeros((h, w, 3)); r = rng(4); warm = np.array([[255, 226, 140], [255, 205, 110], [255, 244, 205]], float)
    for k in r.choice(len(xs), 300, replace=False): x, y, s = xs[k], ys[k], r.choice([2, 2, 3, 3]); g[y - s:y + s, x - s:x + s] = warm[r.integers(3)] * r.uniform(.75, 1)
    im = Image.fromarray(g.astype('uint8')); return np.asarray(im, float) * .9 + np.asarray(im.filter(ImageFilter.GaussianBlur(7)), float) * 1.1 + np.asarray(im.filter(ImageFilter.GaussianBlur(30)), float) * [1.3, .95, .45]
def noise3(x, y, z):
    i, j, k = np.floor(x), np.floor(y), np.floor(z); f, g, h = x - i, y - j, z - k; u, v, w = [t * t * (3 - 2 * t) for t in (f, g, h)]; L = lambda a, b, t: a + (b - a) * t; H = lambda a, b, c: hash1(i + a, j + b, k + c)
    return L(L(L(H(0, 0, 0), H(1, 0, 0), u), L(H(0, 1, 0), H(1, 1, 0), u), v), L(L(H(0, 0, 1), H(1, 0, 1), u), L(H(0, 1, 1), H(1, 1, 1), u), v), w)
def fbm(x, y, z):
    a, s = .5, 0
    for _ in range(5): s = s + a * noise3(x, y, z); x, y, z, a = x * 2.03, y * 2.03, z * 2.03, a * .5
    return s
def crack(c, x, y, z): o = np.ones_like(y); cr = np.abs(x * .62 + y * .42 - .02 + (fbm(y * 3.5, 2 * o, o) - .47) * .7 + (noise3(y * 16, 3 * o, 2 * o) - .5) * .05); c = mix(c, [92, 66, 110], sm(.04, .024, cr) * .8); return mix(c, [255, 250, 226], sm(.022, .009, cr))
# ---- Voltara's rainbow, as long soft clouds over the painted land (the colours of today's planet, bake.js). They keep clear of the city ----
RAINBOW = np.array([hx(h) for h in ('#ff86b4', '#ffa766', '#ffe070', '#8fe6a6', '#78c2ff', '#ab90ff', '#ff90c4')])
def rainbow(town, turn, tilt):
    def f(c, x, y, z):
        t = np.radians(tilt); X, Y = x * np.cos(t) + y * np.sin(t), -x * np.sin(t) + y * np.cos(t); n = fbm(X * 2, Y * 2, z * 2) - .5; b = np.clip((Y + 1) / 2 + n * .14, 0, .9999) * 6; i = b.astype(int); r = RAINBOW[i] + (RAINBOW[i + 1] - RAINBOW[i]) * (b - i)[..., None]
        cl = fbm(X * 1.9 + 5, Y * 6.2 + 1, z * 1.9 + 2) + .05 * np.abs(Y); top = fbm(X * 5 + 3, Y * 13, z * 5); r = mix(r, [255, 255, 255], .5 * sm(.46, .68, top)); return mix(c, r, sm(.41, .55, cl) * .93 * (1 - .9 * look(town, x, y, z, turn, tilt)[..., 0]))
    return f
def townmap(a):
    from PIL import ImageFilter
    h, w = a.shape[:2]; j, i = np.mgrid[:h, :w]; m = (np.hypot((i / w - .5435) / .07, (j / h - .49) / .135) < 1) * 255.; return np.asarray(Image.fromarray(m.astype('uint8')).filter(ImageFilter.GaussianBlur(26)), float)[..., None] / 255
# ---- every picture, twice as large as a child ever sees it on an iPad ----
FACE = dict(brindaro=(.03, -13, 450), xylophora=(.0, -12, 530), voltara=(.03, -10, 740), chronosia=(.0, -8, 580), tamber=(-.01, -8, 320), zephyron=(-.03, -10, 740))
def put(im, n): im.save(OUT / f'{n}.webp', quality=86, method=6, alpha_quality=90)
def job(n):
    if n == 'tally':      # two pictures of the same station. The game shows the lit one when the child has brought the power back
        on, off = cutout(read('S1')), cutout(read('S2')); b = box(on); put(small(on, b, 460), 'tally_lit'); put(small(off, b, 460), 'tally_dark')
    elif n == 'beacon': a = cutout(read('S9')); put(small(a, box(a), 390), 'beacon')
    elif n == 'four':
        F = four()
        for g, kinds in EDGE.items():
            for k, rim in kinds.items():
                D = {'cloudy': 260 if g in ('', 'geometrica') else 400, 'airless': 250, 'molten': 250, 'frozen': 250}[k]; t, l = SIDE[g]; t = -.07 if (g, k) == ('', 'cloudy') else t; b = ball(F[k] if not g else colour(F[k], RAMP[g][k]), D, rim, t, l)
                if k == 'cloudy' and g in ('', 'geometrica'): b = ringed(b, D, *(((206, 255, 240), (120, 176, 170)) if g else ((255, 232, 200), (196, 168, 160))))
                put(b, f'{g + "_" if g else ""}{k}')
    else:
        a = read(MAP[n]); t, l, D = FACE[n]; put(ball(a, D, RIM[n], t, l, over=crack if n == 'chronosia' else rainbow(townmap(a), t, l) if n == 'voltara' else None), n)
        if n == 'voltara':      # only the lights of the city, on black. The game adds them on top when the child has helped the city
            S = D * 2; R = S / 2 - 4; i, j = np.meshgrid(np.arange(S), np.arange(S)); x, y = (i - S / 2 + .5) / R, (j - S / 2 + .5) / R; q = x * x + y * y; c = look(citylights(a), x, y, np.sqrt(np.clip(1 - q, 0, 1)), t, l) * (q < .97)[..., None]
            put(Image.fromarray(np.clip(c, 0, 255).astype('uint8')).resize((D, D), Image.LANCZOS), 'voltara_city')
            # for the film of the landing: the half that faces the child, laid out flat, to wrap round a real ball. The land, and over it the rainbow clouds, so that the ship can dive through them
            def flat(N): i, j = np.meshgrid(*[(np.arange(N) + .5) / N * np.pi - np.pi / 2] * 2); return np.cos(j) * np.sin(i), np.sin(j), np.cos(j) * np.cos(i)
            x, y, z = flat(1360); Image.fromarray(np.clip(look(a, x, y, z, t, 0), 0, 255).astype('uint8')).save(OUT / 'voltara_land.webp', quality=84, method=6)
            x, y, z = flat(560); f = rainbow(townmap(a), t, 0); none, full = [f(np.full(x.shape + (3,), v), x, y, z) for v in (0., 255.)]; al = np.clip(1 - (full - none).mean(-1) / 255, 0, 1)
            Image.fromarray(np.dstack([np.clip(none / np.maximum(al, .01)[..., None], 0, 255), al * 255]).astype('uint8'), 'RGBA').save(OUT / 'voltara_sky.webp', quality=76, method=6, alpha_quality=70)
if __name__ == '__main__':
    from multiprocessing import Pool
    with Pool(4) as p: p.map(job, sys.argv[1:] or ['tally', 'four', *MAP, 'beacon'], 1)
