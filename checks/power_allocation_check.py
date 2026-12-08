"""Power Allocation (station task 5-2): four systems, and only the blocks on the table.
[Source: Marc's page 5-2] Engine Core 1237, Navigation System 1193, Shield Generator 1097, Weapon System 933. "No system gets more or less than its required units."
[Marc, 2026-12-05, "Agree"; game 124.10] The table: two 1000s, twenty-two 100s, twenty-four 10s, twenty 1s (his page had twenty 100s, forty 10s, sixty 1s:
two breaks and 680 ways). This works out EVERY way to give the four systems exactly their units from the table, by brute force over every block count, and
checks: (1) the table holds 4,460; (2) there are exactly 3 ways; (3) every way uses every block; (4) in every way one of the three big systems has no 1000
and is built with ten 100s more than usual; (5) the usual way (fewest blocks) needs a third 1000, so the one idea is needed; (6) the old table, for the record.
The game file is read too: its table and its four numbers must be these."""
from itertools import product
import re, pathlib
NEED = [('Engine Core', 1237), ('Navigation System', 1193), ('Shield Generator', 1097), ('Weapon System', 933)]
HAVE = (2, 22, 24, 20)
KV = (1000, 100, 10, 1)
bad = []

def solve(have):
    ways = []
    for _, n in NEED:
        w = []
        for t in range(have[0] + 1):
            for h in range(have[1] + 1):
                for d in range(have[2] + 1):
                    o = n - 1000 * t - 100 * h - 10 * d
                    if 0 <= o <= have[3]: w.append((t, h, d, o))
        ways.append(w)
    return [c for c in product(*ways) if all(sum(r[k] for r in c) <= have[k] for k in range(4))]

total = sum(h * v for h, v in zip(HAVE, KV))
print('Total needed:', sum(n for _, n in NEED), ' Total on the table:', total)
if total != sum(n for _, n in NEED): bad.append('the table does not hold 4,460')
sols = solve(HAVE)
print('Ways to give every system exactly its units:', len(sols))
if len(sols) != 3: bad.append(f'{len(sols)} ways, not 3')
if not all(all(sum(r[k] for r in s) == HAVE[k] for k in range(4)) for s in sols): bad.append('a way leaves blocks on the table')
for s in sols:
    std = [(n // 1000, n // 100 % 10, n // 10 % 10, n % 10) for _, n in NEED]
    diff = [i for i in range(4) if s[i] != std[i]]
    print('  ', {NEED[i][0]: s[i] for i in range(4)}, ' differs from the usual way only in:', [NEED[i][0] for i in diff])
    if len(diff) != 1 or s[diff[0]][0] != 0 or s[diff[0]][1] != std[diff[0]][1] + 10 or NEED[diff[0]][1] < 1000: bad.append(f'way {s} is not "one big system built from ten 100s"')
used = tuple(sum(s[k] for s in [(n // 1000, n // 100 % 10, n // 10 % 10, n % 10) for _, n in NEED]) for k in range(4))
print('The usual way (fewest blocks) needs:', used, '-> fits the table:', all(used[k] <= HAVE[k] for k in range(4)))
if all(used[k] <= HAVE[k] for k in range(4)): bad.append('the usual way fits: no idea is needed')
old = solve((2, 20, 40, 60)); print('For the record, the old table (2, 20, 40, 60):', len(old), 'ways')
g = pathlib.Path(__file__).resolve().parent.parent / 'prototypes' / 'kis_station_sketch.html'
src = g.read_text(encoding='utf-8')
m = re.search(r'OLHAVE = \[([^\]]*)\]', src); have = tuple(int(x) for x in m.group(1).split(',')) if m else None
m2 = re.search(r"const OLALLOC = \[(.*?)\], OLHAVE", src); need = re.findall(r"\['([^']+)', (\d+)\]", m2.group(1)) if m2 else []
print('The game file: OLHAVE =', have, ' OLALLOC =', need)
if have != HAVE: bad.append('the game file has another table')
if [(a, int(b)) for a, b in need] != NEED: bad.append('the game file has other numbers')
slip = re.search(r"alloc: \{ code: \d+, steps: \(\) => \[(.*?)\] \}", src)
if not slip or 'two 1000s, twenty-two 100s, twenty-four 10s and twenty 1s' not in slip.group(1): bad.append('the real-life slip lists other blocks')
print('FAULTS: ' + '; '.join(bad) if bad else 'Every check passed.')
print('RESULT: ' + ('FAIL' if bad else 'PASS'))
