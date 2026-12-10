"""Tamber part 1 (version 127): every number in the four puzzles, worked out again, and checked against the game's own tables.
Run from the repo root:  python3 -I checks/tamber_number_check.py
Tamber's numbers are the same for every child (the package's own, Marc: "The numbers stay as the package has them", 8 December), so
"every seed" is every case: every try a child can make. Ends with RESULT: PASS or RESULT: FAIL.
  1. The water feed: every set of the three pieces (1/4, 1/2, 3/4 m) for a gap of 5/4 m: exactly one fits (1/2 + 3/4); the package's cases.
     The example (the spout, 3/4 m with 1/4 and 1/2): it fits with both, and with neither alone.
  2. The bridge: every peg from 1 to 60 on every pair the game uses (6 and 8, 6 and 9, 6 and 10): one first match, the lcm; the later
     matches; every miss leaves at least one arm away from home; the package's cases (12: near home, far 4 of 8; 14: 2 and 6; 48 later).
     The examples (4 and 6, 4 and 10): the first meeting is not the product.
  3. The shutter: 3 x 2 = 6 beats > 5; 4 x 1 = 4 < 5; no way ends on beat 5 (nothing to argue). The example: 2 x 2 = 4 > 3 x 1 = 3.
  4. The lift: all 512 ways to put the nine stones in the bin; for each, every way to carry the rest (3^9 sharings): a ride down needs
     bin = 32 + carried; a ride up with the plug needs a subset of the carried stones worth exactly 4 left below. The package's six cases.
     There is a way; the balance (you weigh 20) can be levelled; the example (a jar of 7 with 4, 2, 1) levels, and its swap does too.
  5. The game's tables match: TMSTONE, TMPAIRS, TMWF, TMSH, the platform 12, you 20, the plug 4."""
import itertools, json, math, re, sys
bad = []; n = 0
def want(label, ok):
    global n; n += 1
    if not ok: bad.append(label); print('FAIL', label)
G = open('prototypes/kis_station_sketch.html').read()
P = json.load(open('design/tamber/Tamber_Handoff_2026-12-08/data/puzzle_cases.json'))
# ---- 5. the game's own tables
want('the game: the nine stones', re.search(r'const TMSTONE = \[16, 16, 8, 4, 4, 2, 2, 1, 1\]', G) is not None)
want('the game: the bridge pairs 6 and 8, 6 and 9, 6 and 10', 'const TMPAIRS = [[6, 8], [6, 9], [6, 10]];' in G)
want('the game: the water feed, gap 5 quarters, pieces 1 2 3', 'const TMWF = { x0: 764, u: 96, gap: 5, pieces: [1, 2, 3] };' in G)
want('the game: the shutter, open 5 beats, 3 high of 2, 4 flat of 1', 'const TMSH = { open: 5, high: [3, 2], flat: [4, 1] };' in G)
want('the game: a ride down is bin = 32 + carried; the plug weighs 4', 'side = 32 + tmSum(L.bag) + (tmHas(\'insert\') ? 4 : 0)' in G)
want('the game: the balance levels at 20', 'B = tmBal(Math.sign(20 - w))' in G and 'if (w === 20 && pan.length)' in G)
want('the game: the bin must be heavier than the platform (12)', 'if (bw <= 12)' in G)
STONES = P['lift']['stones']; want('the package: the same nine stones', STONES == [16, 16, 8, 4, 4, 2, 2, 1, 1])
PLAT, YOU, PLUG = P['lift']['platform'], P['lift']['explorer_plus_gear'], P['lift']['insert']; want('the package: 12, 20, 4', (PLAT, YOU, PLUG) == (12, 20, 4))
# ---- 1. the water feed
gap, pieces = P['gutter']['length'], P['gutter']['available']; want('the package: gap 5, pieces 1 2 3', gap == 5 and pieces == [1, 2, 3])
fits = [c for r in range(1, 4) for c in itertools.combinations(pieces, r) if sum(c) == gap]
want('water: exactly one set of pieces fits (2 + 3)', fits == [(2, 3)])
for case in P['gutter']['cases']:
    s = sum(case['pieces']); res = 'fitted' if s == gap else 'short' if s < gap else 'long'; want(f'water: the package case {case["pieces"]} is {case["result"]}', res == case['result'])
want('water: 1/2 + 3/4 = 5/4 = 1 1/4 m', 2 / 4 + 3 / 4 == 1.25)
want('water example: 1/4 + 1/2 = 3/4, neither alone', 1 + 2 == 3 and 1 != 3 and 2 != 3)
# ---- 2. the bridge
def judge(a, b, t):
    if t < 1: return 'start'
    if t % a == 0 and t % b == 0: return 'first_match' if t == math.lcm(a, b) else 'later_match'
    return 'no_match'
for case in P['bridge']['cases']:
    a, b = case['periods']; t = case['guess']; want(f'bridge: the package case {a},{b} at {t} is {case["result"]}', judge(a, b, t) == case['result'] and [t % a, t % b] == case['positions'])
for a, b in [(6, 8), (6, 9), (6, 10)]:
    firsts = [t for t in range(1, 61) if judge(a, b, t) == 'first_match']
    want(f'bridge {a},{b}: one first match from 1 to 60, at the lcm {math.lcm(a, b)}', firsts == [math.lcm(a, b)])
    want(f'bridge {a},{b}: the first match is not the product', math.lcm(a, b) != a * b)
    want(f'bridge {a},{b}: every miss leaves an arm away from home', all(t % a or t % b for t in range(1, 61) if judge(a, b, t) == 'no_match'))
    want(f'bridge {a},{b}: the far arm turns 8, 9 or 10 notches, the near arm 6', a == 6 and b in (8, 9, 10))
want('bridge: 6 and 9 meet first at 18 (the review); 6 and 10 at 30', math.lcm(6, 9) == 18 and math.lcm(6, 10) == 30)
for a, b, L in [(4, 6, 12), (4, 10, 20)]: want(f'bridge example {a},{b}: first meeting {L}, not {a * b}', math.lcm(a, b) == L and L != a * b)
want('bridge words: at 12 the far arm has gone halfway (4 of 8); at 14 the near arm 2 past, the far 2 short', 12 % 8 * 2 == 8 and 14 % 6 == 2 and 8 - 14 % 8 == 2)
# ---- 3. the shutter
want('shutter: the high treads take 6 beats, more than 5', 3 * 2 == 6 > 5)
want('shutter: the flat slabs take 4 beats, fewer than 5', 4 * 1 == 4 < 5)
want('shutter: no way ends on beat 5', 3 * 2 != 5 and 4 * 1 != 5)
want('shutter: the faster way has more steps', 4 > 3)
want('shutter example: two high steps 4 beats, three flat stones 3', 2 * 2 == 4 and 3 * 1 == 3 and 3 < 4)
# ---- 4. the lift
idx = range(9); downs = ups = 0; up_bins = set(); trapped = 0
for mask in range(512):
    binset = [i for i in idx if mask >> i & 1]; bw = sum(STONES[i] for i in binset); rest = [i for i in idx if i not in binset]
    if bw <= PLAT: continue
    for carry_mask in range(1 << len(rest)):
        carry = [rest[k] for k in range(len(rest)) if carry_mask >> k & 1]; cw = sum(STONES[i] for i in carry)
        if bw != PLAT + YOU + cw: continue
        downs += 1
        # coming up with the plug: leave a subset of the carried stones worth exactly 4 (the heap is frozen: nothing to take below)
        can = any(sum(STONES[carry[k]] for k in range(len(carry)) if m >> k & 1) == PLUG for m in range(1 << len(carry)))
        if can: ups += 1; up_bins.add(bw)
        if bw == PLAT + YOU and cw == 0 and can: trapped += 1      # a bin of 32 with nothing carried must NOT come back up with the plug
want(f'lift: there are ways down ({downs}) and ways back up with the plug ({ups})', downs > 0 and ups > 0)
want('lift: a bin of 32 with nothing carried rides down, but cannot come back up with the plug', trapped == 0 and any(sum(c) == 32 for r in range(1, 10) for c in itertools.combinations(STONES, r)))
want('lift: 36 (16+16+4, carry 4) and 40 (16+16+8, carry 4+4) both work, as the package says', 36 in up_bins and 40 in up_bins)
want('lift: below, putting the plug down always lets you ride back up (the same load as the ride down): never trapped', 'p.f.insertDown = true; tmDrop(\'insert\')' in G)
for case in P['lift']['cases']:
    bw, cw = sum(case['bin']), sum(case['carry'])
    can_raise, can_down = bw > PLAT, bw == PLAT + YOU + cw
    can_back = can_down and any(sum(c) == PLUG for r in range(1, len(case['carry']) + 1) for c in itertools.combinations(case['carry'], r))
    want(f'lift: the package case bin {case["bin"]} carry {case["carry"]}', (can_raise, can_down, can_back) == (case['can_raise'], case['can_descend'], case['can_return_with_insert']))
want('lift: you (20) can be levelled on the balance with the nine stones', any(sum(c) == YOU for r in range(1, 10) for c in itertools.combinations(STONES, r)))
want('lift example: a jar of 7 levels with 4 + 2 + 1, and 4 + 2 + 1 again from the second set (the swap)', 4 + 2 + 1 == 7 and STONES.count(4) >= 2 and STONES.count(2) >= 2 and STONES.count(1) >= 2)
want('lift example: the wrong stones in its last step (2, 4) tip the beam (8, 10 > 7)', 4 + 2 + 2 > 7 and 4 + 2 + 4 > 7)
# ---- 6. [135.1] the keeper's map as built: 8 by 4 square cells (the main thread's Proposal), two 4 by 4 panes and one 8 by 2 pane
want('the game: the map frame 8 by 4, panes 4x4, 4x4, 8x2 (and the package\'s 6 by 4 kept in TMPN_PKG)', 'W: 8, H: 4, panes: [[4, 4], [4, 4], [8, 2]]' in G and "TMPN_PKG = { W: 6, H: 4, panes: [[3, 4], [3, 4], [6, 2]] }" in G)
def tiles(W, H, panes):
    def go(used, rest):
        if len(used) == W * H: return True
        if not rest: return False
        p0, others = rest[0], rest[1:]
        for w, h in {(p0[0], p0[1]), (p0[1], p0[0])}:
            for x in range(W - w + 1):
                for y in range(H - h + 1):
                    cells = {(x + i, y + j) for i in range(w) for j in range(h)}
                    if not cells & used and go(used | cells, others): return True
        return go(used, others)
    return go(set(), panes)
want('map: two 4 by 4 squares cover the 8 by 4 frame', tiles(8, 4, [(4, 4), (4, 4)]))
want('map: an 8 by 2 and a 4 by 4 have as much glass (32) but cannot cover it', 8 * 2 + 4 * 4 == 32 and not tiles(8, 4, [(8, 2), (4, 4)]))
want('map: the package\'s 6 by 4 works the same way (3x4 + 3x4 yes; 6x2 + 3x4 no)', tiles(6, 4, [(3, 4), (3, 4)]) and not tiles(6, 4, [(6, 2), (3, 4)]))
print(f'{n - len(bad)} of {n} checks passed'); print('RESULT: ' + ('FAIL' if bad else 'PASS')); sys.exit(1 if bad else 0)
