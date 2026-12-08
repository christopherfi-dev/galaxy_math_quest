#!/usr/bin/env python3
"""Every copy of every upgrade card says HP +4 and AP +5.   [Source: Marc, 7 December: "+5" (it was +3); HP stays +4]   124.21, cards v1.5

The card list lives in many copies. A live battle checks that two iPads hold the same version, but nothing else checks that every copy
was changed. This finds every upgrade card (U-EC, U-NS, U-SG, U-WS, U-PM) in every file below, whether the list is plain JSON or
JSON inside a string (the battle piece inside the game), and checks each one:
  - its numbers: {"op": "upgrade", "hp": 4, "ap": 5}
  - its face words: "HP +4 and AP +5", and its maths line: "HP + 4, AP + 5"
Then, in the same files, no words a child reads still say AP +3 (only the list's own history line, "it was AP +3", may),
the end of Operation Stardust (where U-EC is given) says AP +5 in its words and on its drawn card,
and every copy of the list in a file has the same version as docs/battle/cards.json.
Run: python3 checks/upgrade_numbers_check.py        The last line is "ALL OK" or "FAILED".
Not checked here (the main thread's files): docs/index.html (the class link), docs/next/index.html (the preview), the server zip.
It prints how many upgrade cards each of those holds with the old numbers, for information only."""
import json, os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
FILES = ['docs/battle/cards.json', 'docs/battle/index.html', 'docs/battle/cards.html', 'docs/battle/own.html', 'docs/cards/index.html',
         'prototypes/card_battle.html', 'prototypes/card_battle_cards.html', 'prototypes/card_battle_own.html', 'prototypes/kis_station_sketch.html']
IDS = ['U-EC', 'U-NS', 'U-SG', 'U-WS', 'U-PM']
bad = []
def want(label, ok, extra=''):
    print(('ok   ' if ok else 'FAIL ') + label + ('' if ok else ': ' + str(extra)[:300]))
    if not ok: bad.append(label)
def unescape(s):
    # one level of JSON-in-a-string: \" -> "   (the battle piece inside the game holds its list that way; own.html too)
    return s.replace('\\\\', '\x00').replace('\\"', '"').replace('\x00', '\\')
def cards_in(s):
    out = []
    for txt in (s, unescape(s)):
        for m in re.finditer(r'\{"id": "(U-[A-Z]{2})", "group": "upgrade"', txt):
            try: obj, _ = json.JSONDecoder().raw_decode(txt[m.start():])
            except ValueError: obj = None
            out.append((m.group(1), obj))
    return out
master = json.load(open(os.path.join(ROOT, 'docs/battle/cards.json'), encoding='utf-8'))['version']
want('docs/battle/cards.json is catalogue v1.5', master.startswith('catalogue v1.5'), master)
for f in FILES:
    s = open(os.path.join(ROOT, f), encoding='utf-8').read(); found = cards_in(s)
    ids = sorted({i for i, _ in found})
    want(f'{f}: holds all five upgrade cards', ids == sorted(IDS), ids)
    wrong = [(i, o and o.get('ops'), o and o.get('text'), o and o.get('maths')) for i, o in found
             if not (o and o.get('ops') == [{'op': 'upgrade', 'hp': 4, 'ap': 5}] and 'HP +4 and AP +5' in o.get('text', '') and o.get('maths') == 'HP + 4, AP + 5')]
    want(f'{f}: every copy ({len(found)}) says HP +4 and AP +5, in its numbers, face and maths', found and not wrong, wrong[:2])
    vers = set(re.findall(r'catalogue v1\.\d+, 20\d\d-\d\d-\d\d', unescape(s)))
    want(f'{f}: every copy of the list is {master}', vers == {master}, vers)
    old = [m.group(0) for m in re.finditer(r'.{0,40}(AP \+ ?3\b|AP \+3|\+3 AP).{0,20}', unescape(s)) if 'it was AP +3' not in m.group(0)]
    want(f'{f}: no words say AP +3 any more', not old, old[:3])
g = open(os.path.join(ROOT, 'prototypes/kis_station_sketch.html'), encoding='utf-8').read()
want('the end of Operation Stardust says Level 2: HP +4 and AP +5', "Engine Core is now Level 2: HP +4 and AP +5." in g)
want('and its drawn card says HP +4 · AP +5', 'HP +4 · AP +5</text>' in g)
want('the game says 124.21 or later', bool(re.search(r'Sketch version (124\.(2[1-9]|[3-9]\d)|12[5-9](\.\d+)?\b|1[3-9]\d)', g)))      # [v125] 125 and later count too
for f in ['docs/index.html', 'docs/next/index.html']:
    p = os.path.join(ROOT, f)
    if os.path.exists(p):
        n = sum(1 for _, o in cards_in(open(p, encoding='utf-8').read()) if o and o.get('ops') == [{'op': 'upgrade', 'hp': 4, 'ap': 3}])
        print(f'info {f} (not checked; the main thread updates it): {n} upgrade card copies still at AP +3')
print('FAILED: ' + '; '.join(bad) if bad else 'ALL OK'); sys.exit(1 if bad else 0)
