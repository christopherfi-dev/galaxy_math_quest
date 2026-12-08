"""Optional standard-library check of the handoff graph and example rules."""
from collections import Counter
from itertools import combinations, product
from math import lcm
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parent
world = json.loads((ROOT / "world_graph.json").read_text(encoding="utf-8"))
puzzles = json.loads((ROOT / "puzzle_cases.json").read_text(encoding="utf-8"))


def reachable(start, flags=(), excluded=()):
    flags = set(flags)
    excluded = set(excluded)
    links = []
    for route in world["routes"]:
        a, b = route["from"], route["to"]
        if a in excluded or b in excluded or not set(route["requires"]) <= flags:
            continue
        links.append((a, b))
        if route["two_way"]:
            links.append((b, a))
    seen = {start}
    while True:
        added = {b for a, b in links if a in seen} - seen
        if not added:
            return seen
        seen.update(added)


def placements(piece, frame):
    for w, h in {tuple(piece), tuple(reversed(piece))}:
        for i, j in product(range(frame[0] - w + 1), range(frame[1] - h + 1)):
            yield {(x, y) for x, y in product(range(i, i+w), range(j, j+h))}


def can_tile(pieces, frame):
    for placed in product(*(list(placements(p, frame)) for p in pieces)):
        total = sum(map(len, placed))
        if len(set.union(*placed)) == total == frame[0] * frame[1]:
            return True
    return False


surface = set(world["surface"])
cave = set(world["cave"])
all_ids = surface | cave
assert len(surface) == len(cave) == 12 and surface.isdisjoint(cave)
assert all(r["from"] in all_ids and r["to"] in all_ids for r in world["routes"])
assert reachable("T01", excluded=cave) == surface
assert reachable("C01") == {f"C{i:02d}" for i in range(1, 7)}
assert "C06" in reachable("C01", excluded={"C03"})
assert "C06" in reachable("C01", excluded={"C04", "C05"})
assert "C07" not in reachable("C01", {"bridge_locked"})
bridge = {"water_feed_repaired", "bridge_locked"}
pantry = bridge | {"pantry_passed"}
lift = pantry | {"valid_lift_trip"}
out = lift | {"service_latch_open"}
assert reachable("C01", bridge) == {f"C{i:02d}" for i in range(1, 9)}
assert reachable("C01", pantry) == {f"C{i:02d}" for i in range(1, 11)}
assert reachable("C01", lift) == cave - {"C12"}
assert reachable("C01", out) == all_ids
assert "C12" not in reachable("T10")
assert "C12" in reachable("T10", {"outlet_discovered"})
assert "C05" in reachable("C12", {"side_bolt_open"})

gutter = puzzles["gutter"]
for case in gutter["cases"]:
    assert not Counter(case["pieces"]) - Counter(gutter["available"])
    err = sum(case["pieces"]) - gutter["length"]
    assert case["result"] == ("short" if err < 0 else "long" if err > 0 else "fitted")

for case in puzzles["bridge"]["cases"]:
    t = case["guess"]
    a, b = case["periods"]
    offsets = [t % a, t % b]
    assert case["positions"] == offsets
    verdict = "start" if t == 0 else "first_match" if t == lcm(a,b) else "later_match" if offsets == [0,0] else "no_match"
    assert case["result"] == verdict and case["uses_miss"] == (verdict == "no_match")

for case in puzzles["shutter"]["cases"]:
    t = case["steps"] * case["beats_each"]
    assert t == case["total"]
    assert (t < puzzles["shutter"]["close_starts"]) == case["clears"]

lift = puzzles["lift"]
for case in lift["cases"]:
    bin_mass, stones, cargo = sum(case["bin"]), case["carry"], lift["insert"]
    assert not Counter(case["bin"] + stones) - Counter(lift["stones"])
    can_raise = bin_mass > lift["platform"]
    can_descend = can_raise and bin_mass == lift["platform"] + lift["explorer_plus_gear"] + sum(stones)
    exact_exchange = any(sum(subset)==cargo for n in range(len(stones)+1) for subset in combinations(stones,n))
    assert case["can_raise"] == can_raise
    assert case["can_descend"] == can_descend
    assert case["can_return_with_insert"] == (can_descend and exact_exchange)

panes = puzzles["panes"]
for case in panes["cases"]:
    assert not Counter(map(tuple,case["pieces"])) - Counter(map(tuple,panes["available"]))
    assert case["area"] == sum(w*h for w,h in case["pieces"])
    assert case["can_tile"] == can_tile(case["pieces"],panes["frame"])
print("PASS: 24 rooms, surface reachability, cave gate order, safe route examples and all five puzzle fixture groups.")
