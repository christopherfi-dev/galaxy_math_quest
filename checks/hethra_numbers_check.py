"""Hethra (Galaxy Databa, world 2) number and map check. Run: python3 -I checks/hethra_numbers_check.py
D1 storm watch (picture graph, scale 2), D2 drift poles (bar, bands of one hand),
D3 the herd (bar, count pole of two gumbals a band), D4 grass (line plot, quarter notches),
D5 the verdict. 10,000 seeds, plus the map's paired ways."""
import json, os, random, sys
from collections import Counter

SIDES = ["sunrise", "sunset", "cold", "warm"]
HOLES = 8          # holes in a pebble-board row
LIVE = 3           # storms the child watches live
OPP = {"left": "right", "right": "left", "back": "bottom", "bottom": "back"}

def d1(rng):
    while True:
        c = rng.sample(range(2, 17, 2), 4)          # even, all different
        if max(c) < 10: continue                    # one-per-storm must not fit
        live = [rng.randrange(4) for _ in range(LIVE)]
        before = [c[i] - live.count(i) for i in range(4)]
        if min(before) < 1: continue
        return dict(counts=c, live=live, before=before)

POLE_BANDS = 9    # a drift pole has nine equal bands, so "bands showing" (9 - g) is never the grit (g)
COUNT_BANDS = 10  # a count pole has ten bands, one band for two gumbals

def d2(rng):
    while True:
        L = [rng.randint(1, 8) for _ in range(4)]; T = [rng.randint(1, 8) for _ in range(4)]
        if max(L) != max(T) and L.count(max(L)) == 1 and T.count(max(T)) == 1 and abs(max(L) - max(T)) not in (max(L), max(T)):
            return dict(lowfold=L, thornmouth=T)

def d3(rng):
    n = rng.choice(range(14, 21, 2))                # each half of the herd (14 or more, so some count passes ten)
    while True:
        fl = rng.choice(range(2, n, 2)); ft = rng.choice(range(2, n, 2))
        if fl != ft and max(fl, ft, n - fl, n - ft) > COUNT_BANDS and abs(fl - ft) not in (fl, ft): return dict(n=n, full_low=fl, full_thorn=ft, thin_low=n - fl, thin_thorn=n - ft)

def d4(rng):
    def blades(lo, hi):
        while True:
            b = [rng.randint(lo, hi) for _ in range(8)]   # in quarter notches
            m = Counter(b).most_common()
            if m[0][1] >= 2 and (len(m) == 1 or m[0][1] > m[1][1]): return b
    return dict(lowfold=blades(4, 10), thornmouth=blades(8, 16))  # 1 to 2.5 notches; 2 to 4 notches

def child(seed):
    rng = random.Random(seed)
    return dict(d1=d1(rng), d2=d2(rng), d3=d3(rng), d4=d4(rng))

def verdict(ch):
    votes = Counter()
    c = ch["d1"]["counts"]
    votes["thornmouth" if c.index(max(c)) == SIDES.index("sunset") else "lowfold"] += 1  # Lowfold's mouth faces sunset
    g = ch["d2"]; votes["thornmouth" if max(g["lowfold"]) > max(g["thornmouth"]) else "lowfold"] += 1
    h = ch["d3"]; votes["lowfold" if h["full_low"] > h["full_thorn"] else "thornmouth"] += 1
    return votes.most_common(1)[0][0], votes

def check(ch):
    e = []
    a = ch["d1"]; c = a["counts"]
    if any(x % 2 or not 2 <= x <= 2 * HOLES for x in c): e.append("D1 count range/even")
    if len(set(c)) != 4: e.append("D1 ties")
    if max(c) <= HOLES: e.append("D1 scale not needed")
    if any(b < 1 for b in a["before"]): e.append("D1 empty jar before")
    if [a["before"][i] + a["live"].count(i) for i in range(4)] != c: e.append("D1 live sum")
    diff = max(c) - min(c)
    if len({diff, diff // 2, max(c), max(c) + min(c)}) != 4: e.append("D1 Q2 answers clash")
    g = ch["d2"]
    for v in (g["lowfold"], g["thornmouth"]):
        if any(not 1 <= x <= 8 for x in v) or v.count(max(v)) != 1: e.append("D2 pole")
    h = ch["d3"]
    for k in ("full_low", "full_thorn", "thin_low", "thin_thorn"):
        if h[k] % 2 or not 2 <= h[k] <= 20: e.append("D3 " + k)
    if h["full_low"] == h["full_thorn"]: e.append("D3 tie")
    d = ch["d4"]
    for v in (d["lowfold"], d["thornmouth"]):
        if any(not 4 <= x <= 16 for x in v): e.append("D4 range")
        m = Counter(v).most_common()
        if len(m) > 1 and m[0][1] == m[1][1]: e.append("D4 mode tie")
    # Slice 2 (D2-D5)
    for v in (g["lowfold"], g["thornmouth"]):
        if any(POLE_BANDS - x == x for x in v): e.append("D2 bands showing = grit")
    dd = abs(max(g["lowfold"]) - max(g["thornmouth"]))
    if dd in (max(g["lowfold"]), max(g["thornmouth"])): e.append("D2 difference = a valley's deepest")
    cnts = [h["full_low"], h["full_thorn"], h["thin_low"], h["thin_thorn"]]
    if max(cnts) <= COUNT_BANDS: e.append("D3 one band a gumbal would fit")
    if any(x // 2 > COUNT_BANDS for x in cnts): e.append("D3 count pole too short")
    fd = abs(h["full_low"] - h["full_thorn"])
    if fd == fd // 2 or fd in (h["full_low"], h["full_thorn"]): e.append("D3 difference answers clash")
    long3 = sum(1 for x in d["thornmouth"] if x >= 12)
    if any(x >= 12 for x in d["lowfold"]): e.append("D4 Lowfold blade 3 notches or more")
    total = sum(c); thin = h["thin_low"] + h["thin_thorn"]
    if total // 2 == total or thin == h["thin_low"] or thin == h["thin_thorn"]: e.append("D5 answers clash")
    w, votes = verdict(ch)
    if max(votes.values()) < 2: e.append("D5 no majority")
    return e, w

def check_map(path):
    g = json.load(open(path)); ex = g["exits"]; e = []
    for a, ways in ex.items():
        for w, b in ways.items():
            if b not in ex: e.append(f"{a} {w} -> {b} missing"); continue
            if ex[b].get(OPP[w]) != a: e.append(f"{a} {w} -> {b} has no way back")
    seen, todo = set(), [g["start"]]
    while todo:
        s = todo.pop()
        if s not in seen: seen.add(s); todo += list(ex[s].values())
    if seen != set(ex): e.append("unreachable " + ",".join(sorted(set(ex) - seen)))
    return e

def main(map_path):
    bad = 0; wins = Counter(); maxside = Counter()
    for seed in range(10000):
        ch = child(seed); e, w = check(ch); wins[w] += 1
        maxside[SIDES[ch["d1"]["counts"].index(max(ch["d1"]["counts"]))]] += 1
        if e: bad += 1; print("FAIL seed", seed, e)
        if bad > 20: break
    if len(wins) < 2: bad += 1; print("FAIL only one valley ever wins", wins)
    if len(maxside) < 4: bad += 1; print("FAIL not every side can lead", maxside)
    m = check_map(map_path); bad += len(m)
    for x in m: print("FAIL map", x)
    print("seeds: 10000; verdicts:", dict(wins), "; leading side:", dict(maxside))
    print("PASS" if bad == 0 else f"FAIL ({bad})")
    return 1 if bad else 0

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "..", "design", "databa_world2", "data", "world_graph.json")))
