"""Ossaline (Galaxy Patternox) number and map check. Run: python3 -I checks/ossaline_numbers_check.py
The spouts fire in a fixed turning. Five: Grumble, Featherfall, Kettle, Copperthroat, Yawn.
With Little Kettle silent, four: Grumble, Featherfall, Copperthroat, Yawn. Fire 1 is always Grumble.
P1 which spout on fire N (the four-turning); P2 will Yawn fire on fire M, and why;
P3 the crossing (the next safe colour, three times); P4 4 x 5 = 5 x 4, and g turnings of four by "five and the rest";
P5 Kettle back: Grumble's next fire after K in the five-turning. 10,000 seeds, plus the map."""
import json, os, random, sys

FIVE = ["Grumble", "Featherfall", "Kettle", "Copperthroat", "Yawn"]
FOUR = ["Grumble", "Featherfall", "Copperthroat", "Yawn"]
COLOUR = {"Grumble": "grey", "Featherfall": "white", "Kettle": "green", "Copperthroat": "orange", "Yawn": "yellow"}
OPP = {"left": "right", "right": "left", "back": "bottom", "bottom": "back"}

def spout(turning, n): return turning[(n - 1) % len(turning)]

def child(seed):
    rng = random.Random(seed)
    while True:
        N = rng.randint(9, 23)
        if spout(FOUR, N) != spout(FIVE, N): break          # the old turning's answer is always wrong
    kind = rng.choice(["odd", "two-mod-four", "four"])
    M = rng.choice([m for m in range(9, 25) if {"odd": m % 2 == 1, "two-mod-four": m % 4 == 2, "four": m % 4 == 0}[kind]])
    start = rng.randint(1, 4)                                   # the fire just past when the child steps onto the Flats
    g = rng.randint(6, 9)
    K = rng.choice([k for k in range(7, 25) if k % 5 != 0])   # slice 2: Grumble is never simply the very next fire
    return dict(N=N, M=M, kind=kind, start=start, g=g, K=K)

def check(c):
    e = []
    N, M, g, K = c["N"], c["M"], c["g"], c["K"]
    if spout(FOUR, N) == spout(FIVE, N): e.append("P1 old turning gives the right answer")
    if spout(FOUR, N) == "Kettle": e.append("P1 Kettle in the new turning")
    yawn = spout(FOUR, M) == "Yawn"
    if yawn != (M % 4 == 0): e.append("P2 Yawn rule")
    if c["kind"] == "two-mod-four" and spout(FOUR, M) != "Featherfall": e.append("P2 even but not Yawn's: Featherfall's")
    if any(spout(FOUR, m) == "Yawn" and m % 2 for m in range(1, 200)): e.append("P2 Yawn on an odd fire")
    # P3: three steps; before each fire the safe stones are every colour but the coming spout's (and never green: Kettle's stones are cold and cracked)
    for step in range(3):
        nxt = spout(FOUR, c["start"] + 1 + step)
        safe = [COLOUR[s] for s in FOUR if s != nxt]
        if COLOUR[nxt] in safe or len(safe) != 3: e.append("P3 safe stones")
    # P4
    if 4 * 5 != 5 * 4: e.append("P4")
    fires = 4 * g
    if fires != 4 * 5 + 4 * (g - 5) or fires == 5 * g or fires > 40: e.append("P4 split / clash")
    named = [fires, 5 * g, 20, 4 + g, g]
    if len(set(named)) != len(named): e.append("P4 named answers clash")
    # P5: Grumble fires on 1, 6, 11, ... in the five-turning; the next one after K
    nxt = next(n for n in range(K + 1, K + 6) if spout(FIVE, n) == "Grumble")
    if nxt % 5 != 1 or nxt % 10 not in (1, 6): e.append("P5 ends in 1 or 6")
    if nxt == K + 1: e.append("P5 Grumble is the very next fire")
    if nxt == next(n for n in range(K + 1, K + 5) if spout(FOUR, n) == "Grumble"): pass   # may agree; the miss line only fires when it differs
    return e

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
    bad = 0; kinds = set(); answers = set()
    for seed in range(10000):
        c = child(seed); kinds.add(c["kind"]); answers.add(spout(FOUR, c["N"]))
        e = check(c)
        if e: bad += 1; print("FAIL seed", seed, e)
        if bad > 20: break
    if kinds != {"odd", "two-mod-four", "four"}: bad += 1; print("FAIL P2 kinds", kinds)
    if len(answers) < 3: bad += 1; print("FAIL P1 answers too few", answers)
    m = check_map(map_path); bad += len(m)
    for x in m: print("FAIL map", x)
    print("seeds: 10000; P1 answers:", sorted(answers), "; P2 kinds:", sorted(kinds))
    print("PASS" if bad == 0 else f"FAIL ({bad})")
    return 1 if bad else 0

if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "..", "design", "patternox_world", "data", "world_graph.json")))
