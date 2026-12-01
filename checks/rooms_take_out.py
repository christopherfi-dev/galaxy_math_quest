"""Take painted things out of a room's pictures, for things a child can take (painted rooms thread, 1 December 2026; the builder's
version 121: "you want to take everything"). Run from the repo root:  python3 -I checks/rooms_take_out.py
For each job it writes the room's dark and lit pictures without the thing, at every size the room has (<dark>_<tag>_<size> and
<lit>_<tag>_<size>, jpg and webp), and the thing itself as a cut-out from the lit picture. The room's `alt` names a state flag; when the
game sets it, the piece shows these pictures instead.
How: each row of the hole is filled by blending the picture just left and right of it. That suits things in front of plain walls and
table tops whose lines run straight across (the suit's wall panels and light strip; the table's edge). Check each result by eye."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
D = 'docs/rooms/img/'
JOBS = [   # (dark, lit, sizes, tag, cut-out name, outline in picture units (2000 x 1125))
  ('entry_dark', 'entry_lit', (1344, 1180), 'nosuit', 'suit',
   [[662,206],[700,210],[714,228],[724,248],[734,266],[738,300],[735,346],[724,354],[716,357],[718,422],[642,422],[642,357],[632,352],[627,300],[629,264],[640,248],[647,224]]),
  ('r10_dark', 'r10_lit', (2360, 1180), 'nomug', 'mug_painted',
   [[1343,562],[1360,558],[1374,559],[1383,566],[1386,573],[1393,577],[1394,600],[1386,615],[1370,619],[1352,618],[1343,611]]),
]

def mask(W, H, poly, grow):
    s = W / 2000; m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).polygon([(x * s, y * s) for x, y in poly], fill=255)
    return m.filter(ImageFilter.MaxFilter(grow)) if grow > 1 else m

def fill(im, poly):
    a = np.asarray(im.convert('RGB')).astype(float); H, W = a.shape[:2]; g = 7 if W < 2000 else 11
    m = np.asarray(mask(W, H, poly, g)) > 0; out = a.copy()
    for y in range(H):
        xs = np.nonzero(m[y])[0]
        if not len(xs): continue
        x0, x1 = xs.min() - 1, xs.max() + 1
        L = a[y, max(0, x0 - 3):x0 + 1].mean(0); R = a[y, x1:x1 + 4].mean(0)
        for x in xs: t = (x - x0) / (x1 - x0); out[y, x] = L * (1 - t) + R * t
    soft = np.asarray(mask(W, H, poly, g + 2).filter(ImageFilter.GaussianBlur(1.5))).astype(float)[..., None] / 255
    return Image.fromarray(np.clip(a * (1 - soft) + out * soft, 0, 255).astype('uint8'))

for dark, lit, sizes, tag, cut, poly in JOBS:
    for name in (dark, lit):
        src = Image.open(f'{D}{name}_{sizes[0]}.jpg'); new = fill(src, poly)
        for sz in sizes:
            im = new if sz == sizes[0] else new.resize((sz, round(sz * new.size[1] / new.size[0])), Image.LANCZOS)
            base = f'{D}{name}_{tag}_{sz}'; im.save(base + '.jpg', quality=88); im.save(base + '.webp', quality=86, method=6)
    L = Image.open(f'{D}{lit}_{sizes[0]}.jpg').convert('RGBA'); W, H = L.size; s = W / 2000
    m = mask(W, H, poly, 3).filter(ImageFilter.GaussianBlur(0.8)); L.putalpha(m); bb = m.getbbox(); piece = L.crop(bb)
    piece.save(f'{D}{cut}.png', optimize=True); piece.save(f'{D}{cut}.webp', quality=86, method=6)
    print(f'{tag}: {dark} and {lit} at {sizes}; cut-out {cut} {piece.size}, box in picture units {[round(v / s) for v in bb]}')
