#!/usr/bin/env python3
"""Check the tracker against the game, and count each AERO Grade 3 standard.

1. Every row's code anchor is found in the file the row names (the game, the Algora page,
   or the design note for planned work).
2. Every test the row names exists in checks/.
3. Every code in the "AERO Grade 3" column is one of the 25 Grade 3 standards.
4. Prints, for each of the 25: live rows, built rows, planned rows, and the deepest DOK.
   The standards map (proposals/GMQ_AERO_Map_v2_2026-11-29.md) takes its counts from here.

Run:  python3 checks/standards_tracker_check.py      (standard library only)
"""
import csv, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
CSV = os.path.join(ROOT, "proposals", "GMQ_Tracker_v1_2026-11-29.csv")
G3 = [f"3.OA.{i}" for i in range(1, 10)] + [f"3.NBT.{i}" for i in range(1, 4)] + \
     [f"3.NF.{i}" for i in range(1, 4)] + [f"3.MD.{i}" for i in range(1, 9)] + ["3.G.1", "3.G.2"]

rows = list(csv.DictReader(open(CSV, encoding="utf-8")))
bad, cache = [], {}
for x in rows:
    f = os.path.join(ROOT, x["file"])
    if f not in cache:
        cache[f] = open(f, encoding="utf-8").read() if os.path.exists(f) else None
    if cache[f] is None:
        bad.append(f"{x['id']}: file missing {x['file']}")
    elif x["code anchor"] and x["code anchor"] not in cache[f]:
        bad.append(f"{x['id']}: anchor '{x['code anchor']}' not in {x['file']}")
    for t in re.findall(r"[\w-]+\.(?:py|js)", x["checked by"]):
        if not os.path.exists(os.path.join(ROOT, "checks", t)):
            bad.append(f"{x['id']}: test {t} not in checks/")
    for c in re.findall(r"\b3\.(?:OA|NBT|NF|MD|G)\.\d+", x["AERO Grade 3"]):
        if c not in G3:
            bad.append(f"{x['id']}: {c} is not a Grade 3 standard")
ids = [x["id"] for x in rows]
if len(ids) != len(set(ids)):
    bad.append("ids are not unique")

print(f"{len(rows)} rows read.")
print(f"{'standard':9} {'live':>5} {'test page':>9} {'planned':>8}  deepest DOK (live)")
none_live = []
for c in G3:
    has = [x for x in rows if re.search(re.escape(c) + r"\b", x["AERO Grade 3"])]
    lv = [x for x in has if x["status"].startswith("live")]
    tp = [x for x in has if x["status"].startswith("built")]
    pl = [x for x in has if x["status"].startswith("designed")]
    dk = max([int(x["depth (DOK)"]) for x in lv if x["depth (DOK)"].isdigit()] or [0])
    print(f"{c:9} {len(lv):5} {len(tp):9} {len(pl):8}  {dk or '-'}")
    if not lv:
        none_live.append(c)
print("No live row:", ", ".join(none_live) or "none")
if bad:
    print("FAULTS:")
    print("\n".join("  " + b for b in bad))
    sys.exit(1)
print("PASS: every anchor found, every test exists, every code is a Grade 3 standard.")
