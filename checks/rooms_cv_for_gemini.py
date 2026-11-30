"""Make each cadet's sheet ready to attach in Gemini, with no flags (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_cv_for_gemini.py
For cadets 2 to 8 (cadet 1 has its walk sheets) (named by their place in C1) it writes proposals/pictures_stardust_2026-11-28/batch3/CVn_for_gemini_cadet_N.png:
the full-size sheet, with every shoulder flag or flag-like patch painted over as the plain station badge, at full size.
The badge boxes are the ones in rooms_cv_badges.py (measured on the cut-outs); this maps them back onto the sheet, using the
same piece-finding as rooms_sheet_cut.py, so the two always agree. Gemini copies what it sees, so a sheet with a flag gives a walk
sheet with a flag; this removes that cause, and every box also says so in words."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
import rooms_sheet_cut as C
import rooms_cv_badges as B

D = 'proposals/pictures_stardust_2026-11-28/batch3/'
SHEET = {2: 'CV2', 3: 'CV3', 4: 'CV3_first_C1place4', 5: 'CV4', 6: 'CV6', 7: 'CV7', 8: 'CV8'}

def pieces(code):
    """The same pieces as rooms_sheet_cut.cut(), in the same order, with how each maps to the saved cut-out."""
    im = Image.open(D + code + '.webp').convert('RGB'); a = np.asarray(im).astype(float); H, W = a.shape[:2]
    key = C.key_of(a); d = np.sqrt(((a - key) ** 2).sum(-1))
    S = 4; lab, n = C.label(d[::S, ::S] > 95)
    boxes = []
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i); boxes.append([xs.min() * S, ys.min() * S, (xs.max() + 1) * S, (ys.max() + 1) * S, len(xs)])
    big = max(b[4] for b in boxes); main = [b for b in boxes if b[4] > big * 0.04]
    for b in boxes:
        if b in main or b[4] < 30: continue
        for m in main:
            if b[0] < m[2] + 40 and m[0] < b[2] + 40 and b[1] < m[3] + 40 and m[1] < b[3] + 40:
                m[0], m[1], m[2], m[3] = min(m[0], b[0]), min(m[1], b[1]), max(m[2], b[2]), max(m[3], b[3]); break
    main.sort(key=lambda b: (b[1] + b[3]) / 2); rows = []
    for b in main:
        if rows and (b[1] + b[3]) / 2 < rows[-1][0] + 0.5 * (rows[-1][1]): rows[-1][2].append(b)
        else: rows.append([(b[1] + b[3]) / 2, b[3] - b[1], [b]])
    order = [b for r in rows for b in sorted(r[2], key=lambda b: b[0])]
    sc = 440 / max(bb[3] - bb[1] for bb in order)
    out = []
    for b in order:
        p = 12; x0, y0, x1, y1 = max(0, b[0] - p), max(0, b[1] - p), min(W, b[2] + p), min(H, b[3] + p)
        al = np.clip((d[y0:y1, x0:x1] - 40) / 70, 0, 1)
        ys, xs = np.nonzero(al > 0); bx, by = xs.min(), ys.min()          # PIL's getbbox: any alpha above 0
        out.append((x0 + bx, y0 + by, sc))
    return im, out

if __name__ == '__main__':
    for n, code in SHEET.items():
        im, ps = pieces(code); im = im.convert('RGBA'); names = ['front', 'back', 'left', 'right']; k = 0
        for name, box in B.BOXES_FILES.items():
            base = name.split('#')[0]
            if not base.startswith('cadet_%d_' % n) or 'walk' in base: continue
            view = base.split('_')[-1]; ox, oy, sc = ps[names.index(view)]
            B.badge(im, [round(ox + box[0] / sc), round(oy + box[1] / sc), round(ox + box[2] / sc), round(oy + box[3] / sc)]); k += 1
        fn = D + '%s_for_gemini_cadet_%d.png' % (code, n); im.convert('RGB').save(fn, optimize=True); print(fn, '| badges painted:', k)
