"""Write the Stardust rooms' walk maps into the test page (painted rooms thread, 30 November 2026).
Run from the repo root:  python3 -I checks/rooms_stardust_build.py
The rooms are data here (measured on Marc's pictures, in the picture's own 2000 x 1125 units); the script writes them between
'/* STARDUST ROOMS: start */' and '/* STARDUST ROOMS: end */' in docs/rooms/index.html, and their words between the WORDS markers.
Each way out names its partner way, so 'enter' (where you arrive) is always the partner's stand point: the pairs cannot drift.
The board: proposals/GMQ_Stardust_Story_v1_2026-11-28.md, section 3a. Sealed ways (the Observatory door, the cargo door) open
only with the power on and the story's doors open (the test page's switch)."""
import json, re

DEPTH = "{ yBack: 431, hBack: 175, yFront: 990, hFront: 300 }"     # the station's indoor rule, the same camera in every room
DIM = "dimFilter: 'brightness(.6) saturate(.75) sepia(.18)', litFilter: 'none'"
LAMPS = json.load(open('docs/rooms/stardust_lamps.json'))['lamps']

# room: (code, name, has lit, has open, floor, blocks, start, spots)
# spot: id, box, stand, face, [exit: (to room, to spot id, dx, dy)], [sealed]
R = {}
def room(id, code, name, lit, opn, floor, blocks, start, spots):
    R[id] = dict(code=code, name=name, lit=lit, opn=opn, floor=floor, blocks=blocks, start=start, spots=spots)
def S(id, box, stand, face, to=None, sealed=False):
    return dict(id=id, box=box, stand=stand, face=face, to=to, sealed=sealed)

room('obs', 'R01', 'Observatory', True, True,
  [[420,560],[1580,560],[1760,700],[1880,860],[1900,990],[100,990],[130,860],[250,700]],
  [[[700,610],[1300,610],[1320,740],[1240,840],[1000,875],[760,840],[680,740]], [[670,720],[890,720],[890,940],[670,940]],
   [[1250,600],[1520,600],[1520,690],[1250,690]], [[330,870],[570,870],[570,990],[330,990]]],
  [1000, 940, 'back'],
  [S('telescope', [790,220,1170,700], [1120,910], 'back'), S('nest', [1240,540,1530,690], [1400,730], 'back'),
   S('starscreen', [180,400,370,600], [300,750], 'left'), S('dome', [0,0,2000,280], [1000,900], 'back'),
   S('obsDoor', [1640,380,1830,790], [1690,800], 'right', ('listen', 'listenWestDoor', 1, 0), sealed=True),
   S('vent', [320,850,580,990], [620,930], 'left', ('greenhouse', 'ventUp', 0, 1))])

room('listen', 'R02', 'Listening Room', True, True,
  [[480,470],[1520,470],[1640,560],[1860,880],[1880,990],[120,990],[140,940],[360,560]],
  [[[820,560],[1150,560],[1150,720],[820,720]], [[520,760],[880,760],[880,920],[520,920]]],
  [1300, 800, 'front'],
  [S('dish', [820,30,1180,400], [1000,760], 'back'), S('radio', [820,400,1150,720], [1000,760], 'back'),
   S('printout', [500,160,700,300], [600,560], 'back'),
   S('listenWestDoor', [100,330,410,990], [370,800], 'left', ('obs', 'obsDoor', -1, 0), sealed=True),
   S('listenEast', [1600,250,1880,880], [1740,860], 'right', ('control', 'controlWest', 1, 0)),
   S('hatchDown', [520,750,880,920], [700,950], 'back', ('living', 'ladderUp', 0, 1))])

room('control', 'R03', 'Control Room', True, False,
  [[480,440],[1500,440],[1620,520],[1850,820],[1880,920],[1300,920],[1300,995],[700,995],[700,920],[110,920],[150,820],[380,520]],
  [[[860,530],[1360,530],[1360,780],[1150,850],[1040,850],[960,780],[860,680]], [[530,400],[690,400],[690,470],[530,470]]],
  [1000, 900, 'back'],
  [S('mcscreen', [500,80,860,320], [640,520], 'back'), S('computer', [860,0,1080,530], [800,620], 'right'),
   S('console', [960,520,1360,780], [1000,880], 'back'), S('wallchart', [1310,180,1500,320], [1430,520], 'back'),
   S('thermo', [1860,580,1950,780], [1760,820], 'right'),
   S('controlWest', [110,230,400,900], [290,820], 'left', ('listen', 'listenEast', -1, 0)),
   S('controlEast', [1600,230,1900,840], [1730,800], 'right', ('power', 'powerWest', 1, 0)),
   S('controlSouth', [700,930,1300,1000], [1000,975], 'front', ('common', 'commonNorth', 0, 1))])

room('power', 'R04', 'Power Room', True, False,
  [[450,460],[1500,460],[1640,560],[1880,940],[1880,995],[780,995],[780,860],[370,860],[370,995],[120,995],[140,940],[340,560]],
  [[[1320,560],[1540,560],[1540,690],[1320,690]], [[1600,560],[1880,560],[1880,760],[1600,760]]],
  [1000, 800, 'back'],
  [S('powerpanel', [580,100,1420,450], [1000,520], 'back'), S('generator', [1320,430,1560,690], [1280,740], 'right'),
   S('coils', [1600,380,1900,760], [1560,820], 'right'),
   S('powerWest', [110,230,350,960], [290,880], 'left', ('control', 'controlEast', -1, 0)),
   S('hatchPower', [370,860,780,1000], [580,835], 'front', ('engine', 'ladderEngine', 0, 1))])

room('greenhouse', 'R05', 'Greenhouse', True, False,
  [[460,440],[1550,440],[1650,520],[1850,830],[1880,920],[1330,920],[1330,995],[660,995],[660,920],[110,920],[150,830],[300,520]],
  [[[400,400],[700,400],[700,500],[400,500]], [[830,380],[1170,380],[1170,480],[830,480]], [[1290,380],[1590,380],[1590,500],[1440,500],[1290,450]],
   [[190,530],[470,530],[460,580],[300,790],[180,790]]],
  [1000, 800, 'back'],
  [S('plants', [830,340,1170,480], [1000,520], 'back'), S('plants2', [180,500,470,800], [450,740], 'left'),
   S('plants3', [1290,340,1590,500], [1400,560], 'back'),
   S('ventUp', [640,20,800,130], [720,520], 'back', ('obs', 'vent', 0, -1)),      # before the window: its box lies inside the window's
   S('window', [440,0,1500,240], [1000,700], 'back'),
   S('greenEast', [1600,230,1860,830], [1720,820], 'right', ('living', 'livingWest', 1, 0)),
   S('greenSouth', [660,930,1330,1000], [1000,975], 'front', ('water', 'waterNorth', 0, 1))])

room('living', 'R06', 'Living Quarters', True, False,
  [[430,460],[1560,460],[1650,560],[1800,880],[1300,890],[1300,995],[700,995],[700,890],[200,880],[350,560]],
  [[[400,450],[620,450],[620,560],[400,560]], [[1330,450],[1590,450],[1590,560],[1330,560]]],
  [1000, 800, 'back'],
  [S('lockers', [680,180,990,450], [830,510], 'back'), S('bunk', [390,220,620,560], [650,610], 'left'),
   S('bunk2', [1330,220,1590,560], [1300,610], 'right'), S('thermo', [1160,180,1210,330], [1200,510], 'back'),
   S('ladderUp', [1000,60,1110,440], [1060,490], 'back', ('listen', 'hatchDown', 0, -1)),
   S('livingWest', [100,230,370,880], [290,860], 'left', ('greenhouse', 'greenEast', -1, 0)),
   S('livingEast', [1620,230,1880,880], [1720,860], 'right', ('common', 'commonWest', 1, 0)),
   S('livingSouth', [700,930,1300,1000], [1000,975], 'front', ('galley', 'galleyNorth', 0, 1))])

room('common', 'R07', 'Common Room', True, False,
  [[470,420],[1530,420],[1640,520],[1830,820],[1600,830],[1600,995],[400,995],[400,830],[150,820],[350,520]],
  [[[500,380],[780,380],[780,490],[500,490]], [[400,560],[820,560],[820,780],[400,780]], [[1230,380],[1450,380],[1450,540],[1230,540]]],
  [1000, 800, 'back'],
  [S('tv', [550,170,780,310], [640,520], 'back'), S('sofa', [490,330,790,490], [650,520], 'back'),
   S('cards', [400,540,820,780], [870,700], 'left'), S('bike', [1230,270,1460,540], [1340,580], 'back'),
   S('commonNorth', [840,80,1160,410], [1000,440], 'back', ('control', 'controlSouth', 0, -1)),
   S('commonWest', [100,230,400,830], [300,810], 'left', ('living', 'livingEast', -1, 0)),
   S('commonEast', [1620,230,1860,830], [1700,810], 'right', ('engine', 'engineWest', 1, 0)),
   S('commonSouth', [400,930,1600,1000], [1000,975], 'front', ('entry', 'toCommon', 0, 1))])

room('engine', 'R08', 'Engine Room', False, False,
  [[600,540],[1400,540],[1560,620],[1720,900],[1760,995],[240,995],[260,900],[420,640]],
  [[[900,480],[1450,480],[1450,660],[900,660]], [[1560,620],[1900,600],[1900,1000],[1720,1000]]],
  [1000, 850, 'back'],
  [S('engine', [920,40,1450,660], [1150,700], 'back'), S('thermo', [90,550,170,690], [330,900], 'left'),
   S('ladderEngine', [690,0,880,500], [780,570], 'back', ('power', 'hatchPower', 0, -1)),
   S('engineWest', [260,400,470,900], [450,880], 'left', ('common', 'commonEast', -1, 0)),
   S('engineSouth', [760,940,1240,1000], [1000,975], 'front', ('fuel', 'fuelNorth', 0, 1))])

room('water', 'R09', 'Water Room', True, False,
  [[480,430],[1520,430],[1630,520],[1860,860],[1880,930],[1220,930],[1220,995],[780,995],[780,930],[100,930],[100,840],[300,600]],
  [[[100,500],[560,500],[560,830],[100,830]], [[540,430],[790,430],[790,560],[540,560]]],
  [1000, 800, 'back'],
  [S('tank', [560,80,790,560], [840,610], 'left'), S('purifier', [100,150,560,830], [640,800], 'left'),
   S('drain', [530,640,710,840], [760,880], 'left'),
   S('waterNorth', [830,80,1150,420], [990,450], 'back', ('greenhouse', 'greenSouth', 0, -1)),
   S('waterEast', [1620,230,1880,860], [1720,850], 'right', ('galley', 'galleyWest', 1, 0)),
   S('waterSouth', [780,940,1220,1000], [1000,975], 'front', ('sick', 'sickNorth', 0, 1))])

room('galley', 'R10', 'Galley', True, False,
  [[470,420],[1530,420],[1640,520],[1840,860],[1850,920],[1300,920],[1300,995],[700,995],[700,920],[150,920],[160,860],[360,520]],
  [[[400,360],[800,360],[800,540],[520,560],[400,560]], [[1270,360],[1440,360],[1440,440],[1270,440]], [[1040,540],[1520,540],[1520,790],[1040,790]]],
  [1000, 850, 'back'],
  [S('stove', [400,330,560,560], [600,610], 'left'), S('sink', [540,300,800,470], [860,500], 'left'),
   S('fridge', [1270,140,1440,440], [1230,480], 'right'), S('table', [1040,500,1520,790], [990,820], 'right'),
   S('galleyNorth', [850,80,1150,410], [990,440], 'back', ('living', 'livingSouth', 0, -1)),
   S('galleyWest', [100,230,370,860], [290,850], 'left', ('water', 'waterEast', -1, 0)),
   S('galleyEast', [1620,230,1880,860], [1720,850], 'right', ('entry', 'toGreenW', 1, 0)),
   S('galleySouth', [700,930,1300,1000], [1000,975], 'front', ('food', 'foodNorth', 0, 1))])

room('fuel', 'R12', 'Fuel Store', True, False,
  [[460,440],[1300,440],[1300,640],[1480,900],[1480,995],[500,995],[500,950],[120,900],[130,760],[350,560]],
  [[[420,400],[700,400],[700,570],[420,570]]],
  [900, 850, 'back'],
  [S('pump', [420,300,600,570], [700,620], 'left'), S('tankF', [590,180,700,500], [760,560], 'left'),
   S('barrels', [1300,330,1700,840], [1240,700], 'right'), S('pipe', [1680,0,1800,900], [1400,880], 'right'),
   S('fuelWest', [100,230,370,820], [280,800], 'left', ('entry', 'toFuel', -1, 0)),
   S('fuelNorth', [830,80,1150,420], [990,450], 'back', ('engine', 'engineSouth', 0, -1)),
   S('fuelSouth', [500,950,1480,1000], [1000,975], 'front', ('hangar', 'toFuelN', 0, 1))])

room('sick', 'R13', 'Sick Bay', True, False,
  [[440,430],[1560,430],[1650,520],[1860,880],[1880,995],[100,995],[100,880],[260,700]],
  [[[190,480],[790,480],[790,760],[600,760],[600,810],[200,830]]],
  [1100, 800, 'back'],
  [S('cupboard', [540,90,850,370], [700,470], 'back'), S('chart', [1180,110,1260,400], [1220,470], 'back'),
   S('sink', [1250,250,1380,360], [1320,470], 'back'), S('bed', [200,450,790,760], [840,700], 'left'),
   S('nook', [110,250,350,480], [300,880], 'left'),
   S('sickNorth', [880,120,1100,430], [990,460], 'back', ('water', 'waterSouth', 0, -1)),
   S('sickEast', [1620,240,1880,880], [1720,870], 'right', ('food', 'foodWest', 1, 0))])

room('food', 'R14', 'Food Storage', True, True,
  [[470,420],[1530,420],[1640,520],[1860,840],[1900,995],[100,995],[140,860],[360,520]],
  [[[400,300],[560,300],[560,560],[400,560]], [[560,420],[760,420],[760,520],[560,520]], [[1450,300],[1600,300],[1600,560],[1450,560]], [[1270,420],[1480,420],[1480,600],[1270,600]]],
  [1000, 800, 'back'],
  [S('crate1', [560,340,760,520], [700,580], 'back'), S('crate2', [1270,380,1480,600], [1220,660], 'right'),
   S('shelves', [580,180,780,420], [870,470], 'left'), S('shelves2', [1230,180,1400,420], [1160,470], 'right'),
   S('thermo', [40,570,110,770], [260,880], 'left'),
   S('foodWest', [100,220,380,860], [290,850], 'left', ('sick', 'sickEast', -1, 0)),
   S('foodNorth', [830,80,1150,420], [990,450], 'back', ('galley', 'galleySouth', 0, -1)),
   S('foodCargo', [1600,220,1880,840], [1720,830], 'right', ('docking', 'cargo', 1, 0), sealed=True)])

# the rooms already on the page, and their ways (stand points only; the script rewrites their exits so every pair matches)
OLD = {
  'docking': {'stationdoor': ([1020,470], ('entry', 'toDockS', 0, -1)), 'toHangar': ([1730,760], ('hangar', 'toDockW', 1, 0)),
              'cargo': ([380,700], ('food', 'foodCargo', -1, 0))},
  'entry':   {'toDockS': ([1000,975], ('docking', 'stationdoor', 0, 1)), 'toGreenW': ([290,760], ('galley', 'galleyEast', -1, 0)),
              'toFuel': ([1700,760], ('fuel', 'fuelWest', 1, 0)), 'toCommon': ([1000,470], ('common', 'commonSouth', 0, -1))},
  'hangar':  {'toDockW': ([290,770], ('docking', 'toHangar', -1, 0)), 'toFuelN': ([760,470], ('fuel', 'fuelSouth', 0, -1))},
}
SEALED_OLD = {('docking', 'cargo')}

# where to walk to after arriving, where the plain step in would end on furniture or a hatch (found by the reach check)
WALKIN = {('docking', 'cargo'): [320, 860], ('listen', 'listenWestDoor'): [560, 680], ('listen', 'hatchDown'): [960, 880],
          ('power', 'powerWest'): [560, 780]}

def standOf(rid, sid):
    if rid in R: return next(s for s in R[rid]['spots'] if s['id'] == sid)['stand']
    return OLD[rid][sid][0]

def walkIn(stand, dx, dy):     # dx, dy: the way you travel. A step into the new room, away from the way you came in.
    x, y = stand
    if dx > 0: return [x + 220, y]          # going east: you come in by the room's west way
    if dx < 0: return [x - 220, y]
    if dy > 0: return [x, y + 130]          # going south: you come in by a door in the back wall, or down a ladder
    return [x, min(y - 110, 880)]           # going north: you come in from the front

def exitJS(to, back, dx, dy):
    st = standOf(to, back); wi = WALKIN.get((to, back)) or walkIn(st, dx, dy)
    # dx, dy: the way the new room slides in. Arriving at the partner's stand point, then a step in, away from that way.
    return "exit: { to: '%s', dx: %d, dy: %d, enter: [%d,%d], walkIn: [%d,%d] }" % ((to, dx, dy) + tuple(st) + tuple(wi))

out = []
for rid, r in R.items():
    code = r['code'].lower()
    lines = ["    %s: {   // Stardust %s, %s (Marc's pictures; measured 30 November)" % (rid, r['code'], r['name']),
             "      name: '%s', dark: '%s_dark', lit: %s, %sbig: 2360," % (r['name'], code, ("'%s_lit'" % code) if r['lit'] else 'null', ("open: '%s_open', " % code) if r['opn'] else ''),
             "      lamps: %s," % json.dumps(LAMPS[r['code']]).replace(' ', ''),
             "      depth: %s," % DEPTH, "      %s," % DIM,
             "      floor: %s," % json.dumps(r['floor']).replace(' ', ''),
             "      blocks: [%s]," % ', '.join(json.dumps(b).replace(' ', '') for b in r['blocks']),
             "      start: { x: %d, y: %d, face: '%s' }," % tuple(r['start']), "      spots: ["]
    sp = []
    for s in r['spots']:
        t = "        { id: '%s', box: %s, stand: %s, face: '%s'" % (s['id'], json.dumps(s['box']).replace(' ', ''), json.dumps(s['stand']).replace(' ', ''), s['face'])
        if s['to']: t += ", " + ("sealed: true, " if s['sealed'] else '') + exitJS(*s['to'])
        sp.append(t + " }")
    lines.append(',\n'.join(sp)); lines.append("      ]"); lines.append("    },")
    out.append('\n'.join(lines))
block = "/* STARDUST ROOMS: start */\n" + '\n'.join(out) + "\n    /* STARDUST ROOMS: end */"

p = 'docs/rooms/index.html'; t = open(p).read()
if '/* STARDUST ROOMS: start */' in t:
    t = re.sub(r'/\* STARDUST ROOMS: start \*/.*?/\* STARDUST ROOMS: end \*/', lambda m: block, t, flags=re.S)
else:
    i = t.index('    greenhouse: {'); j = t.index('\n    },', i) + len('\n    },')
    t = t[:i] + '    ' + block + t[j:]          # the new Greenhouse (R05) replaces the old test Greenhouse
# rewrite the old rooms' ways so every pair matches
for rid, ways in OLD.items():
    for sid, (stand, to) in ways.items():
        m = re.search(r"\{ id: '%s', box: (\[[^\]]*\]), stand: \[[^\]]*\], face: '(\w+)'[^\n]*" % sid, t)
        new = "{ id: '%s', box: %s, stand: %s, face: '%s', %s%s%s }" % (sid, m.group(1), json.dumps(stand).replace(' ', ''), m.group(2),
              "door: 'station', " if sid == 'stationdoor' else '', "sealed: true, " if (rid, sid) in SEALED_OLD else '', exitJS(*to))
        tail = m.group(0)
        comma = ',' if tail.rstrip().endswith(',') or re.search(r"\}\s*,\s*(//.*)?$", tail) else ''
        t = t.replace(m.group(0), new + comma, 1)
open(p, 'w').write(t)
print('rooms written:', ', '.join(R), '| ways rewritten in', ', '.join(OLD))
