# 144.4: the soft edges, compared. Reads the raw screenshots from checks/cadet_webp_pictures.js (png cadet and webp cadet, same scene),
# crops the cadet with a margin, and writes <world>_cadet<N>_<face>_png_webp.png: the png cadet | the webp cadet | the difference made 8 times brighter,
# each crop twice its size again (nearest neighbour) so the edge pixels show. Prints, inside the cadet's box: the mean and largest difference
# (0 to 255, per colour channel) and the share of pixels that differ by more than 8 and by more than 24.
#   python3 -I checks/cadet_webp_compare.py RAWDIR
import sys, os, json
from PIL import Image, ImageChops
import numpy as np
RAW = sys.argv[1]; OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'proposals', 'pictures_144_4_2026-12-11')
boxes = json.load(open(os.path.join(RAW, 'boxes.json'))); rows = []
for key, b in boxes.items():
    if not b: rows.append((key, None)); continue
    A = Image.open(os.path.join(RAW, key + '_png.png')).convert('RGB'); B = Image.open(os.path.join(RAW, key + '_webp.png')).convert('RGB')
    m = 24; x0 = max(0, int((b['x'] - m) * 2)); y0 = max(0, int((b['y'] - m) * 2)); x1 = min(A.width, int((b['x'] + b['w'] + m) * 2)); y1 = min(A.height, int((b['y'] + b['h'] + m) * 2))
    a = A.crop((x0, y0, x1, y1)); c = B.crop((x0, y0, x1, y1)); d = np.abs(np.asarray(a, dtype=np.int16) - np.asarray(c, dtype=np.int16))
    rows.append((key, (float(d.mean()), int(d.max()), float((d.max(axis=2) > 8).mean() * 100), float((d.max(axis=2) > 24).mean() * 100))))
    diff = Image.fromarray(np.clip(d * 8, 0, 255).astype(np.uint8)); W, H = a.size; z = 2
    sheet = Image.new('RGB', (W * 3 * z + 40, H * z), (255, 255, 255))
    for i, im in enumerate((a, c, diff)): sheet.paste(im.resize((W * z, H * z), Image.NEAREST), (i * (W * z + 20), 0))
    sheet.save(os.path.join(OUT, key + '_png_webp.png'))
print('cadet box (with a 24 px margin)    mean diff   largest   pixels > 8   pixels > 24')
for k, r in rows: print('%-34s ' % k + ('no cadet found' if r is None else '%8.2f   %7d   %9.2f%%   %9.2f%%' % r))
