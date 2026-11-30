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
    kinds += ['pull', 'drift', 'drift']
    fuel, dist = [], []
    for k in kinds:
        if k == 'norm': fuel.append(pk([30, 40])); dist.append(pk([80, 90, 100]))
        elif k == 'long': fuel.append(60); dist.append(140)
        elif k == 'grav': fuel.append(pk([10, 20])); dist.append(pk([110, 120]))
        elif k == 'pull': fuel.append(60); dist.append(pk([20, 30]))
        else: fuel.append(0); dist.append(pk([160, 170, 180]))
    v['pull'], v['fuel'], v['dist'], v['kinds'] = p - 1, fuel, dist, kinds
    return v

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
    if n not in (5, 6) or p != n - 3: bad.append('log length')
    if f[p] != max(f) or d[p] != min(d): bad.append('pulled day is not the most fuel and the least distance')
    if sum(1 for x in f if x == max(f)) != 2: bad.append('the fuel chart alone should not answer')
    if [i for i in range(n) if f[i] == max(f) and d[i] == min(d)] != [p]: bad.append('two charts do not give one day')
    if f[p + 1:] != [0, 0] or any(x < 160 for x in d[p + 1:]): bad.append('drift days')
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
    print('check number:', h)
    print('RESULT: ' + ('PASS' if not fails else 'FAIL')); sys.exit(1 if fails else 0)
