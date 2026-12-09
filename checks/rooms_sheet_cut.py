"""Cut Marc's Gemini cut-out sheets into the game's pieces (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_sheet_cut.py [SHEET ...]     (no names: every sheet in SHEETS)

For each sheet: the key colour is sampled from the four corners (magenta, hot pink or any flat colour); the pieces are found as
connected shapes (small bits are merged into the piece they belong to, crumbs dropped); they are numbered row by row, top to
bottom, left to right, and named from SHEETS. The edge is UNMIXED from the key, not just cut: a pixel half-way between the key
and the piece gets the piece's own colour and half its opacity. That keeps a soft glow (KX5's lantern and glow stone) as a soft
glow, with no pink rim. Writes docs/rooms/img/<sheet>_<name>.webp (and .png), each at most 600 px on its longer side, and prints
each piece's size; it stops if a sheet does not give the number of pieces its names expect."""
import sys, os
import numpy as np
from PIL import Image

D = 'proposals/pictures_chronosia_painted_2026-11-29/'
DS = 'proposals/pictures_stardust_2026-11-28/batch3/'   # Stardust's cadets (CV1 to CV8)
OUT = 'docs/rooms/img/'
# Stardust's cadets are named by their place in C1, the row of eight the children choose from (30 November; the main thread's
# table in batch3/README.md). The sheets' own numbers do not all match C1. CV5 is a near-copy of cadet 1 and is kept as a spare.
# CV3.webp was replaced by cadet 3 (straight black hair) on 30 November; the first CV3 (C1 place 4, the red-haired girl) is kept as
# CV3_first_C1place4.webp, restored from commit 9356527.
OUTNAME = {'CV1': 'cadet_1', 'CV2': 'cadet_2', 'CV3': 'cadet_3', 'CV3_first_C1place4': 'cadet_4', 'CV4': 'cadet_5', 'CV5': 'cadet_spare', 'CV6': 'cadet_6', 'CV7': 'cadet_7', 'CV8': 'cadet_8'}

SHEETS = {   # names in reading order: row by row, left to right
  'KX1': ['front', 'back', 'left', 'right', 'tucked', 'nest_eggs', 'nest_hatching'],
  'KX2': ['sit', 'front', 'back', 'left', 'right', 'guard'],
  'KX3': ['bird_up', 'bird_down', 'fish_a', 'fish_b', 'leaf_green', 'leaf_green2', 'leaf_gold', 'leaf_gold2', 'cloud_a', 'cloud_b'],
  'KX4': ['cat_sleep', 'cat_yawn', 'digger_peek', 'digger_sit'],
  'KX5': ['key', 'tin', 'bottle', 'lantern_broken', 'lantern_lit', 'glowstone', 'spring', 'fruit', 'warmstone', 'bread'],
  'KX6': ['boat', 'map'],
  'KX7': ['rope_coiled', 'rope_thrown', 'capsule', 'pendulum'],
  'KQ3': ['runner_peach', 'runner_rose', 'runner_lilac', 'runner_blue', 'runner_mint', 'runner_gold', 'runner_coral', 'runner_teal', 'climber'],
  **{f'CV{n}': ['front', 'back', 'left', 'right'] for n in range(1, 9)}, 'CV3_first_C1place4': ['front', 'back', 'left', 'right'],   # each cadet from four sides; 'left' faces left
  'C3': ['watering_can', 'seed_packet', 'peas', 'mug', 'padlock', 'clipboard', 'spare_parts', 'blanket'],   # batch 1
  'C3b': ['firstaid', 'cocoa', 'map', 'stick', 'notebook'],          # Stardust's things (batch 3)
  'C4b': ['front', 'back', 'left', 'right'],                         # the Supply Chief with her stick
  'C4': ['front', 'back', 'right', 'right_b', 'sit'],                # the Chief before the stick: clipboard; both side views face right (left = right, mirrored); sitting on blankets
  'C5': ['dry_a', 'dry_corn', 'dry_b', 'green_a', 'green_corn', 'green_b', 'sprout'],
  'C6': ['badge', 'sticky', 'sheets', 'strip'],
  'C7': ['crew_photo'],
  'KQ1': ['keeper_front', 'keeper_back', 'keeper_left', 'keeper_right', 'watcher_front', 'watcher_back', 'watcher_left', 'watcher_right'],   # [8 December] the Keeper's back view has the keys on the wrong side: the game mirrors it
  'KQ2': ['sara', 'tim', 'alex', 'zara'],   # [8 December] the Council; Alex's robot dog touches his boots, so it is part of his piece
  'KQ4': ['family', 'baker', 'child_wave', 'child_green', 'child_points', 'child_pink'],
  'C8': ['map_left', 'map_right', 'diary', 'notebook', 'beeper', 'recorder', 'card', 'present_blue', 'present_red', 'present_green'],   # the birthday hunt (batch 4); the diary is green (the Chief's), the notebook orange (Ravi's)
}

def key_of(a):
    H, W = a.shape[:2]; k = max(4, min(W, H) // 60)
    c = np.concatenate([a[:k, :k].reshape(-1, 3), a[:k, -k:].reshape(-1, 3), a[-k:, :k].reshape(-1, 3), a[-k:, -k:].reshape(-1, 3)])
    return np.median(c, 0)

def label(mask):
    """Connected shapes in a small boolean mask (4-neighbours), without scipy."""
    H, W = mask.shape; lab = np.zeros((H, W), int); n = 0
    for y0 in range(H):
        for x0 in np.nonzero(mask[y0] & (lab[y0] == 0))[0]:
            if lab[y0, x0]: continue
            n += 1; st = [(y0, x0)]; lab[y0, x0] = n
            while st:
                y, x = st.pop()
                for yy, xx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= yy < H and 0 <= xx < W and mask[yy, xx] and not lab[yy, xx]:
                        lab[yy, xx] = n; st.append((yy, xx))
    return lab, n

def cut(code, names):
    cands = [DS + code + '.webp', 'proposals/pictures_stardust_2026-11-28/batch2/' + code + '.webp', 'proposals/pictures_stardust_2026-11-28/batch4/' + code + '.webp', 'proposals/pictures_stardust_2026-11-28/batch1/' + code + '.jpg', D + code + '.webp']
    im = Image.open(next(c for c in cands if os.path.exists(c))).convert('RGB'); a = np.asarray(im).astype(float); H, W = a.shape[:2]
    key = key_of(a); d = np.sqrt(((a - key) ** 2).sum(-1))
    S = 4; small = d[::S, ::S] > 95                      # find the shapes on a quarter-size mask
    lab, n = label(small)
    boxes = []
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i)
        boxes.append([xs.min() * S, ys.min() * S, (xs.max() + 1) * S, (ys.max() + 1) * S, len(xs)])
    big = max(b[4] for b in boxes)
    main = [b for b in boxes if b[4] > big * 0.04]
    for b in boxes:                                       # merge bits (a pendulum, a stray whisker) into the piece they touch
        if b in main or b[4] < 30: continue
        for m in main:
            if b[0] < m[2] + 40 and m[0] < b[2] + 40 and b[1] < m[3] + 40 and m[1] < b[3] + 40:
                m[0], m[1], m[2], m[3] = min(m[0], b[0]), min(m[1], b[1]), max(m[2], b[2]), max(m[3], b[3]); break
    # reading order: rows by vertical overlap, then left to right
    main.sort(key=lambda b: (b[1] + b[3]) / 2); rows = []
    for b in main:
        if rows and (b[1] + b[3]) / 2 < rows[-1][0] + 0.5 * (rows[-1][1]): rows[-1][2].append(b)
        else: rows.append([(b[1] + b[3]) / 2, b[3] - b[1], [b]])
    order = [b for r in rows for b in sorted(r[2], key=lambda b: b[0])]
    if len(order) != len(names): raise SystemExit(f'{code}: {len(order)} pieces found, {len(names)} names')
    out = []
    for b, name in zip(order, names):
        p = 12; x0, y0, x1, y1 = max(0, b[0] - p), max(0, b[1] - p), min(W, b[2] + p), min(H, b[3] + p)
        c = a[y0:y1, x0:x1]; dd = d[y0:y1, x0:x1]
        al = np.clip((dd - 40) / 70, 0, 1)                # 0 at the key, 1 well away from it: the soft edge
        # a neighbour's part inside this crop (C8: the beeper's tag reaches into the card's box): drop every part but the biggest that
        # touches the crop's edge. A piece's own bits (a pendulum, a whisker) lie inside its padded box and never touch the edge, so they stay.
        lb, nb = label(al[::2, ::2] > 0.3)
        if nb > 1:
            sizes = np.bincount(lb.ravel())[1:]; top = sizes.max()
            for k in range(1, nb + 1):
                m = lb == k
                if sizes[k - 1] < top and (m[0].any() or m[-1].any() or m[:, 0].any() or m[:, -1].any()):   # any part but the piece itself (C4: a neighbour's clipboard and hand in the sitting pose)
                    big = np.repeat(np.repeat(m, 2, 0), 2, 1)[:al.shape[0], :al.shape[1]]
                    from PIL import ImageFilter
                    grow = np.asarray(Image.fromarray((big * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5))) > 0
                    al = np.where(grow, 0, al)
        fg = (c - (1 - al[..., None]) * key) / np.maximum(al[..., None], 0.05)   # unmix the key out of the edge
        rgba = np.dstack([np.clip(fg, 0, 255), al * 255]).astype('uint8')
        piece = Image.fromarray(rgba, 'RGBA'); bb = piece.getbbox(); piece = piece.crop(bb)
        if code.startswith('CV') or code in ('C4b', 'C4'): sc = (440 if code.startswith('CV') else 600) / max(bb_[3] - bb_[1] for bb_ in order)   # one scale for a cadet's four views: the tallest is 440, so the body keeps its size when it turns
        else: sc = min(1, 600 / max(piece.size))
        piece = piece.resize((max(1, round(piece.size[0] * sc)), max(1, round(piece.size[1] * sc))), Image.LANCZOS)
        fn = f'{OUT}{OUTNAME.get(code, code.lower())}_{name}'
        piece.save(fn + '.webp', quality=86, method=6); piece.save(fn + '.png', optimize=True)
        # how much of the key is left along the rim (should be near zero)
        q = np.asarray(piece).astype(int); rim = (q[..., 3] > 20) & (q[..., 3] < 200)
        tint = np.sqrt(((q[..., :3][rim] - key) ** 2).sum(-1)) if rim.any() else np.array([999])
        out.append((name, piece.size, int((tint < 60).mean() * 1000) / 10))
    if code == 'C4':     # no left view on the sheet: the right one, mirrored (nothing one-sided on her: the badge and patch are plain)
        for ext in ('webp', 'png'):
            im = Image.open(f'{OUT}c4_right.png').transpose(Image.FLIP_LEFT_RIGHT)
            im.save(f'{OUT}c4_left.{ext}', **({'quality': 86, 'method': 6} if ext == 'webp' else {'optimize': True}))
    if code == 'KQ1':    # [8 December] the Keeper's back view has the ring of keys on his right hip; from behind they belong on the left (the front and side views agree)
        for ext in ('webp', 'png'):
            im = Image.open(f'{OUT}kq1_keeper_back.png').transpose(Image.FLIP_LEFT_RIGHT)
            im.save(f'{OUT}kq1_keeper_back.{ext}', **({'quality': 86, 'method': 6} if ext == 'webp' else {'optimize': True}))
    print(f'{code}: key {tuple(int(v) for v in key)}, {len(out)} pieces')
    for name, size, pink in out: print(f'   {name:14s} {size}  rim pixels still key-coloured: {pink}%')

if __name__ == '__main__':
    for code in (sys.argv[1:] or SHEETS):
        cut(code, SHEETS[code])
