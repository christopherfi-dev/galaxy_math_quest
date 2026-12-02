"""Write docs/rooms/tally_visible_things.json: every thing a child can make out in each Tally Station room (painted rooms thread,
2 December 2026; asked by the main thread after Marc played 121: "Anything that mentions in a description... it must be something that
we can look at"). Run from the repo root:  python3 -I checks/rooms_visible_build.py [contact-sheet-dir]
The lists are measured by eye on each room's lit picture with a 50-unit grid (2000 x 1125 picture units, the same as the spots).
carry: 'carry' a child could pick it up; 'big' movable but too big; 'fixed' fixed or part of the room; 'gap' a space to look into.
existing: the spot (or TSYN id) it already is in the game, so nothing is counted twice. Says only what the picture shows: nothing
under or inside things, and no finds."""
import json, sys, os
from PIL import Image, ImageDraw
D = os.path.dirname(os.path.abspath(__file__)) + '/visible_data'
sys.path.insert(0, D)
ORDER = ['docking', 'entry', 'hangar', 'observatory', 'listening', 'control', 'power', 'greenhouse', 'living', 'common', 'engine', 'water', 'galley', 'fuel', 'sickbay', 'food']
PIC = {'docking': ('docking_lit', 2360), 'entry': ('entry_lit', 1344), 'hangar': ('hangar_lit', 1344), 'observatory': ('r01_lit', 2360), 'listening': ('r02_lit', 2360),
       'control': ('r03_lit', 2360), 'power': ('r04_lit', 2360), 'greenhouse': ('r05_lit', 2360), 'living': ('r06_lit', 2360), 'common': ('r07_lit', 2360),
       'engine': ('r08_lit', 2360), 'water': ('r09_lit', 2360), 'galley': ('r10_lit', 2360), 'fuel': ('r12_lit', 2360), 'sickbay': ('r13_lit', 2360), 'food': ('r14_lit', 2360)}
import importlib
rooms, named = {}, importlib.import_module('named').N
for r in ORDER:
    m = importlib.import_module(r); assert m.ROOM == r
    rooms[r] = [{'id': t[0], 'words': [w.strip() for w in t[1].split(',')], 'box': t[2], 'on': t[3], 'carry': t[4], 'says': t[5], 'existing': t[6]} for t in m.T]
    ids = [t['id'] for t in rooms[r]]; assert len(ids) == len(set(ids)), r
    for t in rooms[r]:
        b = t['box']; assert 0 <= b[0] < b[2] <= 2000 and 0 <= b[1] < b[3] <= 1125, (r, t['id'], b)
        assert t['carry'] in ('carry', 'big', 'fixed', 'gap'), (r, t['id'])
out = {'about': 'Every thing a child can make out in each Tally Station room, on the lit picture (2000 x 1125 picture units, the same as the spots). '
                'carry: carry / big / fixed / gap. existing: the spot it already is (null: new). Painted rooms thread, 2 December 2026.',
       'darkDiffers': {'listening': 'The round window is a closed metal shutter in the dark picture, and dark glass in the lit one.',
                       'all': 'Otherwise the dark pictures show the same things; only the lamps and the light strips differ.'},
       'rooms': rooms,
       'namedOnly': [{'room': n[0], 'words': n[1], 'source': n[2], 'note': n[3]} for n in named]}
json.dump(out, open('docs/rooms/tally_visible_things.json', 'w'), indent=1)
print('rooms:', ', '.join(f'{r} {len(rooms[r])}' for r in ORDER), '| total', sum(len(v) for v in rooms.values()), '| named only', len(named))
if len(sys.argv) > 1:       # contact sheets: every box drawn on its picture, numbered, to check by eye
    od = sys.argv[1]; os.makedirs(od, exist_ok=True)
    for r in ORDER:
        name, sz = PIC[r]; im = Image.open(f'docs/rooms/img/{name}_{sz}.jpg').convert('RGB').resize((1400, 788)); s = 0.7; d = ImageDraw.Draw(im)
        for i, t in enumerate(rooms[r]):
            b = t['box']; col = {'carry': (255, 60, 200), 'big': (255, 160, 0), 'fixed': (0, 255, 120), 'gap': (80, 160, 255)}[t['carry']]
            if (b[2] - b[0]) * (b[3] - b[1]) > 600000: continue          # walls, pipes, lamps across the whole room: not drawn
            d.rectangle([b[0]*s, b[1]*s, b[2]*s, b[3]*s], outline=col, width=2); d.text((b[0]*s+3, b[1]*s+2), t['id'], fill=col)
        im.save(f'{od}/vis_{r}.png')
