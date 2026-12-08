# Operation Stardust on Tally Station (version 114): each cadet's numbers for the first jobs, worked out again.   [Proposal]
#
# The game gives each cadet their own numbers from a seed (function tNums in prototypes/kis_station_sketch.html).
# This file makes the same numbers in Python, with no code shared with the game, and checks 20,000 seeds:
#   J2, the visitors' book: six months, January to June. Each month before the visits stopped had 2, 4, 6 or 8 visits
#      (even, so a stamp for 2 visits fits each month exactly); from the stop month on, none. The visits stopped in
#      April, May or June, so at least three months had visits, and the stop month is the first month with none.
#      The last visit before the stop is the supply ship. No month has more than 8 (4 stamps). Days in a month differ.
#   J3, the shuttle's log: the shuttle logged one line a day. On the pulled day it burned the most fuel and went the
#      least far. Exactly one other day burned as much fuel (the long run, which went far), so the fuel chart alone
#      cannot answer. One day went far on little fuel (a planet's pull helped). After the pulled day come exactly two
#      drifting days (no fuel burned, carried far), then the log stops. So the pulled day is never the last bar.
#      Fuel is a multiple of 10 from 0 to 60; distance a multiple of 10 from 20 to 180. The log has 5 or 6 days.
#   J4 reuses the six-room ship's warmth rule, checked in checks/stardust_quest_check.py.
# The play test (checks/tally_jobs_test.js) holds the same check number, so the two cannot drift apart unseen.
#
#   J5 (version 115a), the power board: five rooms, five different multiples of 10 from 40 to 100; the safe line is 30;
#      the launch needs 10 more than the biggest and the third room could free, so only the two biggest rooms are enough.
#   J7 (version 116), sorting the sealed stores: 8 packs, from each food group one fresh (good until month 1 to 3) and one long-life
#      (month 6 to 12), so no label falls between the two bins (version 117: one of each, so J9's second crate can be filled).
#   J9 (version 117), packing the food: each person needs 1 or 2 cartons of each group a month (not all the same); a crate is
#      5 people x 3 months, so it needs rate x 15 of each group; it holds 10 more than all four together.
#   J10 (version 118), the grow-light: on at 5 to 8 am, off at 5 to 9 pm: 9 to 16 hours, across noon.
#   J11, the seedlings: 8 heights from 4 to 9.5 cm in halves; 'at least T' counts 3 to 6, one seedling is exactly T, two heights repeat.
#   J6, the star count: four colours, each 2 to 10 signals and even (a dot for 2), 16 to 28 in all, played in a shuffled order.
#
# Run:  python3 checks/tally_jobs_check.py
import sys

M = 0xFFFFFFFF
def wrng(seed):
    a = seed & M
    def r():
        nonlocal a
        a = (a + 0x6D2B79F5) & M
        t = a
        t = ((t ^ (t >> 15)) * (t | 1)) & M
        t = (t ^ ((t + (((t ^ (t >> 7)) * (t | 61)) & M)) & M)) & M
        return ((t ^ (t >> 14)) & M) / 4294967296
    return r

DRIFT = 2      # J3: the drifting days after the pulled day [Proposal: changes story 2a.5; waits on Marc]. The game's TJ3_DRIFT must match.
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June']
SHIPS = ['Mail pod', 'Ice trader', 'Supply ship', 'Repair tug', 'Supply ship']

def nums(seed):
    r = wrng(seed * 7 + 3)
    pk = lambda xs: xs[int(r() * len(xs))]
    v = {}
    # J2
    stop = pk([3, 4, 5])
    visits = [pk([2, 4, 6, 8]) if i < stop else 0 for i in range(6)]
    book = []
    for i in range(6):
        days = []
        while len(days) < visits[i]:
            d = 1 + int(r() * 28)
            if d not in days: days.append(d)
        days.sort()
        for d in days: book.append([i, d, pk(SHIPS)])
    book[-1][2] = 'Supply ship'
    v['stop'], v['visits'], v['book'] = stop, visits, book
    # J3
    p = pk([3, 4])
    days = p + 2
    kinds = ['norm'] * (p - 1)
    a = int(r() * (p - 1)); b = int(r() * (p - 2)); b = b + 1 if b >= a else b
    kinds[a] = 'long'; kinds[b] = 'grav'
    kinds += ['pull'] + ['drift'] * DRIFT
    fuel, dist = [], []
    for k in kinds:
        if k == 'norm': fuel.append(pk([30, 40])); dist.append(pk([80, 90, 100]))
        elif k == 'long': fuel.append(60); dist.append(140)
        elif k == 'grav': fuel.append(pk([10, 20])); dist.append(pk([110, 120]))
        elif k == 'pull': fuel.append(60); dist.append(pk([20, 30]))
        else: fuel.append(0); dist.append(pk([160, 170, 180]))
    v['pull'], v['fuel'], v['dist'], v['kinds'] = p - 1, fuel, dist, kinds
    return v

SAFE = 30
def nums2(seed):
    """J5 the power board and J6 the star count (version 115a), from their own seed stream."""
    r = wrng(seed * 11 + 5)
    pk = lambda xs: xs[int(r() * len(xs))]
    pool = [40, 50, 60, 70, 80, 90, 100]; power = []
    for i in range(5): power.append(pool.pop(int(r() * len(pool))))
    top = sorted(power, reverse=True)
    need = (top[0] - SAFE) + (top[2] - SAFE) + 10
    while True:
        stars = [pk([2, 4, 6, 8, 10]) for _ in range(4)]
        if 16 <= sum(stars) <= 28: break
    order = [i for i, n in enumerate(stars) for _ in range(n)]
    for i in range(len(order) - 1, 0, -1):
        j = int(r() * (i + 1)); order[i], order[j] = order[j], order[i]
    return {'power': power, 'need': need, 'stars': stars, 'order': order}

def check2(seed):
    v = nums2(seed); bad = []
    pw, need = v['power'], v['need']
    if len(set(pw)) != 5 or any(x % 10 or x < 40 or x > 100 for x in pw): bad.append('J5 rooms')
    if need % 10 or need <= 0: bad.append('J5 need')
    # the most two dials can free: each room down to the safe line. Only the two biggest rooms free enough.
    from itertools import combinations
    ok = [c for c in combinations(range(5), 2) if (pw[c[0]] - SAFE) + (pw[c[1]] - SAFE) >= need]
    big = tuple(sorted(sorted(range(5), key=lambda i: -pw[i])[:2]))
    if ok != [big]: bad.append('J5: a pair other than the two biggest frees enough')
    # one dial alone never frees enough (so it really is two steps)
    if any(pw[i] - SAFE >= need for i in range(5)): bad.append('J5: one room alone is enough')
    st, od = v['stars'], v['order']
    if any(x not in (2, 4, 6, 8, 10) for x in st) or not 16 <= sum(st) <= 28: bad.append('J6 counts')
    if [od.count(i) for i in range(4)] != st: bad.append('J6 order does not match the counts')
    return bad

# J7 (version 116), sorting the sealed stores: [name, group, fresh]. Groups: 0 fruit and vegetables, 1 grains, 2 protein, 3 dairy. The game's TFOOD must match.
FOOD = [('Fresh carrots', 0, 1), ('Fresh spinach', 0, 1), ('Greenhouse tomatoes', 0, 1), ('Bananas', 0, 1), ('Canned peaches', 0, 0), ('Freeze-dried apple', 0, 0), ('Dried apricots', 0, 0), ('Canned pears', 0, 0),
        ('Bread', 1, 1), ('Bread rolls', 1, 1), ('Oats', 1, 0), ('Brown rice', 1, 0), ('Crackers', 1, 0), ('Pasta', 1, 0),
        ('Eggs', 2, 1), ('Fresh chicken', 2, 1), ('Canned tuna', 2, 0), ('Chicken jerky', 2, 0), ('Canned salmon', 2, 0),
        ('Fresh milk', 3, 1), ('Yogurt', 3, 1), ('Milk powder', 3, 0), ('Hard cheese', 3, 0)]

PEOPLE, MONTHS = 5, 3      # J9: five people, three months a crate

def nums3(seed):
    r = wrng(seed * 13 + 7)
    packs = []
    for g in range(4):
        for fr in (1, 0):      # one fresh, one long-life from each group (version 117)
            pool = [i for i, x in enumerate(FOOD) if x[1] == g and x[2] == fr]
            packs.append(pool[int(r() * len(pool))])
    months = [1 + int(r() * 3) if FOOD[i][2] else 6 + int(r() * 7) for i in packs]
    order = list(range(len(packs)))
    for i in range(len(order) - 1, 0, -1):
        j = int(r() * (i + 1)); order[i], order[j] = order[j], order[i]
    v = {'packs': [packs[j] for j in order], 'months': [months[j] for j in order]}
    while True:
        rate = [1 + int(r() * 2) for _ in range(4)]
        if len(set(rate)) > 1: break
    v['rate'] = rate; v['need'] = [x * PEOPLE * MONTHS for x in rate]; v['cap'] = sum(v['need']) + 10
    return v

def check3(seed):
    v = nums3(seed); bad = []
    pk, mo = v['packs'], v['months']
    if len(pk) != 8 or len(set(pk)) != 8: bad.append('J7: 8 different packs')
    if [sum(1 for i in pk if FOOD[i][1] == g) for g in range(4)] != [2, 2, 2, 2]: bad.append('J7: two of each group')
    if any((m < 4) != bool(FOOD[i][2]) for i, m in zip(pk, mo)): bad.append('J7: fresh is month 1 to 3, long-life month 6 to 12')
    if any(4 <= m <= 5 or m < 1 or m > 12 for m in mo): bad.append('J7: no label between the two bins')
    if sum(1 for m in mo if m < 4) != 4: bad.append('J7: one fresh pack per group')
    # J9: every group can fill the second crate with a food still good at the end of month 6; the crate has room to spare
    for g in range(4):
        if not any(FOOD[i][1] == g and m >= 6 for i, m in zip(pk, mo)): bad.append('J9: a group has no long-life food')
    if v['need'] != [x * 15 for x in v['rate']] or any(x not in (1, 2) for x in v['rate']) or len(set(v['rate'])) < 2: bad.append('J9: the health list')
    if v['cap'] != sum(v['need']) + 10 or v['cap'] % 5: bad.append('J9: the crate size')
    return bad

def nums4(seed):
    """J10 the grow-light and J11 the seedlings (version 118)."""
    r = wrng(seed * 17 + 9)
    pk = lambda xs: xs[int(r() * len(xs))]
    v = {'on': pk([5, 6, 7, 8]), 'off': pk([5, 6, 7, 8, 9])}
    v['hours'] = 12 - v['on'] + v['off']
    for _ in range(1000):
        T = pk([6, 6.5, 7]); h = [4 + int(r() * 12) / 2 for _ in range(8)]
        n = sum(1 for x in h if x >= T); reps = len(h) - len(set(h))
        if 3 <= n <= 6 and T in h and reps >= 2:
            v['T'], v['h'], v['n'] = T, h, n; break
    return v

def check4(seed):
    v = nums4(seed); bad = []
    if not 9 <= v['hours'] <= 16 or v['on'] not in (5, 6, 7, 8) or v['off'] not in (5, 6, 7, 8, 9): bad.append('J10 hours')
    if 'h' not in v: return bad + ['J11: no tray found']
    h, T = v['h'], v['T']
    if len(h) != 8 or any(x < 4 or x > 9.5 or (x * 2) != int(x * 2) for x in h): bad.append('J11: heights')
    if sum(1 for x in h if x >= T) != v['n'] or not 3 <= v['n'] <= 6: bad.append('J11: the count')
    if T not in h: bad.append('J11: no seedling exactly at the line')
    if len(h) - len(set(h)) < 2: bad.append('J11: the line plot does not stack')
    # "at least T" read as "more than T" gives a different number: the question tests the words
    if sum(1 for x in h if x > T) == v['n']: bad.append('J11: at least and more than agree')
    return bad

import math
TRAVI = [2, 4, 5, 4, 2, 0, 6, 7]
def nums5(seed):
    """J13 the map in the beeps, J15 the scoreboard, Ravi's recording (version 120)."""
    r = wrng(seed * 29 + 5)
    pk = lambda xs: xs[int(r() * len(xs))]
    v = {}
    jround = lambda x: math.floor(x + 0.5)      # JavaScript's Math.round
    for _ in range(400):
        R = pk([3, 4]); cx = 5 if R == 4 else pk([4, 5, 6]); cy = 5 if R == 4 else pk([4, 5, 6]); a0 = pk([0, 18, 36]) * math.pi / 180; pts = []
        for k in range(10):
            a = a0 + k * math.pi / 5; p = [jround(cx + R * math.cos(a)), jround(cy + R * math.sin(a))]
            if p not in pts: pts.append(p)
        if len(pts) < 8 or any(p[0] < 1 or p[0] > 9 or p[1] < 1 or p[1] > 9 for p in pts): continue
        if pts[-2] == pts[-1]: continue
        v['dots'] = pts; break
    v['key'] = pk([2, 5]); st = [2, 3, 4, 5, 6, 7]
    for i in range(len(st) - 1, 0, -1):
        j = int(r() * (i + 1)); st[i], st[j] = st[j], st[i]
    v['stars'] = st[:4]
    v['more'] = 'Nok' if v['stars'][3] > v['stars'][1] else 'Teo'; v['by'] = abs(v['stars'][3] - v['stars'][1]) * v['key']
    b = [i + 1 for i, n in enumerate(TRAVI) for _ in range(n)]
    for i in range(len(b) - 1, 0, -1):
        j = int(r() * (i + 1)); b[i], b[j] = b[j], b[i]
    v['bursts'] = b
    return v

def check5(seed):
    v = nums5(seed); bad = []
    if 'dots' not in v: return ['J13: no outline found']
    d = v['dots']
    if len(d) < 8 or len({tuple(p) for p in d}) != len(d): bad.append('J13: dots repeat or too few')
    if any(not (1 <= x <= 9) for p in d for x in p): bad.append('J13: a burst of 0 or more than 9 beeps')
    # the two dots the child plots are not already on the screen, and differ from each other
    if d[-1] == d[-2] or any(p in d[:-2] for p in d[-2:]): bad.append('J13: the last two dots')
    # the outline closes round its middle (a planet, not a line): every dot is at least 2 from the middle
    mx = sum(p[0] for p in d) / len(d); my = sum(p[1] for p in d) / len(d)
    if any(math.hypot(p[0] - mx, p[1] - my) < 2 for p in d): bad.append('J13: not round')
    if len(set(v['stars'])) != 4 or v['stars'][1] == v['stars'][3] or v['by'] < v['key']: bad.append('J15: stars')
    if v['key'] not in (2, 5) or any(not 2 <= s <= 7 for s in v['stars']): bad.append('J15: the key or the stars')
    if [v['bursts'].count(k) for k in range(1, 9)] != TRAVI: bad.append('Ravi: the bursts')
    return bad

def check(seed):
    v = nums(seed); bad = []
    # J2
    vs, st = v['visits'], v['stop']
    if st not in (3, 4, 5): bad.append('stop month')
    if any(x not in (2, 4, 6, 8) for x in vs[:st]) or any(x != 0 for x in vs[st:]): bad.append('visits')
    if [i for i, x in enumerate(vs) if x == 0][0] != st: bad.append('first empty month')
    counted = [sum(1 for e in v['book'] if e[0] == i) for i in range(6)]
    if counted != vs: bad.append('book does not match the visits')
    if v['book'][-1][2] != 'Supply ship' or v['book'][-1][0] != st - 1: bad.append('last visitor')
    for i in range(6):
        ds = [e[1] for e in v['book'] if e[0] == i]
        if len(set(ds)) != len(ds) or ds != sorted(ds) or any(d < 1 or d > 28 for d in ds): bad.append('days')
    # J3
    f, d, p = v['fuel'], v['dist'], v['pull']
    n = len(f)
    if p != n - 1 - DRIFT: bad.append('log length')
    if f[p] != max(f) or d[p] != min(d): bad.append('pulled day is not the most fuel and the least distance')
    if sum(1 for x in f if x == max(f)) != 2: bad.append('the fuel chart alone should not answer')
    if [i for i in range(n) if f[i] == max(f) and d[i] == min(d)] != [p]: bad.append('two charts do not give one day')
    if f[p + 1:] != [0] * DRIFT or any(x < 160 for x in d[p + 1:]): bad.append('drift days')
    if not any(0 < f[i] <= 20 and d[i] >= 110 for i in range(p)): bad.append('no helped day')
    if any(x % 10 or x < 0 or x > 60 for x in f) or any(x % 10 or x < 20 or x > 180 for x in d): bad.append('scales')
    if p == n - 1: bad.append('pulled day is the last bar')
    # the win words: "It burned 60 litres, as much as day L, yet it went the least far" (one other day, the long run, ties on fuel)
    if f[p] != 60 or [i for i in range(n) if f[i] == 60 and i != p] != [v['kinds'].index('long')]: bad.append('the win words name the wrong tie')
    # J2's question, "What was the first month with no visits at all?", has one answer: the stop month (every month before it had visits)
    if any(x == 0 for x in vs[:st]) or vs[st] != 0: bad.append('the first month with no visits is not the stop month')
    return bad

if __name__ == '__main__':
    N = 20000; fails = 0; h = 0
    for s in range(1, N + 1):
        b = check(s)
        if b: fails += 1; print('seed', s, b) if fails < 6 else None
    for s in range(1, 2001):      # the check number: the play test computes the same from the game
        v = nums(s); h = (h * 31 + v['stop'] * 7 + sum(v['visits']) + v['pull'] * 13 + sum(v['fuel']) + sum(v['dist']) + len(v['book'])) % 1000000007
    print(f'{N} cadets: J2 and J3 rules hold for every one' if not fails else f'{fails} cadets break a rule')
    fails2 = 0; h2 = 0
    for s in range(1, N + 1):
        b = check2(s)
        if b: fails2 += 1; print('seed', s, b) if fails2 < 6 else None
    for s in range(1, 2001):
        v = nums2(s); h2 = (h2 * 31 + sum(x * (i + 1) for i, x in enumerate(v['power'])) + v['need'] + sum(x * (i + 3) for i, x in enumerate(v['stars'])) + sum(x * (i % 7 + 1) for i, x in enumerate(v['order']))) % 1000000007
    print(f'{N} cadets: J5 and J6 rules hold for every one' if not fails2 else f'{fails2} cadets break a J5 or J6 rule')
    print('check number 2:', h2)
    fails += fails2
    fails3 = 0; h3 = 0
    for s in range(1, N + 1):
        b = check3(s)
        if b: fails3 += 1; print('seed', s, b) if fails3 < 6 else None
    for s in range(1, 2001):
        v = nums3(s); h3 = (h3 * 31 + sum(x * (i + 1) for i, x in enumerate(v['packs'])) + sum(x * (i + 5) for i, x in enumerate(v['months'])) + sum(x * (i + 7) for i, x in enumerate(v['rate'])) + v['cap']) % 1000000007
    # the two edges of J7's second sort: "Use in the first crate (months 1 to 3)" holds month 3; "Still good at the end of month 6" holds month 6.
    bin_of = lambda m: 0 if m <= 3 else (1 if m >= 6 else None)      # the game's rule: months < 4 go in the first bin
    edges = {3: 0, 6: 0}
    for s in range(1, N + 1):
        for m in nums3(s)['months']:
            if m in edges: edges[m] += 1
            if bin_of(m) is None or bin_of(m) != (0 if m < 4 else 1): fails3 += 1
    if not edges[3] or not edges[6]: fails3 += 1; print('J7: an edge never appears', edges)
    print(f'J7 edges seen on {N} cadets: a month-3 label {edges[3]} times (first crate), a month-6 label {edges[6]} times (still good at month 6); no label is month 4 or 5')
    print(f'{N} cadets: the J7 rule holds for every one' if not fails3 else f'{fails3} cadets break a J7 rule')
    print('check number 3:', h3)
    fails += fails3
    fails4 = 0; h4 = 0
    for s in range(1, N + 1):
        b = check4(s)
        if b: fails4 += 1; print('seed', s, b) if fails4 < 6 else None
    for s in range(1, 2001):
        v = nums4(s); h4 = (h4 * 31 + v['on'] * 3 + v['off'] * 7 + int(v['T'] * 2) + int(sum(x * 2 * (i + 1) for i, x in enumerate(v['h'])))) % 1000000007
    print(f'{N} cadets: the J10 and J11 rules hold for every one' if not fails4 else f'{fails4} cadets break a J10 or J11 rule')
    print('check number 4:', h4)
    fails += fails4
    fails5 = 0; h5 = 0
    for s in range(1, N + 1):
        b = check5(s)
        if b: fails5 += 1; print('seed', s, b) if fails5 < 6 else None
    for s in range(1, 2001):
        v = nums5(s); h5 = (h5 * 31 + sum((p[0] * 10 + p[1]) * (i + 1) for i, p in enumerate(v['dots'])) + v['key'] * 7 + sum(x * (i + 3) for i, x in enumerate(v['stars'])) + sum(x * (i + 1) for i, x in enumerate(v['bursts']))) % 1000000007
    print(f'{N} cadets: the J13, J15 and Ravi rules hold for every one' if not fails5 else f'{fails5} cadets break a J13, J15 or Ravi rule')
    print('check number 5:', h5)
    fails += fails5
    print('check number:', h)
    print('RESULT: ' + ('PASS' if not fails else 'FAIL')); sys.exit(1 if fails else 0)
