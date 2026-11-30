"""Paint a plain station badge over every shoulder patch on Stardust's cadets (painted rooms thread, 30 November 2026).
[Proposal for Marc] The cadets come from many countries; KIS is an international school. Gemini drew a US flag on CV1 and CV3,
and a grey flag-like patch on CV2 and CV6. This covers each with one badge for all cadets: an orange shield-round with the
suit's dark outline and a white star.
Run from the repo root, AFTER  python3 -I checks/rooms_sheet_cut.py CV1 ... :   python3 -I checks/rooms_cv_badges.py
It changes docs/rooms/img/cvN_<view>.webp and .png in place. The boxes were measured by eye on a 10-px grid at game size
(the cadet 440 tall); each is the patch's bounding box. Run the cut again before running this a second time."""
from PIL import Image, ImageDraw
import math, os

BOXES = {   # (cadet, view): box in the cut picture's pixels [x0, y0, x1, y1]
  (1, 'front'): [149, 195, 168, 219], (1, 'back'): [19, 190, 37, 218], (1, 'left'): [86, 195, 121, 222],
  (3, 'front'): [149, 196, 170, 222], (3, 'back'): [17, 194, 37, 220], (3, 'left'): [92, 204, 125, 232],
}
ORANGE, DARK, WHITE = (232, 116, 58, 255), (59, 42, 36, 255), (250, 248, 242, 255)

def badge(im, box):
    K = 4; x0, y0, x1, y1 = box; pad = 1
    w, h = (x1 - x0 + 2 * pad) * K, (y1 - y0 + 2 * pad) * K
    b = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(b)
    r = min(w, h) * 0.32
    d.rounded_rectangle([K, K, w - K - 1, h - K - 1], radius=r, fill=ORANGE, outline=DARK, width=max(2, int(1.6 * K)))
    cx, cy, R = w / 2, h / 2, min(w, h) * 0.30          # a five-pointed star
    pts = [(cx + (R if i % 2 == 0 else R * 0.42) * math.sin(i * math.pi / 5), cy - (R if i % 2 == 0 else R * 0.42) * math.cos(i * math.pi / 5)) for i in range(10)]
    d.polygon(pts, fill=WHITE)
    b = b.resize((w // K, h // K), Image.LANCZOS)
    im.alpha_composite(b, (x0 - pad, y0 - pad))

BOXES_FILES = {   # CV1's walk frames (CW1-R and CW1-F, cut by checks/rooms_cw_frames.py): the flags measured the same way
  'cv1_walk_R_3': [80, 197, 117, 231],
  'cv1_walk_F_1': [156, 194, 175, 216], 'cv1_walk_F_2': [157, 190, 176, 212], 'cv1_walk_F_3': [156, 191, 175, 214], 'cv1_walk_F_4': [155, 195, 175, 215],
}
MIRROR = {5: ('right', 'left')}   # CV5's right view has blond hair (brown in the others): use its left view, mirrored.
                                   # A recolour is not clean: the blond and the skin share a hue, so the face blotched.

if __name__ == '__main__':
    for n, (dst, src) in MIRROR.items():
        im = Image.open(f'docs/rooms/img/cv{n}_{src}.png').transpose(Image.FLIP_LEFT_RIGHT)
        im.save(f'docs/rooms/img/cv{n}_{dst}.png', optimize=True); im.save(f'docs/rooms/img/cv{n}_{dst}.webp', quality=86, method=6); print('mirror:', n, dst, 'from', src)
    done = {}
    for (n, view), box in BOXES.items():
        fn = f'docs/rooms/img/cv{n}_{view}'
        im = done.get(fn) or Image.open(fn + '.png').convert('RGBA'); badge(im, box); done[fn] = im
    for name, box in BOXES_FILES.items():
        fn = f'docs/rooms/img/{name}'
        if os.path.exists(fn + '.png'): im = done.get(fn) or Image.open(fn + '.png').convert('RGBA'); badge(im, box); done[fn] = im
    for fn, im in done.items():
        im.save(fn + '.png', optimize=True); im.save(fn + '.webp', quality=86, method=6); print('badge:', fn)
