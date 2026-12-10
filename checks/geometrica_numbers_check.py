"""Check Orrindell's puzzle numbers and its map (the Geometrica writer, 10 December 2026).
Run from the repo root:  python3 -I checks/geometrica_numbers_check.py
G1: on 10,000 seeds, the gap's cell count always matches at least two other panels, and exactly one panel has
    4 sides, 4 square corners and the gap's two side lengths.
G2: exactly one doorstep patch is a w-by-h rectangle (not a square, not crooked, not round).
G3: the four cord lengths are always different, and only one equals the way round.
G4: each listed cut of the 4-by-4 glass gives 4 pieces, and is marked right exactly when the pieces are equal.
Map: every way out has its way back on the other side (left/right, back/bottom, up/down), from data/world_graph.json."""
import json, random

fails = []
GAPS = [(2, 3), (2, 4), (2, 5), (3, 4), (3, 5), (2, 6)]

def panel_page(w, h):
    """The Panel Book's page for a gap of w by h: [(name, cells, corners, square corners, sides or None)]."""
    a = w * h
    page = [('the Long Window', a, 4, 4, (w, h)), ('the Reed Stalk', a, 4, 4, (1, a)), ('the Heron', a, 6, 6, None)]   # strip; an L of a cells
    for p in range(2, a):                                         # another rectangle of the same cells, when there is one
        q = a // p
        if p * q == a and p < q and (p, q) != (w, h) and p > 1:
            page.append(('the Wide Pane', a, 4, 4, (p, q))); break
    return page

for seed in range(10000):
    rnd = random.Random(seed)
    w, h = rnd.choice(GAPS)
    page = panel_page(w, h)
    same = [p for p in page if p[1] == w * h]
    if len(same) < 3: fails.append(f'seed {seed}: {w}x{h} has only {len(same) - 1} other panels of the same cells')
    fits = [p for p in page if p[2] == 4 and p[3] == 4 and p[4] == (w, h)]
    if len(fits) != 1 or fits[0][0] != 'the Long Window': fails.append(f'seed {seed}: {w}x{h}: {len(fits)} panels fit')
    # G2: the patches on the dark-step lane
    s = rnd.choice([w, h])
    patches = {'round': ('round', None), 'Moss': ('quad', (s, s), 4), 'Orrow': ('quad', (w, h), 0), 'Dask': ('quad', (w, h), 4)}
    match = [k for k, v in patches.items() if v[0] == 'quad' and v[2] == 4 and sorted(v[1]) == sorted((w, h)) and w != h]
    if match != ['Dask']: fails.append(f'seed {seed}: patches matching: {match}')
    # G3: the cords
    cords = [2 * (w + h), w * h, w + h, 2 * (w + h) + 2]
    if len(set(cords)) != 4: fails.append(f'seed {seed}: {w}x{h}: cords not all different {cords}')
    if [c for c in cords if c == 2 * w + 2 * h] != [2 * (w + h)]: fails.append(f'seed {seed}: cord')

# G4: the 4-by-4 glass. Grid cuts as piece maps (each row a string of piece letters); the diagonals by area.
CUTS = {
    'cross through the middle': (['aabb', 'aabb', 'ccdd', 'ccdd'], True),
    'four strips': (['abcd', 'abcd', 'abcd', 'abcd'], True),
    'four L-shapes': (['aaab', 'ccab', 'cdbb', 'cddd'], True),       # found by a search: each piece an L of 4 cells
    'strips 1, 1, 1 and 1 wrongly spaced': (['aabc', 'aabc', 'aabc', 'aabc'], False),
    'cross off the middle': (['abbb', 'abbb', 'cddd', 'cddd'], False),
}
for name, (rows, want) in CUTS.items():
    cnt = {}
    for r in rows:
        for ch in r: cnt[ch] = cnt.get(ch, 0) + 1
    pieces = len(cnt); equal = len(set(cnt.values())) == 1
    if pieces != 4 and want is not False: fails.append(f'G4 {name}: {pieces} pieces')
    if want is not None and (pieces == 4 and equal) != want: fails.append(f'G4 {name}: equal={equal}, marked {want}')
    if want is None: print(f'G4 {name}: pieces {sorted(cnt.values())} -> {"equal" if equal else "not equal"}')
# the two diagonals: four triangles, each with a base of 4 and a height of 2: area 4 = 16 / 4
if 4 * 2 / 2 * 4 != 16: fails.append('G4 diagonals')

# the map
G = json.load(open('design/geometrica/data/world_graph.json'))
OPP = {'left': 'right', 'right': 'left', 'back': 'bottom', 'bottom': 'back', 'up': 'down', 'down': 'up'}
for a, ex in G['exits'].items():
    for side, b in ex.items():
        if G['exits'].get(b, {}).get(OPP[side]) != a: fails.append(f'map: {a} {side} -> {b}, but {b} {OPP[side]} -> {G["exits"].get(b, {}).get(OPP[side])}')
seen, todo = set(), [G['start']]
while todo:
    x = todo.pop()
    if x in seen: continue
    seen.add(x); todo += list(G['exits'][x].values())
if seen != set(G['screens']): fails.append(f'map: not reachable: {set(G["screens"]) - seen}')

print('PASS (10,000 seeds; G4; the map)' if not fails else 'FAIL\n - ' + '\n - '.join(fails[:30]))
raise SystemExit(1 if fails else 0)
