"""Cut Marc's Chronosians sheets (P1 to P11, 9 December 2026) into the game's people. Version 129, the painted Chronosia builder.
Run from the repo root:  python3 -I checks/chronosians_cut.py [P1 P2 ...]   (no names: every sheet)   [--sheet] also writes a contact sheet

Each sheet is two rows of one person (P5: the family, a 2 x 2 grid of one group). The key is the flat magenta (254, 1, 252), sampled
from the corners. Shapes are found on a quarter-size mask and given to the grid cell their middle lies in, so a part drawn apart
(Alex's robot dog, the family's quick parent in the talking view) stays with its view. The edge is UNMIXED from the key, as
rooms_sheet_cut.py does: a pixel half-way between the key and the figure keeps the figure's colour at half opacity, so no pink rim.

One scale for all the views of a person: their tallest view is 600 px, so the body keeps its size when it turns or runs.
Writes docs/rooms/img/cp_<who>_<view>.webp and .png; the side view faces right, and '<view>_left' is it mirrored. The runners'
badges have clock hands painted on them: the white face is filled plain (the handoff, 3.5).
Writes docs/rooms/img/chronosians.json: for each person and view, [width / height, height / the person's tallest view, feet x / width],
and the same table into the rooms piece (CPMETA in docs/rooms/index.html)."""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rooms_sheet_cut import key_of, label

SRC = 'proposals/pictures_chronosians_2026-12-09/'
OUT = 'docs/rooms/img/'
P4V = ['front', 'back', 'right', 'talk']          # grown-ups: front, back, side (facing right), talking
RUN = ['front', 'right', 'run1', 'run2']          # children and runners: front pose, side, two running steps (facing right)
SHEETS = {   # (rows, columns), then each row's person and its views in reading order
  'P1': ((2, 4), [('keeper', P4V), ('watcher', P4V)]),
  'P2': ((2, 4), [('sara', P4V), ('tim', P4V)]),
  'P3': ((2, 4), [('alex', P4V), ('zara', P4V)]),
  'P4': ((2, 4), [('climber', P4V), ('baker', P4V)]),
  'P5': ((2, 2), [('family', ['front', 'back']), ('family', ['right', 'talk'])]),
  'P6': ((2, 4), [('child_points', RUN), ('child_toddler', RUN)]),
  'P7': ((2, 4), [('child_ball', RUN), ('child_rope', RUN)]),
  'P8': ((2, 4), [('runner_peach', RUN), ('runner_rose', RUN)]),
  'P9': ((2, 4), [('runner_lilac', RUN), ('runner_blue', RUN)]),
  'P10': ((2, 4), [('runner_mint', RUN), ('runner_gold', RUN)]),
  'P11': ((2, 4), [('runner_coral', RUN), ('runner_teal', RUN)]),
}
EXTRA = {'P1': 'P1b', 'P2': 'P2b', 'P5': 'P5b'}   # Marc's redrawn sheets, same layout: used when they are there


def blank_badge(rgba):
    """A runner's badge: a cream face inside a gold ring, with painted hands. Fill the face plain (its own cream): hands gone.
    A face is a cream blob (close to (245, 230, 205)) whose rim is mostly gold or brown; the hands split it, so it is joined first."""
    a = rgba.astype(float); H, W = a.shape[:2]; rgb = a[..., :3]
    cream = (a[..., 3] > 200) & (np.sqrt(((rgb - np.array([245, 231, 208])) ** 2).sum(-1)) < 24)
    joined = np.asarray(Image.fromarray((cream * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(3))) > 0
    gold = (a[..., 3] > 200) & (rgb[..., 0] > 120) & (rgb[..., 0] - rgb[..., 2] > 55) & (rgb[..., 1] > 80) & (rgb[..., 1] < rgb[..., 0])
    lab, n = label(joined); best = None
    for k in range(1, n + 1):
        ys, xs = np.nonzero(lab == k); area = len(xs)
        if area < 30 or area > 2500: continue
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1; w, h = x1 - x0, y1 - y0
        if not (0.3 < w / h < 2.2) or area / (w * h) < 0.45: continue
        if (y0 + y1) / 2 < H * 0.12 or (y0 + y1) / 2 > H * 0.6: continue
        g = 3; ring = np.zeros((H, W), bool); ring[max(0, y0 - g):y1 + g, max(0, x0 - g):x1 + g] = True; ring[y0:y1, x0:x1] = False
        gf = (gold & ring).sum() / max(1, ring.sum())
        if gf < 0.25: continue
        if best is None or gf * area > best[0]: best = (gf * area, x0, y0, x1, y1)
    if not best: return rgba, False
    _, x0, y0, x1, y1 = best; cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2, (y1 - y0) / 2
    yy, xx = np.mgrid[0:H, 0:W]; inside = ((xx - cx + .5) / max(1, rx * 0.95)) ** 2 + ((yy - cy + .5) / max(1, ry * 0.95)) ** 2 <= 1
    face = rgb[cream & inside]; col = np.median(face, 0) if len(face) else np.array([245, 231, 208])
    out = a.copy(); out[..., :3][inside & (a[..., 3] > 0)] = col
    return out.astype('uint8'), True


def cut(code):
    src = SRC + EXTRA.get(code, code) + '.webp'
    if not os.path.exists(src): src = SRC + code + '.webp'
    (R, Cn), people = SHEETS[code]
    im = Image.open(src).convert('RGB'); a = np.asarray(im).astype(float); H, W = a.shape[:2]
    key = key_of(a); d = np.sqrt(((a - key) ** 2).sum(-1))
    S = 4; lab, n = label(d[::S, ::S] > 95)
    cells = {}
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i)
        if len(xs) < 30: continue                           # crumbs
        r, c = min(R - 1, int(ys.mean() * S / (H / R))), min(Cn - 1, int(xs.mean() * S / (W / Cn)))
        cells.setdefault((r, c), []).append(i)
    pieces = {}
    for r in range(R):
        for c in range(Cn):
            ids = cells.get((r, c))
            if not ids: raise SystemExit(f'{code}: nothing in row {r + 1}, column {c + 1}')
            m = np.isin(lab, ids)
            ys, xs = np.nonzero(m); p = 12
            x0, y0, x1, y1 = max(0, xs.min() * S - p), max(0, ys.min() * S - p), min(W, (xs.max() + 1) * S + p), min(H, (ys.max() + 1) * S + p)
            mine = np.repeat(np.repeat(m, S, 0), S, 1)[:H, :W]
            mine = np.asarray(Image.fromarray((mine * 255).astype('uint8')).filter(ImageFilter.MaxFilter(9))) > 0   # this cell's shapes, a little grown
            cc = a[y0:y1, x0:x1]; dd = d[y0:y1, x0:x1]
            al = np.clip((dd - 40) / 70, 0, 1) * mine[y0:y1, x0:x1]
            fg = (cc - (1 - al[..., None]) * key) / np.maximum(al[..., None], 0.05)
            # the sheets were saved compressed, so magenta bleeds a few pixels into the dark outline: in a thin band along the edge,
            # take the spill out (magenta is red and blue over green) and pull the edge in by one pixel
            clear = (al < 0.5).astype('uint8') * 255
            band = np.asarray(Image.fromarray(clear).filter(ImageFilter.MaxFilter(11))) > 0
            spill = np.clip(np.minimum(fg[..., 0], fg[..., 2]) - fg[..., 1], 0, None) * band
            fg[..., 0] -= spill; fg[..., 2] -= spill
            al = np.minimum(al, np.asarray(Image.fromarray((al * 255).astype('uint8')).filter(ImageFilter.MinFilter(3))).astype(float) / 255 + 0.35)
            rgba = np.dstack([np.clip(fg, 0, 255), al * 255]).astype('uint8')
            pc = Image.fromarray(rgba, 'RGBA'); pc = pc.crop(pc.getbbox())
            who, views = people[r] if R == len(people) else people[r]
            pieces[(who, views[c])] = pc
    return pieces


def main():
    args = [x for x in sys.argv[1:] if not x.startswith('--')]
    codes = args or list(SHEETS)
    meta_path = OUT + 'chronosians.json'
    meta = json.load(open(meta_path)) if os.path.exists(meta_path) else {}
    every = {}
    for code in codes:
        pcs = cut(code)
        by = {}
        for (who, view), pc in pcs.items(): by.setdefault(who, {})[view] = pc
        for who, views in by.items():
            tall = max(p.size[1] for p in views.values()); sc = 600 / tall
            meta.setdefault(who, {})
            for view, pc in views.items():
                pc = pc.resize((max(1, round(pc.size[0] * sc)), max(1, round(pc.size[1] * sc))), Image.LANCZOS)
                badge = None
                if who.startswith('runner_'):
                    arr, badge = blank_badge(np.asarray(pc)); pc = Image.fromarray(arr, 'RGBA')
                q = np.asarray(pc); feet = q[-max(3, q.shape[0] // 25):, :, 3] > 128; fx = (np.nonzero(feet.any(0))[0].mean() / q.shape[1]) if feet.any() else 0.5
                for nm, img, f in ((view, pc, fx), ((view + '_left') if view in ('right', 'run1', 'run2', 'talk') else None, pc.transpose(Image.FLIP_LEFT_RIGHT), 1 - fx)):
                    if not nm: continue
                    fn = f'{OUT}cp_{who}_{nm}'; img.save(fn + '.webp', quality=86, method=6); img.save(fn + '.png', optimize=True)
                    meta[who][nm] = [round(img.size[0] / img.size[1], 3), round(img.size[1] / 600, 3), round(f, 3)]
                edge = (q[..., 3] > 20) & (np.asarray(Image.fromarray(((q[..., 3] < 20) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(7))) > 0)   # the visible pixels within 3 of the outside
                qq = q[..., :3][edge].astype(float); mag = (np.minimum(qq[:, 0], qq[:, 2]) - qq[:, 1] > 40) if len(qq) else np.array([False])
                every[(who, view)] = (pc.size, round(float(mag.mean()) * 100, 1), badge)
        print(f'{code}: {len(pcs)} views')
    json.dump(meta, open(meta_path, 'w'), indent=0, sort_keys=True)
    # the rooms piece carries the same table (CPMETA), so the game needs no extra file; then run tally_rooms_sync.py --write
    pg = 'docs/rooms/index.html'; t = open(pg).read(); A, Z = '/* CHRONOSIANS META: start */', '/* CHRONOSIANS META: end */'
    if A in t:
        a = t.index(A) + len(A); z = t.index(Z); t = t[:a] + ' var CPMETA = ' + json.dumps(meta, separators=(',', ':'), sort_keys=True) + '; ' + t[z:]; open(pg, 'w').write(t)
        print('the rooms piece\'s CPMETA is written (now run: python3 -I checks/tally_rooms_sync.py --write)')
    for (who, view), (size, pink, badge) in every.items():
        print(f'   {who:15s} {view:6s} {size}  edge pixels still magenta: {pink}%' + ('' if badge is None else f'  badge blanked: {badge}'))
    if '--sheet' in sys.argv:
        names = [k for k in every]; cw, ch = 220, 260; cols = 8; rows = (len(names) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * cw, rows * ch), (120, 150, 110))
        for i, (who, view) in enumerate(names):
            im = Image.open(f'{OUT}cp_{who}_{view}.png'); s = min((cw - 10) / im.size[0], (ch - 30) / im.size[1]); im = im.resize((int(im.size[0] * s), int(im.size[1] * s)))
            x, y = (i % cols) * cw, (i // cols) * ch; sheet.paste(im, (x + (cw - im.size[0]) // 2, y + ch - 24 - im.size[1]), im)
        sheet.save('/tmp/chronosians_contact.png' if not os.environ.get('SHEET') else os.environ['SHEET']); print('contact sheet written')


if __name__ == '__main__':
    main()
