"""Pomberra (Galaxy Numerix) number and map check. Run: python3 -I checks/pomberra_numbers_check.py
Checks the per-child number rule (N1-N5, with slice 2's named wrong answers) on 10,000 seeds and on every case,
and checks the map pairs (left/right, back/bottom, boat/boat)."""
import json, os, random, sys

CAPS = {"moss": 5, "boat": 8, "sproddle": 6}
OPP = {"left": "right", "right": "left", "back": "bottom", "bottom": "back", "boat": "boat"}

def cases():
    out = []
    for f in range(6, 10):
        T = 10 * f
        for R in (2, 3, 4):
            C = 5 * R
            if T % C:
                continue
            for p in (2, 3, 5):
                if C % p:
                    continue
                for k in range(2, C):
                    if C % k == 0 and C // k != T // C:   # slice 2: "sacks from one crate" must differ from "crates"
                        out.append((f, R, p, k))
    return out

def carriers(S, route):
    return [d for d in range(2, 11) if S % d == 0 and 2 <= S // d <= CAPS[route]]

def child(seed):
    rng = random.Random(seed)
    f, R, p, k = rng.choice(cases())
    T, C = 10 * f, 5 * R
    S = T // k
    d = {r: (rng.choice(carriers(S, r)) if carriers(S, r) else None) for r in CAPS}
    return dict(f=f, R=R, p=p, k=k, T=T, C=C, S=S, d=d)

def check_child(c):
    errs = []
    f, R, p, k, T, C, S = (c[x] for x in "f R p k T C S".split())
    if T != 10 * f or T > 100: errs.append("order")
    n1 = [f, 10, f + 10, 10 * f, 10 * f * p]  # N1 answer and the misreadings its miss lines name
    if len(set(n1)) != len(n1): errs.append("N1 answers not distinct")
    if C != 5 * R or C > 100: errs.append("crate")
    if T % C or not 1 <= T // C <= 10: errs.append("crates not whole/<=10")
    if C % p or not 2 <= C // p <= 10: errs.append("clusters")
    if C % k or not 2 <= C // k <= 10: errs.append("sacks per crate")
    if (T // C) * (C // k) != S or S > 100: errs.append("two-step total")
    # Slice 2: the named wrong answers in N3 and N4 never clash with the right one or each other
    if len({T // C, C}) != 2: errs.append("N3 answers clash")
    if len({C // k, k}) != 2: errs.append("N4 per-crate answers clash")
    n4 = [S, C // k, T // C, T // C + C // k, T]
    if len(set(n4)) != len(n4): errs.append("N4 total answers clash")
    for r, d in c["d"].items():
        if d is None: errs.append("no carriers " + r); continue
        if S % d or not 2 <= S // d <= CAPS[r] or d > 10: errs.append("share " + r)
    return errs

def check_map(path):
    g = json.load(open(path))
    errs = []
    ex = g["exits"]
    for a, ways in ex.items():
        for w, b in ways.items():
            if b not in ex: errs.append(f"{a} {w} -> {b}: no such screen"); continue
            if ex[b].get(OPP[w]) != a: errs.append(f"{a} {w} -> {b} has no way back ({OPP[w]})")
    seen, todo = set(), [g["start"]]
    while todo:
        s = todo.pop()
        if s in seen: continue
        seen.add(s); todo += list(ex[s].values())
    if seen != set(ex): errs.append("not reachable: " + ", ".join(sorted(set(ex) - seen)))
    for s in g["slice_1"]:
        if s not in ex: errs.append("slice screen missing " + s)
    return errs

def main(map_path):
    bad = 0
    allc = cases()
    for (f, R, p, k) in allc:
        S = 10 * f // k
        for r in CAPS:
            if not carriers(S, r):
                print("FAIL no carriers", (f, R, p, k), r); bad += 1
    for seed in range(10000):
        e = check_child(child(seed))
        if e: print("FAIL seed", seed, e); bad += 1
        if bad > 20: break
    fs = {c[0] for c in allc}
    if fs != {6, 7, 8, 9}: print("FAIL families not all reachable", fs); bad += 1
    m = check_map(map_path)
    for e in m: print("FAIL map", e)
    bad += len(m)
    print(f"cases: {len(allc)}; seeds: 10000; map screens: {len(json.load(open(map_path))['exits'])}")
    print("PASS" if bad == 0 else f"FAIL ({bad})")
    return 1 if bad else 0

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    default = os.path.join(here, "..", "design", "numerix_planet", "data", "world_graph.json")
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else default))
