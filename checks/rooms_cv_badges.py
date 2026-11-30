"""Paint a plain station badge over every shoulder patch on Stardust's cadets (painted rooms thread, 30 November 2026).
[Proposal for Marc] The cadets come from many countries; KIS is an international school. Gemini drew a US flag on CV1 and CV3,
and a grey flag-like patch on CV2 and CV6. This covers each with one badge for all cadets: an orange shield-round with the
suit's dark outline and a white star.
Run from the repo root, AFTER  python3 -I checks/rooms_sheet_cut.py CV1 ... CV8 and rooms_cw_frames.py (cadet_1_walk_R, cadet_1_walk_F):   python3 -I checks/rooms_cv_badges.py
It changes docs/rooms/img/cvN_<view>.webp and .png in place. The boxes were measured by eye on a 10-px grid at game size
(the cadet 440 tall); each is the patch's bounding box. Run the cut again before running this a second time."""
from PIL import Image, ImageDraw
import math, os

BOXES = {}   # (kept empty: every box is now listed by file name below)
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

BOXES_FILES = {   # every shoulder flag or flag-like patch, by the cut file's name (cadets named by their place in C1)
  'cadet_1_front': [149, 195, 168, 219], 'cadet_1_back': [19, 190, 37, 218], 'cadet_1_left': [86, 195, 121, 222],    # sheet CV1: US flags
  'cadet_4_front': [149, 196, 170, 222], 'cadet_4_back': [17, 194, 37, 220], 'cadet_4_left': [92, 204, 125, 232],    # sheet CV3: US flags
  'cadet_2_front': [141, 187, 159, 211], 'cadet_2_left': [78, 203, 109, 223],                                        # sheet CV2: grey patches
  'cadet_6_front': [24, 187, 42, 215], 'cadet_6_front#2': [151, 191, 172, 217], 'cadet_6_back': [16, 191, 37, 219],
  'cadet_6_back#2': [155, 191, 172, 217], 'cadet_6_left': [86, 199, 115, 223], 'cadet_6_right': [58, 191, 90, 221],                                        # sheet CV6: grey patches
  'cadet_8_front': [159, 195, 181, 220],
  # cadet_5 (sheet CV4): left as drawn. Its shoulder panels are orange-framed blue screens and matching blue-grey pads on both
  # shoulders, part of its suit's design (blue gloves and boots), not flags.                                                                              # sheet CV8: a small grey patch
  'cadet_1_walk_R_3': [80, 197, 117, 231],                                                                            # CW1-R and CW1-F: US flags
  'cadet_1_walk_F_1': [156, 194, 175, 216], 'cadet_1_walk_F_2': [157, 190, 176, 212], 'cadet_1_walk_F_3': [156, 191, 175, 214], 'cadet_1_walk_F_4': [155, 195, 175, 215],
  'cadet_2_walk_B_1': [33, 192, 50, 208], 'cadet_2_walk_B_1#2': [178, 193, 192, 212], 'cadet_2_walk_B_2': [39, 193, 53, 215], 'cadet_2_walk_B_2#2': [170, 192, 185, 215],
  'cadet_2_walk_B_3': [33, 190, 50, 208], 'cadet_2_walk_B_3#2': [173, 188, 190, 212], 'cadet_2_walk_B_4': [39, 193, 53, 217], 'cadet_2_walk_B_4#2': [171, 192, 185, 215],   # CW2-B: a lettered patch and a yellow patch
  'cadet_1_walk_B_1': [29, 190, 48, 213], 'cadet_1_walk_B_2': [31, 192, 49, 213], 'cadet_1_walk_B_3': [28, 190, 50, 220], 'cadet_1_walk_B_4': [25, 190, 43, 218],   # CW1-B: a striped flag
}
MIRROR = {'cadet_spare': ('right', 'left')}   # CV5's right view has blond hair (brown in the others): use its left view, mirrored.
                                   # A recolour is not clean: the blond and the skin share a hue, so the face blotched.

if __name__ == '__main__':
    for n, (dst, src) in (MIRROR.items() if len(__import__('sys').argv) == 1 else []):
        im = Image.open(f'docs/rooms/img/{n}_{src}.png').transpose(Image.FLIP_LEFT_RIGHT)
        im.save(f'docs/rooms/img/{n}_{dst}.png', optimize=True); im.save(f'docs/rooms/img/{n}_{dst}.webp', quality=86, method=6); print('mirror:', n, dst, 'from', src)
    import sys
    only = sys.argv[1:]      # names to badge (prefixes), e.g. cadet_2_walk_B: badges only those files, so a new sheet's frames can be done alone
    done = {}
    for name, box in BOXES_FILES.items():
        if only and not any(name.startswith(o) for o in only): continue
        fn = f'docs/rooms/img/{name.split("#")[0]}'
        if os.path.exists(fn + '.png'): im = done.get(fn) or Image.open(fn + '.png').convert('RGBA'); badge(im, box); done[fn] = im
    for fn, im in done.items():
        im.save(fn + '.png', optimize=True); im.save(fn + '.webp', quality=86, method=6); print('badge:', fn)
