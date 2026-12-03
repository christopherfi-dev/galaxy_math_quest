"""Checks the number rules proposed in proposals/GMQ_Thin_Standards_v1_2026-12-03.md.
Proposals only: nothing here is in the game. Run: python3 checks/thin_standards_rule_check.py"""
import random, itertools
from collections import Counter

SEEDS = 20000

# A. J9, two ways to pack (3.OA.5). c cartons a month per person, 5 people, 3 months.
def packs(c):
    by_person = (c * 3) * 5     # each person's bag for the whole trip, 5 bags
    by_month = (c * 5) * 3      # each month's box for the whole crew, 3 boxes
    return by_person, by_month, c * (5 * 3)
for c in (1, 2, 3, 4):
    a, b, d = packs(c)
    assert a == b == d, c
print("A. J9 packing: by person = by month = c x 15 for c = 1..4:", [packs(c)[0] for c in (1, 2, 3, 4)])

# B. Hesk's basket floor (3.MD.5, 3.MD.6). w x h mats, minus a corner notch (the cable post).
EXAMPLE_TRAY = 12  # the baker's tray in the example: 3 x 4 wafers
def floor(seed):
    r = random.Random(seed)
    w, h = r.randint(3, 6), r.randint(3, 5)
    nw, nh = r.choice([(1, 1), (1, 2), (2, 1)])
    cells = {(x, y) for x in range(w) for y in range(h)} - {(x, y) for x in range(nw) for y in range(nh)}
    return w, h, cells
def connected(cells):
    cells = set(cells); start = next(iter(cells)); seen = {start}; todo = [start]
    while todo:
        x, y = todo.pop()
        for n in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)):
            if n in cells and n not in seen: seen.add(n); todo.append(n)
    return seen == cells
areas = Counter(); bad = 0; same_as_example = 0; equals_wh = 0
for s in range(SEEDS):
    w, h, cells = floor(s)
    a = len(cells); areas[a] += 1
    if not connected(cells): bad += 1
    if a == EXAMPLE_TRAY: same_as_example += 1
    if a == w * h: equals_wh += 1
print(f"B. Basket floor: areas {min(areas)}..{max(areas)}; disconnected {bad}; "
      f"same as the example's 12: {same_as_example} of {SEEDS}; w x h alone right: {equals_wh}")

# C. The festival slab (3.G.2). n shares, w x h squares; cuts along the grid lines.
def partitions(w, h, n, limit=400):
    """Yield partitions of the w x h grid into n connected parts of equal size (up to limit)."""
    size = w * h // n
    cells = [(x, y) for y in range(h) for x in range(w)]
    owner = {}
    out = []
    def grow(part, region, frontier_start):
        pass
    def solve():
        if len(out) >= limit: return
        free = [c for c in cells if c not in owner]
        if not free: out.append(dict(owner)); return
        first = free[0]
        # enumerate connected pieces of `size` containing `first`, built from free cells (canonical: first is min)
        pid = len(set(owner.values()))
        seen_pieces = set()
        def extend(piece, cand):
            if len(out) >= limit: return
            if len(piece) == size:
                key = frozenset(piece)
                if key in seen_pieces: return
                seen_pieces.add(key)
                for c in piece: owner[c] = pid
                solve()
                for c in piece: del owner[c]
                return
            for c in sorted(cand):
                if c in owner or c in piece or c < first: continue
                newp = piece | {c}
                x, y = c
                newc = (cand | {(x+1, y), (x-1, y), (x, y+1), (x, y-1)}) - newp
                newc = {d for d in newc if 0 <= d[0] < w and 0 <= d[1] < h and d not in owner}
                extend(newp, newc - {e for e in cand if e <= c})
        x, y = first
        extend({first}, {d for d in ((x+1, y), (x-1, y), (x, y+1), (x, y-1)) if 0 <= d[0] < w and 0 <= d[1] < h and d not in owner})
    solve()
    return out
def shape(cells):
    cells = list(cells)
    forms = []
    for rot in range(4):
        for flip in (False, True):
            pts = []
            for x, y in cells:
                if flip: x = -x
                for _ in range(rot): x, y = -y, x
                pts.append((x, y))
            mx = min(p[0] for p in pts); my = min(p[1] for p in pts)
            forms.append(tuple(sorted((p[0]-mx, p[1]-my) for p in pts)))
    return min(forms)
def slab(seed):
    r = random.Random(seed * 7919 + 1)
    while True:
        n = r.choice([2, 3, 4, 6])
        w, h = r.randint(3, 6), r.randint(3, 6)
        if w * h <= 24 and (w * h) % n == 0 and w * h // n >= 2 and (w % n == 0 or h % n == 0):
            return w, h, n
cache = {}
no_mixed = 0; kinds = Counter()
for s in range(SEEDS):
    w, h, n = slab(s); kinds[(w, h, n)] += 1
    key = (min(w, h), max(w, h), n)
    if key not in cache:
        ps = partitions(w, h, n)
        mixed = any(len({shape([c for c, p in P.items() if p == i]) for i in set(P.values())}) > 1 for P in ps)
        cache[key] = (len(ps), mixed)
    if not cache[key][1]: no_mixed += 1
print(f"C. Festival slab: {len(kinds)} different (w, h, n); seeds where no fair cut has pieces of different shapes: {no_mixed} of {SEEDS}")
for k, (cnt, mixed) in sorted(cache.items()):
    if not mixed: print("   only same-shaped fair cuts:", k, "fair cuts found:", cnt)
