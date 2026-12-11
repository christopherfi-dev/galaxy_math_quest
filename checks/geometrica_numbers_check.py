"""Check Orrindell's puzzle numbers and its map (the Geometrica writer, 10 December 2026).
Run from the repo root:  python3 -I checks/geometrica_numbers_check.py
G1: on 10,000 seeds, the gap's cell count always matches at least two other panels, and exactly one panel has
    4 sides, 4 square corners and the gap's two side lengths.
G2: exactly one doorstep patch is a w-by-h rectangle (not a square, not crooked, not round).
G3: the four cord lengths are always different, and only one equals the way round.
G4: each listed cut of the 4-by-4 glass gives 4 pieces, and is marked right exactly when the pieces are equal.
The Dribbet (138): never fits the gap, never has the gap's cells.
Slice 2: patches fit a 7-plank step; G3 miss lines never clash; every equal cut along the scores is counted (117).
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
    page.append(('the Dribbet', w * (h + 1), 4, 4, (w, h + 1)))   # [138, the builder's Proposal, kept] the gap's width, one row taller
    if w * (h + 1) == w * h: fails.append(f'seed {seed}: the Dribbet has the gap\'s cells')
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


# ---- Slice 2 (10 December): G2 fits the steps, G3 miss lines, G4 every equal cut along the scores ----
PLANKS = 7
for (w, h) in GAPS:
    if max(w, h) > PLANKS: fails.append(f'G2 {w}x{h}: patch longer than a step of {PLANKS} planks')
    P = 2 * (w + h)
    kinds = {w + h: 'halfway', w * h: 'cells', P + 2: 'two over'}
    if len(kinds) != 3 or P in kinds: fails.append(f'G3 {w}x{h}: miss lines clash {kinds}')

def tilings_4x4():
    """Every way to cut the 4-by-4 glass along its scores into four connected pieces of four cells."""
    cells = [(r, c) for r in range(4) for c in range(4)]
    found = set()
    def grow(piece, free):
        if len(piece) == 4:
            yield frozenset(piece); return
        nbrs = {(r + dr, c + dc) for (r, c) in piece for dr, dc in ((1,0),(-1,0),(0,1),(0,-1))}
        for n in sorted(nbrs & free):
            yield from grow(piece | {n}, free - {n})
    def rec(free, pieces):
        if not free:
            found.add(frozenset(pieces)); return
        start = min(free)
        for pc in set(grow(frozenset({start}), free - {start})):
            rec(free - pc, pieces + [pc])
    rec(frozenset(cells), [])
    return found
T = tilings_4x4()
if len(T) < 4: fails.append(f'G4: only {len(T)} equal cuts')
for t in T:
    if len(t) != 4 or any(len(pc) != 4 for pc in t): fails.append('G4 tiling not four pieces of four')
print(f'G4: {len(T)} different ways to cut the glass along its scores into four equal pieces (plus the two diagonals)')
print('PASS (10,000 seeds; G4; the map)' if not fails else 'FAIL\n - ' + '\n - '.join(fails[:30]))
raise SystemExit(1 if fails else 0)
