#!/usr/bin/env python3
"""Version 123: the game's list of what each Tally Station picture shows (TVIS, between TVIS-BEGIN and TVIS-END in
prototypes/kis_station_sketch.html) must be the painted rooms thread's docs/rooms/tally_visible_things.json ("rooms"), unchanged.
Run: python3 checks/tally_vis_sync.py          (checks)
     python3 checks/tally_vis_sync.py --write  (copies the rooms thread's list into the game)"""
import json, re, sys, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
GAME = os.path.join(ROOT, 'prototypes', 'kis_station_sketch.html')
LIST = os.path.join(ROOT, 'docs', 'rooms', 'tally_visible_things.json')
src = open(GAME, encoding='utf-8').read()
rooms = json.load(open(LIST, encoding='utf-8'))['rooms']
want = 'const TVIS = ' + json.dumps(rooms, separators=(',', ':'), ensure_ascii=False) + ';'
m = re.search(r'const TVIS = .*?;\n/\* TVIS-END \*/', src, re.S)
if not m:
    print('RESULT: FAIL (no TVIS block in the game)'); sys.exit(1)
have = m.group(0)[:-len('\n/* TVIS-END */')]
if '--write' in sys.argv and have != want:
    open(GAME, 'w', encoding='utf-8').write(src.replace(have, want)); print('written'); have = want
n = sum(len(v) for v in rooms.values())
print(f'The game\'s list is the rooms thread\'s ({len(rooms)} rooms, {n} things): {"yes" if have == want else "no"}')
print('RESULT: ' + ('PASS' if have == want else 'FAIL')); sys.exit(0 if have == want else 1)
