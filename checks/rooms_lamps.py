"""Find the lamps in each Stardust room's dark picture (painted rooms thread, 29 Nov).
Run from the repo root: python3 -I checks/rooms_lamps.py [outdir]
Lamps are the bright amber spots in the dark picture. Writes docs/rooms/stardust_lamps.json in the picture's own units
(2000 wide, 1125 tall: the units the rooms piece uses) and an overlay picture per room for checking by eye."""
import json, os, sys
from PIL import Image, ImageDraw
import numpy as np
B1 = 'proposals/pictures_stardust_2026-11-28/batch1/'
B2 = 'proposals/pictures_stardust_2026-11-28/batch2/'
ROOMS = {'R01': B2 + 'R01-dark.webp', 'R02': B2 + 'R02-dark.webp', 'R03': B2 + 'R03-dark.webp', 'R04': B2 + 'R04-dark.webp',
         'R05': B2 + 'R05-dark.webp', 'R06': B2 + 'R06-dark.webp', 'R07': B2 + 'R07-dark.webp', 'R08': B2 + 'R08-dark.webp',
         'R09': B2 + 'R09-dark.webp', 'R10': B2 + 'R10-dark.webp', 'R11': B2 + 'R11-dark-full.webp', 'R12': B2 + 'R12-dark.webp',
         'R13': B2 + 'R13-dark.webp', 'R14': B2 + 'R14-dark.webp', 'R15': B1 + 'R15-dark.jpg',
         'R16': 'proposals/pictures_gemini_test_2026-11-28/1_docking_bay_power_off.webp'}
out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/gmq_lamps'
os.makedirs(out, exist_ok=True)
LIT = {k: v.replace('-dark-full', '-lit').replace('-dark', '-lit').replace('1_docking_bay_power_off', '3_docking_bay_power_on') for k, v in ROOMS.items()}
LIT['R11'] = B1 + 'R11-lit-full.webp'
# Checked by eye on 29 Nov; these rooms needed a hand (the finder's raw spots are in its first pass):
FIX = {
    'R01': [[113, 383], [457, 388], [770, 388], [1230, 388], [1542, 388], [1882, 381]],   # the dome's small wall lamps were dimmer than the rule (measured by eye)
    'R08': [[375, 235], [550, 212], [1525, 225], [1725, 250]],                          # no lit copy yet: the door's window and a gauge were taken for lamps
    'R16': [[55, 420], [405, 165], [690, 115], [1300, 115], [1585, 165], [1935, 420]],   # the Docking Bay as the test page has it (one back lamp was missed)
}
res = {}
for code, f in ROOMS.items():
    im = Image.open(f).convert('RGB').resize((500, 281), Image.BILINEAR)
    a = np.asarray(im).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (r > 215) & (g > 150) & (b < 150) & (r - b > 90)          # bright, warm: a lamp's glass
    lit = LIT[code]
    if os.path.exists(lit):                                        # a lamp turns white with the power on; a painted stripe stays yellow
        L = np.asarray(Image.open(lit).convert('RGB').resize((500, 281), Image.BILINEAR)).astype(int)
        m &= (L[..., 2] - b) > 50
    else:
        m &= (np.arange(281)[:, None] < 130)                       # no lit copy (R08): lamps are high on the walls
    # group the lamp pixels into blobs (4-neighbour flood fill)
    seen = np.zeros_like(m); blobs = []
    for y, x in zip(*np.nonzero(m)):
        if seen[y, x]: continue
        st = [(y, x)]; seen[y, x] = 1; pts = []
        while st:
            cy, cx = st.pop(); pts.append((cy, cx))
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ny, nx = cy + dy, cx + dx
                if 0 <= ny < 281 and 0 <= nx < 500 and m[ny, nx] and not seen[ny, nx]: seen[ny, nx] = 1; st.append((ny, nx))
        if len(pts) >= 6: blobs.append(pts)
    lamps = []
    for pts in blobs:
        ys = [p[0] for p in pts]; xs = [p[1] for p in pts]
        lamps.append([round(sum(xs) / len(xs) * 4), round(sum(ys) / len(ys) * 4), len(pts)])
    lamps = [l for l in lamps if l[1] < 1000]                       # nothing in the bar
    merged = []                                                     # a lamp's cage splits its glass: join spots closer than 70 units
    for l in sorted(lamps, key=lambda q: -q[2]):
        for mm in merged:
            if abs(mm[0] - l[0]) < 70 and abs(mm[1] - l[1]) < 70:
                n = mm[2] + l[2]; mm[0] = round((mm[0] * mm[2] + l[0] * l[2]) / n); mm[1] = round((mm[1] * mm[2] + l[1] * l[2]) / n); mm[2] = n; break
        else: merged.append(list(l))
    lamps = sorted(l for l in merged if l[2] >= 15)
    res[code] = [[l[0], l[1]] for l in lamps if l[1] < 480]        # lamps hang high on the walls; lower warm spots are glass doors and glows
    if code in FIX: res[code] = FIX[code]
    big = Image.open(f).convert('RGB').resize((1000, 562)); d = ImageDraw.Draw(big)
    for x, y in res[code]: d.ellipse([x / 2 - 14, y / 2 - 14, x / 2 + 14, y / 2 + 14], outline=(0, 255, 255), width=3)
    d.text((8, 8), code + ': %d lamps' % len(res[code]), fill=(255, 255, 255))
    big.save(os.path.join(out, code + '.png'))
    print(code, len(res[code]), res[code])
json.dump({'note': 'Lamp positions in each Stardust room (dark picture), in units of 2000 x 1125. Found by checks/rooms_lamps.py, checked by eye.', 'lamps': res},
          open('docs/rooms/stardust_lamps.json', 'w'), indent=1)
