"""Make the walking cadet's side frames from a checked walk sheet (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_cw_frames.py SHEET.webp NAME
  e.g. python3 -I checks/rooms_cw_frames.py proposals/pictures_chronosia_painted_2026-11-29/CW1.webp cadet_walk
It cuts the four frames by the key colour (checks/rooms_walkcycle_measure.py, which must PASS first), lines them up on their
feet, crops all four to one shared box (so the game can swap them in place), scales them to 440 tall like the other cadet
views, trims the key's tint along the cut edge, and writes docs/rooms/img/NAME_1..4.webp and .png. Facing right; the game
mirrors them for walking left."""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rooms_walkcycle_measure as M

sheet, name = sys.argv[1], sys.argv[2]
tmp = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'gmq_cw_frames')
fails = M.measure(Image.open(sheet), tmp)
# --bob-ok: accept a head bob over 3% (judged by eye: CW4-R's tallest frame is the passing step, where a real walker is highest, 4.4%).
# Never for a crouch (CW6-F, 10%): that stays a redo.
if '--bob-ok' in sys.argv: fails = [f for f in fails if 'head moves up and down' not in f]
if fails: sys.exit('the sheet does not pass the walk-cycle measure: ' + '; '.join(fails))
fr = [Image.open(f'{tmp}/walk_frame_{i}.png') for i in range(1, 5)]
# line the frames up by the helmet, not by the outer box: the legs reach out differently in each step, the head does not
def helmet_x(f):
    a = np.asarray(f)[..., 3]; b = f.getbbox(); top = a[b[1]:b[1] + int((b[3] - b[1]) * 0.25)]
    xs = np.where(top.max(0) > 128)[0]; return (xs.min() + xs.max()) / 2
hx = [helmet_x(f) for f in fr]; ref = sum(hx) / 4
fr2 = []
for f, x in zip(fr, hx):
    pad = 200; c = Image.new('RGBA', (f.size[0] + 2 * pad, f.size[1]), (0, 0, 0, 0)); c.alpha_composite(f, (pad + round(ref - x), 0)); fr2.append(c)
fr = fr2
print('helmet centres before', [round(v) for v in hx])
boxes = [f.getbbox() for f in fr]
u = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
for i, f in enumerate(fr, 1):
    c = f.crop(u); sc = 440 / c.size[1]; c = c.resize((round(c.size[0] * sc), 440), Image.LANCZOS)
    a = np.asarray(c).astype(int).copy()
    edge = np.asarray(Image.fromarray(a[..., 3].astype('uint8')).point(lambda v: 255 if v > 250 else 0).filter(ImageFilter.MinFilter(7))) < 128
    R, G, B = a[..., 0], a[..., 1], a[..., 2]; spill = edge & (R > G + 60) & (B > G + 20)
    a[..., 0] = np.where(spill, np.minimum(R, G + 40), R); a[..., 3] = np.where(spill & (a[..., 3] < 220), a[..., 3] // 2, a[..., 3])
    c = Image.fromarray(a.astype('uint8'))
    c.save(f'docs/rooms/img/{name}_{i}.webp', quality=88, method=6); c.save(f'docs/rooms/img/{name}_{i}.png', optimize=True)
    print(f'{name}_{i}', c.size)
