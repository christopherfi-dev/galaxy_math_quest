"""Measure a Gemini walk-cycle sheet (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_walkcycle_measure.py SHEET.png [OUTDIR]
       or, to prove the script itself:  python3 -I checks/rooms_walkcycle_measure.py --selftest [OUTDIR]

The sheet: ONE cadet walking to the right in 4 steps, on a flat key colour (magenta, hot pink or any other: it is sampled from the corners) (the box in
proposals/GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md, section 3). It cuts each frame out by the magenta, then measures what a walk cycle
needs, so the frames can be played in place without the cadet jumping:
  - 4 frames found, in a row;
  - the same height (within 3%);
  - the feet on the same line (within 1.5% of the height), measured from each frame's own lowest pixel;
  - the helmet the same size and at the same height above the feet (within 3%): the head must not grow or bob between frames;
  - the same colours (the suit, the helmet): mean colour of the top half within 12 levels;
  - the legs really differ (the lower third of each frame differs from the next), or it is not a walk.
It writes the frames, cut out and lined up on their feet, as PNGs and a strip, and prints PASS or what failed."""
import sys, os
from PIL import Image, ImageChops, ImageDraw, ImageStat

def key_colour(im):
    """The background colour, sampled from the four corners (Gemini gives magenta, or hot pink, or another flat colour)."""
    import numpy as np
    a = np.asarray(im.convert('RGB')).astype(int); H, W = a.shape[:2]; k = max(4, min(W, H) // 60)
    c = np.concatenate([a[:k, :k].reshape(-1, 3), a[:k, -k:].reshape(-1, 3), a[-k:, :k].reshape(-1, 3), a[-k:, -k:].reshape(-1, 3)])
    return tuple(int(v) for v in np.median(c, 0))

def key_mask(im, tol=95):
    """255 where the picture is NOT the key colour (or a soft fringe of it), 0 where it is."""
    import numpy as np
    a = np.asarray(im.convert('RGB')).astype(int); key = np.array(key_colour(im))
    d = np.sqrt(((a - key) ** 2).sum(-1))
    return Image.fromarray(np.where(d > tol, 255, 0).astype('uint8')), tuple(key)

def cut(sheet):
    im = sheet.convert('RGB'); W, H = im.size
    mask, key = key_mask(im); print('key colour (from the corners):', key)
    m = mask.load()
    cols = [any(m[x, y] for y in range(0, H, 2)) for x in range(W)]
    runs, x = [], 0
    while x < W:
        if cols[x]:
            x0 = x
            while x < W and cols[x]: x += 1
            if x - x0 > W * 0.03: runs.append((x0, x))
        else:
            x += 1
    frames = []
    for x0, x1 in runs:
        box = mask.crop((x0, 0, x1, H)).getbbox()
        if not box: continue
        b = (x0 + box[0], box[1], x0 + box[2], box[3])
        rgba = im.crop(b).convert('RGBA'); rgba.putalpha(mask.crop(b)); frames.append((b, rgba))
    return frames

def helmet(fr):
    """Width of the widest row in the top 30% of the frame (the helmet), and how far its centre row is above the feet."""
    a = fr.split()[3]; w, h = a.size; best, by = 0, 0
    for y in range(int(h * 0.3)):
        row = [a.getpixel((x, y)) for x in range(w)]
        xs = [x for x, v in enumerate(row) if v]
        if xs and xs[-1] - xs[0] > best: best, by = xs[-1] - xs[0], y
    return best, h - by

def measure(sheet, out):
    os.makedirs(out, exist_ok=True)
    fr = cut(sheet); fails = []
    print(f'{len(fr)} frames found')
    if len(fr) != 4: fails.append(f'{len(fr)} frames, wanted 4')
    if not fr: return fails
    hs = [b[3] - b[1] for b, _ in fr]; feet = [b[3] for b, _ in fr]; hm = max(hs)
    print('heights', hs, ' feet lines', feet)
    if max(hs) - min(hs) > 0.03 * hm: fails.append(f'heights differ by {max(hs) - min(hs)} px ({100 * (max(hs) - min(hs)) / hm:.1f}%, allowed 3%)')
    if max(feet) - min(feet) > 0.015 * hm: fails.append(f'feet lines differ by {max(feet) - min(feet)} px ({100 * (max(feet) - min(feet)) / hm:.1f}%, allowed 1.5%)')
    he = [helmet(f) for _, f in fr]; print('helmet width, height above feet', he)
    if max(h[0] for h in he) - min(h[0] for h in he) > 0.03 * max(h[0] for h in he): fails.append('the helmet changes size between frames')
    if max(h[1] for h in he) - min(h[1] for h in he) > 0.03 * hm: fails.append('the head moves up and down between frames by more than 3%')
    tops = []
    for _, f in fr:
        w, h = f.size; t = f.crop((0, 0, w, h // 2)); st = ImageStat.Stat(t.convert('RGB'), mask=t.split()[3]); tops.append(st.mean)
    spread = max(max(c[i] for c in tops) - min(c[i] for c in tops) for i in range(3)); print(f'top-half colour spread {spread:.1f}')
    if spread > 12: fails.append(f'the colours change between frames ({spread:.0f} levels, allowed 12)')
    # line the frames up on their feet, centred, on one canvas each
    CW, CH = max(f.size[0] for _, f in fr) + 20, hm + 20
    lined = []
    for i, (_, f) in enumerate(fr):
        c = Image.new('RGBA', (CW, CH), (0, 0, 0, 0)); c.alpha_composite(f, ((CW - f.size[0]) // 2, CH - 10 - f.size[1])); c.save(f'{out}/walk_frame_{i + 1}.png'); lined.append(c)
    legs = []
    for a, b in zip(lined, lined[1:] + lined[:1]):
        la = a.crop((0, CH * 2 // 3, CW, CH)).split()[3]; lb = b.crop((0, CH * 2 // 3, CW, CH)).split()[3]
        d = ImageChops.difference(la, lb); legs.append(sum(1 for v in d.getdata() if v > 128) / max(1, sum(1 for v in la.getdata() if v > 128)))
    print('legs differ, frame to frame', [f'{v:.2f}' for v in legs])
    if min(legs) < 0.08: fails.append('two frames have almost the same legs: not four steps')
    strip = Image.new('RGBA', (CW * len(lined), CH), (240, 240, 240, 255))
    for i, c in enumerate(lined): strip.alpha_composite(c, (i * CW, 0))
    d = ImageDraw.Draw(strip); d.line([(0, CH - 10), (strip.size[0], CH - 10)], fill=(0, 160, 0, 255))
    strip.save(f'{out}/walk_strip.png')
    return fails

def selftest(out):
    """A made-up sheet from the test page's own side view: four frames with the legs skewed, as the game does. It must PASS;
    the same sheet with one frame lifted by 5% must FAIL on the feet line."""
    src = Image.open('docs/rooms/img/cadet_right.png').convert('RGBA'); w, h = src.size
    def frame(sk):
        body = src.crop((0, 0, w, int(h * 0.66))); legs = src.crop((0, int(h * 0.58), w, h))
        lw, lh = legs.size; c = Image.new('RGBA', (w + 80, h), (0, 0, 0, 0))
        sl = legs.transform((lw + 80, lh), Image.AFFINE, (1, sk, -40 - sk * 0, 0, 1, 0), Image.BICUBIC)
        c.alpha_composite(sl, (0, int(h * 0.58))); c.alpha_composite(body, (40, 0)); return c
    def sheet(lift):
        s = Image.new('RGB', (4 * (w + 160), h + 120), (255, 0, 255))
        for i, sk in enumerate([0.25, 0, -0.25, 0.08]):
            f = frame(sk); s.paste(f, (i * (w + 160) + 40, 60 - (int(h * 0.05) if (lift and i == 2) else 0)), f)
        return s
    ok1 = measure(sheet(False), out + '/good'); ok2 = measure(sheet(True), out + '/lifted')
    print('selftest good sheet:', 'PASS' if not ok1 else ok1)
    print('selftest lifted sheet:', 'caught: ' + '; '.join(ok2) if ok2 else 'NOT CAUGHT')
    return (not ok1) and any('feet' in f for f in ok2)

if __name__ == '__main__':
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.environ.get('TMPDIR', '/tmp'), 'gmq_walkcycle')
    if sys.argv[1] == '--selftest':
        good = selftest(out); print('SELFTEST PASS' if good else 'SELFTEST FAIL'); sys.exit(0 if good else 1)
    f = measure(Image.open(sys.argv[1]), out)
    print('PASS: the frames can play as a walk cycle' if not f else 'FAIL:\n - ' + '\n - '.join(f)); sys.exit(1 if f else 0)
