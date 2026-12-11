"""Write the Tamber prompt book and the visible-things list from one table (the Tamber thread, 8 December 2026).
Run from the repo root:  python3 -I checks/tamber_promptbook.py [--look A|B|C]
Writes:
  proposals/GMQ_Tamber_Prompts_v1_2026-12-08.md   the prompt book (one grey box per picture, each complete)
  design/tamber/tamber_visible_things.json         every thing a child can see or read about, per screen
  design/tamber/tamber_visible_things.md           the same, as a table for people
The look (Marc's decision D1 in GMQ_Tamber_Review_v1_2026-12-08.md) is one paragraph: --look changes it, and every box follows.
The default is C, the middle way [Proposal]. Everything here is [Proposal] unless a line says [Source].
Sources: Marc's Tamber package (design/tamber/Tamber_Handoff_2026-12-08/), above all MAP_AND_CONTENT.md, WORLD_AND_STORY.md,
the drafts in sources/text/ (Surface, Night Hall Parts One and Two, Characters), and world_graph.json for the ways out."""
import json, sys, os

LOOK = 'C'
if '--look' in sys.argv:
    LOOK = sys.argv[sys.argv.index('--look') + 1].upper()
BOOK = 'proposals/GMQ_Tamber_Prompts_v1_2026-12-08.md'
VJSON = 'design/tamber/tamber_visible_things.json'
VMD = 'design/tamber/tamber_visible_things.md'

# ---- the pictures to attach ---------------------------------------------------------------------------------------
# File names as they are in the zip (proposals/GMQ_Tamber_Prompts_v1_2026-12-08_attach.zip).
ILVO = '`Ilvo_Frost_Combs.jpeg`'          # Marc's picture [Source]
FESSK = '`Fessk_Humming_Houses.jpeg`'     # Marc's picture [Source]
DOCK = '`docking_dark.jpg`'               # the station's dark Docking Bay: the indoor camera [Source: Marc's picture 1]
CT1 = '`CT1_new_chat.webp`'               # Chronosia's Landing Field: the outdoor camera [Source: Marc's CT1]

# ---- the look: one paragraph per kind of picture --------------------------------------------------------------------
NEG = ("No text, letters, numbers, signs, symbols or handprints anywhere: every plaque, tag, rim, panel and dial face is "
       "smooth and blank.")
LOOKS = {
 'A': dict(
  name="Tamber's own painted look (as Marc's two pictures)",
  out="The look: the soft, painted, nearly realistic storybook style of the attached Tamber pictures, with gentle brushwork, soft edges and rich light.",
  inn="The look: the soft, painted, nearly realistic storybook style of the attached Tamber pictures, with gentle brushwork, soft edges and rich light.",
  sheet="In the soft, painted, nearly realistic storybook style of the attached Tamber pictures"),
 'B': dict(
  name="the game's cartoon look (as the station and Chronosia)",
  out="The look: the hand-drawn cartoon style of the attached Landing Field picture, with clean dark outlines, soft painted shading and simple, friendly shapes.",
  inn="The look: the hand-drawn cartoon style of the attached Docking Bay picture, with clean dark outlines, soft painted shading and simple, friendly shapes.",
  sheet="In the hand-drawn cartoon style of the station's pictures, with clean dark outlines and soft painted shading"),
 'C': dict(
  name="a middle way: Marc's Tamber colours and light, with the game's clean outlines",
  out="The look: a storybook painting with clean, even, dark outlines around every shape (like the outlines in the attached Tamber picture) and soft painted shading, in the colours and light of the attached Tamber picture.",
  inn="The look: a storybook painting with clean, even, dark outlines around every shape and soft painted shading, in the colours of the attached Tamber picture.",
  sheet="In the same storybook style as the attached pictures, with clean, even, dark outlines and soft painted shading"),
}
L = LOOKS[LOOK]

OUT_STYLE = (L['out'] + " The light: Tamber is a cold moon at the very end of its long day. The light comes low from the left, from a "
  "huge dim orange sun near the horizon. Every sunlit edge glows orange; every shadow is deep blue-violet, and white frost outlines "
  "every shadow's edge. Amber-gold glowsap (hardened golden tree sap that glows softly) glows wherever it is set into stone. The "
  "ground: dark purple-grey rock cracked into wide flat plates, with rust-red dust packed in the cracks. The camera: as in the "
  "attached Landing Field picture, seen from the front and a little above, like a stage. The sky ends about 37% of the way down "
  "the picture, behind hills. Open ground runs from about halfway down the picture to the bottom edge. Tall things stand only at "
  "the sides and the back; the middle of the ground is open and empty. NOTHING blocks an edge where a path leaves. The bottom eighth "
  "of the picture is plain ground. Everything can be seen clearly: no part of the picture is black. Wide 16:9 picture. No people, "
  "no animals, no creatures, no small loose objects. " + NEG)
IN_STYLE = (L['inn'] + " The place is inside the Night Hall, a great cave the Oshari carved under the moon Tamber. The light: warm "
  "honey-gold glow from glowsap (hardened golden tree sap that glows like a lantern; never fire, never flames), with cool "
  "blue-violet shadow in the rock. Dim and cosy, never black: every wall, edge, doorway and thing can be seen. The rock: purple-grey "
  "stone, carved smooth where the Oshari worked it, rough elsewhere. The camera: as in the attached Docking Bay picture, seen from "
  "the front and a little above, like a stage with its front wall taken away. The back wall runs straight across and meets the "
  "floor about 40% of the way down the picture; the two side walls slant in; the floor runs to the bottom edge. Keep the middle of "
  "the floor open, with tall things against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. No "
  "people, no animals, no creatures, no small loose objects, no fire. " + NEG)
CLOSE_STYLE = (L['inn'] + " This is a close-up, a plain backdrop: the game will draw the moving parts on top of it, so "
  "the places named as empty must stay empty and plain. The light: warm honey-gold glowsap glow from the upper left, cool "
  "blue-violet shadow; clear and readable, never black. Wide 16:9 picture. No people, no animals, no creatures, no fire. " + NEG)
SHEET_STYLE = (L['sheet'] + ", on a plain, flat, bright magenta background, draw {what} Spread out and not touching. No shadows on "
  "the background. " + NEG)

def state_box(change):
    return ("Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, "
            f"but {change} Change nothing else. " + NEG)

# ---- the ways out --------------------------------------------------------------------------------------------------
OUT_WAY = dict(
  left="a path runs off the LEFT edge of the picture, about three quarters of the way down",
  right="a path runs off the RIGHT edge of the picture, about three quarters of the way down",
  back="a path runs back into the distance through a gap at the back",
  bottom="a path runs down off the BOTTOM edge of the picture, in the middle")
IN_WAY = dict(
  left="in the left wall, an open archway",
  right="in the right wall, an open archway",
  back="in the back wall, an open archway",
  bottom="at the front, a worn stone path running from the middle of the floor straight down off the bottom edge of the picture")

# ---- the table ------------------------------------------------------------------------------------------------------
# Each picture: code, name, kind (out / in / state / close / sheet), sitting, attach, box, check, and for screens the
# ways out and the things a child can see. A thing: id, words, where, carry (carry / big / fixed / gap / far),
# paint (words that must be in the box of `src`, or None when the game draws it), src (a picture code; default: this
# screen), at / under / behind / inn (what it answers). Looking AT never tells what is under, behind or in.
PICS, ORDER = {}, []
def P(code, **k):
    k['code'] = code
    PICS[code] = k
    ORDER.append(code)

DEF = {
 'fixed': ('You find nothing underneath.', 'You find nothing behind it.', 'You find nothing inside.'),
 'big': ('Only bare ground, and a little frost.', 'Nothing hides behind it.', 'There is nothing inside.'),
 'carry': ('Only the ground where it lay.', 'Nothing behind it.', 'There is nothing inside.'),
 'gap': ('It is a space. There is nothing to lift.', 'The space ends in rock.', None),
 'far': ('It is too far away. From here you see only its shape.', 'It is too far away to see behind.', 'It is too far away to see into.'),
}
def T(id, words, where, carry, paint, at, under=None, behind=None, inn=None, src=None, note=None, invites=None, after=None):
    d = DEF[carry]
    return dict(id=id, words=words, where=where, carry=carry, paint=paint, src=src, at=at,
                under=under or d[0], behind=behind or d[1], inn=inn or d[2] or "It is empty.", note=note,
                invites=invites, after=after)

# Things every outdoor screen shares (painted in the style paragraph), and every cave screen.
OUT_COMMON = [
 T('ground', ['ground', 'rock', 'plates', 'stone'], 'everywhere', 'fixed', 'dark purple-grey rock cracked into wide flat plates',
   'Dark purple-grey rock, cracked into wide flat plates. It is cold through your boots.', under='You prise up a loose edge. More rock underneath, and a breath of colder air.',
   behind='The plates run on and on, the same in every direction.', inn='It is solid rock.'),
 T('dust', ['dust', 'red dust', 'cracks'], 'in the cracks', 'fixed', 'rust-red dust packed in the cracks',
   'Rust-red dust, packed hard into every crack.', under='Hard rock under the dust.', behind='More cracks, more dust, as far as you can see.', inn='You press a finger into it. It is packed tight, and it crackles, very softly.'),
 T('frost', ['frost', 'ice', 'white'], 'along every shadow', 'fixed', 'white frost outlines every shadow',
   'White frost runs along the edge of every shadow. You watch a while: it creeps forward as the sun sinks.',
   under='Cold rock under a thin white crust.', behind='The shadow it outlines, cold and blue.', inn='A thin crust. It crunches under your fingertip.'),
 T('sun', ['sun', 'sky', 'sunset'], 'low on the left', 'far', 'huge dim orange sun',
   'A huge, dim orange sun rests low over the hills. It has been setting for days, and it will take days more.',
   behind='Only sky behind it, going violet.', inn='It is too bright to look into for long.', under='It is far, far away.'),
]
IN_COMMON = [
 T('walls', ['wall', 'walls', 'rock', 'stone'], 'all round', 'fixed', 'purple-grey stone, carved smooth',
   'Purple-grey stone, carved smooth where hands worked it, rough higher up.', under='The floor meets it in a worn curve.', behind='Solid rock, and more rock.',
   inn='Solid rock, cool under your palm.'),
 T('floor', ['floor', 'ground'], 'everywhere', 'fixed', 'the floor runs to the bottom edge',
   'Smooth, worn stone. Many feet walked here, for a very long time.', under='Solid rock.', behind='Dust, swept into the corners long ago.', inn='Stone right down, as far as anyone ever dug.'),
 T('glow', ['glow', 'glowsap', 'light'], 'in the walls', 'fixed', 'warm honey-gold glow from glowsap',
   'Honey-gold glowsap, glowing softly. When you hold your hand near it, it is warm, like a stone left in the sun.',
   under='It is set deep into the rock.', behind='Rock, warmed a little by it.', inn='Clear gold, like hardened honey. Light seems to live inside it.'),
]

def ways_text(kind, ways):
    W = OUT_WAY if kind == 'out' else IN_WAY
    parts = []
    for side, txt in ways.items():
        parts.append(txt if txt else W[side])
    return "Ways out: " + "; ".join(parts) + "."

def room(code, name, kind, sitting, place, ways, things, check, exits, attach=None, cutouts=(), extra=''):
    style = OUT_STYLE if kind == 'out' else IN_STYLE
    box = f"{style} The place: {place} {ways_text(kind, ways)}{(' ' + extra) if extra else ''}"
    if attach is None and LOOK == 'B':
        attach = f"{CT1} (the look and the camera)" if kind == 'out' else f"{DOCK} (the look and the camera)"
    if attach is None:
        attach = f"{ILVO} (the look) and {CT1} (the camera)" if code == 'TS01' else (
                 f"`TS01` (the look) and {CT1} (the camera)" if kind == 'out' else (
                 f"{FESSK} (the colours) and {DOCK} (the camera)" if code == 'TC02' else f"`TC02` (the look) and {DOCK} (the camera)"))
    P(code, name=name, kind=kind, sitting=sitting, attach=attach, box=box, check=check, exits=exits,
      things=things, cutouts=list(cutouts))

def state(code, base, name, sitting, change, check, things_change, screen=None):
    P(code, name=name, kind='state', sitting=sitting, attach=f"`{base}` only (the picture to change)",
      box=state_box(change), check=check, base=base, screen=screen or base, things_change=things_change)

def close(code, name, sitting, where, what, check, used_by):
    P(code, name=name, kind='close', sitting=sitting, attach=f"`TC02` (the look)" if code != 'TU7' else "`TS03` (the look)",
      box=f"{CLOSE_STYLE} {what}", check=check, where=where, used_by=used_by)

def sheet(code, name, sitting, attach, what, check, pieces):
    P(code, name=name, kind='sheet', sitting=sitting, attach=attach, box=SHEET_STYLE.format(what=what), check=check, pieces=pieces)

# =========================================== THE SURFACE ============================================================
room('TS01', 'Pine Ridge', 'out', 1,
 "a bare, windy ridge top at the edge of a stand of sunpines, where a traveller lands. Sunpines are tall, twisted trees with dark "
 "red-brown bark and dark needles, leaning away from the wind; their trunks are scarred with old spiral cuts. Three sunpines stand "
 "along the left side, and one more at the back right. On the right, a wide flat patch of bare rock, clear and empty, big enough "
 "for a small spaceship to stand on. Beyond the ridge, the whole valley opens far below at the back: on the left slope, wide "
 "terraced steps climb the hill, their edges glittering gold; in the hollow in the middle, a cluster of small round grey stone "
 "domes beside a thin stream; at the back right, a rounded knoll of pale smooth stone, with a thin column of mist rising from a "
 "round pit at its foot, glowing orange where the sun catches it; across the stream, a frosty slope with rows of thin standing "
 "stones, like the teeth of a comb; on the far horizon at the right, a low bank of grey fog. A zigzag path starts at the bottom "
 "middle. Keep only the colours and the light of the attached Tamber picture, not its creature or its places.",
 {'bottom': None},
 [T('sunpines', ['sunpine', 'sunpines', 'tree', 'trees', 'pine'], 'left side and back right', 'fixed', 'Three sunpines',
    'Tall, twisted sunpines lean away from the wind. Their bark is dark red-brown.', under='Roots grip the cracks, twisted like the trunks.',
    behind='The ridge drops away. The wind pushes at your back.', inn='The bark is too hard to see into. Old cuts spiral round it.'),
  T('cuts', ['cuts', 'spiral', 'scars', 'bark'], 'on the sunpine trunks', 'fixed', 'old spiral cuts',
    'Old cuts spiral round the trunks. Someone made these long ago, carefully, one beside the next.',
    inn='The cuts are shallow. A little gold shines at the bottom of one.', behind='Round the far side of the trunk, the spiral goes on.', under='The cuts run right down to the roots.'),
  T('needles', ['needles', 'branches'], 'on the sunpines', 'fixed', 'dark needles',
    'Dark, stiff needles. They rattle in the wind.', inn='Each needle is stiff and dark, with a pale tip.', behind='More needles, and the grey sky.', under='A soft brown carpet of old needles, frosted.'),
  T('landing', ['landing', 'patch', 'ship', 'my ship', 'spaceship'], 'right', 'fixed', 'a wide flat patch of bare rock',
    'A wide flat patch of bare rock, where you set down. Your ship waits up above. When you want to leave, type fly.', under='Bare rock, scorched a little where you landed.', inn="Your ship's door stands open.", behind='Beyond your ship, the ridge falls away to the valley.', note='127, the builder: no ship is drawn (as on Chronosia)'),
  T('terraces_far', ['terraces', 'steps', 'gold', 'sun terraces'], 'far left', 'far', 'wide terraced steps',
    'Far off on the left slope, wide steps climb the hill. Every sunlit edge flashes gold.', inn='Gold glints in every step, even from here.', behind='The hill rises behind them, darker.', under='From up here, you cannot see below them.'),
  T('domes_far', ['domes', 'houses', 'village', 'hollow'], 'far middle', 'far', 'small round grey stone domes',
    'Round grey domes huddle in the hollow, already in shadow. A low chord drifts up from them on the wind.', after={'TS05b': 'The chord from the domes has one more note in it now.'}, inn='Too far to see inside. You can only hear them.', behind='The stream runs behind them.', under='The hollow is deep in blue shadow.'),
  T('stream_far', ['stream', 'water', 'river'], 'far middle', 'far', 'a thin stream',
    'A thin stream runs down the valley in a channel of fitted stone.', inn='A thin thread of water, flashing now and then.', behind='Beyond it, the frosty slope.', under='Its bed is fitted stone, even from here.'),
  T('knoll_far', ['knoll', 'hill', 'pale stone', 'mist', 'pit'], 'far right', 'far', 'a rounded knoll of pale smooth stone',
    'At the head of the valley, a rounded knoll of pale stone, smooth, not like the cracked rock everywhere else. A column of mist rises at its foot, glowing orange.', inn='From here it looks smooth as an egg.', behind='The valley ends behind it.', under='At its foot, the mist rises from a round pit.'),
  T('combs_far', ['comb', 'combs', 'standing stones', 'slope'], 'far, across the stream', 'far', 'rows of thin standing stones',
    'Across the stream, the slope is already white with frost. Thin stones stand in rows on it, like the teeth of a comb.', inn='Too far to see the ridges on them.', behind='The slope climbs on into shadow.', under='Their shadows are long and white with frost.'),
  T('fog_far', ['fog', 'cloud', 'horizon'], 'far right', 'far', 'a low bank of grey fog',
    'A grey bank of fog on the far horizon. The hills beyond it are already dark.', inn='It looks thick as wool.', behind='Whatever is behind it is hidden.', under='You cannot tell what is under it.'),
  T('path', ['path', 'zigzag', 'way down'], 'bottom middle', 'fixed', 'A zigzag path',
    'The ground slopes away off the ridge, down into the valley.', inn='Red dust in the cracks, and a little frost.', behind='The ridge drops away out of sight.', under='Flat purple paving, laid stone by stone.'),
 ],
 "the patch on the right is empty and flat (the game puts the child's own ship there); terraces, domes, knoll and mist, the comb slope and the fog can all be told apart; nothing blocks the bottom path; no creature from the attached picture.",
 {'bottom': 'TS02'})

room('TS02', 'Sunpine fork', 'out', 1,
 "a path splits among sunpines. The nearest sunpine stands on the left, large, its bark scarred with old spiral cuts, and at the "
 "bottom of the cuts a dribble of hardened golden sap that glows faintly. Two more sunpines stand at the back right. Where the path "
 "splits, two short stone posts stand on the open ground, each with a smooth blank face turned towards us. To the left, the path "
 "climbs towards a glint of gold; to the right, it drops towards blue shadow.",
 {'left': None, 'right': None, 'back': "a path climbs back up through a gap at the back, to the ridge"},
 [T('sunpine', ['sunpine', 'tree', 'trunk'], 'left', 'fixed', 'The nearest sunpine',
    'A big twisted sunpine. Its bark is scarred with spiral cuts.',
    under='Roots, and red dust between them.', behind='The wind, and the slope beyond.', inn='The bark is thick and scarred. Gold shows in the deepest cut.'),
  T('grooves', ['grooves', 'cuts', 'tapping cuts', 'spiral'], 'on the left sunpine', 'fixed', 'old spiral cuts',
    'Tapping cuts spiral down the trunk, side by side. Each groove is as narrow as a small finger.',
    inn='The grooves all lead down to where the sap gathered.', behind='On the far side of the trunk, the grooves go round again.', under='They lead down to a dribble of gold.'),
  T('sap', ['sap', 'glowsap', 'gold', 'dribble'], 'at the bottom of the cuts', 'fixed', 'a dribble of hardened golden sap',
    'A dribble of hardened golden sap glows faintly at the bottom of the cuts. It is warm.', under='The bark under it is stained gold.',
    inn='Clear gold, like honey gone hard. A small chip of it is loose.', invites=('Break off a chip', 'A small chip of the sap sticks out, loose.', 'A chip of glowsap, warm in your hand.'), behind='Only bark.'),
  T('chip', ['chip', 'glowsap chip', 'sap chip'], 'loose in the sap dribble', 'carry', None, src='TP3',
    at='A small chip of hardened glowsap. It glows faintly, and it is warm in your hand.',
    inn='Light seems to live inside it.', note="taken from the sap: the sheet's 'small chip of hardened glowsap'", behind='Light shines through its edge.', under='Its underside is rough where it broke away.'),
  T('posts', ['posts', 'post', 'stones', 'markers', 'signpost'], 'where the path splits', 'fixed', 'two short stone posts',
    'Two short stone posts where the path splits. A carved sun on one face, a carved dome on the other.',
    behind='Each post looks down one path.', note='the game draws them: a sun, and a dome', inn='Solid stone, carved by careful hands.', under='Each post is sunk deep in the rock.'),
  T('left_path', ['left', 'left path', 'up', 'gold'], 'left edge', 'fixed', 'the path climbs towards a glint of gold',
    'To the left, the path climbs towards a glint of gold.', inn='Its stones are warm where the sun still reaches.', behind='It bends out of sight towards the gold.', under='Flat paving, climbing.'),
  T('right_path', ['right', 'right path', 'down', 'shadow'], 'right edge', 'fixed', 'it drops towards blue shadow',
    'To the right, the path drops into blue shadow. A low hum rises from down there.', inn='Frost already edges its stones.', behind='It drops out of sight towards the hum.', under='Flat paving, going down into shadow.'),
 ],
 "the sap glows at the foot of the cuts; the two posts have blank faces (the game draws a sun and a dome on them); three paths: left, right and back.",
 {'left': 'TS03', 'right': 'TS05', 'back': 'TS01'})

room('TS03', 'Sun Terraces', 'out', 1,
 "the foot of the Sun Terraces. Wide stone steps climb the hill at the back, each step covered with honeycomb panels of glowsap "
 "(clear honey-gold, six-sided cells, as big as a book) that flash gold on their sunlit edges and glow softly amber in shadow. "
 "Around each glowing panel, a small circle of bare dark stone where no frost forms. Where a panel has cracked or fallen out, the "
 "gap is dark and white with frost. Along the front edge of the lowest terrace, on the left, a row of four sun cradles: curved "
 "stone bowls on short stone pivots, each about as high as a child's waist, each with a thin rod standing up from its edge, all "
 "turned to face the low sun on the left; their rods cast long shadows. At the end of the row stands a small square stone plaque, "
 "smooth and blank. On the right of the open middle: a bare stone pivot with no bowl on it, and beside it a low, flat rest stone "
 "with a deep shadow behind it. A steep stone stair climbs the terraces straight up at the back, in the middle.",
 {'left': "a wide pale road curves away off the LEFT edge of the picture, about three quarters of the way down",
  'right': None, 'back': "the steep stone stair climbs away up the terraces at the back", 'bottom': None},
 [T('terraces', ['terraces', 'steps', 'terrace'], 'back', 'fixed', 'Wide stone steps climb the hill',
    "Wide stone steps climb the hill like a giant's stair. Every step is covered in gold.",
    behind='More steps, higher and higher, to the top of the valley.', inn='The steps are packed with panels, edge to edge.', under='Each step is built on the one below, like a stair for giants.'),
  T('panels', ['panels', 'panel', 'honeycomb', 'cells'], 'on every step', 'fixed', 'honeycomb panels of glowsap',
    'Honeycomb panels of glowsap. The sunlit ones flash so brightly you squint. The shady ones glow amber with the light they stored. You lay a hand on one: warm.',
    under='It is set into the stone. Underneath, the stone is warm and dry.', inn='Six-sided cells of clear gold, full of light.', behind="Behind each panel, the step's stone wall, warm to touch."),
  T('circles', ['circle', 'circles', 'bare stone', 'frost-free'], 'round each panel', 'fixed', 'a small circle of bare dark stone',
    'Around every glowing panel, a circle of bare stone where frost cannot form.',
    inn='Just warm, dry stone.', behind='Beyond each circle, the frost begins again.', under='Dry stone, warm as a hearth.'),
  T('gaps', ['gap', 'gaps', 'cracked', 'broken panel'], 'here and there on the steps', 'gap', 'the gap is dark and white with frost',
    'Where a panel cracked or fell out, the gap is dark and full of frost.', inn='Frost, and a few sharp gold flakes.', behind="The step's bare stone, cold.", under='Frost, packed hard in the empty socket.'),
  T('cradles', ['cradles', 'cradle', 'bowls', 'sun cradles'], 'left, front of the lowest terrace', 'fixed', 'a row of four sun cradles',
    'Sun cradles: stone bowls on pivots, each with a thin rod at its edge. All of them face the low sun, the last way anyone turned them.',
    under='Each sits on a stone pivot, frozen stiff.', inn='An empty hollow, just the size of a lantern, rimed with frost.', behind='Their long shadows lie behind them on the step.'),
  T('rods', ['rod', 'rods', 'shadow', 'shadows'], 'on the cradles', 'fixed', 'thin rod standing up from its edge',
    "Each cradle has a thin stone rod. Its long shadow falls across the cradle's rim.", inn='Solid stone, thin as a finger.', behind='Its shadow stretches far behind it.', under="Each rod is set into the cradle's edge."),
  T('plaque', ['plaque', 'sign', 'family sign'], 'end of the row', 'fixed', 'a small square stone plaque',
    'At the end of the row, a small square plaque with a family sign carved on it.', behind='Frost.', note='the game draws the sign', inn='The sign is cut deep, so frost cannot fill it.', under='It stands on a short stone foot.'),
  T('pivot', ['pivot', 'stand', 'empty pivot'], 'right of the middle', 'fixed', 'a bare stone pivot',
    'A stone pivot, with a sun cradle on it.', note='the game draws the working cradle, which turns', inn='Its socket is smooth and dry.', behind='Bare rock, and the edge of the terrace.', under='A round stone foot, polished by turning.'),
  T('working_cradle', ['working cradle', 'cradle', 'bowl'], 'on the bare pivot', 'big', None, src='TP3',
    at='A sun cradle like the others, but this one moves when you lean on it. It swivels with a low grinding sound.',
    under='It turns on its pivot, smooth and worn.', inn='An empty hollow, the size of a lantern.',
    note="cut-out: 'A sun cradle' on sheet TP3, turned left or right, and with the lantern in it", invites=('Turn the cradle', 'This cradle rocks a little when you brush it.', 'It swivels with a low grinding sound.'), behind='Its shadow swings when it turns.'),
  T('rest_stone', ['rest stone', 'stone', 'flat stone'], 'beside the pivot', 'fixed', 'a low, flat rest stone',
    'A low, flat rest stone.', behind='Tucked behind it, out of the wind: a lantern, dark and empty.',
    under='It is set into the ground.', invites=('Look behind the stone', 'Something dark shows past its edge.', 'A lantern, dark and empty.'), inn='A shallow dip on top, worn by things set down.'),
  T('spare_lantern', ['lantern', 'spare lantern', 'portable lantern'], 'behind the rest stone', 'carry', None, src='TP3',
    at='A portable lantern: a cage of dark stone ribs filled with honeycomb glowsap, and a braided cord to carry it by.',
    inn='Its glowsap is dark. It holds no light now.', note="cut-out: 'a portable Oshari lantern' on sheet TP3, half hidden", behind='Its cord is knotted at the back.', under='Its base is flat, made to stand in a cradle.'),
  T('stair', ['stair', 'stairs', 'up'], 'back middle', 'fixed', 'A steep stone stair',
    'A steep stair climbs straight up the terraces. The Oshari carried their empty lanterns up this way.', inn='Stone steps, worn hollow in the middle.', behind='It climbs on to the top terrace.', under='Each step is worn hollow by small feet.'),
  T('road', ['road', 'pale road', 'left'], 'left edge', 'fixed', 'a wide pale road',
    'A wide pale road curves away round the hill.', inn='Two long grooves run along it.', behind='It curves away round the hill.', under='Paving, laid flat and even.'),
 ],
 "the four cradles all face the sun on the left; the plaque is blank; the bare pivot and the rest stone are on the right, with room behind the stone; the stair goes up at the back.",
 {'left': 'TS09', 'right': 'TS02', 'back': 'TS04', 'bottom': 'TS07'}, cutouts=['working_cradle', 'spare_lantern'])

room('TS04', 'Upper cradles', 'out', 3,
 "the top terrace, the highest point of the valley, still in full orange sunlight. In the middle back stands one great sun cradle, "
 "much bigger than the others, its bowl as tall as a grown-up, its wide rim catching the light, with a smooth bare patch on the rim "
 "facing us. Along the right side, a row of ordinary sun cradles on pivots, each with a thin rod; at the near end of that row, one "
 "small cradle, half their size, with its own small rod. A small square stone plaque, smooth and blank, at the end of the row. On "
 "the left, the edge of the terrace and the whole valley far below, the domes tiny in blue shadow.",
 {'bottom': "a stone stair goes down off the BOTTOM edge of the picture, in the middle"},
 [T('great_cradle', ['great cradle', 'big cradle', 'cradle', 'giant cradle'], 'middle back', 'fixed', 'one great sun cradle',
    'One great sun cradle, much bigger than the rest. It still holds the full sun, the last light in the valley.',
    under='A massive pivot, frozen still.', inn='A hollow far too big for any lantern you have seen.', behind='Its shadow reaches all the way down the terrace.'),
  T('rim_patch', ['rim', 'patch', 'print', 'handprint', 'hand'], 'on the great cradle\'s rim', 'fixed', 'a smooth bare patch on the rim',
    "Pressed into the great cradle's rim: a handprint with four fingers. Every other print you have seen has three.",
    inn='The print is pressed deep, as if the stone was soft once.', note='the game draws it', behind='The far side of the rim has no print.', under='The rim is thick and smooth under it.'),
  T('row', ['row', 'cradles'], 'right side', 'fixed', 'a row of ordinary sun cradles',
    'A row of sun cradles, all turned to the sun.', inn='Each holds an empty, frosted lantern hollow.', behind='Their shadows fall in a neat line.', under='Each sits on its own pivot.'),
  T('small_cradle', ['small cradle', 'little cradle', 'child cradle'], 'near end of the row', 'fixed', 'one small cradle, half their size',
    'At the end of the row, a small cradle, half the size of the others, with its own small rod.',
    inn='A small lantern hollow. Its rim is worn smooth by small hands.', under='It sits on its own small pivot, frozen now.', behind='A little shadow, beside the big ones.'),
  T('plaque4', ['plaque', 'sign', 'family sign'], 'end of the row', 'fixed', 'A small square stone plaque',
    'A plaque at the end of the row, with a family sign: a curl.', note='the game draws it: the curl', inn='The curl is cut deep and clean.', behind='The valley, far below.', under='Its foot is cracked with frost.'),
  T('view', ['valley', 'view', 'edge', 'down'], 'left', 'far', 'the whole valley far below',
    'The whole valley lies below you. This is the last place the sun will leave.',
    behind='The edge drops away steeply.', inn='The whole valley, from the terraces to the fog.', under='Far below, the domes, tiny in shadow.'),
 ],
 "the great cradle is much bigger than the others and has a bare patch on its rim facing us (the game draws the four-fingered print); one small cradle at the near end of the row; only one way out, the stair down.",
 {'bottom': 'TS03'})

room('TS05', 'Humming Houses', 'out', 1,
 "a hollow in deep blue shadow. A stream runs across the back in a channel of fitted stone. Round houses of grey stone blocks, each "
 "with a domed roof dotted with small round holes, stand around the open middle: two small domes on the left and one at the back, "
 "frost up their shady sides. On the right, close to us, one large dome, its roof holes packed shut with rust-red dust and a little "
 "red dust spilled down its side; in its front, a round arched doorway, dark inside, about as tall as a child. Beside every doorway "
 "hangs a thick braided cord as long as a child is tall, with knots along it and a small clay tag at the top, its face smooth and "
 "blank. Packed earth and frost in the open middle. Keep only the colours and the light of the attached Tamber picture, not its "
 "creature.",
 {'left': None, 'bottom': None},
 [T('domes', ['domes', 'houses', 'house', 'dome'], 'left and back', 'fixed', 'Round houses of grey stone blocks',
    'Round stone houses with domed roofs. Each one hums its own steady note in the wind. Together they make one long, slow chord.',
    behind='More frost, and the stream.', inn='Dark and cold inside: a low hearth with a flat cooking stone, and a sleeping shelf.', under='Each dome sits on a ring of big fitted blocks.'),
  T('holes', ['holes', 'roof holes', 'roof'], 'in every dome', 'fixed', 'dotted with small round holes',
    'Small round holes all over each roof. The wind sings through them.', inn='Wind, and a low hum.', behind='Wind comes out the far side, singing.', under='The holes go right through the roof.'),
  T('silent_dome', ['silent dome', 'big dome', 'quiet house', 'large dome'], 'right, near', 'fixed', 'one large dome, its roof holes packed shut',
    'A large dome that does not sing. Its roof holes are packed with rust-red dust.',
    inn='Dark and still. A low hearth, a sleeping shelf, and red dust on the floor.',
    note="state TS05b: the holes are clear, and the dome sings again", behind='Its shady side is thick with frost.', under='Red dust has drifted round its foot.'),
  T('red_dust', ['red dust', 'dust', 'rust'], 'down the side of the large dome', 'fixed', 'red dust spilled down its side',
    'Rust-red dust packed into the holes. You look closely. Some of the grains are moving.', inn='The grains crackle, very softly, like a whisper.', invites=('Brush the dust', 'Some of the grains are moving.', 'The grains scatter, hissing, and pour away to a pile nearby.'), behind='The dust fills the holes right through.', under='More red dust, packed tight.'),
  T('doorway', ['doorway', 'door', 'arch', 'entrance'], 'front of the large dome', 'gap', 'a round arched doorway',
    'A round arched doorway, just tall enough for you.',
    inn='A low hearth, with a flat cooking stone over a hollow made for a lantern. The stone is worn smooth in the middle and scratched round the edges.', behind='Inside, the dark.', under='A worn stone sill, hollowed by feet.'),
  T('cords', ['cord', 'cords', 'door cord', 'rope'], 'beside every doorway', 'fixed', 'a thick braided cord',
    'A thick braided door cord, as long as an Oshari was tall, knotted all the way down. Small glowsap beads are tied into the knots, some large, some very small.',
    behind='The cord hangs from a stone peg.', inn='Each bead holds a tiny three-fingered print.', note='the game draws them', under='The ground, and a little frost.', invites=('Count the beads', 'Some beads are large, and some are very small.', 'One bead on the curl cord is the smallest of all, and the newest.')),
  T('tags', ['tag', 'tags', 'clay tag', 'sign'], 'top of each cord', 'fixed', 'a small clay tag',
    'Clay tags stamped with family signs: a curl, a ladder, three dots, a leaf. They clack together in the wind.',
    behind='Only the door frame.', note='the game draws it: a curl, a ladder, three dots, a leaf', inn='Each sign is pressed into the clay before it was baked.', under='Each tag hangs from the top of its cord.'),
  T('stream5', ['stream', 'channel', 'water'], 'back', 'fixed', 'A stream runs across the back',
    'A thin stream in a channel of fitted stone, iced at its edges.', inn='Very cold water, running fast.', under='Pale pebbles on the bottom, very cold.', behind='Beyond it, the frosty slope.'),
  T('fessk', ['fessk', 'grains', 'silt', 'colony'], 'in the roof holes of the large dome', 'big', None, src='TP2',
    at='Rust-red grains, thousands of them, clinging together. Two striped pebbles blink at you.',
    under='Grains, and more grains.', note="cut-out on sheet TP2; in the roof (TS05) it shows as the packed holes and the trickle", inn='The grains shift, and crackle. Ssst.', behind='The grains reach back into the roof holes.'),
 ],
 "the large dome's holes are red and packed; every doorway has a cord with a blank tag (no question mark: the game draws the signs); no creature; ways out on the left and at the bottom.",
 {'left': 'TS02', 'bottom': 'TS06'}, cutouts=['fessk'])
state('TS05b', 'TS05', 'Humming Houses, the silent dome cleared', 1,
 "the roof holes of the large dome on the right are now clear and open, dark round holes like the other domes, and the red dust "
 "down its side is gone.",
 "only the large dome's holes changed; flick between the two pictures: nothing else moved.",
 {'silent_dome': "The large dome's holes are clear now, and it sings again, a deep note of its own. The chord changes.", 'red_dust': None})

room('TS06', 'Washing stones', 'out', 3,
 "where the stream widens below the houses. The stream runs across the back from left to right in a channel of fitted stone, with "
 "thin ice at its edges. Along its near bank, a row of flat grey washing stones, each worn into a shallow bowl, at the height of a "
 "child's knee. The nearest washing stone, on the left, has a bare dry bowl. On the bank in front of it, a flat bare patch of "
 "ground. A few low grey-green bushes, stiff with frost, on the far left. The domes stand small at the back, in shadow, beyond the "
 "stream.",
 {'right': "a stone path runs off the RIGHT edge of the picture beside the stream, about three quarters of the way down",
  'back': "a path crosses the stream on stepping stones and goes back towards the domes"},
 [T('washing_stones', ['washing stones', 'stones', 'stone', 'bowl', 'bowls'], 'along the bank', 'fixed', 'a row of flat grey washing stones',
    'Flat washing stones line the bank, each worn into a shallow bowl by years of scrubbing.',
    under='The bank, and running water.', inn='A shallow bowl, rubbed smooth.', behind='The stream, sliding past.'),
  T('near_bowl', ['near bowl', 'nearest stone'], 'left', 'fixed', 'a bare dry bowl',
    'The nearest washing stone. A scrubbing stone still sits in its bowl.', inn='Dry. A little frost.', note='the game draws it', behind='The water, very close.', under='The bank, firm and stony.'),
  T('scrubbing_stone', ['scrubbing stone', 'scrubber'], 'in the nearest bowl', 'carry', None, src='TP3',
    at='A scrubbing stone, with three finger grooves worn into its top.',
    note="cut-out 'a flat scrubbing stone' on sheet TP3; the game draws them: three", inn='Solid stone, worn thin in the middle.', behind='Its back is rough and plain.', under='Smooth and flat, made to rub cloth against.'),
  T('basket', ['basket', 'reed basket'], 'on the bank', 'carry', None, src='TP3',
    at='A reed basket, its weave gone stiff and grey. Someone meant to come back and finish the washing.',
    inn='Empty, except for frost.', note="cut-out 'A reed basket' on sheet TP3", behind='Its handle is cracked.', under='Its bottom is woven tight, still whole.'),
  T('stream6', ['stream', 'water', 'ice'], 'back', 'fixed', 'The stream runs across the back',
    'The stream runs wider here, with thin ice at its edges.', inn='Cold, clear water over pale stones.', under='Pale pebbles on the bottom, very cold.', behind='The far bank, and the domes beyond.'),
  T('bushes', ['bushes', 'bush', 'plants'], 'far left', 'big', 'low grey-green bushes',
    'Low bushes, stiff with frost. They crackle when the wind moves them.', behind='Bare rock.', inn='Twigs, and frost.', under='Roots in the red dust.'),
  T('domes6', ['domes', 'houses'], 'back, beyond the stream', 'far', 'The domes stand small at the back',
    'The round houses, back up the hollow. Their chord drifts down to you.', inn='Too far to see in. Their chord drifts down to you.', behind='The ridge you came down.', under='The hollow, in shadow.'),
 ],
 "the nearest bowl is empty and there is a bare patch on the bank (the game puts the scrubbing stone and the basket there); the path off the right edge is clear.",
 {'right': 'TS10', 'back': 'TS05'}, cutouts=['scrubbing_stone', 'basket'])

room('TS07', 'Frost Combs', 'out', 3,
 "the shadow slope, already white with frost. Rows of thin upright grey stone slabs, each taller than a grown-up and thin as a "
 "door, run across the slope on the left and on the right, leaving the open middle clear and wide; their shady faces have fine "
 "carved ridges, thick with frost. At the foot of each row runs a narrow stone gutter lined with pale moss. The gutters join "
 "into one stone channel that runs away to the back right, towards a pale knoll. In the open middle, bare cold ground with no "
 "shelter at all. Far off at the back left, across a stream, golden terraces glitter in the last sun.",
 {'back': "a path runs back across a low stone bridge over the stream, towards the terraces", 'bottom': None},
 [T('combs', ['combs', 'comb', 'slabs', 'slab', 'standing stones'], 'left and right', 'fixed', 'thin upright grey stone slabs',
    'Thin stone slabs, taller than you, stand in rows like the teeth of a giant comb.',
    behind='The next row, and the next, all white.', under='Each slab is sunk deep in the rock.', inn='Solid stone, thin as a door.'),
  T('ridges', ['ridges', 'frost', 'crystals'], 'on the slabs', 'fixed', 'carved ridges, thick with frost',
    "Fine ridges are carved into each slab's shady face. Frost grows thickest along them. As you watch, new crystals spread.",
    inn='Frost, growing.', behind='The sunny face is smooth, with no frost.', under='The lowest ridges end at the gutter.'),
  T('gutters', ['gutter', 'gutters', 'moss'], 'foot of each row', 'fixed', 'a narrow stone gutter lined with pale moss',
    'At the foot of the slabs, a stone gutter lined with pale moss. A thin trickle of meltwater runs along it.', inn='Cold water, sliding over the moss.', behind='The slabs above them, white.', under='Fitted stone, sloping gently downhill.'),
  T('channel7', ['channel', 'water channel'], 'running to the back right', 'fixed', 'one stone channel',
    'The gutters join into one channel, a thin stream running away towards the pale knoll.', inn='A thin cold trickle, edged with frost.', behind='It runs on round the hill.', under='Stone, sloping down towards the knoll.'),
  T('open_ground', ['open ground', 'bare ground', 'shelter'], 'middle', 'fixed', 'bare cold ground with no shelter',
    'Open ground, with no shelter at all. The wind cuts across it, and frost grows fast.', inn='Cold, bare rock.', behind='Nothing stops the wind here.', under='Cracked rock, and frost thick in every crack.'),
  T('terraces7', ['terraces', 'gold'], 'far back left', 'far', 'golden terraces glitter',
    'Across the stream, the terraces glitter.', inn='Gold, glinting in the last sun.', behind='The hill rises behind them.', under='Across the stream, the foot of the steps.'),
  T('ilvo', ['ilvo', 'strider', 'dish', 'creature'], 'stepping between the combs', 'big', None, src='TP1',
    at='A wide dish on four thin legs steps carefully between the combs. One half of its water steams. The other half is ice.',
    under='Its legs end in wide flat pads.', behind='Steam drifting off into the dusk.',
    inn='Its water ripples, as if it is about to speak.', note="cut-out on sheet TP1"),
 ],
 "the middle is wide and empty (Ilvo walks there); the slabs are taller than a grown-up; the gutters have moss; nothing blocks the bottom path.",
 {'back': 'TS03', 'bottom': 'TS09'}, cutouts=['ilvo'])

room('TS08', 'Quiet alcove', 'out', 3,
 "a short path ends at a low rock bank. In the bank on the right, a deep recess, wind-sheltered, about as high as a child, its "
 "back wall set with one still glowsap panel glowing a low, steady amber; no frost inside the recess. At the recess's mouth, a rest "
 "stone: a squat stone pillar with a lantern-shaped hollow on top. On the left the rock bank rises, and frost lies on the open "
 "ground. It is very quiet here.",
 {'back': "a path runs back through a gap at the back, to a pale road"},
 [T('alcove', ['alcove', 'recess', 'nook', 'shelter'], 'right', 'gap', 'a deep recess, wind-sheltered',
    'A deep recess in the rock, out of the wind. No frost inside. No hum. Only quiet.',
    inn='Still air, a little warmth from the panel, and silence.', behind='The back of the recess, smooth and warm.', under='Its floor is dry, dusted with red.'),
  T('panel8', ['panel', 'glowsap', 'glow'], 'back of the recess', 'fixed', 'one still glowsap panel',
    'One glowsap panel, glowing low and steady. It is warm, and it makes no sound at all.', under='It is set into the rock.', inn='Old glowsap, holding the last of its light.', behind='Warm rock all round it.'),
  T('rest_stone8', ['rest stone', 'pillar', 'hollow'], 'at the mouth', 'fixed', 'a rest stone',
    'A rest stone, with a lantern-shaped hollow on top where a carrier could set a lantern down.',
    inn='A hollow just the shape of a lantern. Empty.', behind='The recess, sheltered.', under='It is set in the ground.'),
  T('bank', ['bank', 'rock bank', 'rocks'], 'left and right', 'fixed', 'a low rock bank',
    'A low bank of rock. Behind it, the wind goes by without you.', inn='Solid rock.', behind='Behind it, the wind goes by without you.', under='Rock, cracked and frosted.'),
  T('fessk8', ['fessk', 'grains', 'colony'], 'in the recess, once settled', 'big', None, src='TP2',
    at='Fessk has settled into a smooth, low mound. Its pebble eyes are half closed.', note="cut-out on sheet TP2, settled", inn='The grains are very still.', behind='The warm back of the recess.', under='Grains, settled and still.'),
 ],
 "the recess is deep and dry, with one glowing panel; no frost inside it; the way out is at the back.",
 {'back': 'TS09'}, cutouts=['fessk8'])

room('TS09', 'Lantern Road', 'out', 3,
 "a wide pale paved road curves across the picture, from the right edge, round the shoulder of a hill, and off the left edge. Two "
 "smooth grooves run side by side along the road, worn by sledge runners. Beside the road at the back, two rest stones, each a "
 "squat stone pillar with a lantern-shaped hollow on top. Lying on its side in the frost near the front left, off the road, an old "
 "wooden sledge as long as a child is tall: one runner cracked, and its rack of round lantern hoops empty. A narrow side path goes "
 "down to a sheltered spot at the bottom. At the back, a path climbs to a frosty slope with rows of standing stones.",
 {'left': None, 'right': None, 'back': None, 'bottom': None},
 [T('road9', ['road', 'lantern road', 'paving'], 'across the middle', 'fixed', 'a wide pale paved road',
    'A wide pale road. It curves gently round the hill instead of plunging down.', under='Paving stones, set deep.', inn='Its stones are worn smooth by sledges.', behind='It curves on round the shoulder of the hill.'),
  T('grooves9', ['grooves', 'runner grooves', 'tracks'], 'along the road', 'fixed', 'Two smooth grooves',
    'Two smooth grooves run side by side, worn into the paving by sledge runners. They lead all the way to the Spiral.',
    inn='Smooth, worn by thousands of trips.', behind='They run on, side by side, out of sight.', under='Smooth stone, polished by runners.'),
  T('rest_stones', ['rest stones', 'rest stone', 'pillar', 'hollow'], 'back, beside the road', 'fixed', 'two rest stones',
    'Rest stones stand beside the road, each with a lantern-shaped hollow on top.', inn='An empty, frosted hollow.', behind='Frost on their shady side.', under='Each is set deep beside the road.'),
  T('sledge', ['sledge', 'sled'], 'front left', 'big', 'an old wooden sledge',
    'An old wooden sledge lies on its side in the frost. One runner is cracked. Its rack of lantern hoops is empty.',
    under='Frost, and the grooves it slid out of.', inn='Empty hoops.', behind='Its broken runner sticks out behind.'),
  T('runner', ['runner', 'cracked runner'], 'on the sledge', 'fixed', 'one runner cracked',
    'A cracked runner. The sledge could not go on.', inn='The crack runs right through.', behind='The crack shows on both sides.', under='The frost under it is undisturbed.'),
  T('hoops', ['hoops', 'rack'], 'on the sledge', 'fixed', 'its rack of round lantern hoops empty',
    'Round hoops to hold lanterns on the ride. All empty.', inn='Empty, each just the size of a lantern.', behind="The sledge's rack, bare wood.", under='Their bottoms are worn by lantern bases.'),
  T('side_path', ['side path', 'path'], 'bottom', 'fixed', 'A narrow side path',
    'A narrow path goes down to a sheltered spot.', inn='Frost lies thinner here.', behind='It goes down to a sheltered spot.', under='Smaller paving, uneven.'),
 ],
 "the sledge lies off the road, low, near the front left; four ways out: left, right, back and bottom.",
 {'left': 'TS10', 'right': 'TS03', 'back': 'TS07', 'bottom': 'TS08'})

room('TS10', 'Spiral approach', 'out', 1,
 "the head of the valley, at the foot of a rounded knoll of pale, smooth stone, quite unlike the cracked purple rock everywhere else. "
 "In the open ground, a little back from the middle, a wide round pit opens in the rock, as wide as a house, with a ramp cut into "
 "its wall, curling down into the dark; warm mist rises from it, glowing orange where the low sun catches it. Two smooth grooves run "
 "across the ground and down into the pit along the ramp. The knoll rises at the back, with short steps cut into it, climbing to "
 "a squat mushroom-shaped stone cap on its top. In the knoll's face on the left, a round dark doorway the size of a door, with a "
 "shallow curved groove in the rock beside it where a round slab could roll. A stone channel runs along the foot of the knoll and "
 "into a round stone mouth in the hillside on the right.",
 {'left': "a path runs beside a stream off the LEFT edge of the picture, about three quarters of the way down",
  'right': "a wide pale road runs off the RIGHT edge of the picture, about three quarters of the way down",
  'back': "short steps climb the knoll at the back"},
 [T('pit', ['pit', 'spiral', 'hole', 'ramp'], 'middle', 'gap', 'a wide round pit',
    'A wide round pit opens in the rock. A ramp curls down its wall into the dark. Warm air rises out of it.',
    inn='Far down at the bottom: a dark round doorway, and beside it a great round slab, rolled back and waiting.', invites=('Lean over the edge', 'Mist curls up out of it.', 'The warmth touches your face.'), behind='The pale knoll rises behind it.', under='The ramp curls down and down into the dark.'),
  T('mist', ['mist', 'steam', 'warm air'], 'over the pit', 'fixed', 'warm mist rises from it',
    'Warm mist, glowing orange where the low sun catches it. You lean over the edge, and the warmth touches your face.', inn='Warm, damp air.', under='Warm air, rising from far below.', behind='The knoll, blurred by mist.'),
  T('grooves10', ['grooves', 'tracks'], 'into the pit', 'fixed', 'Two smooth grooves run across the ground',
    'The same two runner grooves from the road curl down the ramp and vanish below.', inn='Polished smooth by sledge runners.', behind='They come from the road behind you.', under='They follow the ramp all the way down.'),
  T('knoll', ['knoll', 'hill', 'pale stone'], 'back', 'fixed', 'a rounded knoll of pale, smooth stone',
    'Pale, smooth stone, rounded like a loaf. Nothing else in the valley looks like it.', inn='Solid pale stone, smooth as an egg.', behind='The valley ends behind it.', under='Its foot is wet where the mist settles.'),
  T('steps10', ['steps', 'stair'], 'back, up the knoll', 'fixed', 'short steps cut into it',
    'Short steps are cut into the knoll, up to the stone cap on top.', inn='Shallow steps, worn in the middle.', behind='They climb to the top.', under='Each step is cut into the knoll itself.'),
  T('cap_far', ['cap', 'mushroom', 'breathing stone'], 'top of the knoll', 'far', 'a squat mushroom-shaped stone cap',
    'On top of the knoll, a squat stone shape like a mushroom.', inn='Too far up to see into.', behind='Sky.', under='It sits right above the pit.'),
  T('outlet', ['round doorway', 'doorway', 'outlet', 'slab', 'round stone'], 'left, in the knoll face', 'fixed', 'a round dark doorway the size of a door',
    "A round slab of pale stone, set into the knoll's face. There is no handle on this side.",
    behind='Only the knoll.', inn='It is shut fast.',
    note="Marc's TS10 shows the slab shut; after the first escape the game shows TS10x (the slab rolled aside, the doorway open)", under='It sits in a curved groove in the rock.'),
  T('channel10', ['channel', 'water'], 'foot of the knoll', 'fixed', 'A stone channel runs along the foot of the knoll',
    'The stone channel from the combs runs along the foot of the knoll.', inn='Dry, frosted.', behind='It runs on into the hill.', under='Fitted stone, sloping down.'),
  T('mouth', ['mouth', 'round mouth', 'drain'], 'right, in the hillside', 'gap', 'a round stone mouth',
    'The channel disappears into the hill through a round stone mouth.',
    inn='Dark. Far inside, water drips, and something goes tunk.', invites=('Listen at the mouth', 'A faint sound comes out of it now and then.', 'Tunk... tunk... far away inside the hill.'), behind='The hill.', under='The channel slides into it.'),
 ],
 "the pit is in the open ground, not at an edge; the round doorway in the knoll's face is on the left, with a curved groove beside it; the steps go up the knoll at the back; paths leave by the left and right edges.",
 {'left': 'TS06', 'right': 'TS09', 'back': 'TS11', 'down': 'TC01', 'outlet': 'TC12'})
state('TS10x', 'TS10', 'Spiral approach, the outlet open (after the escape)', 1,
 "the round stone slab has rolled out of the round doorway in the knoll and stands beside it, and the doorway is open and dark.",
 "only the slab moved: beside the doorway, which is open. (Marc's Gemini made this one first; TS10, shut, was made from it.)",
 {'outlet': "The round slab stands rolled aside. The doorway is open: the way you came up from the Night Hall."})

room('TS11', 'Breathing Stone', 'out', 3,
 "the top of the pale knoll, smooth and windy. In the middle back, a squat stone cap like a mushroom: a domed stone top on four "
 "short stone legs, about as tall as a child, with a ring of round holes around its rim on the right side only, the side facing "
 "the wind. Under the cap, set into the rock, a round stone grate with exactly three thick stone bars that meet in the middle, "
 "like a hand with three fingers spread flat. Pale smooth stone all round, with frost in the hollows. The valley lies far below on "
 "the left.",
 {'bottom': "short steps go down off the BOTTOM edge of the picture, in the middle",
  'back': "a path runs back along the ridge through a gap at the back, towards grey fog"},
 [T('cap', ['cap', 'breathing stone', 'mushroom', 'dome'], 'middle back', 'fixed', 'a squat stone cap like a mushroom',
    'A domed stone cap on four short legs. Holes ring its rim, but only on the side facing the night wind.',
    under='Under the cap, a round grate is set into the rock.', behind='The night wind, cold, from the dark side of the sky.',
    inn='Wind rushes into its holes and is pushed down.'),
  T('legs', ['legs'], 'under the cap', 'fixed', 'four short stone legs', 'Four short stone legs, frosted on their windward side.', inn='Solid stone, short and thick.', behind='Wind whistles between them.', under='Each leg stands on the pale rock.'),
  T('cap_holes', ['holes'], 'rim of the cap, right side', 'gap', 'a ring of round holes',
    "Round holes, only on the wind's side.", inn='Wind rushes in, cold.', behind='The other side of the rim has no holes at all.', under='Each hole slants downward.'),
  T('grate', ['grate', 'bars', 'grill'], 'under the cap', 'fixed', 'a round stone grate with exactly three thick stone bars',
    'A round grate. Its three stone bars meet in the middle like a three-fingered hand spread flat. You hold your hand over it: cold air is pulling down into the hill.',
    inn='Dark. You put your ear close. From very far below: tunk... tunk...', under='A shaft, going down into the hill.', invites=('Listen at the grate', 'Cold air pulls at your hand.', 'From very far below: tunk... tunk...'), behind="The cap's shadow."),
  T('wind_dust', ['dust', 'wind'], 'drifting at the grate', 'fixed', None,
    'Specks of dust drift towards the grate and slip down into it.', note="drawn by the game: the moving dust", under='The grate.', inn='Only drifting dust.', behind='More dust, drifting in.'),
  T('valley11', ['valley', 'view'], 'far left', 'far', 'The valley lies far below',
    'The whole valley lies far below.', inn='The domes, the terraces, the combs, all small.', behind='The ridge where you landed.', under="The Spiral's mist, right below you."),
 ],
 "exactly three bars in the grate, meeting in the middle; holes on one side of the cap only; paths at the bottom and the back.",
 {'bottom': 'TS10', 'back': 'TS12'})

room('TS12', 'Fog ridge', 'out', 3,
 "a high bare ridge. Across the whole back, a thick, still bank of grey-white fog fills the far valley from the left edge to the "
 "right edge, higher than the hills. Deep inside the fog, a little right of the middle, one faint, blurred smudge of cold blue "
 "light, with no clear shape. A few frosted boulders stand at the sides. The ground ends at the back in a rocky edge above the fog.",
 {'bottom': None},
 [T('fog', ['fog', 'cloud', 'mist'], 'back', 'far', 'a thick, still bank of grey-white fog',
    'A thick bank of fog. It does not move, even in this wind.', behind='You cannot see past it.', inn='Grey, and grey, and grey.', under='It fills the valley right to the bottom.'),
  T('blue_light', ['light', 'blue light', 'shape', 'glimpse'], 'inside the fog', 'far', 'one faint, blurred smudge of cold blue',
    'For a moment, a cold blue light, deep inside the fog. Then it is gone.', note="a lead for a future visit (open)", inn='You cannot tell what it is.', behind='Fog, and more fog.', under='Fog.'),
  T('boulders', ['boulders', 'boulder', 'rocks'], 'sides', 'big', 'A few frosted boulders',
    'Frosted boulders, rounded by wind.', behind='Frost, and wind.', inn='Solid, and very cold.', under='Frozen to the rock.'),
  T('edge12', ['edge', 'cliff', 'drop'], 'back', 'fixed', 'a rocky edge above the fog',
    'The ground ends at a rocky edge. Below it, only fog.', inn='Cracked rock, crumbling at the lip.', behind='The fog bank.', under='A long drop into the fog.'),
 ],
 "the fog fills the back from edge to edge; one faint blue smudge, no clear shape (what is there is not decided); one way out, at the bottom.",
 {'bottom': 'TS11'})

# =========================================== THE CAVE =================================================================
room('TC02', 'Lantern wall', 'in', 1,
 "a huge round hall. The whole back wall, from the floor to far above, is a honeycomb of small six-sided niches in tall columns, "
 "thousands of them, each holding one round glowsap lantern. Most lanterns are dark; a few, here and there, glow a soft honey-gold, "
 "like embers. At the top of each column, a small smooth square stone plaque, blank. At the foot of each column, the floor is worn "
 "into a shallow dip. Through the archway in the right wall, far beyond, the edge of a dark chasm and, on its far side, a ledge "
 "with one huge dark lantern standing on it.",
 {'left': None, 'right': None, 'bottom': None},
 [T('lantern_wall', ['wall', 'lantern wall', 'honeycomb'], 'back wall', 'fixed', 'a honeycomb of small six-sided niches',
    'The walls of the great round hall rise far above you, honeycombed with thousands of lantern niches in tall columns.', behind='Solid rock.', inn='Thousands of niches, each holding one lantern.', under='At its foot, the floor is worn into dips.'),
  T('lanterns', ['lanterns', 'lantern'], 'in every niche', 'fixed', 'one round glowsap lantern',
    'Round glowsap lanterns, one in each niche. Most are dark. Scattered across the wall, a few still glow a soft honey-gold, like the last embers of a fire. Every rim carries a three-fingered print.',
    inn='Glowsap, dark or faintly gold.', under='Each sits in its niche.', note='the game draws them up close', invites=('Hum', 'A few lanterns still glow, like embers.', 'The nearest dark lanterns flicker, and the glowing ones brighten while you hold the note.'), behind='The back of each niche is smooth rock.'),
  T('columns', ['column', 'columns'], 'back wall', 'fixed', 'tall columns', 'The niches are set in tall columns, one column for each family.', inn='Lanterns, one above the other, far up.', behind="The hall's curved wall, holding them all.", under='Each column starts at a worn dip in the floor.'),
  T('plaques2', ['plaque', 'plaques', 'sign', 'family sign'], 'top of each column', 'fixed', 'a small smooth square stone plaque',
    'Above each column, a family sign is carved into the rock: a curl, a ladder, three dots, a leaf.', note='the game draws them: a curl, a ladder, three dots, a leaf', inn='Each sign is cut deep and sharp.', behind='Rock, with tool marks still in it.', under='Each sits at the top of its column.'),
  T('dips', ['dip', 'dips', 'worn floor'], 'foot of each column', 'gap', 'the floor is worn into a shallow dip',
    'At the foot of each column, the floor is worn into a shallow dip, where someone knelt again and again to hum.', inn='Smooth, worn stone.', behind='The column rises behind it.', under='Solid floor.'),
  T('curl_lantern', ['small lantern', 'smallest lantern', 'curl lantern'], 'in the curl column (close-up)', 'fixed', None,
    'One of the smallest lanterns in the curl column, still glowing. Its rim is sharp, hardly worn, and pressed into it is a small three-fingered print.',
    note="drawn by the game in the column's close-up", inn='Glowsap, glowing a little and steadily.', behind="The niche's smooth back.", under='Its niche is low, within reach of a child.'),
  T('far_ledge', ['ledge', 'far ledge', 'chasm', 'big lantern'], 'through the right archway', 'far', 'a ledge with one huge dark lantern',
    'Across a chasm, a ledge, and on it a huge dark lantern. From here, you cannot reach it.', after={'TC07b': 'Across the chasm, the great lantern glows now, lighting the far ledge.'}, inn='Too far to see into.', behind='Steps, going down out of sight.', under='The chasm, under it.'),
 ],
 "most lanterns dark, a few glowing; the plaques at the top of the columns are blank; the dips at the foot of the columns; through the right archway, the far ledge with a huge dark lantern. Keep that lantern dark here and in TC02b: once the child lights it (TC07b), the game draws its glow over this view.",
 {'left': 'TC01', 'right': 'TC03', 'bottom': 'TC04'})
state('TC02b', 'TC02', 'Lantern wall, bright after the hum', 1,
 "now nearly all the lanterns in the lower half of the wall glow a warm honey-gold, and the hall is filled with warm light. The far "
 "ledge beyond the right archway is a little clearer.",
 "the same niches and lanterns, only brighter; flick between the two: nothing moved.",
 {'lanterns': 'The lanterns glow honey-gold, brighter while the hum lasts.'})

room('TC01', 'Entrance ramp', 'in', 1,
 "the bottom of a wide ramp that curls down into the cave from the back. In the back wall, in the middle, a huge round doorway, "
 "taller than three children, with orange daylight and mist beyond it; beside it on the left, a deep curved groove in the floor "
 "where a great round slab could roll. Two smooth runner grooves come down the ramp and run across the floor towards the right. In "
 "the floor just in front of the doorway, a round flat stone, sunk a little lower than the rest. Small glowsap lanterns sit in "
 "niches high on the walls, glowing dimly.",
 {'back': "in the back wall, the huge round doorway (up the ramp, to daylight)", 'right': None},
 [T('round_door', ['doorway', 'round doorway', 'entrance', 'daylight'], 'back middle', 'gap', 'a huge round doorway',
    'A huge round doorway, with the last of the daylight beyond it.', inn='The last of the daylight.',
    note="after the first descent the slab (TP6) has rolled across it: 'The great slab fills it. There is no handle on this side.'", behind='The ramp, curling up to the dusk.', under='A deep sill, worn by many feet.'),
  T('slab_groove', ['groove', 'slab groove'], 'left of the doorway', 'gap', 'a deep curved groove in the floor',
    'A deep curved groove in the floor, worn smooth by something heavy rolling.', inn='Smooth stone.', behind='It curves round to the doorway.', under='Smooth stone, deeper at the middle.'),
  T('entrance_slab', ['slab', 'round slab', 'great slab', 'door'], 'in the groove, then across the doorway', 'big', None, src='TP6',
    at='A round slab of stone as tall as a house. There is no handle on this side.', under='It sits in its groove.', behind='Behind it, the ramp, and the dusk.',
    note="cut-out on sheet TP6; it rolls shut on the first descent (thoom)", inn='Stone right through, heavier than a house.'),
  T('click_stone', ['stone', 'flat stone', 'click', 'sunk stone'], 'floor, before the doorway', 'fixed', 'a round flat stone, sunk',
    'A round flat stone in the floor, sunk a little. It clicked under your foot.', under='It is set in the floor, a little loose.', inn='It goes down a little when you step on it.', behind='Its edge is a thin dark ring.'),
  T('grooves_c1', ['grooves', 'runner grooves', 'tracks'], 'across the floor', 'fixed', 'Two smooth runner grooves',
    'The runner grooves from the road run on into the cave.', inn='Smooth runner tracks.', behind='They come down the ramp behind you.', under='Polished smooth.'),
  T('ramp', ['ramp'], 'back', 'fixed', 'a wide ramp', 'A wide ramp curls up towards the surface.', inn='Two runner grooves, side by side.', behind='It curls up out of sight.', under='Its paving is worn smooth.'),
  T('lanterns_c1', ['lanterns', 'niches'], 'high on the walls', 'fixed', 'Small glowsap lanterns',
    'Small lanterns sit in niches high on the walls, glowing dimly.', inn='Old glowsap, still holding a little light.', behind='The back of each niche, blackened a little by old light.', under='Their niches are cut deep into the rock.'),
  T('tunk', ['sound', 'tunk', 'noise'], 'somewhere ahead', 'fixed', None,
    'Somewhere ahead in the dark, a slow sound repeats: tunk... tunk...', note="a sound, no picture", under='It is only a sound, somewhere ahead in the dark.', behind='It is only a sound, somewhere ahead in the dark.', inn='It is only a sound, somewhere ahead in the dark.'),
 ],
 "the round doorway is in the middle of the back wall with daylight in it; the curved groove is on its left (the game rolls the slab along it); the archway on the right.",
 {'right': 'TC02'}, cutouts=['entrance_slab'])

room('TC03', 'Shelves and pool', 'in', 1,
 "where the whole village slept. Wide stone sleeping shelves run along the left wall and the back, at a child's knee and waist "
 "heights, each long block with a smooth blank stone plaque on its front, with worn, faded striped reed mats lying on them. In the "
 "middle right of the floor, a round pool of still dark water edged with stone, reflecting gold. Where the pool's rim dips on its "
 "right, a small stone lip where water drips, and below it, an empty stone pivot set in the floor. From the pivot, a stone channel "
 "runs along the floor towards the right archway; near the middle of it, a clear gap where a long piece of the channel is missing, "
 "with a puddle of water and wet dark stone at the gap. Beside the pool on the left, a short clay spout runs from the pool's rim to "
 "a shallow stone wash basin, with a short gap in the spout too.",
 {'left': None, 'right': None},
 [T('shelves', ['shelves', 'shelf', 'beds', 'sleeping shelves'], 'left wall and back', 'fixed', 'Wide stone sleeping shelves',
    "Wide stone shelves ring the pool. The whole village slept here, close to the lanterns' warmth.",
    under='Solid stone blocks.', behind='The wall, warm from the lanterns nearby.', inn='Mats, and dust.'),
  T('mats', ['mats', 'mat', 'reed mats'], 'on the shelves', 'big', 'worn, faded striped reed mats',
    'Worn reed mats with faded stripes, stuck to the stone with age.',
    under='Under one mat, in the back corner: a small humming top.', inn='Woven reed.', invites=('Lift the mat', 'One corner of a mat bulges a little.', 'A small humming top.'), behind="The shelf's back edge."),
  T('plaques3', ['plaque', 'sign', 'family sign'], 'front of each shelf', 'fixed', 'a smooth blank stone plaque',
    "Each family's shelf carries its sign.", note='the game draws them', inn='Each sign is cut deep.', behind='The shelf.', under="Each is set into its shelf's front."),
  T('humming_top', ['top', 'humming top', 'toy'], 'under a mat, back corner', 'carry', None, src='TP4',
    at='A small spinning top of stone and glowsap. When it spins, it hums.', note="cut-out on sheet TP4", invites=('Spin the top', 'Its band of glowsap catches the light.', 'It hums, low and steady, and the nearest lanterns brighten.'), inn='Stone, with a ring of glowsap.', behind='A glowsap band runs right round it.', under='Its point is worn smooth from spinning.'),
  T('pool', ['pool', 'water'], 'middle right', 'fixed', 'a round pool of still dark water',
    'A deep pool of stored water, still and dark, full of gold reflections.', inn='Deep, clear, very cold.', under='Water.', behind='Its far rim, and the shelves.'),
  T('drip_lip', ['lip', 'drip', 'overflow'], 'right edge of the pool', 'fixed', 'a small stone lip where water drips',
    'Where the pool spills over, water drips slowly from a stone lip.', inn='Wet stone, worn by drips.', behind='The pool.', under='A stone bowl balanced on a pivot.'),
  T('bowl_pivot', ['pivot', 'bowl', 'tipping bowl'], 'below the drip', 'fixed', 'an empty stone pivot',
    'A stone pivot under the drip, with a stone bowl balanced on it.', note='the game draws the tipping bowl', inn='A smooth socket for the bowl to rock in.', behind='The channel leads away.', under='It is set in the floor.'),
  T('tipping_bowl', ['tipping bowl', 'bowl'], 'on the pivot', 'big', None, src='TP4',
    at='A stone bowl balanced on a pivot. Water drips in. When it fills, it tips with a tunk, empties into a channel, and swings back.',
    inn='Water, slowly filling.', note="cut-out on sheet TP4, upright and tipped", behind='The channel.', under='Its pivot.'),
  T('channel3', ['channel', 'drain'], 'along the floor to the right', 'fixed', 'a stone channel',
    'A stone channel runs from the bowl towards the chasm.', inn='Water, as far as the gap.', behind='It runs on towards the chasm.', under='Fitted stone.'),
  T('gap3', ['gap', 'leak', 'broken', 'missing piece'], 'middle of the channel', 'gap', 'a clear gap where a long piece of the channel is missing',
    'A long piece of the channel is missing. The water spills out here and is lost.', inn='Wet stone. The water soaks away.', behind='The channel goes on beyond it, dry.', under='Wet floor.'),
  T('puddle', ['puddle', 'wet stone'], 'at the gap', 'fixed', 'a puddle of water', 'A puddle spreads from the leak.', inn='Shallow water.', behind='It spreads towards the wall.', under='Wet stone.'),
  T('spout', ['spout', 'clay spout'], 'left of the pool', 'fixed', 'a short clay spout',
    'A small clay spout runs from the pool to a wash basin. Water trickles along it.', inn='A trickle of clear water.', behind='The basin.', under='Clay, cracked.'),
  T('basin', ['basin', 'wash basin'], 'left of the pool', 'fixed', 'a shallow stone wash basin',
    'A shallow wash basin. A thin trickle runs into it from the little clay spout.', inn='A little cold water, and a ring of gold glowsap dust round the edge.', behind='The pool.', under='Stone, set in the floor.', note="127, the builder: Marc's TC03 shows water in the basin"),
 ],
 "the pivot under the drip is empty (the game puts the bowl there); the gap in the channel is clear and long; the small clay spout has a short gap; the mats are on the shelves.",
 {'left': 'TC02', 'right': 'TC06'}, cutouts=['humming_top', 'tipping_bowl'])

room('TC04', 'Sledge bay', 'in', 1,
 "a low, wide bay where the lantern sledges were kept. Three old wooden sledges, each as long as a child is tall, stand in a row "
 "along the left wall, each with a rack of empty round lantern hoops. One more spare sledge lies upside down near the front left, "
 "its runners in the air, with a dark gap under it. On the back wall, to the right of the archway, a stone rack with three empty "
 "shelves, one above the other. Runner grooves in the floor lead in from the back archway.",
 {'back': None, 'right': None},
 [T('sledges', ['sledges', 'sledge', 'sleds'], 'left wall', 'big', 'Three old wooden sledges',
    'Old wooden sledges stand in a row, each with a rack of lantern hoops.', under='Runners, resting in their grooves.',
    inn='Empty hoops.', behind='Their ropes hang from pegs in the wall.'),
  T('spare_sledge', ['spare sledge', 'flat sledge', 'sledge'], 'front left, lying flat', 'big', 'One more spare sledge lies upside down',
    'A spare sledge lies flat on the floor, apart from the others.',
    under='In the dark gap under it: a small clay tag, fallen from a runner.', inn='Its hoops are empty.', invites=('Look under the sledge', 'There is a dark gap under it.', 'A small clay tag.'), behind='Its hoops lie on the floor.'),
  T('runner_tag', ['tag', 'runner tag', 'clay tag'], 'under the spare sledge', 'carry', None, src='TP6',
    at='A small clay tag with a hole for a cord. A family sign is stamped on it.',
    note='cut-out on sheet TP6; optional find; the game draws it', inn='Baked clay.', behind='Its cord hole is worn round.', under='Its back is plain.'),
  T('rack', ['rack', 'shelves', 'channel pieces'], 'back wall, right', 'fixed', 'a stone rack with three empty shelves',
    'A stone rack. Spare pieces of stone channel rest on it: a short one, a middle one and a long one.',
    behind='A cold wall, with a crack running up it.', note='the game draws them: short, middle and long', inn='Spare pieces of channel, waiting.', under='Its lowest shelf sits on the floor.'),
  T('pieces', ['pieces', 'channel piece', 'short piece', 'long piece', 'middle piece'], 'on the rack', 'carry', None, src='TP4',
    at='Spare pieces of stone channel, cool and heavy, worn smooth inside.',
    note="cut-outs on sheet TP4; taking one never uses it up: it can go back on the rack", inn='A U-shaped trough, dry.', behind='Their ends are cut square.', under='Smooth outside, worn inside.'),
  T('grooves_c4', ['grooves', 'tracks'], 'floor', 'fixed', 'Runner grooves in the floor', 'Runner grooves lead in across the floor.', inn='Smooth runner tracks.', behind='They lead back to the hall.', under='Polished stone.'),
 ],
 "the rack's three shelves are empty (the game puts the pieces there); the spare sledge is upside down with a dark gap under it; ways out at the back and on the right.",
 {'back': 'TC02', 'right': 'TC05'}, cutouts=['runner_tag', 'pieces'])

room('TC05', 'Listening nook', 'in', 1,
 "a small round nook. In the back wall, on the left, an open archway; beside it on the right, a tall stone grille of thick upright "
 "bars, and through it a view into a dark chasm with a far wall; beyond the grille hang long stone chime bars on cords. Against the "
 "left wall, a low stone bench with a dark gap under it. In the right wall, a heavy round stone door, shut, with no handle on this "
 "side.",
 {'left': None, 'back': "in the back wall, on the left, the open archway"},
 [T('grille', ['grille', 'bars', 'grill'], 'back wall, right', 'fixed', 'a tall stone grille of thick upright bars',
    'A tall stone grille. Through its bars: the chasm, and the far wall.', inn='The chasm. Cold air rises.', behind='The chasm, and cold air rising from it.', under='Its bars go down into the floor.'),
  T('chimes', ['chimes', 'chime bars', 'chime'], 'beyond the grille', 'fixed', 'long stone chime bars',
    'Long stone chime bars hang beyond the grille. Their sound carries here, high and low.', note="the sound of the bridge's chimes", invites=('Listen', 'Their sound carries here.', 'One high, one low, now and then.'), inn='Long stone bars, chipped at their ends.', behind='The far wall.', under='The chasm falls away beneath them.'),
  T('chasm5', ['chasm', 'far wall'], 'through the grille', 'far', 'a view into a dark chasm', 'A dark chasm splits the hall.', inn='Cold air, rising.', behind='The far wall.', under='Dark.'),
  T('bench', ['bench', 'seat'], 'left wall', 'fixed', 'a low stone bench',
    'A low stone bench, worn smooth.', under='In the dark under the bench: a small clay tile.', behind="The nook's round wall, close and quiet.", invites=('Look under the bench', 'The bench has a dark gap under it.', 'A small clay tile.'), inn='Solid stone, worn smooth on top.'),
  T('practice_tile', ['tile', 'practice tile', 'small tile'], 'under the bench', 'carry', None, src='TP6',
    at='A small clay tile, pressed by a small hand.',
    note='cut-out on sheet TP6; found here or shown by the lit map, given once only; the game draws its marks', inn='Baked clay.', behind='Its edges are a little uneven.', under='Its back is rough clay.'),
  T('bolted_door', ['door', 'round door', 'stone door'], 'right wall', 'fixed', 'a heavy round stone door, shut',
    'A heavy stone door, shut fast. There is no handle on this side.', behind='Something holds it from the other side.',
    note="state TC05b: the door stands open, after it is unbolted from the passage", inn='It is shut.', under='A worn stone sill.'),
 ],
 "the grille is beside the archway, not in it; the bench has a dark gap under it; the door on the right is shut and has no handle.",
 {'left': 'TC04', 'back': 'TC06', 'right': 'TC12'}, cutouts=['practice_tile'])
state('TC05b', 'TC05', 'Listening nook, the door open', 1,
 "the heavy round stone door in the right wall now stands open, swung back, showing a narrow, dim passage beyond with steps going "
 "up.",
 "only the door changed: it is open, with a passage beyond.",
 {'bolted_door': 'The heavy door stands open. A narrow passage leads up.'})

room('TC06', 'Bridge landing', 'in', 1,
 "the edge of a deep chasm that splits the hall; the chasm runs right across the picture behind the open floor, with a far ledge "
 "beyond it. In the chasm, in the middle back, a tall round stone pillar rises from the depths. At its top, two stone collars, "
 "smooth and blank. From the upper collar, a long stone arm reaches straight towards us and rests on our landing, at the back of "
 "the floor; from the lower collar, a second long arm reaches away to the far ledge. Three worn steps on the pillar join the two "
 "arms. Where the near arm meets our landing, an empty stone frame like a doorway, taller than a child. Far down at the pillar's "
 "foot, a stone water wheel, still. On the left of the open floor, a stone lever as tall as a child, with a flat stone ring set in "
 "the floor round its foot, smooth and blank. On the right, at the chasm's edge, a stone flap where a channel ends, dry, and a "
 "dry stain along the floor leading back towards the left archway. Beside the lever, at knee height, a small square stone table "
 "with a flat smooth top. Hanging from a post at the landing's edge, a single chime stone, chipped. On the far ledge: a huge dark "
 "lantern, and a dark opening covered by a stone grate.",
 {'left': None, 'bottom': None, 'back': "the near bridge arm, across the chasm, at the back"},
 [T('chasm', ['chasm', 'drop', 'edge'], 'across the back', 'gap', 'a deep chasm',
    'A deep chasm splits the hall in two. You cannot see the bottom.', inn='Cold air, and darkness.', behind='The far ledge.', under='Dark, and far down, a still water wheel.'),
  T('pillar', ['pillar', 'column'], 'middle back, in the chasm', 'fixed', 'a tall round stone pillar',
    'A tall stone pillar rises out of the depths. Two long arms turn on collars at its top.', inn='Solid stone, wet near its foot.', behind='The far ledge.', under='Far down, the water wheel.'),
  T('collars', ['collars', 'collar', 'notches'], 'top of the pillar', 'fixed', 'two stone collars',
    'Two stone collars, each cut with notches, the upper one and the lower one.', note='the game draws them up close: six on the upper, eight on the lower', inn='Stone, cut with notches all round.', behind="The pillar's far side.", under='The pillar.'),
  T('near_arm', ['near arm', 'arm', 'bridge', 'upper arm'], 'from the pillar to our landing', 'fixed', 'a long stone arm reaches straight towards us',
    'The near arm rides high. Its end climbs like a stair from this landing up to the pillar.', inn='Solid stone, worn smooth on top by feet.', behind='The pillar.', under='A long way down into the dark.'),
  T('far_arm', ['far arm', 'lower arm', 'teeth'], 'from the pillar to the far ledge', 'fixed', 'a second long arm reaches away',
    'The far arm rides low. It reaches the far ledge.', inn='Solid stone. Its far end is a row of stone teeth.', behind='The far ledge.', under='Darkness, and a cold draft rising.'),
  T('pillar_steps', ['steps', 'pillar steps'], 'on the pillar', 'fixed', 'Three worn steps on the pillar',
    'Three worn steps on the pillar lead down from one arm to the other.', inn='Three worn steps.', behind='The pillar.', under='Nothing but the drop.'),
  T('gate_frame', ['frame', 'gate', 'gateway'], 'where the near arm lands', 'fixed', 'an empty stone frame like a doorway',
    'A stone gate, taller than you, shut. Its face is polished where hands rested while someone waited.',
    behind='The bridge arm.', note="the gate is a cut-out (TP4) that rises when the bridge latches", inn='The gate.', under='A stone sill, grooved for the gate.'),
  T('gate', ['gate'], 'in the frame', 'big', None, src='TP4', at='A stone gate, shut, its face polished smooth.', note="cut-out on sheet TP4", inn='Heavy stone, polished on one face.', behind='The bridge arm.', under='Its foot sits in a groove.'),
  T('wheel', ['wheel', 'water wheel'], 'far down at the pillar\'s foot', 'far', 'a stone water wheel, still',
    "Far down at the pillar's foot, a water wheel. It is not turning.", inn='Too far down to see clearly.', behind="The pillar's foot.", under='Dark water, far down.'),
  T('lever', ['lever'], 'left', 'fixed', 'a stone lever as tall as a child',
    'A stone lever beside the gate. Nothing moves until it is pulled.', inn='Solid stone, its handle polished by hands.', behind='The gate.', under='Its foot sits in the counting ring.'),
  T('ring', ['ring', 'counting ring', 'holes', 'peg'], 'round the lever\'s foot', 'fixed', 'a flat stone ring set in the floor',
    'Around the lever runs a counting ring, with one hole for each cave minute, and a stone marker sitting at the start.', note='the game draws them up close', inn='Small round holes, each worn smooth.', behind='The lever.', under='Floor stone.'),
  T('flap', ['flap', 'channel end'], 'right, at the edge', 'fixed', 'a stone flap where a channel ends, dry',
    "At the chasm's edge, a stone flap where the channel ends. It is dry.", inn='Dry stone.', behind="The channel's end.", under='The drop, where the water would fall.'),
  T('stain', ['stain', 'trail', 'water trail'], 'floor, towards the left archway', 'fixed', 'a dry stain along the floor',
    'A dry water stain runs back across the floor, the way the channel came.', inn='A pale line, where water used to run.', behind='It leads back towards the sleeping shelves.', under='Floor stone.'),
  T('model', ['model', 'table', 'little bridge', 'small bridge'], 'beside the lever', 'fixed', 'a small square stone table',
    'On a knee-high stone table, a tiny bridge: two little arms on one little pillar. Its stone is polished by small hands.',
    under='A low stone foot, worn by small knees.', note='the game draws it', inn='A tiny bridge, two little arms on one little pillar.', behind='The lever.'),
  T('chime', ['chime', 'chime stone', 'high chime'], 'at the landing\'s edge', 'fixed', 'a single chime stone, chipped',
    'A high chime stone, chipped from countless strikes. It faces the sleeping shelves.', inn='Chipped stone.', behind='Its post.', under='The chime hangs out over the drop.'),
  T('far_ledge6', ['far ledge', 'ledge', 'big lantern', 'grate'], 'across the chasm', 'far', 'On the far ledge',
    'On the far ledge: a huge dark lantern, and a grate over a dark opening, breathing cold.', after={'TC07b': 'On the far ledge, the great lantern glows now.'}, inn='Too far to see into.', behind='The rock wall.', under='The chasm wall, sheer and dark.'),
 ],
 "two arms only, one high, one low; the collars are blank (the game draws the notches); the stone frame is empty (the game puts the gate there); the lever's ring and the knee-high table are smooth and blank; the lantern on the far ledge is dark (after TC07b the game draws its glow over it).",
 {'left': 'TC03', 'bottom': 'TC05', 'back': 'TC07'}, cutouts=['gate'])

room('TC07', "Keeper's ledge", 'in', 1,
 "a ledge on the far side of a chasm, along the chasm wall. At the front, the end of a stone bridge arm comes in from the bottom "
 "edge. In the left wall, an opening with stone steps curving down out of sight. In the back wall, in the middle, a dark round "
 "opening covered by a stone grate of exactly three thick bars meeting in the middle, with cold mist breathing from it; under it, a "
 "stone trough worn smooth; on the wall beside it, an empty stone hook. In front of the back wall, on the left, a huge round "
 "glowsap lantern on a stone stand, as tall as two children, dark. Beside it, a keeper's stone seat, and next to the seat a lower "
 "stone step, worn smooth, just right for a child. Along the back wall, at a child's eye height, a long row of small square clay "
 "tiles set into the wall, each smooth and blank, with one empty slot at the left end, near the top of the steps. A narrow groove "
 "in the floor runs from under the grate along to the right. The right wall, near the back, is in deep shadow, where a low "
 "doorway can only just be made out, closed by a heavy stone shutter that is down, with a smooth blank stone panel above it and a "
 "stone lever beside it. On the floor between the seat and the lantern, a few flat stepping stones and some higher steps, worn by "
 "small feet.",
 {'left': "in the left wall, the opening with steps curving down", 'bottom': "at the front, the end of the bridge arm runs down off the bottom edge of the picture",
  'right': "in the right wall, near the back, the low doorway with its shutter"},
 [T('bridge_end', ['bridge', 'arm', 'bridge arm'], 'front', 'fixed', 'the end of a stone bridge arm',
    'The far arm of the bridge, locked in place. The way back is open.', inn='Stone, scuffed by many crossings.', behind='The pillar.', under='Empty air, and far below, the wheel.'),
  T('steps_down', ['steps', 'stair', 'opening'], 'left wall', 'fixed', 'stone steps curving down',
    'Steps curve down along the chasm wall, towards a gold glow.', inn='Each step is worn in the middle.', behind='They curve away out of sight.', under="The chasm's edge runs along them."),
  T('grate7', ['grate', 'bars', 'air shaft', 'shaft'], 'back middle', 'fixed', 'a stone grate of exactly three thick bars',
    'The air shaft breathes cold through a round grate, close enough to touch. Three bars meet in the middle. They are scraped bright in a curve, at just the height of the far arm.',
    inn='A shaft going up into the dark. You have seen this grate before, from above.', behind='The air shaft.', under='A trough, worn smooth by melted ice.'),
  T('trough', ['trough'], 'under the grate', 'fixed', 'a stone trough worn smooth', 'A stone trough, worn smooth by melted ice.',
    inn='A little ice.', behind='The grate.', under='Floor stone.'),
  T('hook', ['hook'], 'beside the grate', 'fixed', 'an empty stone hook', 'A stone hook. A hand scraper hangs on it.', note='the game draws it', inn='Stone, worn smooth where a handle hung.', behind='A wet patch on the wall, from the shaft.', under='The trough.'),
  T('scraper', ['scraper', 'hand scraper'], 'on the hook', 'carry', None, src='TP4',
    at='A hand scraper: a flat stone blade on a short wooden handle. For the frost the teeth missed.', note="cut-out on sheet TP4", inn='Stone and wood.', behind='Its handle is wrapped in cord.', under='Its blade is worn thin.'),
  T('great_lantern', ['great lantern', 'huge lantern', 'big lantern', 'lantern'], 'left of the back wall', 'big', 'a huge round glowsap lantern',
    'A huge lantern, as tall as two of you. Dark.', under='A heavy stone stand.', inn='Dark glowsap, deep as a pond.',
    note="state TC07b: bright after the hum", invites=('Hum', 'It is so big. It must have lit the whole ledge.', 'The glow comes slowly, rising from its base like water filling a jar.'), behind="The keeper's seat."),
  T('seat', ['seat', "keeper's seat", 'chair'], 'beside the lantern', 'fixed', "a keeper's stone seat",
    "A keeper's seat, worn smooth by long watches.", behind="The lantern's stand.", inn='Worn into a smooth hollow by sitting.', under='Its foot is carved from the ledge itself.'),
  T('low_step', ['low step', 'step', 'small step'], 'beside the seat', 'fixed', 'a lower stone step',
    'A low stone step beside the seat, worn smooth. Just the right height for a child to sit on.', inn='Worn smooth on top.', behind='The seat.', under='It is part of the ledge.'),
  T('tile_row', ['tiles', 'tile row', 'row', 'record'], 'along the back wall', 'fixed', 'a long row of small square clay tiles',
    'Along the wall, clay tiles stamped with family signs record the watches in order. Every family took its turn.',
    behind='Each tile sits snug in its slot in the wall.', note='the game draws the signs', inn='Tiles, set side by side, each in its slot.', under='The floor.'),
  T('empty_slot', ['slot', 'empty slot', 'gap'], 'left end of the tile row', 'gap', 'one empty slot',
    'At the end of the row, one slot is empty.', inn='Empty. A tile is missing.', behind="The slot's back is smooth and clean.", under="The slot's floor, dusty."),
  T('face_down_tile', ['tile', 'fallen tile', 'face-down tile'], 'on the steps, three steps down', 'carry', None, src='TP6',
    at='A single clay tile lies face down on the steps.', under='Its face is pressed against the stone.',
    note="cut-out on sheet TP6, face down and face up; it can go into the empty slot", invites=('Turn the tile over', 'Only its plain back shows.', 'The curl sign, a small three-fingered handprint, and a jar, scratched in one corner.'), inn='Baked clay.', behind='The steps.'),
  T('groove7', ['groove', 'floor groove', 'draft'], 'floor, running right', 'fixed', 'A narrow groove in the floor',
    'A groove in the floor. The cold draft from the shaft slides along it.', inn='A cold draft, sliding along.', behind='It runs to the low doorway.', under='Floor stone.'),
  T('low_doorway', ['doorway', 'low doorway', 'door'], 'right wall, near the back', 'gap', 'doorway can only just be made out',
    'A low doorway at the end of the ledge, with a shape carved above it: the outline of a jar.',
    inn='The shutter is down. Colder air seeps under it.', note='state TC07c: the shutter is held open; the run itself is the close-up TU3; the game draws it: a jar', behind='A long, low, cold room.', under='A stone sill.'),
  T('panel7', ['panel', 'carving', 'jar'], 'above the low doorway', 'fixed', 'a smooth blank stone panel above it',
    'Above the doorway, the outline of a jar is carved into the rock.', note='the game draws it', inn='The jar is cut clean and deep.', behind="The ledge's back wall.", under='The doorway.'),
  T('shutter7', ['shutter', 'stone shutter'], 'in the low doorway', 'fixed', 'a heavy stone shutter that is down',
    'A heavy stone shutter fills the low doorway.', under='It sits tight on the sill.',
    behind='A long, low, cold room.', note="state TC07c: held open by the keeper's catch", inn='Heavy stone, cold through.'),
  T('shutter_lever', ['lever', 'shutter lever'], 'beside the low doorway', 'fixed', 'stone lever beside it',
    'A stone lever beside the doorway, its handle worn by many hands.', inn='Solid stone, its handle worn by many hands.', behind="The doorway's edge.", under='Its foot is set in the floor.'),
  T('stepping', ['stepping stones', 'game', 'hops', 'higher steps'], 'between the seat and the lantern', 'fixed', 'a few flat stepping stones and some higher steps',
    'Flat stones and higher steps in the floor between the seat and the lantern, worn by small feet. Someone played here.', note='the game shows it up close', inn='Small worn patches, where feet landed again and again.', behind='The great lantern.', under='Floor stone.'),
 ],
 "the grate has exactly three bars; the tiles are blank with one empty slot at the left; the great lantern is dark; the low doorway at the far right is only just visible.",
 {'left': 'TC08', 'bottom': 'TC06', 'right': 'TC09'}, cutouts=['scraper', 'face_down_tile'])
state('TC07b', 'TC07', "Keeper's ledge, the great lantern lit", 1,
 "the huge lantern now glows bright gold-white, lighting the whole ledge warmly, and the low doorway in the right wall, with its "
 "shutter down, is now clearly seen.",
 "only the light changed: the lantern glows, the doorway at the right shows clearly; flick between the two: nothing moved.",
 {'great_lantern': 'The great lantern glows, rising from its base like water filling a jar. The whole ledge is lit.'})
state('TC07c', 'TC07b', "Keeper's ledge, the shutter held open", 1,
 "the heavy stone shutter in the low doorway in the right wall is now held up at the top of the doorway by a stone catch, and "
 "the doorway stands open, showing a long, low, frosty room beyond.",
 "only the shutter changed: held up, the doorway open; the lantern still glows.",
 {'shutter7': "The shutter is held up by the keeper's catch. The way stays open.", 'low_doorway': 'The low doorway stands open. Cold air flows through it.'}, screen='TC07')

room('TC08', 'Watch steps', 'in', 3,
 "the foot of stone steps that curve down along a chasm wall, ending on a small round landing. In the back wall, a huge round stone "
 "door, taller than two children, with no handle and no gap; its seams are sealed with thick layers of golden glowsap, like the "
 "rings inside a tree trunk, glowing faintly; in its centre, a smooth round patch, blank. On the right, the steps climb up and away "
 "off the right edge. Along the right wall beside the steps, small niches, each holding a neat stack of clay tiles tied with cord, "
 "fresher near the top, paler and more worn lower down. Against the left wall, a stone pot and a long-handled ladle, crusted with "
 "hardened glowsap. In the left wall, a shallow niche holding a flat empty stone frame, wider than it is tall, with a pale smooth "
 "back that glows faintly.",
 {'right': "on the right, the steps climb up and away off the right edge of the picture"},
 [T('sealed_door', ['door', 'sealed door', 'round door'], 'back wall', 'fixed', 'a huge round stone door',
    'A huge round door, taller than two Oshari. No handle, no gap, nothing to push.', behind='Nobody knows.',
    inn='It is sealed.', under='A round stone landing.'),
  T('seal', ['seal', 'rings', 'glowsap seal', 'layers'], 'round the door', 'fixed', 'sealed with thick layers of golden glowsap',
    'The seal around the door is made of thin rings of glowsap, built up like the rings inside a sunpine trunk. Someone added a new layer again and again.',
    inn='Ring after ring after ring.', note='the game draws the glow', invites=('Hum', 'The seal glows faintly already.', 'The seal brightens, layer by layer, from the edge in.'), behind='The rock.', under='The door.'),
  T('centre', ['print', 'handprint', 'hand', 'centre'], 'centre of the door', 'fixed', 'a smooth round patch, blank',
    "At the door's centre, a handprint with four fingers glows steadily. No layer touches it.", note='the game draws it', inn='The print is pressed deep, and glows.', behind='The door.', under='The door.'),
  T('watch_steps', ['steps', 'stair'], 'right', 'fixed', 'the steps climb up and away', 'The steps climb back up along the chasm wall to the ledge.', inn='Each step is worn in the middle.', behind='The rock wall.', under='On one side, the steep drop.'),
  T('niches8', ['niches', 'stacks', 'tile stacks', 'tiles'], 'right wall', 'fixed', 'a neat stack of clay tiles tied with cord',
    'Niches line the wall, each holding a neat stack of clay tiles tied with cord. Near the top they look fresh. Lower down they are paler, and their cords have crumbled to dust.',
    inn='Family signs, in order, over and over.', behind='The back of each niche is dusty.', under='The steps.'),
  T('pot', ['pot', 'stone pot'], 'left wall', 'big', 'a stone pot', 'A stone pot, crusted with hardened glowsap.', inn='Hardened glowsap, gold and dull.', behind='Gold drips, dried on the wall.', under='The floor, stained gold.'),
  T('ladle', ['ladle'], 'left wall', 'big', 'a long-handled ladle', 'A long-handled ladle, crusted gold. It is stuck fast to the pot.',
    note="stuck: not carried", inn='Its bowl is full of hard gold.', behind='A gold smear on the wall.', under='The pot.'),
  T('map_frame', ['frame', 'map', 'panes', 'map frame'], 'niche in the left wall', 'fixed', 'a flat empty stone frame',
    'An empty frame in a niche, with a pale back that glows faintly. Thin glowing panes lean beside it.',
    inn='A faint light from behind.', note='the game shows them up close', behind='A faint light glows behind it.', under="The niche's floor."),
 ],
 "the door's centre patch is blank (no hand: the game draws four fingers); the tile stacks are in niches; the frame is empty; one way out, up the steps on the right.",
 {'right': 'TC07'})

room('TC09', 'Cold Store', 'in', 3,
 "a long, low room, very cold, frost furring the walls. Stone shelves run the length of the back wall, in sections, each with a "
 "smooth blank plaque at its end; on them, rows of round stone jars with golden glowsap lids, frosted. On the lowest shelf, three "
 "jars split open by cold. In the left wall, near the back, the low doorway we came in by, with a heavy stone shutter held up in its top "
 "by a stone catch. Near it, on the left of the open floor, a stone post as high as a child's chest with an empty bracket on top, and on the "
 "wall behind it a stone rack with empty round hollows of different sizes; at the post's foot, a low worn step. In the floor by "
 "the doorway, a groove with two flat stone flaps. In the back wall, on the right, a narrow heavy stone door, white with thick "
 "frost, and a round empty socket cut in the stone beside it. In the right wall, an open doorway with cold mist sinking over an "
 "edge beyond it.",
 {'left': "in the left wall, the doorway with the shutter held up", 'right': None,
  'back': "in the back wall, on the right, the narrow frosted door"},
 [T('store_shelves', ['shelves', 'shelf'], 'back wall', 'fixed', 'Stone shelves run the length of the back wall',
    'Stone shelves run the length of the room, a section for each family.', behind='Frosted wall.', inn='Jars, row after row.', under='Frost on the floor.'),
  T('jars', ['jars', 'jar', 'stone jars'], 'on the shelves', 'big', 'rows of round stone jars with golden glowsap lids',
    'Round stone jars with glowsap lids, furred with frost.', inn='Under a lid: dried sunpine nuts, still crisp, packed between layers of reed. Another holds flat dark cakes of boiled sap.',
    under='The shelf.', invites=('Lift a lid', 'The lids are glowsap, faintly warm.', 'Dried sunpine nuts, still crisp, between layers of reed.'), behind='More jars.'),
  T('nuts', ['nuts', 'sunpine nuts', 'food'], 'in the jars', 'carry', None, src='TP5',
    at='Dried sunpine nuts, still crisp.', note="from 'lid off, full of dried nuts' on sheet TP5", inn='Each nut is crisp and dry.', behind='More nuts.', under='Reed.'),
  T('sap_cake', ['cake', 'sap cake'], 'in the jars', 'carry', None, src='TP5',
    at='A flat dark cake of boiled-down sap. Sweet, and very hard.', note="cut-out on sheet TP5", inn='Dark and sticky in the middle.', behind='More cakes, stacked.', under='Reed.'),
  T('split_jars', ['split jars', 'cracked jars', 'broken jars'], 'lowest shelf', 'big', 'three jars split open by cold',
    'On the lowest shelf, jars split open by cold. The keeper had to keep this room cold, but not too cold.', inn='Frozen, spoiled.', behind='Frost, thick on the back of the shelf.', under='Frost.'),
  T('plaques9', ['plaque', 'sign', 'family sign'], 'end of each section', 'fixed', 'a smooth blank plaque',
    'A family sign marks each section of shelf.', note='the game draws them', inn='Each sign is cut deep.', behind="The shelf's end.", under='The shelf.'),
  T('shutter9', ['shutter', 'catch'], 'left doorway', 'fixed', 'a heavy stone shutter held up',
    "The shutter, held up by the keeper's catch. The way back stays open.", inn='Solid stone, heavy.', behind='The ledge, and the chasm.', under='The doorway.'),
  T('post', ['post', 'balance', 'share balance', 'bracket'], 'left of the open floor', 'fixed', 'a stone post as high as a child',
    'The share balance: a long stone beam on a post, with a wide pan at each end.', note='the game draws the beam', inn='Stone, cold to the touch.', behind='The weight rack.', under='Its foot is set in the floor.'),
  T('balance', ['balance', 'beam', 'pans', 'pan'], 'on the post', 'big', None, src='TP5',
    at='A long stone beam with a wide pan hanging at each end. The pans are wide enough for you to stand in.', note="cut-out on sheet TP5", inn='Empty pans, worn smooth.', behind='The weight rack.', under='Its post.'),
  T('weight_rack', ['rack', 'weights', 'weight rack'], 'wall behind the post', 'fixed', 'a stone rack with empty round hollows',
    'A rack of stone weights of different sizes, each marked with notches that show how heavy it is.',
    behind='The frosted wall of the store.', note='the game draws them', inn='Weights, each in its own hollow.', under='The floor.'),
  T('weight_stones', ['stones', 'weight stones', 'weight', 'stone'], 'in the rack', 'carry', None, src='TP5',
    at='Stone weights, cold and heavy, each marked with notches that show how heavy it is.',
    note="cut-outs on sheet TP5; the lift's whole supply", inn='Heavy stone, all the way through.', behind='Their backs are plain.', under='Their bottoms are flat.'),
  T('low_step9', ['step', 'low step'], 'foot of the post', 'fixed', 'a low worn step',
    "At the end of the balance, a low worn step, the same height as the child's step on the ledge.", inn='Worn smooth on top.', behind='The balance.', under='It is part of the floor.'),
  T('flaps', ['flaps', 'flap', 'groove'], 'floor by the doorway', 'fixed', 'two flat stone flaps',
    'Two stone flaps in the floor groove by the door. The cold draft spills through them.', inn='Cold air, pouring in.', behind='The doorway.', under='The groove, running under the door.'),
  T('frost_door', ['door', 'frosted door', 'latch'], 'back wall, right', 'fixed', 'a narrow heavy stone door, white with thick frost',
    'A narrow door, frozen shut under thick frost.', behind='Frozen fast.', note="state TC09b: thawed and open", inn='Frost, thick as a blanket.', under='A frozen sill.'),
  T('socket', ['socket', 'hole'], 'beside the frosted door', 'gap', 'a round empty socket',
    'A round socket is cut into the stone beside the frozen door. Something warm was kept in it once.', inn='Empty, and frosted.', behind='The frozen door.', under='Frost.'),
  T('mist_edge', ['mist', 'edge', 'doorway'], 'right wall', 'gap', 'cold mist sinking over an edge',
    'At the end of the room, cold air pours over an edge and sinks into the dark.', inn='A deep well.', behind='A great wheel, above a well.', under='Cold air, sinking.'),
 ],
 "the shutter is held up in the left doorway; the post's bracket and the rack's hollows are empty; the frosted door and its socket are on the right of the back wall; the open doorway on the right.",
 {'left': 'TC07', 'right': 'TC10', 'back': 'TC12'}, cutouts=['nuts', 'sap_cake', 'balance', 'weight_stones'])
state('TC09b', 'TC09', 'Cold Store, the latch door open', 3,
 "the frosted door in the back wall now stands open, its frost melted and dripping, showing a narrow dim passage beyond with steps "
 "going up. The round socket beside it is still empty.",
 "only the door changed; the socket is still empty (the game puts the insert in it).",
 {'frost_door': 'The door stands open, dripping. A narrow passage leads up.'})

room('TC10', 'Lift Well', 'in', 3,
 "the rim of a deep square well that fills the middle of the floor. Above the well, a great stone wheel on a thick axle, with "
 "braided cords running over it and hanging down on both sides. On the front of the axle, a large round stone dial face, smooth "
 "and blank. On the left of the well, a narrow side shaft where the cords on that side hang down. Beside the wheel on the right, a "
 "tall stone brake lever, and a crank handle on the wheel. Far below in the well, a lower room glows faintly with a few lanterns "
 "and rows of jars. Cold mist lies on the floor.",
 {'left': None},
 [T('well', ['well', 'shaft', 'hole'], 'middle', 'gap', 'a deep square well',
    'The floor ends at the rim of a square well. Far below, a few lanterns still glow.', inn='A long way down, a second storeroom.', behind='The wheel.', under='A long way down, a second storeroom.'),
  T('wheel10', ['wheel', 'great wheel', 'axle'], 'above the well', 'fixed', 'a great stone wheel on a thick axle',
    'A great stone wheel turns on an axle above the well, with braided cords running over it.', inn='Solid stone, grooved for the cords.', behind='The rock wall.', under='The well.'),
  T('cords', ['cords', 'ropes', 'cord'], 'over the wheel', 'fixed', 'braided cords',
    'Thick braided cords: the platform hangs on one side, the counterweight bin on the other.', inn='Thick braids, stiff with cold.', behind='The wheel.', under='They run down into the well.'),
  T('dial', ['dial', 'needle'], 'front of the axle', 'fixed', 'a large round stone dial face',
    'A stone needle on the axle leans towards whichever side is heavier.', note='the game draws the needle', inn='A round stone face behind the needle.', behind='The wheel.', under='The axle.'),
  T('side_shaft', ['side shaft', 'bin shaft'], 'left of the well', 'gap', 'a narrow side shaft',
    'A narrow side shaft, right beside you. The counterweight bin hangs in it.', inn='The bin, or its cords.', behind="The shaft's wall, slick with frost.", under='A long drop.'),
  T('bin', ['bin', 'counterweight', 'box'], 'in the side shaft', 'big', None, src='TP5',
    at='The counterweight bin, a stone box on braided cords.', inn='Stone, cold and bare.',
    note="cut-out on sheet TP5", behind="The shaft's wall.", under='Its cords, and the shaft.'),
  T('platform', ['platform', 'lift', 'deck'], 'in the well', 'big', None, src='TP5',
    at='The lift platform: a square deck of sunpine wood in a stone frame, with notches cut into its frame.',
    note='cut-out on sheet TP5; the game draws them', inn='Sunpine planks, worn smooth.', behind='Its cords.', under='The well.'),
  T('bench10', ['bench', 'seat'], 'right wall', 'fixed', None,
    'A low stone bench by the wall, worn smooth where keepers sat and waited for the lift.',
    under='Frost, swept into the corner.', behind='The well room\'s cold wall.', inn='Solid stone, cold to sit on.',
    note='seen in the picture (TC10.webp), not asked by its box'),
  T('brake', ['brake', 'lever', 'brake lever'], 'right', 'fixed', 'a tall stone brake lever',
    'A brake lever beside the wheel. It holds everything still.', inn='Stone, its handle polished bright.', behind='The wheel.', under='Its foot is set in the floor.'),
  T('crank', ['crank', 'handle'], 'on the wheel', 'fixed', 'a crank handle',
    'A crank on the wheel. It turns only when the two sides weigh exactly the same.', inn='Its handle is worn by hands.', behind='The axle.', under='The wheel.'),
  T('below', ['below', 'deep store', 'jars'], 'far below', 'far', 'a lower room glows faintly',
    'Far below: another storeroom, larger, with rows and rows of jars.', inn='Too far down to see clearly.', behind='More shelves.', under='Darker still.'),
 ],
 "the dial face is large and blank; the side shaft on the left is empty (the bin is a cut-out); the well is open in the middle; one door, on the left.",
 {'left': 'TC09', 'down': 'TC11'}, cutouts=['bin', 'platform'])

room('TC11', 'Deep Store', 'in', 3,
 "a bigger storeroom deep below, colder still. Rows of stone shelves with many round jars run along the back and the left walls; a "
 "few small lanterns glow dimly. In the back middle, the bottom of a lift well: a square stone landing, with cords hanging down "
 "from far above. On the right, a heap of old grey weight stones, frozen together and to the floor with thick frost. Beside the "
 "heap, a low stone shelf, empty, and in front of it a small stone holder shaped like a cradle, empty.",
 {'back': "at the back middle, the lift landing (the only way out, up)"},
 [T('deep_shelves', ['shelves', 'jars'], 'back and left', 'big', 'Rows of stone shelves with many round jars',
    "Rows and rows of jars. Most of the Long Night's food was kept down here, where the coldest air settles.", inn='Nuts and sap cakes, frozen hard.', behind='The coldest rock in the whole cave.', under='Frost.'),
  T('landing11', ['landing', 'lift', 'cords'], 'back middle', 'fixed', 'a square stone landing',
    "The lift's landing. The cords rise far above you into the dark.", inn='The well rises far above.', behind='The cords.', under='The bottom of the well.'),
  T('heap', ['heap', 'old stones', 'pile'], 'right', 'fixed', 'a heap of old grey weight stones, frozen together',
    'A heap of old weight stones, left by keepers who rode up with jars. They are frozen together, and to the floor.',
    under='Frozen fast.', inn='Frost between the stones.', behind='A corner, thick with frost.'),
  T('exchange_shelf', ['shelf', 'exchange shelf', 'low shelf'], 'beside the heap', 'fixed', 'a low stone shelf, empty',
    'A low stone shelf, long like a bench, beside the heap.', inn='Bare stone.', behind="The store's back wall.", under='The floor.'),
  T('holder', ['holder', 'cradle', 'insert holder'], 'in front of the shelf', 'fixed', 'a small stone holder shaped like a cradle',
    'A small holder shaped like a cradle. A short round plug of stone rests in it.', note='the game draws it', inn='A short round plug of stone.', behind='The shelf.', under='The floor.'),
  T('insert', ['insert', 'warming insert', 'plug'], 'in the holder', 'carry', None, src='TP5',
    at='A short round plug of stone with a glowsap core. It is warm, and notches are cut into its side.',
    note="cut-out on sheet TP5, cold and warm", inn='A glowsap core, warm.', behind='Its far side is the same.', under='Its base is flat.'),
  T('lanterns11', ['lanterns', 'lantern'], 'walls', 'fixed', 'a few small lanterns glow dimly', 'A few small lanterns, still glowing.', inn='Old glowsap, still holding a little light.', behind='The back of each niche, warm.', under='Their niches.'),
 ],
 "the heap is clearly frozen into one lump (it cannot be taken); the shelf and the holder are empty; the landing is at the back.",
 {'up': 'TC10'}, cutouts=['insert'])

room('TC12', 'Service passage', 'in', 3,
 "a narrow, sloping service passage. In the back wall, a steep stone stair climbs to a round opening in the ceiling at the top, "
 "with dim orange daylight beyond it. In the left wall, a heavy stone door, shut, with a thick stone bar resting across it in two "
 "stone hooks. On the right wall, a tall narrow stone locker with a closed stone door, frosted and plain.",
 {'bottom': None, 'left': "in the left wall, the heavy barred door", 'back': "in the back wall, the stair up to the round opening"},
 [T('stair12', ['stair', 'steps', 'up'], 'back wall', 'fixed', 'a steep stone stair', 'A steep stair climbs towards a line of daylight.', inn='Steep steps, worn in the middle.', behind='The passage, sloping down.', under='It is cut from the rock itself.'),
  T('hatch_opening', ['opening', 'hatch', 'daylight', 'outlet'], 'top of the stair', 'gap', 'a round opening in the ceiling',
    'A round hatch at the top of the stair, with a thin line of daylight round its edge.',
    inn='The dusk, and the pale knoll.', note="the hatch is a cut-out (TP6, the outlet slab, seen from inside)", invites=('Push the hatch', 'A thin line of daylight shows round its edge.', 'It rolls aside. Cold air and dusk light pour in.'), behind='The dusk, and the pale knoll.', under='The stair.'),
  T('barred_door', ['door', 'heavy door', 'side door'], 'left wall', 'fixed', 'a heavy stone door, shut',
    'A heavy stone door, barred shut from this side.', behind='A nook, perhaps. Cold air seeps through.', note="state TC12b: open", inn='It is shut.', under='A worn sill.'),
  T('bar', ['bar', 'bolt', 'hooks'], 'across the door', 'big', 'a thick stone bar resting across it',
    'A thick stone bar rests across the door in two stone hooks.', under='The hooks.', invites=('Lift the bar', 'It rests in two hooks.', 'It comes up, and the door is free.'), inn='Solid stone, heavy.', behind='The door.'),
  T('locker', ['locker', 'cupboard'], 'right wall', 'fixed', 'a tall narrow stone locker',
    'A tall, narrow stone locker, frosted shut.', inn='Frost has sealed its door.',
    behind='The passage wall.', under='Frost.'),
 ],
 "the stair at the back with daylight at the top; the bar across the door on the left; the locker is plain and closed.",
 {'bottom': 'TC09', 'left': 'TC05', 'back': 'TS10'})
state('TC12b', 'TC12', 'Service passage, the side door open', 3,
 "the thick stone bar is lifted off and leans against the wall beside the door, and the heavy door in the left wall stands open, "
 "showing a small round nook beyond, with a stone bench.",
 "only the door and the bar changed.",
 {'barred_door': 'The side door stands open. Beyond it, a small round nook.', 'bar': 'The stone bar leans against the wall.'})

# =========================================== CLOSE-UP BACKDROPS =======================================================
close('TU1', 'The channel, close up (the water feed)', 2, 'TC03 (the channel and the drip spout)',
 "The place: a stone water channel up close, as if kneeling beside it. It runs straight across the picture from the left edge to "
 "the right edge, seen exactly from the side, at eye height, about a third of the way down. It is a U-shaped trough of "
 "purple-grey stone, worn smooth inside, with pale moss at its joints. In the middle, a long piece is missing: a clear gap about "
 "two fifths of the picture wide, with a flat floor of bare rock under it. No water at all. No marks, notches or lines on the "
 "channel. Behind it, the cave wall, dim. Below it, plain smooth stone floor down to the bottom edge, empty.",
 "the channel is seen exactly from the side; the gap is wide and plain; no water; no marks.",
 ['the water feed and its example: the game draws the marks along the channel, the water, and the pieces (TP4) set in the gap'])
close('TU2', 'The bridge from above (the bridge and its model)', 2, 'TC06',
 "The place: looking straight down from high above into a deep chasm. Across the bottom of the picture, the edge of our landing; "
 "across the top, the edge of the far ledge; between them, dark depth with faint blue mist. In the exact middle, the round top of a "
 "stone pillar, with two wide flat stone rings around it, one inside the other, both smooth and blank. No arms, no bridge: the "
 "game draws them.",
 "the pillar top is in the exact middle; two flat rings, blank; no arms.",
 ['the bridge preview: the game draws both arms turning, the notches, the counting ring, the chimes; the model bridge uses it too'])
close('TU3', 'The passage from the side (the shutter and the stepping game)', 2, 'TC07 to TC09',
 "The place: a low stone passage seen exactly from the side, like a cut-away, running from the left edge to the right edge. Its "
 "floor is one flat plain band of stone across the whole picture, about two thirds of the way down, empty. At the right end, a "
 "doorway with a heavy empty stone frame at its top, and no shutter in it. At the left end, the wall of the ledge. The rock above "
 "and below the passage is plain and dim.",
 "the passage floor is empty and flat from end to end (the game draws the treads, the slabs and the beat lights); the doorway frame on the right has no shutter.",
 ['the shutter: the game draws the steep treads, the flat slabs, the five beat lights and the shutter (TP5)', 'the stepping game on the ledge'])
close('TU4', 'The share balance, close up', 4, 'TC09',
 "The place: a wall of the Cold Store up close. In the middle, a stone post as high as a child's chest, with an empty bracket on "
 "top. On the right, on the wall, a stone rack with empty round hollows of different sizes. Behind, soft and out of focus, "
 "frosted shelves of jars. The floor in front is plain and empty.",
 "the bracket and the hollows are empty; the floor is plain.",
 ['the lift\'s example: the beam and pans (TP5) on the post, a jar and the stones (TP5) on the pans; the game draws the notches'])
close('TU5', 'The lift, close up', 4, 'TC10',
 "The place: the lift up close, from the front. At the top, the lower half of a great stone wheel on its axle, with braided cords "
 "running down from both sides; on the axle's front, a large round stone dial face, smooth and blank. Down the left, a narrow "
 "stone shaft, empty. Down the right, the open well, empty. A brake lever stands at the far right. Plain dim rock between.",
 "the dial face is large and blank; the shaft and the well are empty (the bin and the platform are cut-outs).",
 ['the lift: the bin, the platform and the stones (TP5); the game draws the needle'])
close('TU6', 'The map frame, close up (optional)', 4, 'TC08',
 "The place: a flat stone frame set into a rock wall, seen straight on, filling most of the picture; it is wider than it is tall. "
 "Inside the frame, a smooth pale back panel, glowing faintly from behind. No grid, no lines, no panes.",
 "the frame is seen straight on; its inside is plain and pale.",
 ['the map panes: the game draws the grid and the panes'])
close('TU7', 'The sun cradle from above', 2, 'TS03',
 "The place: looking straight down into a sun cradle, outdoors at dusk: a round shallow stone bowl filling the middle of the "
 "picture, with a wide, smooth, blank rim all round, a thin stone rod standing up at one edge of the rim, and an empty round "
 "hollow in the middle, the size of a lantern. Low orange light from the left. Frosty purple-grey rock round the bowl.",
 "the rim is smooth and blank (the game draws the notches and the rod's shadow); the hollow is empty.",
 ['charging the lantern for Ilvo: the game draws the notches, the shadow and the lantern (TP3)'])

# =========================================== MAGENTA SHEETS ===========================================================
sheet('TP1', 'Ilvo, the Dusk Strider', 2, f"{ILVO} (Ilvo) and `TS01` (the look)",
 "Ilvo, the creature from the attached Frost Combs picture: a wide, shallow dish of pale grey-white shell, carried level on four "
 "very thin, jointed, pale legs that end in wide, flat, round pads. No head, no face, no eyes. In the dish, a layer of water: the "
 "half towards the left steams, and the half towards the right is cracked ice, with a clear line between them. It stands about "
 "three times as tall as a child of about eight, its dish at the top. Draw it six times, all the same size: standing still, from the front; standing "
 "still, from the side; walking to the left, one front leg lifted; walking to the right, one front leg lifted; leaning its dish down "
 "low and tilted towards us, as if listening, with ripples in the water; and standing, with a small glowing lantern sitting in the "
 "middle of the dish, on the line between the steam and the ice.",
 "the same Ilvo six times, the same size; four legs; no head; steam on the left half, ice on the right half. Its size hangs on your decision D2 (Ilvo's size): this box follows your picture.",
 ['standing, front', 'standing, side', 'walking left', 'walking right', 'listening, dish lowered', 'with the lantern'])
sheet('TP2', 'Fessk, the colony', 2, f"{FESSK} (Fessk) and `TS05` (the look)",
 "Fessk, from the attached picture: a colony of thousands of tiny rust-red grains clinging together, with a few tiny pale sparks "
 "of static, and two smooth grey pebbles with pale stripes for eyes. Piled up, it is about as big as a crouching child. Draw it "
 "eight times: piled in a soft heap, eyes looking at us; the heap, eyes looking left; the heap, eyes looking right; stretched into "
 "a long rope reaching to the right; half poured into a round hole in a flat stone, only its eyes and a little heap left; spread "
 "out in a low, loose scatter with the two pebbles peeking out; settled in a smooth, calm dome shape, eyes half closed; and, apart, "
 "a thin trickle of rust-red grains falling, as from a hole in a wall.",
 "the same two striped pebbles every time; rust-red, not magenta-red: the edges must be clear against the background.",
 ['heap, looking at us', 'heap, looking left', 'heap, looking right', 'rope', 'pouring into a hole', 'scatter (the nearby pile)', 'settled (in the alcove)', 'trickle'])
sheet('TP3', 'Things on the surface', 2, "`TS03` and `TS05` (the look)",
 "these things, separately: a portable Oshari lantern, three times: dark and empty; half full, glowing faintly gold; full, glowing "
 "bright gold-white. The lantern is about as tall as a child's forearm is long: a round cage of dark stone ribs filled with clear "
 "honeycomb panels of glowsap, with a carrying loop of braided cord on top. A sun cradle: a curved stone bowl on a short stone "
 "pivot, about as high as a child's waist, just big enough to hold that lantern, with a thin stone rod standing up from one edge "
 "and a smooth blank rim; draw it twice, turned to the left and turned to the right, and once more with the bright lantern sitting "
 "in it. A reed basket, its weave stiff and grey with age. A flat scrubbing stone with a smooth, worn top. A small chip of "
 "hardened glowsap, glowing faintly.",
 "the three lanterns are the same lantern; the cradle's rim is blank; the scrubbing stone's top is smooth (the game draws three finger grooves).",
 ['lantern dark', 'lantern half', 'lantern full', 'cradle turned left', 'cradle turned right', 'cradle with the lantern (placed)', 'basket', 'scrubbing stone', 'glowsap chip'])
sheet('TP4', 'Things in the near hall', 2, "`TC02` and `TU1` (the look, and the channel to match)",
 "these things, separately: three spare pieces of stone channel, exactly the same U-shaped trough as in the attached channel "
 "picture and seen exactly from the side: a short one, as long as a child's forearm; a middle one, twice as long; a long one, three "
 "times as long. Two small pieces of pale clay spout, seen from the side: a short one, and one twice as long. A stone bowl on a "
 "short pivot, as big as a mixing bowl: once upright, and once tipped far over to the right. A small spinning top of stone with "
 "a glowing glowsap band: once lying on its side, and once spinning upright, a little blurred. A tall, flat stone gate slab, taller "
 "than a child, with a polished face, seen from the front. Two flat stone rings, each as wide as a dinner plate, with grips worn "
 "smooth, faces smooth and blank. A hand scraper: a flat stone blade on a short wooden handle.",
 "the channel pieces are side views of the same trough, short, twice as long, three times as long (the game sets their exact lengths); the rings are blank.",
 ['channel short', 'channel middle', 'channel long', 'clay spout short', 'clay spout long', 'bowl upright', 'bowl tipped', 'top lying', 'top spinning', 'gate', 'collar ring A', 'collar ring B', 'hand scraper'])
sheet('TP5', 'Things in the far hall', 2, "`TC02` (the look)",
 "these things, separately: five rounded blocks of grey stone, each with one smooth, flat, blank face towards us: the biggest as "
 "big as a loaf of bread, then one a little smaller, then smaller, then smaller, and the smallest as big as an egg. A "
 "counterweight bin: an open-topped stone box hanging from four braided cords that meet above it, seen from the front, empty. A "
 "lift platform: a square deck of sunpine planks in a stone frame, hanging from four cords that meet above it, with a rail on one "
 "side and a crank on the rail, seen from the front, empty. A warming insert, a short round plug of stone with a glowsap core, "
 "twice: dark and cold with frost on it, and glowing warm. A round stone jar with a golden glowsap lid: once closed, and once with "
 "its lid off, full of dried nuts between layers of reed. A flat dark cake of boiled sap. A share balance: a long stone beam with "
 "a wide, shallow stone pan hanging from each end, three times: level, tipped down on the left, tipped down on the right. A "
 "heavy, flat stone shutter slab, wider than it is tall, seen from the front.",
 "five stone sizes with blank faces (the game draws the notches); the bin and the platform are empty; the three balances are the same balance.",
 ['stone biggest', 'stone 2', 'stone 3', 'stone 4', 'stone smallest', 'bin', 'platform', 'insert cold', 'insert warm', 'jar closed', 'jar open', 'sap cake', 'balance level', 'balance left down', 'balance right down', 'shutter'])
sheet('TP6', 'Slabs, tiles and tags', 2, "`TC02` (the look)",
 "these things, separately: a huge round stone slab like a millstone, seen from the front, rough on its face, as tall as a house "
 "(draw it big). A smaller round slab of pale, smooth stone, the size of a door, seen from the front. Three small square clay "
 "tiles: one face down, its back rough and plain; one face up, its face smooth and blank; and one smaller tile, face up, smooth "
 "and blank. A small clay tag with a hole for a cord, its face smooth and blank.",
 "the tiles and the tag are blank (the game draws the signs, the handprint and the jar mark).",
 ['entrance slab', 'outlet slab', 'tile face down', 'tile face up', 'practice tile', 'runner tag'])

# sheets each thing's cut-out comes from (for the visible-things check: the words must be in that sheet's box)
CUT_WORDS = {
 'chip': 'small chip of hardened', 'working_cradle': 'A sun cradle', 'spare_lantern': 'a portable Oshari lantern',
 'scrubbing_stone': 'A flat scrubbing stone', 'basket': 'A reed basket', 'ilvo': 'Ilvo, the creature', 'fessk': 'Fessk, from the attached',
 'fessk8': 'settled in a smooth, calm dome', 'entrance_slab': 'a huge round stone slab', 'outlet': 'A smaller round slab',
 'humming_top': 'A small spinning top', 'tipping_bowl': 'A stone bowl on a short pivot', 'runner_tag': 'A small clay tag',
 'pieces': 'three spare pieces of stone channel', 'practice_tile': 'one smaller tile', 'gate': 'A tall, flat stone gate slab',
 'scraper': 'A hand scraper', 'face_down_tile': 'one face down', 'shutter7': 'stone shutter slab', 'nuts': 'full of dried nuts',
 'sap_cake': 'A flat dark cake', 'balance': 'A share balance', 'weight_stones': 'five rounded blocks of grey stone',
 'bin': 'A counterweight bin', 'platform': 'A lift platform', 'insert': 'A warming insert',
}

# =========================================== WRITE THE VISIBLE-THINGS LIST ===========================================
def screens():
    return [c for c in ORDER if PICS[c]['kind'] in ('out', 'in')]

def visible():
    out = {'about': ("Every thing a child can see in each Tamber screen, or read about in its words, with what it answers to look at, "
                     "look under, look behind and look in. carry: carry / big / fixed / gap / far. painted_in: the picture code whose "
                     "box asks for it (a screen, or a magenta sheet for a cut-out); null: the game draws it. paint: the words of that "
                     "box. Looking at a thing never tells what is under it: that is the child's own find. The four answers are "
                     "lines a child reads, in the drafts' voice (second person, present, what you see, hear and touch): every one is a "
                     "DRAFT for the story editor. No job asks, help or feedback lines here. The Tamber thread, 8 December 2026. [Proposal]"),
           'look': LOOK, 'screens': {}}
    for c in sorted(screens()):
        p = PICS[c]
        states = {k: PICS[k] for k in ORDER if PICS[k].get('screen') == c}
        rows = []
        for t in p['things']:
            src = t['src'] or (c if t['paint'] else None)
            paint = t['paint'] if t['src'] is None else CUT_WORDS.get(t['id'])
            row = dict(id=t['id'], words=t['words'], where=t['where'], carry=t['carry'],
                       painted_in=src, paint=paint, at=t['at'], under=t['under'], behind=t['behind'], **{'in': t['inn']})
            row['invites'] = (dict(verb=t['invites'][0], hint=t['invites'][1], find=t['invites'][2]) if t['invites'] else None)
            if t['after']: row['after'] = t['after']
            if t['note']: row['note'] = t['note']
            row['draft'] = 'story editor'
            for sk, sp in states.items():
                if t['id'] in sp['things_change']:
                    row.setdefault('states', {})[sk] = sp['things_change'][t['id']] or 'gone in this state'
            rows.append(row)
        out['screens'][c] = dict(name=p['name'], exits=p['exits'], states=list(states), things=rows)
    out['everywhere'] = {}
    for where, lst, code in (('outdoor', OUT_COMMON, 'TS01'), ('cave', IN_COMMON, 'TC02')):
        out['everywhere'][where] = dict(painted_in_every=code[:2] + ' screens (the style paragraph)', things=[
            dict(id=t['id'], words=t['words'], where=t['where'], carry=t['carry'], painted_in=code, paint=t['paint'], at=t['at'],
                 under=t['under'], behind=t['behind'], **{'in': t['inn']}, invites=None, draft='story editor') for t in lst])
    return out

V = visible()
os.makedirs('design/tamber', exist_ok=True)
json.dump(V, open(VJSON, 'w'), indent=1, ensure_ascii=False)

def esc(s): return s.replace('|', '/')
md = ["# What a child can see in each Tamber screen", "",
      "**Date:** 8 December 2026. **From:** the Tamber thread. **For:** whoever builds Tamber, and the main thread.",
      "**The data:** `tamber_visible_things.json`, beside this file, made by `checks/tamber_promptbook.py` (the same table as the prompt book).",
      "Everything is **[Proposal]**. The places and things are Marc's [Source: his Tamber package]; the sentences are new.", "",
      "## Why", "",
      "Marc, 2 December: \"Anything that mentions in a description... it must be something that we can look at.\" So every thing in a Tamber "
      "picture, and every thing its words name, answers look at, look under, look behind and look in. Looking at a thing never does the "
      "looking under for the child.", "",
      "## The rules of the list", "",
      "- `carry`: **carry** (the child can take it), **big** (it moves or can be used, but is too big to take), **fixed**, **gap** (a space to look into), **far** (seen across the valley or the chasm).",
      "- `painted_in`: the picture whose box asks for it. A thing on a magenta sheet (TP1 to TP6) is a cut-out the game places, moves or takes away. `null`: the game draws it (a sign, a handprint, a needle, a sound), or Gemini painted it though no box asked for it (its `note` says so; for example the bench in TC10).",
      "- `states`: what a thing says in a second picture of the same screen (TS05b, TS10x, TC02b, TC05b, TC07b, TC07c, TC09b, TC12b).",
      "- **Signs, handprints, notches and beads are drawn by the game,** so they match everywhere (the review, section 2.8).",
      "- **Finds under things** (the lantern behind the rest stone, the top under a mat, the tag under the sledge, the tile under the bench) are in `under` or `behind` only.",
      "- **Every line is a draft for the story editor** (Marc, 8 December: Tamber has a real story and culture). They use the drafts' own words (glowsap, sunpines, the Long Day, the tunk, the family cords and beads, the kneeling dips), second person and present: what you see, hear and touch, and a sign of who lived here. No job asks, no help, no feedback, and no line names the maths: those come later from Marc's drafts.",
      "- `note` is for the builder, never for the child: who draws a thing, and when it changes.",
      "- `invites` [Proposal, for Marc's decision 4 with the main thread: one tap does the natural thing; at most two buttons, only where a thing invites it, in its own verb]: `null`, or the button's verb, the hint in the picture or the words that makes a child wonder, and the find. A typed look is still answered by the four lines.",
      "- `after`: a far view that changes when something happens on another screen (the great lantern lit in TC07b seen from TC02 and TC06; the domes' chord after TS05b). The painted view stays as it is; the game draws the change over it.",
      "- **No answer says only \"nothing\".** A plain thing gets a small true line about it. No line is used more than five times (the check counts).", "",
      "## Count", "", "| Screen | Things | Carry | Cut-outs | Drawn by the game |", "|---|---|---|---|---|"]
tot = [0, 0, 0, 0]
for c, s in V['screens'].items():
    n = len(s['things']); ca = sum(t['carry'] == 'carry' for t in s['things'])
    cu = sum(1 for t in s['things'] if t['painted_in'] and t['painted_in'].startswith('TP'))
    g = sum(1 for t in s['things'] if t['painted_in'] is None)
    tot = [tot[0] + n, tot[1] + ca, tot[2] + cu, tot[3] + g]
    md.append(f"| {c} {s['name']} | {n} | {ca} | {cu} | {g} |")
md.append(f"| **All 24** | **{tot[0]}** | **{tot[1]}** | **{tot[2]}** | **{tot[3]}** |")
md += ["", "The things every screen shares (outdoors: the ground, the red dust, the frost, the sun; in the cave: the walls, the floor, the glow) "
       "are listed once, under **Everywhere**, below.", ""]
for where, e in V['everywhere'].items():
    md += [f"## Everywhere: {where} (every {e['painted_in_every']})", "",
           "| Thing | Words | Carry | Look at | Under | Behind | In |", "|---|---|---|---|---|---|---|"]
    for t in e['things']:
        md.append(f"| {t['id']} | {esc(', '.join(t['words']))} | {t['carry']} | {esc(t['at'])} | {esc(t['under'])} | {esc(t['behind'])} | {esc(t['in'])} |")
    md.append("")
for c, s in V['screens'].items():
    ex = ', '.join(f"{k} → {v}" for k, v in s['exits'].items())
    md += [f"## {c} {s['name']}", "", f"Ways out: {ex}." + (f" Second pictures: {', '.join(s['states'])}." if s['states'] else ''), "",
           "| Thing | Words | Carry | In picture | Look at | Under | Behind | In |", "|---|---|---|---|---|---|---|---|"]
    for t in s['things']:
        st = ''.join(f" <br>*{k}:* {esc(v)}" for k, v in t.get('states', {}).items())
        nt = f" <br>*Note:* {esc(t['note'])}" if t.get('note') else ''
        iv = f" <br>*Invites:* {esc(t['invites']['verb'])}: {esc(t['invites']['hint'])} → {esc(t['invites']['find'])}" if t.get('invites') else ''
        af = ''.join(f" <br>*after {k}:* {esc(v)}" for k, v in t.get('after', {}).items())
        md.append(f"| {t['id']} | {esc(', '.join(t['words']))} | {t['carry']} | {t['painted_in'] or 'game'} | {esc(t['at'])}{st}{af}{iv}{nt} | "
                  f"{esc(t['under'])} | {esc(t['behind'])} | {esc(t['in'])} |")
    md.append("")
open(VMD, 'w').write('\n'.join(md))

# =========================================== WRITE THE PROMPT BOOK ===================================================
SITTINGS = {1: "Sitting 1: the way in (the landing to the far ledge)", 2: "Sitting 2: Ilvo, Fessk, the things and four close-ups",
            3: "Sitting 3: the rest of the valley and the far hall", 4: "Sitting 4: the last three close-ups"}
counts = {s: [c for c in ORDER if PICS[c]['sitting'] == s] for s in SITTINGS}
total = len(ORDER)
n_rooms = sum(1 for c in ORDER if PICS[c]['kind'] in ('out', 'in', 'state'))
n_close = sum(1 for c in ORDER if PICS[c]['kind'] == 'close')
n_sheet = sum(1 for c in ORDER if PICS[c]['kind'] == 'sheet')
mins = lambda s: round(sum(2.5 if PICS[c]['kind'] == 'sheet' else 2 for c in counts[s]))

def header(c):
    p = PICS[c]
    k = p['kind']
    what = {'out': 'outdoor screen', 'in': 'cave screen', 'state': f"the same picture changed", 'close': 'close-up backdrop', 'sheet': 'magenta sheet'}[k]
    ways = ''
    if k in ('out', 'in'):
        nm = {'down': 'down the pit', 'outlet': 'the round doorway in the knoll (after the first escape)', 'up': 'up by the lift'}
        nm2 = {'down': 'down by the lift'} if c == 'TC10' else {}
        ways = ' Ways out: ' + ', '.join(f"{nm2.get(s, nm.get(s, s))} to {d}" for s, d in p['exits'].items()) + '.'
    return f"**{c} {p['name']}** ({what}).{ways} Attach {p['attach']}. Save as `{c}.png`."

B = []
B += ["# Tamber in Gemini: the prompt book", "",
      "**Date:** 8 December 2026. **From:** the Tamber thread. **For:** Marc, to run in Google Gemini.",
      "**Made by** `checks/tamber_promptbook.py` from one table, so every box carries the same style words, and the visible-things list "
      "(`design/tamber/tamber_visible_things.md`) comes from the same table. Everything is **[Proposal]**. The places, things and "
      "creatures are yours [Source: your Tamber package]: the screens and paths from `MAP_AND_CONTENT.md` and `world_graph.json`, the "
      "looks from the drafts in `sources/text/` and your two pictures.",
      "**Where Tamber is [Source: Marc, 9 December]:** a moon in Galaxy Metrica, with Chronosia and Xylophora (\"Tamber will be a moon in the Chronosia galaxy\").",
      f"**The look in this copy: {LOOK}, {L['name']}.** It waits on your decision D1 (`GMQ_Tamber_Review_v1_2026-12-08.md`, section 4). "
      "If you choose another, the main thread runs the script again and every box changes at once.", "", "---", "",
      "## 0. The short version", "",
      f"- **{total} pictures** in 4 sittings: {n_rooms} screen pictures (24 screens, and {n_rooms - 24} more pictures of a screen that changes), "
      f"{n_close} close-up backdrops (the picture fills with the task) and {n_sheet} magenta sheets (Ilvo, Fessk and every thing a child can "
      "take, use or move).",
      f"- **About {sum(mins(s) for s in SITTINGS)} minutes** in all (a picture takes Gemini about a minute, plus a minute to look and save; a sheet a little longer).",
      "- **One new Gemini chat for all of Tamber.** Not the station's chat or Chronosia's: Tamber has its own colours.",
      "- **The first two pictures are the anchors:** TS01 (outdoors) and TC02 (the cave). Every later picture attaches one of them, so the look holds. If either fails twice, stop and tell the main thread.",
      "- **Copy one grey box at a time.** Each box is complete.",
      "- **Download each picture on its own** with Gemini's download button (that keeps it full size), name it by its code, and zip each sitting yourself.",
      "- **If you chose D3 B** (the first part first): sittings 1 and 2, then stop. The main thread puts them on a test page.", "",
      "## 1. How to run them", "",
      "1. **Open a new Gemini chat.**",
      "2. **Attach what the box's header says.** The attachments are in `GMQ_Tamber_Prompts_v1_2026-12-08_attach.zip`:",
      "   - `Ilvo_Frost_Combs.jpeg` and `Fessk_Humming_Houses.jpeg`: your two Tamber pictures (the colours, the light, and Ilvo and Fessk themselves);",
      "   - `CT1_new_chat.webp`: Chronosia's Landing Field (the outdoor camera: where the sky ends, where the paths leave);",
      "   - `docking_dark.jpg`: the station's dark Docking Bay (the cave camera: the stage with its front wall taken away).",
      "   - Once made, your own `TS01`, `TS03`, `TS05`, `TC02` and `TU1` are attached too, as the headers say.",
      "3. **A second picture** (a code ending in b) comes straight after its first. Attach only the first, and paste the box.",
      f"4. **Look at each picture** with the check under its box, and the short list in section {4 + len(SITTINGS)}. If it fails, write: \"Try again. Keep everything, but ...\" and say what to change. Two tries are enough; then move on and tell the main thread its code.",
      "5. **Save it** with its code as the name, for example `TS05b.png`.",
      "6. **If Gemini drifts** (another style or camera), start a new chat: attach TS01 (or TC02 for the cave) and write: \"Match this drawing style, camera and light exactly in every picture I ask for.\"", "",
      "## 2. The look: one sample box for each choice (decision D1)", "",
      "The same screen, TS03 Sun Terraces, in the three looks. **Make only one of them** (or none, if you decide from the description). The book below is written in look "
      f"{LOOK}.", ""]
for k in 'ABC':
    LL = LOOKS[k]
    sample = OUT_STYLE.replace(L['out'], LL['out'])
    att = {'A': f"{ILVO} (the look) and {CT1} (the camera)", 'B': f"{CT1} (the look and the camera)", 'C': f"{ILVO} (the look) and {CT1} (the camera)"}[k]
    cost = {'A': "Costs: the cartoon cadet will look pasted on; small things are harder to see on an iPad at dusk; Gemini drifts more on a realistic style.",
            'B': "Costs: Tamber loses the mood of your pictures; it looks like the other worlds.",
            'C': "Costs: untried; the first two pictures may need a try again to settle the look."}[k]
    box = f"{sample} The place: " + PICS['TS03']['box'].split(' The place: ', 1)[1]
    B += [f"**Sample {k}: {LL['name']}.** Attach {att}. Save as `sample_{k}.png`.", "```", box, "```", f"*{cost}*", ""]
B += ["## 3. Why each part of the style words is there", "",
      "- **\"No text, letters, numbers, signs, symbols or handprints\":** the clue is that marks match (the curl on a door cord, a lantern column, a tile, a shelf) and that a hand has three fingers or four. Gemini cannot repeat a curl, and often draws five fingers. So the game draws every sign, print, notch and bead, the same each time. In your Fessk picture the curl tag reads like a question mark; the game's curl will be a spiral.",
      "- **\"About 37% down\" and \"about 40% down\":** the cadet's size is worked out from that line, as at Chronosia and the station.",
      "- **\"Tall things only at the sides and the back\":** the game cannot draw the cadet behind something painted.",
      "- **\"No small loose objects\" and \"no creatures\":** everything a child can take, and Ilvo and Fessk, come on magenta, so the game can move them.",
      "- **\"Never black\":** a child on an iPad must see every edge and every thing to tap. The cave is dim and warm, and the game adds no dark layer over it.",
      "- **\"The bottom eighth plain\":** the game's bar covers it.",
      "- **One fixed dusk:** Tamber stays at the end of its long day [Source: the package], so the surface has no day and night copies.", ""]
sec = 4
for s, title in SITTINGS.items():
    B += [f"## {sec}. {title} ({len(counts[s])} pictures, about {mins(s)} minutes)", ""]
    sec += 1
    for c in counts[s]:
        p = PICS[c]
        B += [header(c), "```", p['box'], "```", f"*Check:* {p['check']}"]
        if p['kind'] == 'sheet':
            B.append(f"*Pieces the game cuts out:* {', '.join(p['pieces'])}.")
        if p['kind'] == 'close':
            B.append(f"*Used for:* {'; '.join(p['used_by'])}. *Screen:* {p['where']}.")
        if p['kind'] in ('out', 'in'):
            cut = [t for t in p['things'] if t['src']]
            if cut:
                B.append("*Cut-outs the game places here:* " + ', '.join(f"{t['id'].replace('_', ' ')} ({t['src']})" for t in cut) + '.')
        B.append("")
B += [f"## {sec}. What to check in every picture (the short list)", "",
      "1. The ways out are where the header says (left, right, back, bottom), and nothing blocks them.",
      "2. The camera: outdoors, the sky ends about 37% down; in the cave, the back wall meets the floor about 40% down.",
      "3. The middle of the ground or floor is open.",
      "4. **No words, letters, numbers, signs or handprints, even small ones.** Look at every plaque, tag, rim, tile and door. Count fingers on anything hand-like.",
      "5. Every blank patch the box asks for is blank and large enough to see.",
      "6. Nothing that matters in the bottom eighth.",
      "7. Nothing is black. Every edge and every thing to tap can be seen.",
      "8. A second picture (b): flick between it and the first. Only what the box changes has changed.",
      "9. No creature, no person, no loose thing in a screen: those come on magenta.", ""]
sec += 1
B += [f"## {sec}. Counting", "", "| Sitting | Pictures | About |", "|---|---|---|"]
for s, title in SITTINGS.items():
    B.append(f"| {title} | {len(counts[s])} | {mins(s)} minutes |")
B += [f"| **All** | **{total}** | **{sum(mins(s) for s in SITTINGS)} minutes** |", "",
      f"- Screens: {', '.join(sorted(screens()))} (24), and the second pictures {', '.join(c for c in ORDER if PICS[c]['kind']=='state')}.",
      f"- Close-ups: {', '.join(c for c in ORDER if PICS[c]['kind']=='close')}.",
      f"- Sheets: {', '.join(c for c in ORDER if PICS[c]['kind']=='sheet')}.",
      "- **Not asked of Gemini, on purpose:** every sign, handprint, notch, bead, needle, beat light, bridge arm in motion, the water, and every number. The game draws them.",
      "- **Not in this book:** the ship (the game's own), the cadets (already made), and anything for the fog region or the upgrade (not decided).", ""]
sec += 1
B += [f"## {sec}. Sending them back", "",
      "- After each sitting, put its pictures in one folder and zip it (on a Mac: select the files, right-click, \"Compress\").",
      "- Send the zip by Google Drive (a link) or in the chat, up to about 10 pictures a message, as before.",
      "- Name every picture by its code. If a name is lost, say the code when you send it.", ""]
open(BOOK, 'w').write('\n'.join(B))
print(f"look {LOOK}: {total} pictures ({n_rooms} screen pictures, {n_close} close-ups, {n_sheet} sheets); "
      f"{tot[0]} visible things in 24 screens; minutes {[mins(s) for s in SITTINGS]}")
