"""Small painted things a child can take (painted rooms thread, 2 December 2026; the builder's 123, Marc: "you want to take everything").
Run from the repo root:  python3 -I checks/rooms_take_patches.py
For each thing it writes, in docs/rooms/img:
  <name>.png/.webp            the thing as a cut-out, from the lit picture (for the Bag)
  <name>_gone_dark/_lit       a small patch of the room without it, dark and lit: the game lays it on the picture when the thing is taken
Patches, not whole pictures, so several things in one room can be taken in any order. The hole is filled by smoothing in from all
sides (a few hundred passes of averaging each pixel with its neighbours, the picture around it kept), so lines that run across
or down behind the thing (a table edge, a door frame) carry on through. Each patch has a soft edge. Check each by eye, dark and lit."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = 'docs/rooms/img/'; S = 1.18   # the 2360-wide pictures: px a picture unit
JOBS = [   # (room picture, name, [how], outline in picture units). how: 'split' rows y0..y1 take the colour from the left of x, or from
           # the right, so lines running across stay sharp (a wall seam, a table edge); 'lines' are redrawn where the thing hid an outline
  ('r13', 'vitamins', {'dirs': [((200, 600, 236.5, 682), 'v'), ((236.5, 600, 400, 673.5), 0.475), ((200, 673.5, 400, 679.5), 'h'), ((200, 679.5, 400, 760), 'smooth')]},
   [[229,664],[236,657],[257,657],[264,663],[264,675],[270,669],[278,665],[288,667],[291,674],[291,695],[284,698],[272,698],[265,691],[264,709],[257,713],[236,713],[229,708]]),   # the two vitamin containers, one piece (Marc, 2 December)
  ('r13', 'tray', {'lines': [(281, 676.8, 358, 679.4, 'dark', 1.4)]}, [[306,681],[341,683],[339,720],[296,721],[282,709],[283,697]]),
  ('r06', 'slippers_left', [[627,511],[640,495],[668,491],[687,502],[689,512],[676,525],[660,533],[634,531],[626,520]]),
  ('r06', 'slippers_right', [[1302,501],[1318,489],[1345,493],[1353,500],[1363,515],[1361,526],[1340,533],[1317,532],[1311,521],[1302,508]]),
  ('r07', 'common_mug', {'lines': [(783, 396.4, 819, 396.4, 'dark', 1.3)]}, [[788,401],[795,395],[812,394],[818,400],[818,421],[811,424],[795,424],[788,419]]),
  ('r07', 'plant', {'split': [(352, 395, 820.5)], 'smoothBelow': 397.5, 'lines': [(820, 357, 820, 396, 'dark', 1.3), (822.3, 357, 822.3, 396, (822, 352), 1.6)]}, [[815,374],[822,362],[834,361],[846,368],[847,383],[845,392],[844,409],[838,412],[825,412],[819,409],[818,392],[815,385]]),
  ('r10', 'counter_tin', {'split': [(280, 346, 527)], 'smoothBelow': 330, 'lines': [(525.8, 287, 525.8, 333, 'dark', 1.2)]}, [[525,306],[533,299],[550,299],[558,306],[559,339],[552,344],[530,344],[525,339]]),
]

def mask(W, H, poly, grow):
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon([(x * S, y * S) for x, y in poly], fill=255)
    return m.filter(ImageFilter.MaxFilter(grow)) if grow > 1 else m

def fill_split(a, m, how, x0px, y0px):
    """each hole pixel takes the nearest known pixel on its row: from the right by default, from the left of a split"""
    out = a.copy(); ys, xs = np.nonzero(m)
    for y in np.unique(ys):
        row = np.nonzero(m[y])[0]; L, R = np.median(a[y, max(0, row.min() - 12):row.min()], 0), np.median(a[y, row.max() + 1:row.max() + 13], 0)   # a median: a screw beside the hole does not streak
        Y = (y + y0px) / S; sx = next((s for (ya, yb, s) in how.get('split', []) if ya <= Y <= yb), None)
        for x in row: out[y, x] = L if (sx is not None and (x + x0px) / S < sx) else R
    if 'smoothBelow' in how:      # a floor with soft shading: smooth those rows in from all sides instead
        yy = np.arange(a.shape[0])[:, None] + y0px; sm = m & (yy / S > how['smoothBelow'])
        for _ in range(300):
            avg = (np.roll(out, 1, 0) + np.roll(out, -1, 0) + np.roll(out, 1, 1) + np.roll(out, -1, 1)) / 4; out[sm] = avg[sm]
    return out

def draw_lines(img, how, kind, clip=None):
    d = ImageDraw.Draw(img)
    for x0, y0, x1, y1, col, w in how.get('lines', []):
        c = (40, 30, 28) if col == 'dark' else img.getpixel((round(col[0] * S), round(col[1] * S)))
        d.line([(x0 * S, y0 * S), (x1 * S, y1 * S)], fill=c, width=max(1, round(w * S)))
    return img

def fill_dirs(a, m, how, x0px, y0px):
    """each hole pixel is filled along the line the picture's lines run in at that place: 'v' down, 'h' across, a number = a
    slope (the bed rail behind the vitamin bottles), 'smooth' = smoothed in from all sides afterwards"""
    out = a.copy(); H, W = m.shape; sm = np.zeros(m.shape, bool)
    for y, x in zip(*np.nonzero(m)):
        X, Y = (x + x0px) / S, (y + y0px) / S
        rule = next((r for (bx, r) in how['dirs'] if bx[0] <= X < bx[2] and bx[1] <= Y < bx[3]), 'smooth')
        if rule == 'smooth': sm[y, x] = True; continue
        dx, dy = (0, 1) if rule == 'v' else (1, 0) if rule == 'h' else (1, rule)
        n = (dx * dx + dy * dy) ** .5; dx, dy = dx / n, dy / n; got = []
        for sgn in (1, -1):
            for k in range(1, 400):
                xx, yy = int(round(x + sgn * dx * k)), int(round(y + sgn * dy * k))
                if not (0 <= xx < W and 0 <= yy < H): break
                if not m[yy, xx]: got.append((k, a[yy, xx])); break
        if len(got) == 2: (k1, c1), (k2, c2) = got; out[y, x] = (c1 * k2 + c2 * k1) / (k1 + k2)
        elif got: out[y, x] = got[0][1]
        else: sm[y, x] = True
    for _ in range(300):
        avg = (np.roll(out, 1, 0) + np.roll(out, -1, 0) + np.roll(out, 1, 1) + np.roll(out, -1, 1)) / 4; out[sm] = avg[sm]
    return out

def fill(a, m):
    """diffuse the picture into the hole m (bool), starting from a row blend"""
    out = a.copy(); ys, xs = np.nonzero(m)
    for y in np.unique(ys):
        row = np.nonzero(m[y])[0]; x0, x1 = row.min() - 1, row.max() + 1
        L, R = a[y, max(0, x0 - 2):x0 + 1].mean(0), a[y, x1:x1 + 3].mean(0)
        for x in row: t = (x - x0) / (x1 - x0); out[y, x] = L * (1 - t) + R * t
    for _ in range(400):
        avg = (np.roll(out, 1, 0) + np.roll(out, -1, 0) + np.roll(out, 1, 1) + np.roll(out, -1, 1)) / 4
        out[m] = avg[m]
    return out

JOBS = [j if len(j) == 4 else (j[0], j[1], None, j[2]) for j in JOBS]
for room, name, how, poly in JOBS:
    xs = [p[0] for p in poly]; ys = [p[1] for p in poly]; pad = 8
    box = [min(xs) - pad, min(ys) - pad, max(xs) + pad, max(ys) + pad]
    bgest = {}
    for kind in ('dark', 'lit'):
        im = Image.open(f'{D}{room}_{kind}_2360.jpg').convert('RGB'); W, H = im.size
        a = np.asarray(im).astype(float); m = np.asarray(mask(W, H, poly, 9)) > 0
        near = [j for j in JOBS if j[0] == room and j[1] != name and not (max(p[0] for p in j[3]) < min(xs) - 30 or min(p[0] for p in j[3]) > max(xs) + 30 or max(p[1] for p in j[3]) < min(ys) - 30 or min(p[1] for p in j[3]) > max(ys) + 30)]
        keep = np.zeros(m.shape, bool)
        for _, on, oh, op in near:          # the neighbour taken first, by its own method; its own outline kept off this patch
            om = np.asarray(mask(W, H, op, 9)) > 0; keep |= np.asarray(mask(W, H, op, 3)) > 0
            oxs = [q[0] for q in op]; oys = [q[1] for q in op]; ob = [min(oxs) - 8, min(oys) - 8, max(oxs) + 8, max(oys) + 8]
            og = [round((ob[0] - 20) * S), round((ob[1] - 20) * S), round((ob[2] + 20) * S), round((ob[3] + 20) * S)]
            sub = fill_split(a[og[1]:og[3], og[0]:og[2]], om[og[1]:og[3], og[0]:og[2]], oh, og[0], og[1]) if oh and oh.get('split') else fill(a[og[1]:og[3], og[0]:og[2]], om[og[1]:og[3], og[0]:og[2]])
            a = a.copy(); a[og[1]:og[3], og[0]:og[2]] = sub
        g = [round((box[0] - 20) * S), round((box[1] - 20) * S), round((box[2] + 20) * S), round((box[3] + 20) * S)]   # work in a window round the hole
        f = a.copy(); f[g[1]:g[3], g[0]:g[2]] = fill_dirs(a[g[1]:g[3], g[0]:g[2]], m[g[1]:g[3], g[0]:g[2]], how, g[0], g[1]) if how and how.get('dirs') else (fill_split(a[g[1]:g[3], g[0]:g[2]], m[g[1]:g[3], g[0]:g[2]], how, g[0], g[1]) if how and how.get('split') else fill(a[g[1]:g[3], g[0]:g[2]], m[g[1]:g[3], g[0]:g[2]]))
        if how and how.get('lines'):      # an outline the thing hid, drawn again inside its hole only
            ln = np.asarray(draw_lines(Image.fromarray(np.clip(f, 0, 255).astype('uint8')), how, kind)).astype(float); f[m] = ln[m]
        soft = np.asarray(mask(W, H, poly, 13).filter(ImageFilter.GaussianBlur(2))).astype(float) / 255
        soft[keep & ~m] = 0
        crop = [round(box[0] * S), round(box[1] * S), round(box[2] * S), round(box[3] * S)]
        bgest[kind] = f; rgb = f[crop[1]:crop[3], crop[0]:crop[2]]; al = soft[crop[1]:crop[3], crop[0]:crop[2]] * 255
        patch = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al]).astype('uint8'), 'RGBA')
        patch.save(f'{D}{name}_gone_{kind}.png', optimize=True); patch.save(f'{D}{name}_gone_{kind}.webp', quality=88, method=6)
    lit = Image.open(f'{D}{room}_lit_2360.jpg').convert('RGBA'); W, H = lit.size
    # the cut-out sits a little inside the outline: no floor or table round it
    # near its edge, a pixel stays only where it differs from the room behind it (the filled picture is that room), so the floor
    # between the slippers and the wall between the plant's leaves drop out; well inside, everything stays
    la = np.asarray(lit.convert('RGB')).astype(float); diff = np.sqrt(((la - bgest['lit']) ** 2).sum(-1))
    core = np.asarray(mask(W, H, poly, 1).filter(ImageFilter.MinFilter(13))).astype(float) / 255
    out = np.asarray(mask(W, H, poly, 1).filter(ImageFilter.MinFilter(3))).astype(float) / 255
    al = out * np.maximum(core, np.clip((diff - 14) / 26, 0, 1))
    mm = Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.6)); lit.putalpha(mm); bb = mm.getbbox(); piece = lit.crop(bb)
    piece.save(f'{D}{name}.png', optimize=True); piece.save(f'{D}{name}.webp', quality=88, method=6)
    print(f"{name}: room {room}, patch box {box}, cut-out {piece.size}, cut-out box {[round(v / S) for v in bb]}")
