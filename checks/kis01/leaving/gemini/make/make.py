#!/usr/bin/env python3
# Builds the Gemini kit for space: pictures to attach, messages, single prompts, guide page and ZIP.
#   python3 make.py OUTDIR        (about half a minute)   ->   OUTDIR/GMQ-Gemini-Space.zip
# plans.py draws the rough plans, tally.svg and beacon.svg are the two cut-outs, words.py holds every word.
import html, io, json, re, shutil, subprocess, sys, zipfile
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image
import plans, words as w
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[4]; LEAVING = HERE.parents[1]; LAST = ROOT / 'checks/kis01/archive/2026-12-30-gemini-26'
NAME = 'GMQ-Gemini-Space'; OUT = Path(sys.argv[1] if len(sys.argv) > 1 else 'out').resolve(); RAW = OUT / 'raw'; KIT = OUT / NAME
ROOMS = {'DockingBay.jpg': 'docking_lit', 'Observatory.jpg': 'r01_lit', 'EngineRoom.jpg': 'r08_lit', 'Chronosia-Valley.jpg': 'kp8', 'Tamber-Ground.jpg': 'tm_ts01'}
ICON = '<svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true"><rect x="7" y="6" width="11" height="12" rx="2"/><path d="M4 14H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1"/></svg>'
NODE = """const { chromium } = require('playwright'), fs = require('fs'); (async () => { const b = await chromium.launch(); for (const [from, to, w, h] of JSON.parse(process.argv[1])) { const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto('file://' + from); await p.waitForLoadState('load'); await p.screenshot({ path: to, fullPage: to.endsWith('.jpg'), ...(to.endsWith('.jpg') ? { type: 'jpeg', quality: 88 } : {}) }); await p.close(); } await b.close(); })();"""
def shoot(jobs): subprocess.run(['node', '-e', NODE, json.dumps([[str(a), str(b), x, y] for a, b, x, y in jobs])], check=True)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def flat_earth():
    """the finish we want: the painted Earth of our own opening, rolled out flat, with its night corner lifted"""
    a = np.asarray(Image.open(LAST / 'originals/M3.jpg').convert('RGB'), float); q = a[1100:, 1060:]; on = ~((q[..., 0] > 200) & (q[..., 2] > 200) & (q[..., 1] < 90)); ys, xs = np.where(on)
    x0, x1, y0, y1 = xs.min() + 1060, xs.max() + 1060, ys.min() + 1100, ys.max() + 1100; cx, cy, R = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0 + y1 - y0) / 4; W, H = 1600, 900
    u, v = np.meshgrid((np.arange(W) + .5) / W, (np.arange(H) + .5) / H); m = np.radians(64); L, T = (u * 2 - 1) * m, (v * 2 - 1) * m * H / W; x, y = np.cos(T) * np.sin(L) * R * .995 + cx, np.sin(T) * R * .995 + cy
    i, j = np.floor(x).astype(int), np.floor(y).astype(int); fx, fy = (x - i)[..., None], (y - j)[..., None]; c = (a[j, i] * (1 - fx) + a[j, i + 1] * fx) * (1 - fy) + (a[j + 1, i] * (1 - fx) + a[j + 1, i + 1] * fx) * fy
    g = 1 + .62 * sm(.36, .82, np.hypot(u - .42, (v - .38) * .9)) * sm(.45, 1., u * .55 + v * .6); return Image.fromarray((255 * (1 - (1 - np.clip(c / 255, 0, 1)) ** g[..., None])).clip(0, 255).astype('uint8'))

def pictures():
    RAW.mkdir(parents=True, exist_ok=True)
    with Pool(4) as p: p.map(plans.make, [(k, str(RAW)) for k in ('xylophora', 'chronosia', 'voltara', 'tamber', 'brindaro', 'zephyron', 'four')], 1)
    off = (HERE / 'tally.svg').read_text()                               # only for the guide: the same drawing with the power off
    for a, b in (('#fff1cf', '#1b3048'), ('#fff6e0', '#1b3048'), ('#ffcf74', '#1b3048'), ('#d6f6dd', '#1b3048'), ('#a9f0ff', '#5d8391'), ('#f4fbff"><ellipse', '#ff9d2e"><ellipse'), ('stroke="#f4fbff"', 'stroke="#8fa9b3"'), ('#e2664e', '#6d3a38'), ('#eaf8ff', '#6c93ad'), ('#86b3cb', '#3c637f'), ('#eefaf0', '#6f9a90'), ('#a9d0bd', '#48716c')):
        assert a in off, a; off = off.replace(a, b)
    (RAW / 'tally-off.svg').write_text(off)
    page = lambda f: RAW / f'{f.stem}.html'
    jobs = []
    for f, x, y in ((HERE / 'tally.svg', 1200, 1600), (RAW / 'tally-off.svg', 1200, 1600), (HERE / 'beacon.svg', 1500, 1000)): page(f).write_text('<meta charset="utf-8"><style>*{margin:0}svg{display:block}</style>' + f.read_text()); jobs.append((page(f), RAW / f'{f.stem}.png', x, y))
    shoot(jobs); flat_earth().save(RAW / 'flat-earth.png')

def attach():
    c5 = zipfile.ZipFile(LAST / 'KIS-Gemini-26.zip').read('KIS-Gemini-26/L-Attach/C5.jpg'); done = {}
    def put(name):
        if name in done: return done[name]
        b = io.BytesIO(); stem = name.rsplit('.', 1)[0]
        if name in ROOMS: Image.open(ROOT / f'docs/rooms/img/{ROOMS[name]}_2360.webp').convert('RGB').resize((1920, 1080), Image.LANCZOS).save(b, 'JPEG', quality=90)
        elif name == 'Cutout-Style.jpg': Image.open(io.BytesIO(c5)).convert('RGB').resize((1800, 1200), Image.LANCZOS).save(b, 'JPEG', quality=93, subsampling=0)
        else:
            raw = {'Plan-Tally': 'tally', 'Beacon-Now': 'beacon', 'Plan-Four': 'four', 'Flat-Earth': 'flat-earth'}.get(stem, stem.replace('Plan-', '').lower()); im = Image.open(RAW / f'{raw}.png').convert('RGB')
            im.save(b, 'PNG', optimize=True) if name.endswith('.png') else im.save(b, 'JPEG', quality=92, subsampling=0)
        done[name] = b.getvalue(); return done[name]
    for card in w.CARDS:
        d = KIT / f"{card['n']}-Attach"; d.mkdir(parents=True); card['files'] = []
        for c in card['codes']:
            for f in w.P[c]['files']:
                if '.' in f and f not in card['files']: card['files'].append(f); (d / f).write_bytes(put(f))

def guide():
    g = KIT / 'Guide'; g.mkdir(); Image.open(RAW / 'brindaro.png').convert('RGB').resize((640, 360), Image.LANCZOS).save(g / 'Flat.jpg', quality=90); plans.ball(Image.open(RAW / 'brindaro.png'), 360, plans.RIM['brindaro']).save(g / 'Ball.png', optimize=True)
    def cut(src, size):                                                  # a plan on pink, with the pink taken away
        a = np.asarray(Image.open(src).convert('RGB'), float); k = np.clip(np.minimum(a[..., 0], a[..., 2]) - a[..., 1], 0, 255); al = 1 - sm(120, 235, k); im = Image.fromarray(np.dstack([a, al * 255]).clip(0, 255).astype('uint8'), 'RGBA'); im = im.crop(im.getbbox()); im.thumbnail((size, size), Image.LANCZOS); return im
    t = RAW / 'guide'; t.mkdir(exist_ok=True); cut(RAW / 'tally.png', 420).save(t / 'tally.png'); cut(RAW / 'tally-off.png', 420).save(t / 'tally-off.png'); cut(RAW / 'beacon.png', 420).save(t / 'beacon.png')
    for n in plans.ALL: plans.ball(Image.open(RAW / f'{n}.png'), 320, plans.RIM[n]).save(t / f'{n}.png')
    for n, r in zip(('airless', 'molten', 'cloudy', 'frozen'), ('#cfd6e6', '#ffb070', '#ffe2c0', '#dff4ff')): plans.ball(Image.open(RAW / f'four-{n}.png'), 190, r).save(t / f'four-{n}.png')
    now = lambda n: next(p for p in (LEAVING / f'art/{n}.webp', LEAVING / f'trip/art/{n}.webp') if p.exists()); four = ('airless', 'molten', 'cloudy', 'frozen')
    def cell(c, old, new):
        im = lambda ps: f'<div class="p{" four" if len(ps) > 1 else ""}">' + ''.join(f'<img src="file://{p}">' for p in ps) + '</div>'
        return f'<section><h2><b>{c}</b>{html.escape(w.P[c]["name"])}<em>{html.escape(w.P[c].get("note", ""))}</em></h2><div class="two">{im(old)}<i></i>{im(new)}</div></section>'
    tally = [LEAVING / 'art/tally.webp']
    cells = [cell('S1', tally, [t / 'tally.png']), cell('S2', tally, [t / 'tally-off.png'])] + [cell(c, [now(n)], [t / f'{n}.png']) for c, n in (('S3', 'brindaro'), ('S4', 'xylophora'), ('S5', 'voltara'), ('S6', 'chronosia'), ('S7', 'tamber'), ('S8', 'zephyron'))] + [cell('S9', [now('beacon')], [t / 'beacon.png']), cell('S10', [now(n) for n in four], [t / f'four-{n}.png' for n in four])]
    (RAW / 'today.html').write_text('<meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{width:1500px;padding:34px 34px 30px;background:#0e1730;color:white;font:20px/1.4 system-ui,sans-serif}h1{font-size:36px;letter-spacing:-.03em}p{color:#b9cbe0;margin:4px 0 22px}main{display:grid;grid-template-columns:1fr 1fr;gap:16px}section{background:#16223f;border-radius:16px;padding:14px 20px 18px}h2{font-size:21px;font-weight:650;display:flex;gap:10px;align-items:center;margin-bottom:10px}h2 b{background:#efaf56;color:#10283c;border-radius:8px;padding:2px 9px;font-size:18px}.two{display:flex;align-items:center;justify-content:space-between;height:258px}h2 em{font:500 16px system-ui,sans-serif;color:#9fb6d2;margin-left:auto}.p{width:290px;height:258px;display:flex;align-items:center;justify-content:center}.p img{max-width:250px;max-height:258px}.four{flex-wrap:wrap;gap:8px}.four img{width:120px;height:120px;object-fit:contain}i{width:34px;height:34px;border:solid #efaf56;border-width:5px 5px 0 0;transform:rotate(45deg) scale(.62);flex-shrink:0}</style>'
      f'<h1>Today, and the plan</h1><p>On the left, the pictures now. On the right, a rough plan. Gemini paints the real thing.</p><main>{"".join(cells)}</main>')
    shoot([(RAW / 'today.html', g / 'Today-and-plan.jpg', 1500, 900)])

def text():
    names, hints, texts = {}, {}, {}; m = KIT / 'Messages'; p = KIT / 'Prompts'; m.mkdir(); p.mkdir(); count = {2: 'two', 3: 'three', 5: 'five', 6: 'six'}
    for c in w.P:
        files = w.P[c]['files']; card = next(k for k in w.CARDS if c in k['codes']); texts[c] = w.single(c); names[c] = c; (p / f'{c}.txt').write_text(texts[c])
        hints[c] = 'Use the chat where S1 was painted. Attach nothing. In a new chat, attach the S1 you saved.' if c == 'S2' else f"Attach these from {card['n']}-Attach, then paste: {', '.join(files)}."
    hints['S1'] = 'Attach all five pictures from 1-Attach, then paste.'
    (m / '1a-Tally-power-on.txt').write_text(texts['S1']); (m / '1b-Tally-power-off.txt').write_text(texts['S2']); files = {}
    for card in w.CARDS[1:]:
        k = card['n']; texts[k] = w.message(card); names[k] = f'Message {k}'; hints[k] = f"Attach all {count[len(card['files'])]} pictures from {k}-Attach, then paste."; files[k] = f"{k}-{'-'.join(w.P[c]['name'].split()[-1].capitalize() if c in ('S9', 'S10') else w.P[c]['name'] for c in card['codes'])}.txt"; (m / files[k]).write_text(texts[k])
    for k, title, line in w.FIX: texts[k] = line + '\n'; names[k] = 'The line'; hints[k] = 'Paste it in the same chat.'
    e = html.escape; btn = lambda k, label: f'<button type="button" class="copy" data-copy="{k}">{ICON}{label}</button>'; peek = lambda k, label, href: f'<a class="peek" data-view="{k}" href="{href}">{label}</a>'; cards = []
    for card in w.CARDS:
        k, n = card['n'], count[len(card['files'])]; refs = ''.join(f'<a class="ref" href="{k}-Attach/{f}" target="_blank" rel="noopener" title="{f} · {e(w.ROLE[f])}"><img src="{k}-Attach/{f}" alt="{e(w.ROLE[f])}"><span>{re.sub(r"(?<=[a-z])(?=[A-Z])", " ", f.rsplit(".", 1)[0].replace("-", " "))}</span></a>' for f in card['files'])
        if k == '1': big = f'<div class="actions big first">{btn("S1", "Copy S1")}{peek("S1", "Read S1", "Prompts/S1.txt")}</div><p class="lead">When S1 is there, stay in <b>the same chat</b>. Attach nothing.</p><div class="actions big">{btn("S2", "Copy S2")}{peek("S2", "Read S2", "Prompts/S2.txt")}</div>'
        else: big = f'<div class="actions big">{btn(k, f"Copy message {k}")}{peek(k, f"Read message {k}", "Messages/" + files[k])}</div>'
        rows = ''
        for c in card['codes']:
            q = w.P[c]; alone = '' if k == '1' else f'<p class="files"><b>For {c} alone,</b> attach these from <b>{k}-Attach</b>: {" · ".join(q["files"])}</p><div class="actions">{btn(c, f"Copy {c} only")}{peek(c, f"Read {c}", f"Prompts/{c}.txt")}</div>'
            rows += f'<div class="entry"><label class="tick"><input type="checkbox" data-done="{c}" aria-label="{c} saved"><span>{c}</span></label><details class="sheet"><summary><span>{e(q["name"])}</span></summary><div class="inspect"><p>{e(q["check"])}</p>{alone}</div></details></div>'
        cards.append(f'<article class="{"first" if k in "12" else "later"}"><div class="bar"><span class="code">{k}</span><div><h2>{e(card["title"])}</h2><p>{e(card["sub"])}</p></div></div><p class="lead">Attach all {n} pictures in <b>{k}-Attach</b>.</p><div class="thumbs">{refs}</div>{big}<div class="tabletop"><span>Saved</span><span>Open a row to check{"" if k == "1" else " or retry"}</span></div>{rows}</article>')
    fix = ''.join(f'<li><span>{e(t)}</span>{btn(k, "Copy the line")}</li>' for k, t, _ in w.FIX); page = (HERE / 'page.html').read_text()
    for a, b in (('@@CARDS@@', ''.join(cards)), ('@@FIX@@', fix), ('@@TEXTS@@', json.dumps(texts, ensure_ascii=False).replace('</', '<\\/')), ('@@NAMES@@', json.dumps(names, ensure_ascii=False)), ('@@HINTS@@', json.dumps(hints, ensure_ascii=False))): assert page.count(a) == 1, a; page = page.replace(a, b)
    (KIT / 'START.html').write_text(page)
    row = lambda c: f"{c:<4} {w.P[c]['name']:<26} {'pink background' if c in ('S1', 'S2', 'S9') else 'four maps with pink between them' if c == 'S10' else 'flat map, no pink'}"
    (KIT / '00-READ-ME.txt').write_text(f"""GALAXY MATH QUEST   /   SPACE
Ten pictures for Gemini   -   Four cards, the most important first

Unzip first. On a Mac, double-click START.html. It works offline.
It has the buttons to copy each message. Everything is also here as plain text.

CARD 1   Tally Station. Start a new Gemini chat with images switched on.
         Attach all five pictures in 1-Attach. Paste Messages/1a-Tally-power-on.txt. Save the picture as S1.
         Stay in the same chat. Attach nothing. Paste Messages/1b-Tally-power-off.txt. Save it as S2.
CARD 2   New chat. Attach all three pictures in 2-Attach. Paste Messages/{files['2']}.
CARD 3   New chat. Attach all six pictures in 3-Attach. Paste Messages/{files['3']}.
CARD 4   New chat. Attach all five pictures in 4-Attach. Paste Messages/{files['4']}.

Short of time? Cards 1 and 2 matter most.

THE PLANETS COME BACK FLAT, AND THAT IS RIGHT
Gemini paints each one like a map of the world. The game wraps it round a ball afterwards.

SAVING
Download each original on its own, because "Download all" makes them smaller.
Name them S1 to S10. Keep .png or .jpg. Leave the pink in place. Keep S10 in one piece.
Put them in a ZIP for "updated images from GEMINI" on Drive, or send them in the chat.

{chr(10).join(row(c) for c in w.P)}

ONE PICTURE AT A TIME
Prompts/S1.txt to Prompts/S10.txt are complete. Start a new chat and attach only these:
{chr(10).join(f"{c:<4} {', '.join(w.P[c]['files'])}" for c in w.P)}

IF SOMETHING LOOKS WRONG, paste one of these in the same chat.
{chr(10).join(f"{t}:{chr(10)}   {line}" for _, t, line in w.FIX)}

Guide/Today-and-plan.jpg is for you, not for Gemini. It shows today's pictures beside the rough plans.
""")
    (OUT / 'PROMPTS.md').write_text('# The ten prompts\n\nMade by `make/make.py` from `make/words.py`. Each one is complete, for one picture at a time. The ZIP also has one message for each card.\n\n' + '\n'.join(f"## {c} · {w.P[c]['name']}\n\nAttach: {', '.join(w.P[c]['files'])}\n\n```\n{texts[c].strip()}\n```\n" for c in w.P))

def pack():
    z = OUT / f'{NAME}.zip'; z.unlink(missing_ok=True); order = lambda p: (p.is_dir(), str(p.relative_to(KIT)).count('/'), str(p))
    with zipfile.ZipFile(z, 'w') as f:
        for p in sorted((p for p in KIT.rglob('*') if p.is_file()), key=order):
            i = zipfile.ZipInfo(f'{NAME}/{p.relative_to(KIT)}', (2027, 1, 1, 0, 0, 0)); i.external_attr = 0o644 << 16; i.compress_type = zipfile.ZIP_DEFLATED; f.writestr(i, p.read_bytes())
    print(z, round(z.stat().st_size / 1e6, 1), 'MB')

if __name__ == '__main__':
    if KIT.exists(): shutil.rmtree(KIT)
    if '--words' not in sys.argv: pictures()
    attach(); guide(); text(); pack()
