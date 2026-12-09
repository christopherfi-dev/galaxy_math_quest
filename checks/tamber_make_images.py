"""Tamber part 1 (version 127, 9 December 2026): Marc's Tamber pictures made into the game's sizes, and his six magenta sheets cut.
Run from the repo root:  python3 -I checks/tamber_make_images.py [screens|sheets]
The source pictures are Marc's, made in Gemini from the Tamber prompt book (8 and 9 December), in proposals/pictures_tamber_2026-12-09/.
- Each screen and close-up backdrop: 1180 and 2360 wide, WebP (q80) and JPEG (q78, for iPads older than iOS 14), as
  checks/chronosia_make_images.py does. Named docs/rooms/img/tm_<code>_<width>.<ext> (code in lower case: tm_tc02b_1180.webp).
- Each magenta sheet (TP1 to TP6): cut with checks/rooms_sheet_cut.py's own cutter, the pieces named in reading order (row by row,
  top to bottom, left to right), written as docs/rooms/img/tp<n>_<name>.webp and .png."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
from PIL import Image
SRC = 'proposals/pictures_tamber_2026-12-09/'
OUT = 'docs/rooms/img/'
SCREENS = ['TS01', 'TS02', 'TS03', 'TS04', 'TS05', 'TS05b', 'TS06', 'TS07', 'TS08', 'TS09', 'TS10', 'TS10x', 'TS11', 'TS12',
           'TC01', 'TC02', 'TC02b', 'TC03', 'TC04', 'TC05', 'TC05b', 'TC06', 'TC07', 'TC07b', 'TC07c', 'TC08', 'TC09', 'TC09b',
           'TC10', 'TC11', 'TC12', 'TC12b', 'TU1', 'TU2', 'TU3', 'TU4', 'TU5', 'TU6', 'TU7']
# the pieces of each sheet, in the cutter's reading order (checked by eye on the sheets, 9 December)
SHEETS = {
  'TP1': ['front', 'side', 'walk_l', 'walk_r', 'tilt', 'lantern'],                                  # Ilvo (six poses on the sheet)
  'TP2': ['heap', 'heap_l', 'heap_r', 'rope', 'pour', 'scatter', 'settled', 'trickle'],             # Fessk
  'TP3': ['lantern_dark', 'lantern_half', 'lantern_full', 'cradle_l', 'cradle_r', 'cradle_lantern', 'basket', 'scrub', 'chip'],
  'TP4': ['ch1', 'ch2', 'ch3', 'clay1', 'clay2', 'bowl', 'bowl_tip', 'gate', 'top', 'top_spin', 'ring_a', 'ring_b', 'scraper'],
  'TP5': ['s16', 's8', 's4', 's2', 's1', 'shutter', 'bin', 'platform', 'insert_cold', 'insert_warm', 'jar', 'jar_open', 'cake',
          'bal_level', 'bal_left', 'bal_right'],
  'TP6': ['tile_down', 'outlet', 'slab', 'tile_up', 'tile_small', 'tag'],
}
def screens():
    for code in SCREENS:
        im = Image.open(SRC + code + '.webp').convert('RGB'); name = 'tm_' + code.lower()
        for w in (1180, 2360):
            r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            r.save(OUT + f'{name}_{w}.webp', quality=80, method=6)
            r.save(OUT + f'{name}_{w}.jpg', quality=78, optimize=True, progressive=True)
        print(name, ' '.join(f'{w}:{os.path.getsize(OUT + f"{name}_{w}.webp") // 1024}KB' for w in (1180, 2360)))
def sheets():
    import rooms_sheet_cut as rc
    rc.D = SRC
    for code, names in SHEETS.items(): rc.cut(code, names)
    demagenta()
def demagenta():
    """The cutter leaves a thin magenta cast along every piece's outline and on thin ropes (2 to 6 in 100 of the shown pixels, found by
    the Tamber builder on 9 December by looking at the pieces on the dark close-ups). Each such pixel takes its own green value on all three
    channels, a little warmed: the dark ink outline it was mixed from. The piece's shape and opacity do not change."""
    import glob, numpy as np
    for code, names in SHEETS.items():
        for name in names:
            fn = OUT + f'{code.lower()}_{name}'; a = np.asarray(Image.open(fn + '.png').convert('RGBA')).astype(float)
            r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]; m = (al > 0) & (r - g > 40) & (b - g > 40)
            a[..., 0] = np.where(m, np.minimum(255, g * 1.08), r); a[..., 1] = np.where(m, g, g); a[..., 2] = np.where(m, g * 0.92, b)
            im = Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA'); im.save(fn + '.png', optimize=True); im.save(fn + '.webp', quality=86, method=6)
            print(f'{code.lower()}_{name}: {int(m.sum())} magenta pixels made ink')
if __name__ == '__main__':
    what = sys.argv[1:] or ['screens', 'sheets']
    if 'screens' in what: screens()
    if 'sheets' in what: sheets()
    if 'demagenta' in what: demagenta()
