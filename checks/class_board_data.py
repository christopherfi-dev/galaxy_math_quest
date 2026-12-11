# The class board draft (11 December): made-up data for docs/board/draft.html, written between its BOARD DATA lines.
#   python3 -I checks/class_board_data.py           writes the data into the page (the same seed gives the same class)
# 14 made-up cadets (space names only, never a real child's name), each with a ship name from the game's own word lists (SHIPNAMES),
# five fitted parts (S.pv[part] = { i: 0 red .. 3 gold, how: 'draw' or the sure part }), any upgrade cards (Level 2), and a battle log in
# the server's own shape (battleLog in engines/gmq-world/server/api/gmq-world-cards.php). No numbers are stored for the parts: the page
# works out every HP and AP from its copy of the game's PVER table, and checks/class_board_check.js compares that copy with the game's.
# The draws follow the game's rules (prototypes/kis_station_sketch.html, pvBag): no more than two gold parts; a cadet who entered all five
# draws has at least one gold; the sure part is always the green (Standard) one.
import json, os, random, re, datetime
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); PAGE = os.path.join(ROOT, 'docs', 'board', 'draft.html')
R = random.Random(20261211)
PARTS = ['Engine Core', 'Navigation', 'Shield', 'Weapons', 'Power']
UPG = {'Engine Core': ['U-EC', 'Booster Upgrade'], 'Navigation': ['U-NS', 'Inertial Dampener'], 'Shield': ['U-SG', 'Magnetic Field Amplifier'], 'Weapons': ['U-WS', 'Laser Sight Enhancer'], 'Power': ['U-PM', 'Battery Optimizer']}
NAMES = ['Nova', 'Orbit', 'Lyra', 'Vega', 'Altair', 'Sirius', 'Rigel', 'Deneb', 'Juno', 'Cosmo', 'Astra', 'Kepler', 'Polaris', 'Mira']
game = open(os.path.join(ROOT, 'prototypes', 'kis_station_sketch.html')).read()
SN = json.loads(re.search(r'const SHIPNAMES = (\{.*?\});', game).group(1))
STAKES = [['A07', 'Voltara Bolt'], ['A08', 'Twin Tens'], ['A09', 'All Hands Fire'], ['A10', 'Hit and Hide'], ['A11', 'Doubling Drive'], ['D06', 'Meteor Net'],
          ['D07', 'Quarter Wall'], ['D08', 'Patch and Block'], ['D10', 'Card Wall'], ['R08', 'Meteor Mend'], ['R09', 'Fix-It Fleet'], ['R10', 'Rounding Rover'], ['R11', 'Galactic Drift']]
def tok(n): return ''.join(R.choice('abcdefghjkmnpqrstuvwxyz23456789') for _ in range(n))
used = set(); cadets = []
for k, nm in enumerate(NAMES):
    while True:
        a, b = R.choice(SN['first']), R.choice(SN['second'])
        ship = a + ' ' + b
        if ship not in SN['never'] and b not in ('Nova', 'Orbit') and a not in used and b not in used: break
    used.update([a, b])
    # the five parts, in the order the station gives them, each a sure part or a draw
    pv = {}; gold = 0; draws = 0
    for n, p in enumerate(PARTS):
        how = 'draw' if R.random() < 0.6 else 'sure'
        if how == 'sure': i = 1
        else:
            draws += 1
            if draws == 5 and gold == 0: i = 3                     # the fifth bag is all gold for a cadet with none yet
            else:
                i = R.choices([0, 1, 2, 3], weights=[2, 5, 2, 1 if gold == 1 else (0 if gold >= 2 else 2)])[0]
            if i == 3: gold += 1
        pv[p] = {'i': i, 'how': how, 'n': n + 1}
    ups = [p for p in PARTS if R.random() < 0.12][:1]               # a few cadets own one upgrade card (Level 2 in every battle)
    cadets.append({'id': 's' + tok(7), 'name': nm, 'ship': ship, 'pv': pv, 'upgrades': [UPG[p] + [p] for p in ups]})
# [Marc, 11 December, night] ultra cards: one for each quest finished, the same card for every cadet who finishes that quest. The cards have no names
# or pictures yet (placeholders). Which quests give one is a proposal: the game's finished quests, in the order a class usually meets them (Chronosia is on hold).
QUESTS = ['Planet Voltara', 'Galactic Trade', 'Planet Xylophora', 'Planet Brindaro', 'Operation Stardust', 'Tamber', 'Orrindell', 'Ossaline']
for c in cadets:
    n = R.choices(range(0, 7), weights=[1, 3, 4, 4, 3, 2, 1])[0]
    first = QUESTS[:4]; rest = QUESTS[4:]
    got = first[:min(n, R.randint(max(0, n - 4), 4))]; got += R.sample(rest, min(len(rest), n - len(got))) if n > len(got) else []
    got += [q for q in first if q not in got][:max(0, n - len(got))]
    c['ultra'] = [{'quest': q, 'u': tok(8), 'rarity': 'ultra'} for q in QUESTS if q in got]
# the battle log: lesson days, 1 to 11 December 2026 (Bangkok time)
days = [datetime.date(2026, 12, d) for d in range(1, 12) if datetime.date(2026, 12, d).weekday() < 5]
def power(c):   # only to make the made-up results a little like real ones: a stronger ship wins a little more often
    T = {'Engine Core': [23, 20, 18, 40], 'Navigation': [5, 15, 25, 20], 'Shield': [25, 30, 40, 50], 'Weapons': [9, 10, 15, 15], 'Power': [28, 25, 30, 40]}
    A = {'Engine Core': [0, 5, 10, 5], 'Navigation': [5, 5, 0, 10], 'Shield': [5, 5, 5, 10], 'Weapons': [10, 10, 10, 20], 'Power': [0, 5, 10, 10]}
    return sum(T[p][c['pv'][p]['i']] + 2 * A[p][c['pv'][p]['i']] for p in PARTS)
skill = {c['name']: R.uniform(-30, 30) for c in cadets}
log = []
for d in days[2:]:                                                   # battles began once the station was done (from 3 December)
    for _ in range(R.randint(6, 10)):
        a, b = R.sample(cadets, 2)
        kind = 'challenge' if R.random() < 0.3 else 'friendly'
        t = datetime.datetime(d.year, d.month, d.day, R.choice([9, 10, 13, 14]), R.randint(0, 59), R.randint(0, 59), tzinfo=datetime.timezone(datetime.timedelta(hours=7)))
        st = (t + datetime.timedelta(seconds=R.randint(20, 90))) if kind == 'challenge' else None
        e = t + datetime.timedelta(minutes=R.randint(4, 14), seconds=R.randint(0, 59))
        def nm(c): return 'Cadet ' + c['name'] + ' (' + c['ship'] + ')'
        sa = sb = None
        if kind == 'challenge':
            sa = dict(zip(['id', 'n'], R.choice(STAKES)), u=tok(8)); sb = dict(zip(['id', 'n'], R.choice(STAKES)), u=tok(8))
        row = {'bid': tok(6), 'kind': kind, 'rule': 'swap' if kind == 'challenge' else 'none', 'started': t.isoformat(), 'status': 'done', 'seed': R.randint(1, 2147483646),
               'a': {'id': a['id'], 'name': nm(a), 'stake': sa}, 'b': {'id': b['id'], 'name': nm(b), 'stake': sb}}
        if kind == 'challenge':
            if R.random() < 0.08: row['status'] = 'not taken'; row['ended'] = (t + datetime.timedelta(minutes=10)).isoformat(); log.append(row); continue
            if R.random() < 0.06: row['status'] = 'backed out'; row['ended'] = (t + datetime.timedelta(seconds=40)).isoformat(); log.append(row); continue
            row['accepted'] = st.isoformat()
        x = (power(a) + skill[a['name']]) - (power(b) + skill[b['name']]) + R.gauss(0, 40)
        res = 'tie' if abs(x) < 6 else ('won' if x > 0 else 'lost')
        moved = None
        if kind == 'challenge' and res == 'won': moved = dict(sb, why="Won from " + nm(b) + "'s deck in a challenge.")
        if kind == 'challenge' and res == 'lost': moved = dict(sa, why="Your deck won it from " + nm(a) + " in a challenge.")
        row.update({'result': res, 'ended': e.isoformat(), 'moved': moved, 'record_seed_ok': True})
        log.append(row)
data = {'quests': QUESTS, 'made': '2026-12-11', 'note': 'Made-up data for the draft. No real child, no real battle.', 'cadets': cadets, 'battles': log}
s = open(PAGE).read(); a = s.index('/* BOARD DATA: start */') + len('/* BOARD DATA: start */'); z = s.index('/* BOARD DATA: end */')
s = s[:a] + '\nconst BOARD = ' + json.dumps(data, separators=(',', ':')) + ';\n' + s[z:]
open(PAGE, 'w').write(s)
print('written: %d cadets, %d battles (%d done)' % (len(cadets), len(log), sum(1 for b in log if b['status'] == 'done')))
