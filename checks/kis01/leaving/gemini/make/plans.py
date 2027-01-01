# Rough flat plans for the six worlds and the four unsafe planets, and a ball to try them on.
#   python3 plans.py OUTDIR            (about half a minute)
# A plan only says where things go. Gemini paints the real surface. Every plan carries on from its right edge to its left edge.
import numpy as np, sys, os
from PIL import Image, ImageDraw, ImageFilter
W, H = 1600, 900
TAU = 2 * np.pi
def hx(s): return np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], float)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def mix(a, b, t): t = np.clip(t, 0, 1)[..., None]; return np.asarray(a, float) + (np.asarray(b, float) - np.asarray(a, float)) * t
def ramp(cols, t):
    c = np.array([hx(x) for x in cols]); t = np.clip(t, 0, .9999) * (len(c) - 1); i = t.astype(int); f = (t - i)[..., None]; return c[i] * (1 - f) + c[i + 1] * f
def hsh(x, y, z): h = np.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - np.floor(h)
def noise(x, y, z):
    i, j, k = np.floor(x), np.floor(y), np.floor(z); u, v, w = [(f * f * (3 - 2 * f)) for f in (x - i, y - j, z - k)]; L = lambda a, b, t: a + (b - a) * t
    return L(L(L(hsh(i, j, k), hsh(i + 1, j, k), u), L(hsh(i, j + 1, k), hsh(i + 1, j + 1, k), u), v), L(L(hsh(i, j, k + 1), hsh(i + 1, j, k + 1), u), L(hsh(i, j + 1, k + 1), hsh(i + 1, j + 1, k + 1), u), v), w)
def fbm(x, y, z, n=5):
    a, s = .5, 0
    for _ in range(n): s = s + a * noise(x, y, z); x, y, z, a = x * 2.03, y * 2.03, z * 2.03, a * .5
    return s
def cells(x, y, z, s):
    x, y, z = x * s, y * s, z * s; i, j, k = np.floor(x), np.floor(y), np.floor(z); a = np.full(x.shape, 9.); b = a.copy(); d_id = np.zeros(x.shape)
    for p in (-1, 0, 1):
        for q in (-1, 0, 1):
            for r in (-1, 0, 1):
                X, Y, Z = i + p, j + q, k + r; d = np.sqrt((X + hsh(X, Y, Z) - x) ** 2 + (Y + hsh(X + 9, Y, Z) - y) ** 2 + (Z + hsh(X, Y + 7, Z) - z) ** 2); near = d < a
                b = np.where(near, a, np.minimum(b, d)); d_id = np.where(near, hsh(X, Y, Z + 3), d_id); a = np.where(near, d, a)
    return b - a, d_id
# the picture is 16:9. Its middle 2:1 part covers the whole planet, so a square in the picture is a square on the planet.
U, V = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H)
LON = (U - .5) * TAU; LAT = np.clip((.5 - V) * H / W * TAU, -np.pi / 2, np.pi / 2)
X, Y, Z = np.cos(LAT) * np.sin(LON), np.sin(LAT), np.cos(LAT) * np.cos(LON)
cap = lambda a, b: sm(a, b, np.abs(V - .5) * 2)                       # 0 in the middle of the picture, 1 in the calm strips at the top and bottom
def near(u, v, r, squash=1): du = np.abs(U - u); du = np.minimum(du, 1 - du) * W / H; return np.hypot(du, (V - v) * squash) / r
def img(c): return Image.fromarray(np.clip(c, 0, 255).astype('uint8'))

def mask(draw, blur=0., bend=.012, scale=7.):
    """shapes drawn by hand, then bent a little by noise, so no edge is straight by accident"""
    im = Image.new('L', (W, H), 0); draw(ImageDraw.Draw(im)); im = im.filter(ImageFilter.GaussianBlur(blur)) if blur else im; m = np.asarray(im, float) / 255
    du, dv = (fbm(X * scale + 3, Y * scale, Z * scale, 3) - .44) * bend * 2, (fbm(X * scale, Y * scale + 9, Z * scale, 3) - .44) * bend * 2 * W / H
    return m[np.clip(((V + dv) * H).astype(int), 0, H - 1), ((U + du) * W).astype(int) % W]
def dots(m, n, seed, r=2.0):
    """tiny soft lights where m is on"""
    R = np.random.RandomState(seed); im = Image.new('L', (W, H), 0); d = ImageDraw.Draw(im)
    for x, y, z in zip(R.randint(0, W, n), R.randint(0, H, n), R.rand(n)):
        if m[y, x] > z * .9 + .05: q = r * (.6 + .7 * z); d.ellipse([x - q, y - q, x + q, y + q], fill=255)
    return np.clip(np.asarray(im.filter(ImageFilter.GaussianBlur(.8)), float) / 200, 0, 1)
def taper(d, pts, w0, w1, fill=255):
    for k in range(len(pts) - 1):
        (x0, y0), (x1, y1) = pts[k], pts[k + 1]; n = max(2, int(np.hypot(x1 - x0, y1 - y0)))
        for q in range(n): t = (k + q / n) / (len(pts) - 1); r = w0 + (w1 - w0) * t; x, y = x0 + (x1 - x0) * q / n, y0 + (y1 - y0) * q / n; d.ellipse([x - r, y - r, x + r, y + r], fill=fill)

def brindaro():
    h = fbm(X * 1.6 + 1, Y * 1.6 + 4, Z * 1.6); f = fbm(X * 9, Y * 9, Z * 9); c = ramp(['#c08a48', '#dcb26a', '#f0d79e', '#d8a765', '#c48b50'], h * 1.7 - .35 + (f - .5) * .22)
    lay = np.abs(((h * 11) % 1) - .5) * 2; c = mix(c, hx('#a5673c'), (1 - sm(.0, .55, lay)) * .16)                    # rock in even layers
    dune = np.sin((V * 1.0 + .020 * np.sin(LON * 2 + 1) + (h - .5) * .05) * TAU * 46) * .5 + .5; c = mix(c, hx('#fbe9bd'), dune * sm(.60, .66, V) * sm(.77, .72, V) * .55)      # the wind has combed the sand
    mid = lambda u: .485 + .018 * np.sin(u * TAU + .9) + .008 * np.sin(u * TAU * 3 + 1.2); end = sm(.055, .20, U) * sm(.945, .80, U); rough = (fbm(X * 11, Y * 11, Z * 11) - .47) * .030
    half = .050 * end * (1 + .25 * np.sin(LON * 4 + 2)); dv = np.abs(V - mid(U)) + rough * (half > .004)
    def side(i):                                                         # the side canyons leave at even steps, and every fifth one runs twice as far
        u0 = .14 + i * .036; long = i % 5 == 0; L = (.196 if long else .098) * H; x, y = u0 * W, mid(u0) * H; a = (16 if long else 9) * np.sin(i * 2.4 + 1)
        return long, [(x + a * np.sin(t * 3.6) * (1.15 - t * .3), y - L * t) for t in np.linspace(0, 1, 9)]
    def net(k):
        def go(d):
            us = np.linspace(.07, .93, 60); pts = [(u * W, mid(u) * H) for u in us]; w = [H * .046 * k * min(1, max(0, (u - .055) / .14), max(0, (.945 - u) / .14)) * (1 + .22 * np.sin(u * 27 + 2)) for u in us]
            for p in range(59): taper(d, pts[p:p + 2], w[p], w[p + 1])
            for i in range(21): long, q = side(i); taper(d, q, (25 if long else 20) * k, (7.5 if long else 6.5) * k)
        return mask(go, 1.0, .0038, 9.)
    for k, col in ((1.0, '#fdeec6'), (.84, '#bd7443'), (.64, '#94492b'), (.44, '#d09461'), (.32, '#b9794a')): c = mix(c, hx(col), sm(.35, .65, net(k)))
    def streams(d):
        for i in range(21): long, q = side(i); taper(d, q[:-1], 3.4 if long else 2.8, 1.2)
    c = mix(c, hx('#5fd0c9'), sm(.3, .7, mask(streams, .6, .0038, 9.)))
    c = mix(c, hx('#49c3c0'), sm(.0075, .0035, np.abs(V - mid(U) - .006 * np.sin(LON * 9))) * sm(.10, .16, U) * sm(.90, .84, U))
    d = near(.665, .645, .165, 1.1); ang = np.arctan2((V - .645) * 1.1, (U - .665) * W / H); sw = np.sin(ang * 2 - d * 8 + (f - .5) * 2) * .5 + .5; c = mix(c, hx('#fff6e0'), sm(1.05, .25, d + (f - .5) * .5) * (.25 + .75 * sw) * .95); c = mix(c, hx('#d9b983'), sm(.12, .02, d))
    lat = np.abs(V - .505) * 2 + (fbm(X * 2.6 + 7, Y * 2.6, Z * 2.6) - .5) * .30; c = mix(c, hx('#fbeecb'), sm(.50, .535, lat)); return mix(c, ramp(['#6cc4bd', '#46a9ab', '#3b94a0'], (lat - .53) * 3.2), sm(.53, .545, lat))

def fields(nx, ny, seed):
    """squares and rectangles that fit together with no gaps, across the edges too"""
    r = np.random.RandomState(seed); own = -np.ones((ny, nx), int); P = []
    def put(x, y, w, h):
        ys = range(y, y + h); xs = [(x + k) % nx for k in range(w)]
        if y + h > ny or any(own[j][i] >= 0 for j in ys for i in xs): return False
        for j in ys:
            for i in xs: own[j][i] = len(P)
        P.append((x, y, w, h)); return True
    put(29, 16, 4, 4); order = [(x, y) for y in range(ny) for x in range(nx)]; r.shuffle(order); big = [(6, 6), (5, 5), (6, 4), (4, 6), (7, 3), (5, 3)]; mid = [(4, 4), (3, 3), (4, 2), (2, 4), (3, 2), (2, 3), (5, 2), (2, 2)]
    for x, y in order[:34]: put(x, y, *big[r.randint(len(big))])
    for x, y in order[34:]:
        if own[y][x] < 0: [0 for s in r.permutation(len(mid)) if put(x, y, *mid[s])][:1]
    for x, y in order:
        if own[y][x] < 0: put(x, y, 2, 1) or put(x, y, 1, 2) or put(x, y, 1, 1)
    return P
def xylophora():
    """farmland over real hills: whole countries of pines, meadows, flowers and grain, all of it in squares and rectangles"""
    nx, ny = 64, 36; P = fields(nx, ny, 23); q = W // nx; r = np.random.RandomState(8); im = Image.new('RGB', (W, H), '#4f9a63'); d = ImageDraw.Draw(im)
    lines = Image.new('L', (W, H), 0); e = ImageDraw.Draw(lines); track = Image.new('L', (W, H), 0); tr = ImageDraw.Draw(track); rows = Image.new('L', (W, H), 0); ro = ImageDraw.Draw(rows)
    cu, cv = np.array([(x + w / 2) / nx * TAU for x, y, w, h in P]), np.array([(.5 - (y + h / 2) / ny) * H / W * TAU for x, y, w, h in P])
    land = fbm(np.cos(cv) * np.sin(cu) * 1.15 + 6, np.sin(cv) * 1.15 + 2, np.cos(cv) * np.cos(cu) * 1.15 + 1, 2); order = np.argsort(np.argsort(land)) / len(P)
    G = dict(pine=['#3f8a5f', '#357f5c', '#4b9868'], meadow=['#6fbb6a', '#82c673', '#5dae66', '#93d07c', '#69b57a'], flower=['#7cc47c', '#8fce85', '#69b873'], grain=['#e6cd82', '#dcbd68', '#efdb9a', '#d3b25e', '#b9c777'])
    for k, (x, y, w, h) in enumerate(P):
        z, o = r.rand(), order[k]; c = 'pine' if o < .26 else 'meadow' if o < .56 else 'flower' if o < .78 else 'grain'; col = G[c][r.randint(len(G[c]))]; area = w * h; kind = ''
        if k == 0: col = '#cf9a6c'
        elif c == 'flower' and z < .5 and area > 2: col = ['#eea0b6', '#b79be0', '#f3cf63', '#ef9a80', '#e6b6e0'][r.randint(5)]; kind = 'rows'
        elif c == 'grain' and z < .6 and area > 2: kind = 'rows'
        elif z > .965 and 2 < area <= 16: col = '#3d89b8'; kind = 'pond'
        elif w == h and w > 2 and z > .70: kind = 'round'
        elif w == h and w > 1 and z > .55: kind = 'half'
        c2 = {'pine': '#2c6f55', 'meadow': '#a6d987', 'flower': '#f0b87f', 'grain': '#8fbd6a'}[c]
        for off in (0, -nx):
            a, b, f, g = (x + off) * q, y * q, (x + off + w) * q, (y + h) * q; d.rectangle([a, b, f, g], fill=col)
            if kind == 'half': d.polygon([(a, b), (f, b), (a, g)] if k % 2 else [(a, b), (f, b), (f, g)], fill=c2)
            if kind == 'round':
                for m, cc in ((.18, c2), (.30, col), (.38, c2), (.46, '#d8c98a')): m *= w * q * .98; d.ellipse([a + m, b + m, f - m, g - m], fill=cc) if f - a > 2 * m else None
            if kind == 'rows':
                if k % 2: [ro.line([(a, b + t), (f, b + t)], fill=255, width=2) for t in range(5, h * q, 8)]
                else: [ro.line([(a + t, b), (a + t, g)], fill=255, width=2) for t in range(5, w * q, 8)]
            e.rectangle([a, b, f, g], outline=255, width=3)
            if k % 5 == 2: tr.line([(a, g), (f, g)], fill=255, width=3); tr.line([(f, b), (f, g)], fill=255, width=3)
    hill = fbm(X * 2.1 + 2, Y * 2.1, Z * 2.1, 3); sx, sy = np.roll(hill, 14, 1) - np.roll(hill, -14, 1), np.roll(hill, 14, 0) - np.roll(hill, -14, 0)
    px, py = np.clip(np.arange(W)[None] + sx * 46, -W, 2 * W).astype(int) % W, np.clip(np.arange(H)[:, None] + sy * 46, 0, H - 1).astype(int)          # the fields lie on the hills, so their edges bend with them
    drape = lambda i: np.asarray(i, float)[py, px]; c = drape(im); fine = fbm(X * 34, Y * 34, Z * 34, 3); broad = fbm(X * 7, Y * 7, Z * 7, 3)
    c = c * (1 + (fine - .44) * .22 + (broad - .44) * .30)[..., None]; c = mix(c, c * .88, drape(rows.filter(ImageFilter.GaussianBlur(.7))) / 255)
    c = mix(c, hx('#e2d6a4'), drape(track) / 255 * .7); hedge = drape(lines) / 255; c = mix(c, hx('#2c6a4c'), hedge * sm(.34, .50, fbm(X * 11 + 4, Y * 11, Z * 11, 3)) * .9)
    R = np.random.RandomState(4); woods = Image.new('L', (W, H), 0); wd = ImageDraw.Draw(woods); pine = Image.new('L', (W, H), 0); pd = ImageDraw.Draw(pine)   # whole woods with straight sides, and rows of pines along the hedges
    for k, (x, y, w, h) in enumerate(P):
        if order[k] < .26 and k and R.rand() < .62:
            for off in (0, -nx): pd.rectangle([(x + off) * q, y * q, (x + off + w) * q, (y + h) * q], fill=255)
        elif k % 4 == 0:
            for t in range(0, w * q, 8): pd.ellipse([(x * q + t) % W - 4, y * q - 4, (x * q + t) % W + 4, y * q + 4], fill=255)
    wood = drape(pine.filter(ImageFilter.GaussianBlur(1.2))) / 255 * sm(.30, .40, fbm(X * 9 + 8, Y * 9, Z * 9, 3)); crown, _ = cells(X, Y, Z, 62); crown = sm(0, .5, crown); w3 = (crown * 60)[..., None] + np.array([22., 70, 58]); c = mix(c, w3, wood * .95)
    c = c * (1 + np.clip((sx + sy) * 2.0, -.32, .24))[..., None]; c = mix(c, hx('#fff2c4'), np.clip((sx + sy) * 1.2, 0, .16))
    mist = sm(.60, .86, np.abs(V - .5) * 2 + (fbm(X * 2.5, Y * 2.5, Z * 2.5) - .5) * .5); forest = ((crown * 34) * (1 - cap(.72, .87)) + 14 * cap(.72, .87))[..., None] + np.array([24., 74, 78]); c = mix(c, forest, mist)
    cl = sm(.655, .76, fbm(X * 2.6 + 4, Y * 4.4, Z * 2.6)); c = mix(c, c * .62, np.roll(np.roll(cl, 9, 1), 9, 0) * .8); return mix(c, hx('#f7fbf3'), cl * .92)

def voltara():
    n = fbm(X * 2.2 + 2, Y * 2.2 + 1, Z * 2.2); f = fbm(X * 9, Y * 9, Z * 9); c = ramp(['#0f5259', '#17726a', '#2b9a7c', '#63c596'], n * 1.9 - .42 + (f - .5) * .5); hills = sm(.54, .62, fbm(X * 2.6 + 9, Y * 2.6, Z * 2.6)); c = mix(c, hx('#6a58ad'), hills * .8)
    c = mix(c, hx('#a6ffe0'), dots(sm(.36, .5, n) * (1 - hills), 2600, 4, 2.2) * .9)
    def water(d):
        p = lambda v: (.440 + .034 * np.sin(v * 8 + .4) + .012 * np.sin(v * 19 + 2)); pts = [(p(v) * W, v * H) for v in np.linspace(.12, .90, 30)]; taper(d, pts, 8, 15)
        for v0, dx, dy in ((.30, -150, -80), (.44, -190, 30), (.66, 170, 60), (.58, -120, 90)): x0 = p(v0) * W; taper(d, [(x0, v0 * H), (x0 + dx * .5, v0 * H + dy * .3), (x0 + dx, v0 * H + dy)], 6, 2)
        d.ellipse([p(.44) * W - 250, .44 * H + 5, p(.44) * W - 165, .44 * H + 55], fill=255)
    m = mask(water, 1.2, .007, 9.); c = mix(c, hx('#0d4a63'), sm(.12, .4, m)); c = mix(c, hx('#86dcff'), sm(.5, .75, m)); c = mix(c, hx('#ffffff'), sm(.8, .95, m) * sm(.50, .60, fbm(X * 40, Y * 40, Z * 40, 3)) * .85)
    e = near(.545, .495, .104, 1.05) + (fbm(X * 9 + 4, Y * 9, Z * 9) - .5) * 1.1; town = sm(1.0, .86, e); c = mix(c, hx('#2a2760'), town); st = lambda a, k, w: sm(w, w * .4, np.abs(((a * k) % 1) - .5)); tilt = (V - .495) + (U - .548) * .14; cross = (U - .548) * W / H - tilt * .1
    c = mix(c, hx('#6a63b4'), town * (1 - np.maximum(st(cross, 62, .24), st(tilt, 62, .24))) * (hsh(np.floor(cross * 62), np.floor(tilt * 62), 2.) * .75 + .1)); c = mix(c, hx('#17153f'), town * sm(.0035, .0015, np.abs(np.abs(tilt) - .030 * (np.abs(tilt) > .015))) * .75); c = mix(c, hx('#12123a'), sm(.86, 1., e) * sm(1.12, 1., e) * .7)
    y = np.abs(V - .5) * 2; cl = fbm(X * 1.9 + 5, Y * 8 + 2, Z * 1.9); cols = ramp(['#ff86bd', '#ff94ae', '#ffae86', '#ffdb7e', '#d8f2a2', '#a8ecd6', '#8fd0ff', '#98acff', '#bd98ff', '#f29adb'], (V - .10) / .80); far = sm(.04, .33, y); gap = sm(.80, 1.75, near(.50, .495, .150, 1.15)); a = sm(.560 - .24 * far, .645 - .22 * far, cl) * gap; a = np.maximum(a, sm(.56, .76, y)); c = mix(c, cols, a * .97)
    return mix(c, hx('#ffffff'), a * sm(.50, .68, fbm(X * 4 + 1, Y * 13, Z * 4)) * .55)

STRIPES = ['#f6b98f', '#f2a3b2', '#c2aae2', '#93c6f0', '#a9e2bb', '#f6c961', '#f59e88', '#86d0c2']
def chronosia():
    n = fbm(X * 2.1 + 3, Y * 2.1, Z * 2.1); f = fbm(X * 8, Y * 8, Z * 8); c = ramp(['#5c9148', '#83b457', '#b9d074', '#d8cb8c', '#b48f66'], n * 1.9 - .45 + (f - .5) * .35); wood = sm(.50, .57, fbm(X * 5 + 4, Y * 5, Z * 5)) * sm(.56, .46, n); c = mix(c, hx('#2f6d3a'), wood * .9)
    hl = np.roll(n, 12, 1) - np.roll(n, -12, 1) + np.roll(n, 12, 0) - np.roll(n, -12, 0); c = c * (1 + np.clip(hl * 2.3, -.34, .30))[..., None]
    s = (U + .007 * np.sin(V * 10) + .004 * np.sin(V * 27 + 1)) % 1 * 8; i = np.floor(s).astype(int) % 8; t = s - np.floor(s); S = np.array([hx(x) for x in STRIPES]); col = S[i]; col = mix(col, S[(i + 1) % 8], sm(.88, 1.0, t) * .5); col = mix(col, S[(i - 1) % 8], sm(.12, .0, t) * .5); tone = np.clip(c.mean(2, keepdims=True) / 128, .62, 1.20); c = (col + (col - col.mean(2, keepdims=True)) * .35) * tone * .66 + c * .36
    yv = .535 + .040 * np.sin(LON * 2 + .5) + .018 * np.sin(LON * 5) + (fbm(X * 6, Y * 6, Z * 6) - .5) * .05; wid = .0075 + .0095 * sm(.25, .75, U) * sm(1.0, .88, U); r = np.abs(V - yv) / wid; c = mix(c, hx('#4f8fb8'), sm(1.25, .9, r)); c = mix(c, hx('#a8e0f4'), sm(.8, .4, r)); c = mix(c, hx('#ffffff'), sm(.9, .4, r) * sm(.44, .54, fbm(X * 45, Y * 45, Z * 45, 3)) * sm(.44, .2, U) * sm(.0, .04, U))
    m = near(.452, .385, .085) + (fbm(X * 7 + 3, Y * 7, Z * 7) - .5) * 1.1; c = mix(c, hx('#8b8781'), sm(1, .82, m)); c = mix(c, hx('#bdb9b0'), sm(.72, .55, m)); c = mix(c, hx('#7fbf5e'), sm(.42, .24, m)); cl = fbm(X * 2.2 + 9, Y * 8, Z * 2.2); c = mix(c, hx('#fff8ea'), sm(.60, .68, cl) * .88); return mix(c, hx('#fbefdc'), sm(.60, .84, np.abs(V - .5) * 2 + (fbm(X * 3, Y * 3, Z * 3) - .5) * .3) * .9)

def tamber():
    j = (fbm(X * 6, Y * 6, Z * 6) - .5) * .16; e, k = cells(X + 3 + j, Y + 3 - j, Z + 3 + j, 2.5); e2, k2 = cells(X + 7 + j, Y + 1, Z + 4 - j, 6.5); f = fbm(X * 8, Y * 8, Z * 8); g = fbm(X * 1.8 + 5, Y * 1.8, Z * 1.8); c = mix(hx('#5d4d63'), hx('#8f7886'), k * .6 + k2 * .3 + (f - .5)); c = mix(hx('#4c3d50'), c, .45 + .55 * sm(.0, .06, e2)); c = mix(hx('#9d4a34'), c, sm(.010, .050, e)); c = mix(c, hx('#a85a40'), sm(.56, .70, g) * .55)
    u = U + (fbm(X * 2.6 + 3, Y * 2.6, Z * 2.6) - .48) * .42 + (f - .5) * .05; east = sm(.55, .66, u) * sm(.97, .88, u) * sm(.50, .56, U) * sm(1.0, .95, U); c = mix(c, hx('#e4eef7'), east * (.55 + .45 * sm(.01, .07, e)) * (.72 + .28 * sm(.0, .05, e2)))
    wood = fbm(X * 6 + 2, Y * 6, Z * 6); west = sm(.24, .30, U) * sm(.49, .42, U) * sm(.30, .36, V) * sm(.70, .64, V); w = sm(.50, .56, wood) * west; c = mix(c, hx('#2c3a35'), w * .9); c = mix(c, hx('#ffcf6a'), dots(sm(.47, .53, wood) * west, 5200, 6, 2.4))
    m = near(.485, .47, .055, 1.3) + (f - .5) * 1.1; c = mix(c, hx('#d6cac2'), sm(1, .7, m)); m = near(.60, .60, .10, 1.7) + (f - .5) * .9; c = mix(c, hx('#f6e8ec'), sm(1.15, .5, m) * .9); return mix(c, hx('#6f5e72'), sm(.72, .94, np.abs(V - .5) * 2) * .7)

def zephyron():
    q = fbm(X * 1.5 + 3, Y * 1.5 + 8, Z * 1.5); f = fbm(X * 8, Y * 8, Z * 8); wave = np.sin((V * 3.4 + .34 * np.sin(LON + 1) + .16 * np.sin(LON * 2 + 2) + q * .55) * 30) * .5 + .5; c = ramp(['#3f9a5c', '#6fbf68', '#b3dc78', '#e6eda6'], q * 1.6 - .25 + (wave - .5) * .30 + (f - .5) * .3)
    band = np.abs(V - (.505 + .060 * np.sin(LON * 1.0 + 2.4))) ; k = .145 * sm(.04, .22, U) * sm(.96, .78, U) + (fbm(X * 2.4 + 6, Y * 2.4, Z * 2.4) - .50) * .34 * sm(.03, .15, U) * sm(.97, .85, U) - .012; s = (k - band) / .02; sea = sm(-.1, .1, s) * (k > 0)
    c = mix(c, hx('#fff0c4'), sm(-.9, -.15, s) * (k > 0)); c = mix(c, mix(ramp(['#ffb534', '#ff9a50', '#fb7389', '#c562c4', '#7a5fe0', '#4f58c8'], (U - .14) / .72), hx('#ffffff'), sm(1.6, .0, s) * .25), sea)
    im = img(c); d = ImageDraw.Draw(im); T = [(.335, .335), (.475, .265), (.625, .315), (.60, .735), (.42, .725)]; P = [(int(u * W), int(v * H)) for u, v in T]
    for a, b in ((0, 1), (1, 2), (4, 3)): d.line([P[a], P[b]], fill='#fff6dc', width=4)
    for x, y in P:
        for dx, dy in ((0, 0), (11, 4), (-10, 5), (3, -10), (4, 12), (-8, -8)): d.rectangle([x + dx - 4, y + dy - 4, x + dx + 4, y + dy + 4], fill='#fffaf0', outline='#8f93b4')
    c = np.asarray(im.filter(ImageFilter.GaussianBlur(.8)), float); cl = fbm(X * 2.3 + 11, Y * 6 + 1, Z * 2.3); c = mix(c, hx('#ffffff'), sm(.61, .70, cl) * .92); return mix(c, hx('#c3e6b6'), sm(.66, .88, np.abs(V - .5) * 2) * .9)

def four():
    f = fbm(X * 7, Y * 7, Z * 7); a = ramp(['#6b6a74', '#8f8c90', '#b9b3ac'], fbm(X * 1.7 + 4, Y * 1.7, Z * 1.7) * 1.5 - .25 + (f - .5) * .5)
    for i in range(34): u, v, r = hsh(i, 3., 1.), .16 + .68 * hsh(i, 4., 2.), .025 + .085 * hsh(i, 5., 3.) ** 2; d = near(u, v, r); a = mix(a, hx('#4a4854'), sm(1, .6, d) * .7); a = mix(a, hx('#dcd6cc'), sm(1.25, 1.05, d) * (d > 1) * .7)
    q = fbm(X * 2 + 1, Y * 2, Z * 2); n = fbm(X * 3 + q * 2.6, Y * 3 + q * 1.4, Z * 3); hot = ramp(['#b3240f', '#ee5a18', '#ffad33', '#ffe89a'], (n - .3) * 2.3); b = mix(hot, mix(hx('#2c1a22'), hx('#563a34'), f), sm(.455, .545, fbm(X * 2.6 + 7, Y * 2.6 + 3, Z * 2.6)))
    w = fbm(X * 2.2, Y * 9, Z * 2.2) - .5; t = (np.sin((Y * 4.6 + w * 1.5) * 1.9) * .5 + .5) * .8 + .1; c = ramp(['#8d5f86', '#c98f7e', '#f0cf9f', '#fff0d2', '#d9a07c', '#a86f84'], t); d = near(.60, .62, .12, 1.9); c = mix(c, hx('#c4543f'), sm(1.1, .8, d)); c = mix(c, hx('#f8be96'), sm(.7, .4, d))
    n = fbm(X * 2 + 8, Y * 2, Z * 2); e = cells(X + 5, Y + 2, Z + 6, 2.1)[0]; g = ramp(['#8fc0de', '#c4e4f2', '#f3fbff'], n * 1.6 - .3 + (f - .5) * .4); g = mix(hx('#3e76ac'), g, sm(.012, .06, e))
    s = Image.new('RGB', (W, H), '#ff00ff'); gap = 24; w2, h2 = (W - 3 * gap) // 2, (H - 3 * gap) // 2
    for i, p in enumerate((a, b, c, g)): s.paste(img(p).resize((w2, h2), Image.LANCZOS), (gap + (i % 2) * (w2 + gap), gap + (i // 2) * (h2 + gap)))
    return s, [img(p) for p in (a, b, c, g)]

def ball(im, D, rim, turn=0.):
    """the game's own light on a flat picture wrapped round a ball: warm from the upper left, cool shadow"""
    a = np.asarray(im.convert('RGB'), float); h, w = a.shape[:2]; R = D / 2 - 2; i, j = np.meshgrid(np.arange(D), np.arange(D)); x, y = (i - D / 2 + .5) / R, (j - D / 2 + .5) / R; q = x * x + y * y; z = np.sqrt(np.clip(1 - q, 0, 1))
    u = (np.arctan2(x, z) / TAU + .5 + turn) % 1; v = .5 + np.arcsin(np.clip(y, -1, 1)) / TAU * w / h; fx, fy = u * w - .5, np.clip(v * h - .5, 0, h - 1.001); x0, y0 = np.floor(fx).astype(int), np.floor(fy).astype(int); dx, dy = (fx - x0)[..., None], (fy - y0)[..., None]
    X0, X1, Y1 = x0 % w, (x0 + 1) % w, np.minimum(y0 + 1, h - 1); c = (a[y0, X0] * (1 - dx) + a[y0, X1] * dx) * (1 - dy) + (a[Y1, X0] * (1 - dx) + a[Y1, X1] * dx) * dy
    l = x * -.55 + y * -.5 + z * .67; t = sm(-.35, .75, l)[..., None]; c = c * (np.array([.42, .40, .5]) + np.array([.66, .67, .54]) * t); dark = mix(c, [26, 22, 62], np.full(l.shape, .72)); k = sm(-.32, .3, l)[..., None]; c = dark + (c - dark) * k
    c = mix(c, hx(rim), np.power(1 - z, 2.6) * .75 * sm(-.25, .6, l)); c = mix(c, [255, 255, 255], np.power(np.clip(l, 0, 1), 14) * .16); r = np.sqrt(q); c = mix(c, [16, 16, 40], sm(.972, .995, r) * .85)
    return Image.fromarray(np.dstack([np.clip(c, 0, 255), 255 * np.clip((1 - r) * R + .5, 0, 1)]).astype('uint8'), 'RGBA')
RIM = dict(brindaro='#8fe0dc', xylophora='#9fe8d8', voltara='#ffb0e0', chronosia='#ffc9b0', tamber='#ffb870', zephyron='#d8ffb0')
ALL = dict(brindaro=brindaro, xylophora=xylophora, voltara=voltara, chronosia=chronosia, tamber=tamber, zephyron=zephyron)
def make(job):
    k, out = job
    if k != 'four': return img(ALL[k]()).save(f'{out}/{k}.png')
    s, each = four(); s.save(f'{out}/four.png')
    for n, p in zip(('airless', 'molten', 'cloudy', 'frozen'), each): p.save(f'{out}/four-{n}.png')
if __name__ == '__main__':
    from multiprocessing import Pool
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    with Pool(4) as p: p.map(make, [(k, out) for k in (sys.argv[2:] or [*ALL, 'four'])], 1)
