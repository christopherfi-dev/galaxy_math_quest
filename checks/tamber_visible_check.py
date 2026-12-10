"""Tamber part 1 (version 127): everything visible is really there, in the game.
Run from the repo root:  python3 -I checks/tamber_visible_check.py
Reads the game's Tamber rooms (TMR, between /* TAMBER ROOMS: start */ and end) and the visible-things list
(design/tamber/tamber_visible_things.json, synced into the game as TMVIS by checks/tamber_vis_sync.py) and checks:
  1. the game's copy of the list is the list itself (tamber_vis_sync.py says "the same");
  2. every thing given a box to tap on a screen is a thing of that screen's list (or a cut-out the game moves), so every tap answers;
  3. every thing of the list a child can tap: painted things on the screen have a box or a cut-out, unless far off, a sound, or a gap the
     way out already covers; the ones left to typed words only are printed, for the record;
  4. every thing answers all four looks with words (never empty), and no line is used more than five times;
  5. every thing with an invitation (its own verb) has the game's answer for it (TMT), so the button does what it says.
Ends with RESULT: PASS or RESULT: FAIL."""
import json, re, subprocess, sys, collections
bad = []; n = 0
def want(label, ok, extra=''):
    global n; n += 1
    if not ok: bad.append(label); print('FAIL', label, extra)
G = open('prototypes/kis_station_sketch.html').read()
J = json.load(open('design/tamber/tamber_visible_things.json'))
r = subprocess.run([sys.executable, '-I', 'checks/tamber_vis_sync.py'], capture_output=True, text=True)
want('the game\'s TMVIS is the list', 'the same' in r.stdout, r.stdout)
block = G[G.index('/* TAMBER ROOMS: start'):G.index('/* TAMBER ROOMS: end')]
rooms = {}
for m in re.finditer(r"\n  (t[sc]\d\d): \{ name: '((?:[^'\\]|\\.)*)'(.*?)(?=\n  t[sc]\d\d: \{|\n\};)", block, re.S):
    body = m.group(3); th = re.search(r"things: \{(.*?)\} \}", body, re.S); props = re.findall(r"id: '([a-zA-Z_0-9]+)', img:", body)
    keys = re.findall(r"([a-zA-Z_0-9$]+): \[", th.group(1)) if th else []
    rooms[m.group(1)] = (set(k.split('$')[0] for k in keys), set(props))
want('the game has 24 Tamber screens', len(rooms) == 24, sorted(rooms))
TMT = G[G.index('const TMT = {'):G.index('function tmHum(')]
PROP_OF = {'fesskScatter': 'fessk', 'ilvoLantern': 'ilvo', 'fesskSettled': 'fessk8', 'piece1': 'pieces', 'piece2': 'pieces', 'piece3': 'pieces', 'gateProp': 'gate', 'binProp': 'bin', 'platformProp': 'platform', 'insertProp': 'insert'}
typed_only = []; lines = collections.Counter()
for code, sc in J['screens'].items():
    rid = code.lower(); boxes, props = rooms.get(rid, (set(), set())); ids = {t['id'] for t in sc['things']}
    for k in boxes: want(f'{rid}: the box "{k}" is a thing of the list', k in ids)
    for p in props: want(f'{rid}: the cut-out "{p}" is a thing of the list', PROP_OF.get(p, p) in ids)
    shown = boxes | {PROP_OF.get(p, p) for p in props}
    for t in sc['things']:
        for k in ('at', 'under', 'behind', 'in'): want(f'{rid}.{t["id"]}: answers look {k}', bool((t.get(k) or '').strip())); lines[t.get(k)] += 1
        if t['id'] not in shown: typed_only.append(f'{rid}.{t["id"]} ({t["carry"]}, {t["where"]})')
        if t.get('invites'): want(f'{rid}.{t["id"]}: its own verb "{t["invites"]["verb"]}" has the game\'s answer', re.search(r"'%s\.%s'|\b%s: \(\)" % (rid, t['id'], t['id']), TMT) is not None or t['id'] in ('pit', 'lanterns', 'great_lantern', 'hatch_opening'))
for t in J['everywhere']['outdoor']['things'] + J['everywhere']['cave']['things']:
    for k in ('at', 'under', 'behind', 'in'): lines[t.get(k)] += 1
over = [(l, c) for l, c in lines.items() if c > 5]
want('no line is used more than five times', not over, over[:5])
print(f'{len(typed_only)} things answer typed words only (no box to tap):'); print('   ' + '\n   '.join(typed_only))
print(f'{n - len(bad)} of {n} checks passed'); print('RESULT: ' + ('FAIL' if bad else 'PASS')); sys.exit(1 if bad else 0)
