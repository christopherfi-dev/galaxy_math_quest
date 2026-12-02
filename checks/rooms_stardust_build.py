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

# Room ids and spot ids are the Stardust builder's (its message of 30 November), so its game code and this page share them.
# A spot listed earlier wins a tap where boxes overlap: small things before the bigger thing they sit on.
room('observatory', 'R01', 'Observatory', True, True,
  [[420,560],[1580,560],[1760,700],[1880,860],[1900,990],[100,990],[130,860],[250,700]],
  [[[690,550],[1310,550],[1325,740],[1245,845],[1000,880],[755,845],[675,740]], [[670,720],[890,720],[890,940],[670,940]],   # the telescope's platform, to the wall
   [[1245,550],[1525,550],[1525,695],[1245,695]], [[330,870],[570,870],[570,990],[330,990]]],   # the nest of blankets, to the wall
  [1000, 940, 'back'],
  [S('diary', [1530,630,1610,700], [1580,740], 'back'), S('peas', [1240,560,1300,615], [1340,760], 'back'),
   S('chief', [1300,500,1530,690], [1420,730], 'back'),
   S('telescope', [790,220,1170,700], [1120,910], 'back'), S('starscreen', [180,400,370,600], [300,750], 'left'),
   S('dome', [0,0,2000,280], [1000,940], 'back'),
   S('toListening', [1640,380,1830,790], [1690,800], 'right', ('listening', 'toObservatory', 1, 0), sealed=True),
   S('vent', [320,850,580,990], [620,930], 'left', ('greenhouse', 'vent', 0, 1))])

room('listening', 'R02', 'Listening Room', True, True,
  [[480,470],[1520,470],[1640,560],[1860,880],[1880,990],[120,990],[140,940],[360,560]],
  [[[810,460],[1165,460],[1165,605],[1062,618],[938,618],[810,590]], [[520,760],[880,760],[880,920],[520,920]]],   # the radio desk and its chair; the hatch
  [1300, 800, 'front'],
  [S('underDesk', [930,490,1080,560], [980,760], 'back'), S('radio', [880,400,1110,560], [1000,760], 'back'),
   S('desk', [820,520,1150,720], [1180,760], 'left'), S('dish', [820,30,1180,400], [1000,760], 'back'),
   S('printout', [500,160,700,300], [600,560], 'back'), S('pipes', [0,40,380,230], [480,600], 'left'),
   S('toObservatory', [100,330,410,990], [370,800], 'left', ('observatory', 'toListening', -1, 0), sealed=True),
   S('toControl', [1600,250,1880,880], [1740,860], 'right', ('control', 'toListening', 1, 0)),
   S('hatch', [520,750,880,920], [700,950], 'back', ('living', 'hatch', 0, 1))])

room('control', 'R03', 'Control Room', True, False,
  [[480,440],[1500,440],[1620,520],[1850,820],[1880,920],[1300,920],[1300,995],[700,995],[700,920],[110,920],[150,820],[380,520]],
  [[[860,430],[1365,430],[1365,785],[1150,855],[1040,855],[960,785],[860,685]], [[530,400],[690,400],[690,470],[530,470]]],   # the console and the column, to the wall
  [1000, 900, 'back'],
  [S('adaNote', [760,230,850,310], [700,520], 'back'), S('mcScreen', [500,80,860,320], [640,520], 'back'),
   S('computer', [860,0,1080,530], [800,620], 'right'), S('drawer', [960,560,1360,780], [1000,880], 'back'),
   S('wallChart', [1310,180,1500,320], [1430,520], 'back'), S('thermo', [1874,590,1926,737], [1760,820], 'right'),
   S('toListening', [110,230,400,900], [290,820], 'left', ('listening', 'toControl', -1, 0)),
   S('toPower', [1600,230,1900,840], [1730,800], 'right', ('power', 'toControl', 1, 0)),
   S('toCommon', [700,930,1300,1000], [1000,975], 'front', ('common', 'toControl', 0, 1))])

room('power', 'R04', 'Power Room', True, False,
  [[450,460],[1500,460],[1640,560],[1880,940],[1880,995],[780,995],[780,860],[370,860],[370,995],[120,995],[140,940],[340,560]],
  [[[1320,560],[1540,560],[1540,690],[1320,690]], [[1600,560],[1880,560],[1880,760],[1600,760]]],
  [1000, 800, 'back'],
  [S('lever', [1290,240,1400,380], [1300,520], 'back'), S('plan', [1400,150,1460,420], [1450,520], 'back'),
   S('board', [580,100,1290,450], [900,520], 'back'), S('spareBox', [1150,700,1290,800], [1100,840], 'right'),
   S('cable', [1660,780,1900,990], [1620,900], 'right'), S('generator', [1320,430,1560,690], [1280,740], 'right'),
   S('coils', [1600,380,1900,760], [1560,820], 'right'),
   S('toControl', [110,230,350,960], [290,880], 'left', ('control', 'toPower', -1, 0)),
   S('ladder', [370,860,780,1000], [580,835], 'front', ('engine', 'ladder', 0, 1))])

room('greenhouse', 'R05', 'Greenhouse', True, False,
  [[460,440],[1550,440],[1650,520],[1850,830],[1880,920],[1330,920],[1330,995],[660,995],[660,920],[110,920],[150,830],[300,520]],
  [[[400,400],[700,400],[700,500],[400,500]], [[830,380],[1170,380],[1170,480],[830,480]], [[1290,380],[1590,380],[1590,500],[1440,500],[1290,450]],
   [[190,530],[470,530],[460,580],[300,790],[180,790]]],
  [1000, 800, 'back'],
  [S('bed1', [400,340,700,500], [560,540], 'back'), S('bed2', [830,340,1170,480], [1000,520], 'back'),
   S('bed3', [1290,340,1590,500], [1400,560], 'back'), S('emptyBed', [180,500,470,800], [500,740], 'left'),
   S('can', [1430,600,1530,680], [1400,720], 'right'), S('growTimer', [452,300,500,372], [520,600], 'back'), S('growLight', [500,236,790,336], [620,560], 'back'), S('thermo', [219,418,277,558], [520,600], 'left'),
   S('vent', [640,20,800,130], [720,520], 'back', ('observatory', 'vent', 0, -1)),      # before the window: its box lies inside the window's
   S('window', [440,0,1500,240], [1000,700], 'back'),
   S('toLiving', [1600,230,1860,830], [1720,820], 'right', ('living', 'toGreenhouse', 1, 0)),
   S('toWater', [660,930,1330,1000], [1000,975], 'front', ('water', 'toGreenhouse', 0, 1))])

room('living', 'R06', 'Living Quarters', True, False,
  [[430,460],[1560,460],[1650,560],[1800,880],[1300,890],[1300,995],[700,995],[700,890],[200,880],[350,560]],
  [[[400,450],[620,450],[620,560],[400,560]], [[1330,450],[1590,450],[1590,560],[1330,560]]],
  [1000, 800, 'back'],
  [S('chiefLocker', [835,200,915,450], [870,510], 'back'), S('lockers', [680,180,990,450], [800,510], 'back'),
   S('underBunk', [400,500,620,560], [650,610], 'left'), S('ravisBunk', [390,220,620,400], [650,580], 'left'),
   S('bunks', [390,400,620,560], [650,620], 'left'), S('neatBunk', [1330,220,1590,560], [1300,610], 'right'),
   S('switch', [60,610,160,720], [290,860], 'left'), S('thermo', [1166,181,1202,310], [1200,510], 'back'),
   S('hatch', [1000,60,1110,440], [1060,490], 'back', ('listening', 'hatch', 0, -1)),
   S('ceiling', [200,0,1800,140], [1000,800], 'back'),
   S('toGreenhouse', [100,230,370,880], [290,860], 'left', ('greenhouse', 'toLiving', -1, 0)),
   S('toCommon', [1620,230,1880,880], [1720,860], 'right', ('common', 'toLiving', 1, 0)),
   S('toGalley', [700,930,1300,1000], [1000,975], 'front', ('galley', 'toLiving', 0, 1))])

room('common', 'R07', 'Common Room', True, False,
  [[470,420],[1530,420],[1640,520],[1830,820],[1600,830],[1600,995],[400,995],[400,830],[150,820],[350,520]],
  [[[500,380],[780,380],[780,490],[500,490]], [[395,595],[825,595],[825,745],[768,745],[768,835],[425,835],[395,745]], [[1230,380],[1450,380],[1450,540],[1230,540]]],
  [1000, 800, 'back'],
  [S('bigScreen', [550,170,780,310], [700,520], 'back'),
   S('seat1', [500,330,595,490], [560,530], 'back'), S('seat2', [595,330,690,490], [650,530], 'back'), S('seat3', [690,330,790,490], [740,530], 'back'),
   S('cardTable', [400,540,820,780], [870,700], 'left'), S('bikeChart', [1384,186,1500,292], [1470,560], 'back'),
   S('bike', [1230,270,1460,540], [1340,580], 'back'),
   S('toControl', [840,80,1160,410], [1000,440], 'back', ('control', 'toCommon', 0, -1)),
   S('toLiving', [100,230,400,830], [300,810], 'left', ('living', 'toCommon', -1, 0)),
   S('glass', [1620,230,1860,830], [1700,810], 'right', ('engine', 'glass', 1, 0)),
   S('toEntry', [400,930,1600,1000], [1000,975], 'front', ('entry', 'toCommon', 0, 1))])

room('engine', 'R08', 'Engine Room', True, False,
  [[600,540],[1400,540],[1560,620],[1720,900],[1760,995],[240,995],[260,900],[420,640]],
  [[[900,480],[1450,480],[1450,660],[900,660]], [[1560,620],[1900,600],[1900,1000],[1720,1000]]],
  [1000, 850, 'back'],
  [S('speakingPipe', [870,300,960,640], [820,680], 'right'), S('engine', [920,40,1450,660], [1150,700], 'back'),
   S('tallyWall', [500,240,660,430], [580,650], 'back'), S('thermo', [100,550,165,722], [330,900], 'left'),
   S('ladder', [690,0,880,500], [780,570], 'back', ('power', 'ladder', 0, -1)),
   S('glass', [260,400,470,900], [450,880], 'left', ('common', 'glass', -1, 0)),
   S('toFuel', [760,940,1240,1000], [1000,975], 'front', ('fuel', 'toEngine', 0, 1))])

room('water', 'R09', 'Water Room', True, False,
  [[480,430],[1520,430],[1630,520],[1860,860],[1880,930],[1220,930],[1220,995],[780,995],[780,930],[100,930],[100,840],[300,600]],
  [[[100,500],[560,500],[560,830],[100,830]], [[540,430],[790,430],[790,560],[540,560]]],
  [1000, 800, 'back'],
  [S('tap', [720,380,800,450], [840,610], 'left'), S('tank', [560,80,790,560], [840,640], 'left'),
   S('cleaner', [100,150,560,830], [640,800], 'left'), S('drain', [530,640,710,840], [760,880], 'left'),
   S('toGreenhouse', [830,80,1150,420], [990,450], 'back', ('greenhouse', 'toWater', 0, -1)),
   S('toGalley', [1620,230,1880,860], [1720,850], 'right', ('galley', 'toWater', 1, 0)),
   S('service', [780,940,1220,1000], [1000,975], 'front', ('sickbay', 'service', 0, 1))])

room('galley', 'R10', 'Galley', True, False,
  [[470,420],[1530,420],[1640,520],[1840,860],[1850,920],[1300,920],[1300,995],[700,995],[700,920],[150,920],[160,860],[360,520]],
  [[[400,360],[800,360],[800,540],[520,560],[400,560]], [[1270,360],[1440,360],[1440,440],[1270,440]], [[1035,540],[1555,540],[1560,795],[1465,820],[1395,882],[1265,882],[1165,820],[1035,800]]],   # the table and its four chairs
  [1000, 850, 'back'],
  [S('cup', [1320,560,1410,630], [1610,700], 'left'), S('table', [1040,500,1520,790], [990,820], 'right'),
   S('tinShelf', [500,130,630,280], [860,500], 'left'), S('foodChart', [632,178,796,292], [860,520], 'back'), S('drinksChart', [1270,95,1430,175], [1230,480], 'right'),
   S('fridge', [1270,140,1440,440], [1230,480], 'right'), S('wallPanel', [1450,330,1560,420], [1500,470], 'back'),
   S('stove', [400,330,560,560], [600,610], 'left'), S('sink', [540,300,800,470], [860,540], 'left'),
   S('toLiving', [850,80,1150,410], [990,440], 'back', ('living', 'toGalley', 0, -1)),
   S('toWater', [100,230,370,860], [290,850], 'left', ('water', 'toGalley', -1, 0)),
   S('toEntry', [1620,230,1880,860], [1720,850], 'right', ('entry', 'toGalley', 1, 0)),
   S('toFood', [700,930,1300,1000], [1000,975], 'front', ('food', 'toGalley', 0, 1))])

room('fuel', 'R12', 'Fuel Store', True, False,
  [[460,440],[1300,440],[1300,640],[1480,900],[1480,995],[500,995],[500,950],[120,900],[130,760],[350,560]],
  [[[420,400],[700,400],[700,570],[420,570]]],
  [900, 850, 'back'],
  [S('drumGap', [1460,690,1620,830], [1420,880], 'right'), S('drums', [1300,330,1700,840], [1240,700], 'right'),
   S('pump', [420,300,600,570], [700,620], 'left'), S('testTank', [590,180,700,500], [760,560], 'left'),
   S('pipe', [1700,0,1800,900], [1400,920], 'right'),
   S('toEntry', [100,230,370,820], [280,800], 'left', ('entry', 'toFuel', -1, 0)),
   S('toEngine', [830,80,1150,420], [990,450], 'back', ('engine', 'toFuel', 0, -1)),
   S('toHangar', [500,950,1480,1000], [1000,975], 'front', ('hangar', 'toFuel', 0, 1))])

room('sickbay', 'R13', 'Sick Bay', True, False,
  [[440,430],[1560,430],[1650,520],[1860,880],[1880,995],[100,995],[100,880],[260,700]],
  [[[180,425],[795,425],[795,810],[610,810],[610,868],[195,868]]],   # the bed, its tray table and its step, to the wall
  [1100, 800, 'back'],
  [S('underBed', [300,640,700,760], [840,730], 'left'), S('bed', [200,450,790,760], [840,690], 'left'),
   S('medShelf', [615,120,785,320], [830,470], 'back'), S('cupboard', [540,90,850,370], [830,470], 'back'), S('heightChart', [1180,110,1260,400], [1220,470], 'back'),
   S('sink', [1250,250,1380,360], [1320,470], 'back'), S('nook', [110,250,350,480], [300,900], 'left'),
   S('service', [880,120,1100,430], [990,460], 'back', ('water', 'service', 0, -1)),
   S('toFood', [1620,240,1880,880], [1720,870], 'right', ('food', 'toSickbay', 1, 0))])

room('food', 'R14', 'Food Storage', True, True,
  [[470,420],[1530,420],[1640,520],[1860,840],[1900,995],[100,995],[140,860],[360,520]],
  [[[400,300],[560,300],[560,560],[400,560]], [[560,420],[760,420],[760,520],[560,520]], [[1450,300],[1600,300],[1600,560],[1450,560]], [[1270,420],[1480,420],[1480,600],[1270,600]], [[395,645],[555,645],[555,695],[395,695]]],
  [1000, 800, 'back'],
  [S('behindCrates', [1480,420,1560,560], [1520,630], 'back'), S('crate1', [560,340,760,520], [700,580], 'back'),
   S('crate2', [1270,380,1480,600], [1220,660], 'right'), S('clipboard', [1170,270,1225,350], [1180,470], 'back'),
   S('sortShelf', [1230,180,1430,440], [1180,480], 'right'), S('stores', [390,570,560,695], [630,730], 'left'),
   S('shelf', [580,180,780,420], [870,470], 'left'), S('heaterDial', [112,591,165,690], [260,880], 'left'), S('thermo', [47,575,120,767], [260,880], 'left'),
   S('toSickbay', [100,220,380,860], [290,850], 'left', ('sickbay', 'toFood', -1, 0)),
   S('toGalley', [830,80,1150,420], [990,450], 'back', ('galley', 'toFood', 0, -1)),
   S('cargo', [1600,220,1880,840], [1720,830], 'right', ('docking', 'cargo', 1, 0), sealed=True)])

# B and C layers [Proposal; the contents are the story's]: chalk tally marks on the Engine Room wall (seen only lit), glow stars on
# the Living Quarters ceiling (seen only dark; they shine through the A1 darkness)
EXTRA = {
  'galley': "alt: { flag: 'cupTaken', dark: 'r10_dark_nomug', lit: 'r10_lit_nomug' },   // once the mug on the table is taken: the table without it (checks/rooms_take_out.py)",
  'engine': "onlyLit: 'tally', tally: { x: 520, y: 275, s: 1.15, groups: 6 },   // B: chalk tally marks (a placeholder count: the story's)",
  # dark patches [the builder's ask]: soft darkness the lights never reach (the three dark gaps). id = the spot it hides; a = how dark;
  # z = its depth (things standing further forward than z are drawn over it); near = it fades as the cadet comes within that distance
  # (to 0.15 at 0.6 of it: the story's "walk close to see in"). The game can still hide one (a torch): [data-patch=id].
  'listening': "darkPatches: [{ id: 'underDesk', poly: [[935,495],[1078,495],[1078,560],[935,560]], a: 0.72, z: 560, near: 320 }],   // under the radio desk",
  'fuel': "darkPatches: [{ id: 'drumGap', poly: [[1478,712],[1606,698],[1618,792],[1488,806]], a: 0.62, z: 800, near: 300 }],   // the gap behind the drum rack's railing",
  'sickbay': "darkPatches: [{ id: 'underBed', poly: [[322,712],[700,702],[702,782],[560,792],[330,792]], a: 0.7, z: 792, near: 300 }],   // under the bed",
  # the glow stars (C, the birthday hunt, link 2): the crew's four names in glow letters, and an arrow of stars from RAVI to his bunk
  # (the left upper bunk, ravisBunk), so the clue reads in the dark [Source: Scope 5a: "the crew's four names, written in stars ... the stars make an arrow to Ravi's bunk"]
  'living': "onlyDark: 'stars', stars: [[800,55,13],[742,63,11],[684,74,13],[628,89,11],[576,110,13],[500,178,16],[506,136,12],[513,95,10],[539,163,12],[578,147,10],[1180,95,8],[1560,105,9]],\n      starWords: [['RAVI',800,40,34],['ADA',1260,52,34],['TEO',1430,52,34],['NOK',1610,52,34]],\n      glowHoles: [[630,110,270],[1430,55,280]],   // C: glow stars on the ceiling, seen only in the dark (charged by the main lights first)",
}
# blank faces the game writes on (J4: the thermometer's sign, the safe range), as 4 corners: top-left, top-right, bottom-right,
# bottom-left (as BOOK_PAGES), measured on the lit pictures. Food Storage has no sign by its thermometer: a small control box with a
# tiny screen and knobs (the spot heaterDial); its screen is too small to read, so the range goes in the close-up there.
# fronts [painted rooms thread, 1 December, Marc's class: "we are walking on things ... like this table"]: the object's outline in the
# picture, drawn again over the cadet when the cadet's feet are behind its base line (further back than the furniture's back edge).
FRONTS = {
  'galley': "[{ base: 545, poly: [[1055,575],[1145,573],[1223,505],[1303,505],[1305,570],[1410,570],[1507,572],[1540,618],[1518,778],[1455,808],[1378,866],[1285,866],[1175,810],[1068,780]] }]",   # the table and chairs
  'common': "[{ base: 598, poly: [[412,628],[470,612],[520,580],[601,562],[690,580],[742,612],[790,622],[810,640],[808,712],[757,735],[756,822],[668,822],[662,778],[542,778],[528,822],[440,822],[414,722]] }]",   # the card table and stools
}
# furniture footprints (where each stands on the floor), for the check that the cadet's feet never stand inside one
FURNITURE = {
  'observatory': [[730,630,1260,790], [1260,600,1510,685]], 'listening': [[830,475,1150,590]], 'control': [[900,560,1350,690], [960,690,1350,770], [540,405,685,465]],
  'power': [[1330,570,1530,680], [1610,570,1870,750]], 'greenhouse': [[410,410,690,490], [840,390,1160,470], [1300,390,1580,445], [1440,445,1580,495], [200,540,440,600], [200,600,370,690], [200,690,300,780]],
  'living': [[405,460,615,555], [1335,460,1585,555]], 'common': [[505,390,775,485], [410,610,810,730], [440,730,530,825], [670,730,760,825], [1240,390,1440,530]],
  'engine': [[910,490,1440,650], [1730,700,1880,960]], 'water': [[110,510,550,820], [550,440,780,550]],
  'galley': [[410,370,790,540], [1280,370,1430,435], [1060,560,1530,785], [1285,790,1385,865]], 'fuel': [[430,410,690,560]],
  'sickbay': [[205,480,780,800], [220,800,370,860], [460,775,600,860]], 'food': [[410,310,550,550], [570,430,750,515], [1280,430,1470,590], [1460,310,1590,550], [400,650,550,690]],
}
# drawn pieces (checks/rooms_draw_props.py) [Proposal]: laid on the picture at their box; the game shows each as the story needs
PROPS = {
  'common':     {'bikeChart': "{ img: 'bike_chart', box: [1384,186,1500,292] }"},
  'greenhouse': {'growLight': "{ img: 'grow_light_off', imgOn: 'grow_light_on', glow: { img: 'grow_light_glow', box: [470,300,800,520] }, box: [500,236,790,336] }",
                 'growTimer': "{ img: 'grow_timer', box: [452,300,500,372] }"},
  'sickbay':    {'heightMarks': "{ img: 'height_marks', box: [1192,150,1262,260] }"},
}
# taking small painted things (checks/rooms_take_patches.py): when the game sets the flag, the patch (the room without the thing) is
# laid on the picture; the cut-out is for the Bag. [Proposal; the builder's 123, Marc: "you want to take everything"]
COVERS = {
  'sickbay': {'tray': ('trayTaken', [274,673,349,729]), 'pills': ('vitaminsTaken', [221,649,299,721], 'vitamins')},   # bottles: empty vitamin containers (Marc, 2 December)
  'living':  {'slippersLeft': ('slippersLeftTaken', [618,483,697,541], 'slippers_left'), 'slippersRight': ('slippersRightTaken', [1294,481,1371,541], 'slippers_right')},
  'common':  {'mug': ('commonMugTaken', [780,386,826,432], 'common_mug'), 'plant': ('plantTaken', [807,353,855,420])},
  'galley':  {'counterTin': ('counterTinTaken', [517,291,567,352], 'counter_tin')},
}
CUTBOX = {'vitamins': [228,656,292,714], 'tray': [281,681,342,721], 'slippers_left': [625,491,690,533], 'slippers_right': [1301,489,1364,533], 'common_mug': [786,393,819,425], 'plant': [814,360,848,414], 'counter_tin': [524,297,560,345]}
FACES = {
  'fuel':       {'pumpPanel': [[477,369],[561,349],[562,398],[479,418]]},   # J12: the pump's dial panel (its three small dials have painted needles: cover them, see MARKS)
  'food':       {'sortShelf': [[1234,204],[1426,204],[1426,372],[1234,372]], 'crate1Front': [[628,494],[748,463],[748,512],[628,546]], 'crate2Front': [[1278,494],[1404,528],[1404,588],[1278,551]]},   # J9: the two crates' front panels too   # J7: the back-right shelves' upper two shelves (the open crate hides the lowest)
  'common':     {'bikeChartLeft': [[1398,214],[1438,214],[1438,276],[1398,276]], 'bikeChartRight': [[1446,214],[1486,214],[1486,276],[1446,276]]},   # J3: the two chart panels on the sheet
  'galley':     {'foodChart': [[643,190],[787,190],[787,280],[643,280]], 'drinksChart': [[1276,104],[1424,104],[1424,168],[1276,168]]},   # J8: inside the empty frame; the bare wall above the fridge
  'living':     {'thermoSign': [[1225,219],[1300,218],[1300,267],[1225,268]]},
  'engine':     {'thermoSign': [[166,547],[253,502],[267,593],[182,654]]},
  'greenhouse': {'thermoSign': [[279,410],[347,354],[351,405],[285,466]], 'growTimer': [[463,313],[489,313],[489,331],[463,331]]},   # growTimer: J10, the timer's screen
  'control':    {'thermoSign': [[1935,646],[1973,680],[1960,760],[1923,726]]},
}
# small round marks, [x, y, r]: the pump's three painted dials, each with a painted needle the game covers
MARKS = {'fuel': {'pumpDials': [[492,385,11],[519,377,11],[546,369,11]]}}
# where the cut-outs stand [Proposal]: img (docs/rooms/img), x and y of the base, h in the cadet's units (the cadet is 300 = 130 cm)
PLACES = {
  'observatory': {'chief': ('c4_sit', 1390, 690, 270), 'peas': ('c3_peas', 1270, 610, 58), 'diary': ('c3b_notebook', 1570, 695, 40)},
  'control':     {'adaNote': ('c6_sticky', 805, 300, 40)},
  'power':       {'spareBox': ('c3_spare_parts', 1220, 790, 70)},
  'greenhouse':  {'bed1': ('c5_dry_a', 550, 450, 130), 'bed2': ('c5_dry_corn', 1000, 440, 170), 'bed3': ('c5_dry_b', 1440, 450, 130),
                  'emptyBed': ('c5_sprout', 330, 650, 40), 'can': ('c3_watering_can', 1480, 670, 75)},
  'living':      {'chiefLocker': ('c3_padlock', 875, 330, 28), 'underBunk': ('tin', 520, 555, 45), 'ravisBunk': ('c8_map_left', 505, 335, 70)},   # half the star map, from under Ravi's mattress
  'galley':      {'cup': ('c3_mug', 1365, 600, 32), 'tinShelf': ('c3b_cocoa', 560, 210, 40), 'wallPanel': ('c8_map_right', 1505, 445, 85)},   # the other half, behind the loose panel
  'fuel':        {'drumGap': ('robot', 1540, 805, 150)},
  'sickbay':     {'cupboard': ('c3b_firstaid', 700, 300, 60), 'underBed': ('c3b_notebook', 505, 765, 40)},   # Ravi's notebook in the dark under the bed; the stick is in Nok's locker (the story)
  'food':        {'clipboard': ('c3_clipboard', 1197, 350, 55), 'behindCrates': ('c3_seed_packet', 1520, 545, 48), 'stores': (None, 475, 690, 70, 165)},   # J7: the heap of sealed packs (no cut-out: the game draws it, 165 wide)
  'entry':       {'leftFrame': ('c7_crew_photo', 425, 395, 70)},
}

WORDS = {
  'diary': "A small notebook by the blankets.", 'peas': "A bag of dried peas.", 'chief': "A nest of blankets and pillows. Someone has been sleeping here.",
  'telescope': "A big brass telescope on a round platform, pointing up at the dome.", 'starscreen': "A screen on the wall. It is dark.",
  'dome': "The glass dome. Stars, everywhere.", 'vent': "A round vent. It is just big enough for a child to crawl through.",
  'underDesk': "Under the desk, it is dark.", 'radio': "The radio.", 'desk': "The radio desk, with a chair.",
  'dish': "A huge round dish behind glass. It listens to the stars.", 'printout': "A board with an old printout pinned to it.",
  'pipes': "Pipes run along the wall.", 'adaNote': "A note stuck to the screen.", 'mcScreen': "A big screen for talking to Mission Control.",
  'computer': "The Central Computer.", 'drawer': "The control desk. It has a drawer.", 'wallChart': "A chart pinned to the wall.",
  'thermo': "A thermometer on the wall, and a small sign beside it.", 'lever': "A big lever on the power board.",
  'plan': "Something is tucked behind the edge of the board.", 'board': "The big power board, full of switches.",
  'spareBox': "A spot on the floor by the machine.", 'cable': "A cable lies across the floor.", 'generator': "A heavy machine with a crank.",
  'coils': "Copper coils.", 'bed1': "A plant bed.", 'bed2': "A plant bed.", 'bed3': "A plant bed.", 'emptyBed': "A long, empty plant bed.",
  'can': "A spot by the plant bed.", 'window': "Cracked glass. Stars outside.", 'chiefLocker': "A locker with a padlock.",
  'lockers': "Four lockers.", 'underBunk': "Under the bottom bunk. One panel looks loose.", 'ravisBunk': "The top bunk.",
  'bunks': "Bunk beds.", 'neatBunk': "A very neat bunk.", 'switch': "A light switch on the wall.", 'ceiling': "The ceiling.",
  'bigScreen': "A screen on the wall. A film is paused.", 'seat1': "A seat on the sofa.", 'seat2': "The middle seat of the sofa.",
  'seat3': "A seat on the sofa.", 'cardTable': "A round table with playing cards spread on it.", 'bikeChart': "The wall by the bike.",
  'bike': "An exercise bike.", 'speakingPipe': "A pipe with a round mouth, like a speaking tube.", 'engine': "The engine. A huge wheel in a ring of pipes.",
  'tallyWall': "The wall.", 'tap': "A tap on the tank.", 'tank': "A tall glass tank of water.", 'cleaner': "Water cleaners, with tubes and bubbles.",
  'drain': "A drain in the floor.", 'cup': "A mug on the table.", 'table': "A table with four chairs.", 'tinShelf': "A high shelf of tins.",
  'foodChart': "An empty frame on the wall.", 'fridge': "The fridge door hangs open. It is empty.", 'wallPanel': "A panel low on the wall.",
  'stove': "The stove. It is cold.", 'sink': "A sink.", 'drumGap': "A dark gap between the drums.", 'drums': "Rows of fuel drums.",
  'pump': "A fuel pump with dials.", 'testTank': "A glass tank for fuel.", 'pipe': "A thick pipe from floor to ceiling.",
  'underBed': "Under the bed, it is dark.", 'bed': "A sick bay bed.", 'cupboard': "A medicine cupboard. Its doors are open.",
  'heightChart': "A height chart on the wall.", 'nook': "A small nook in the wall.", 'behindCrates': "Behind the crate, a narrow gap.",
  'crate1': "An open crate.", 'crate2': "Another open crate.", 'clipboard': "A spot on the wall by the door.", 'shelf': "Empty shelves, with frost.",
}
SEALED_WORDS = {
  'toListening': "A heavy door with yellow stripes. It is sealed. It shut itself when the power failed.",
  'toObservatory': "A heavy door with yellow stripes. It is sealed. Something taps on the other side: three knocks, a wait, three knocks.",
  'cargo': "A heavy cargo door with yellow stripes. It is sealed. It shut itself when the power failed.",
}

# the rooms already on the page, and their ways (stand points only; the script rewrites their exits so every pair matches)
OLD = {
  'docking': {'toEntry': ([1020,470], ('entry', 'toDocking', 0, -1)), 'toHangar': ([1730,760], ('hangar', 'toDocking', 1, 0)),
              'cargo': ([380,700], ('food', 'cargo', -1, 0))},
  'entry':   {'toDocking': ([1000,975], ('docking', 'toEntry', 0, 1)), 'toGalley': ([290,760], ('galley', 'toEntry', -1, 0)),
              'toFuel': ([1700,760], ('fuel', 'toEntry', 1, 0)), 'toCommon': ([1000,470], ('common', 'toEntry', 0, -1))},
  'hangar':  {'toDocking': ([290,770], ('docking', 'toHangar', -1, 0)), 'toFuel': ([760,470], ('fuel', 'toHangar', 0, -1))},
}
SEALED_OLD = {('docking', 'cargo')}

# where to walk to after arriving, where the plain step in would end on furniture or a hatch (found by the reach check)
WALKIN = {('docking', 'cargo'): [320, 860], ('listening', 'toObservatory'): [560, 680], ('listening', 'hatch'): [960, 880],
          ('power', 'toControl'): [560, 780], ('common', 'toLiving'): [360, 790]}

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
             "      start: { x: %d, y: %d, face: '%s' }," % tuple(r['start'])]
    if rid in EXTRA: lines.append("      " + EXTRA[rid])
    if rid in MARKS: lines.append("      marks: { " + ", ".join("%s: %s" % (k, json.dumps(v).replace(' ', '')) for k, v in MARKS[rid].items()) + " },   // small round marks [x, y, r] (painted dials the game covers)")
    if rid in COVERS:
        cv = []
        for k, v in COVERS[rid].items():
            img = v[2] if len(v) > 2 else k
            cv.append("%s: { flag: '%s', box: %s, dark: '%s_gone_dark', lit: '%s_gone_lit', cut: '%s', cutBox: %s }" % (k, v[0], json.dumps(v[1]).replace(' ', ''), img, img, img, json.dumps(CUTBOX[img]).replace(' ', '')))
        lines.append("      covers: { " + ", ".join(cv) + " },   // painted things a child can take: set the flag to lay the patch; cut is the thing for the Bag")
    if rid in FRONTS: lines.append("      fronts: %s," % FRONTS[rid])
    if rid in FURNITURE: lines.append("      furniture: %s,   // footprints on the floor: the cadet's feet never stand inside one (checks/rooms_stardust_walk_test.js)" % json.dumps(FURNITURE[rid]).replace(' ', ''))
    if rid in FACES: lines.append("      faces: { " + ", ".join("%s: %s" % (k, json.dumps(v).replace(' ', '')) for k, v in FACES[rid].items()) + " },   // blank faces the game writes on (corners: TL, TR, BR, BL)")
    if rid in PROPS: lines.append("      props2: { " + ", ".join("%s: %s" % (k, v) for k, v in PROPS[rid].items()) + " },   // drawn pieces laid flat on the picture: img (and imgOn for its lit state), box in picture units (checks/rooms_draw_props.py)")
    pl = lambda k, v: ("%s: { img: '%s', x: %d, y: %d, h: %d }" % ((k,) + v)) if v[0] else ("%s: { img: null, x: %d, y: %d, h: %d, w: %d }" % ((k,) + v[1:]))   # img None: no cut-out, the game draws it (w wide)
    if rid in PLACES: lines.append("      places: { " + ", ".join(pl(k, v) for k, v in PLACES[rid].items()) + " },   // where the cut-outs stand (the builder places them)")
    lines.append("      spots: [")
    sp = []
    for s in r['spots']:
        t = "        { id: '%s', box: %s, stand: %s, face: '%s'" % (s['id'], json.dumps(s['box']).replace(' ', ''), json.dumps(s['stand']).replace(' ', ''), s['face'])
        if s['to']: t += ", " + ("sealed: true, " if s['sealed'] else '') + exitJS(*s['to'])
        sp.append(t + " }")
    lines.append(',\n'.join(sp)); lines.append("      ]"); lines.append("    },")
    out.append('\n'.join(lines))
block = "/* STARDUST ROOMS: start */\n" + '\n'.join(out) + "\n    /* STARDUST ROOMS: end */"

def js(s): return s.replace("\\", "\\\\").replace("'", "\\'")
wl = ["    /* STARDUST WORDS: start */"]
for k, v in WORDS.items(): wl.append("    %s: function () { return '%s'; }," % (k, js(v)))
for k, v in SEALED_WORDS.items(): wl.append("    %s: function (s) { return s.lit && s.doorsOpen ? '' : '%s'; }," % (k, js(v)))
exits = sorted({s['id'] for r in R.values() for s in r['spots'] if s['to'] and s['id'] not in SEALED_WORDS} - set(WORDS))
wl.append("    " + " ".join("%s: function () { return ''; }," % k for k in exits))
wl.append("    /* STARDUST WORDS: end */")
wblock = "\n".join(wl)

p = 'docs/rooms/index.html'; t = open(p).read()
t = re.sub(r'    /\* STARDUST WORDS: start \*/.*?/\* STARDUST WORDS: end \*/', lambda m: wblock, t, flags=re.S)
if '/* STARDUST ROOMS: start */' in t:
    t = re.sub(r'/\* STARDUST ROOMS: start \*/.*?/\* STARDUST ROOMS: end \*/', lambda m: block, t, flags=re.S)
else:
    i = t.index('    greenhouse: {'); j = t.index('\n    },', i) + len('\n    },')
    t = t[:i] + '    ' + block + t[j:]          # the new Greenhouse (R05) replaces the old test Greenhouse
# rewrite the old rooms' ways so every pair matches
for rid, ways in OLD.items():
    a = re.search(r"\n    %s: \{" % rid, t).start(); b = t.index("\n    },", a)       # only inside that room's own block
    blk = t[a:b]
    for sid, (stand, to) in ways.items():
        m = re.search(r"\{ id: '%s', box: (\[[^\]]*\]), stand: \[[^\]]*\], face: '(\w+)'[^\n]*" % sid, blk)
        new = "{ id: '%s', box: %s, stand: %s, face: '%s', %s%s%s }" % (sid, m.group(1), json.dumps(stand).replace(' ', ''), m.group(2),
              "door: 'station', " if (rid, sid) == ('docking', 'toEntry') else '', "sealed: true, " if (rid, sid) in SEALED_OLD else '', exitJS(*to))
        tail = m.group(0)
        comma = ',' if re.search(r"\}\s*,\s*(//.*)?$", tail) else ''
        blk = blk.replace(m.group(0), new + comma, 1)
    t = t[:a] + blk + t[b:]
open(p, 'w').write(t)
print('rooms written:', ', '.join(R), '| ways rewritten in', ', '.join(OLD))
