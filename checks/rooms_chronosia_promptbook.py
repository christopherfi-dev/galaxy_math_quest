"""Write the Chronosia prompt book from one table (painted rooms thread, 29 November 2026).
Run from the repo root:  python3 -I checks/rooms_chronosia_promptbook.py
Writes proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md. Every box is complete (the style words are inside each box),
so Marc copies one box at a time. Change a screen here, run it again, and every box stays consistent."""

OUT = 'proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md'

# ---- the style words, inside every box --------------------------------------------------------------------------
OUT_STYLE = ("In the same hand-drawn cartoon style as the attached pictures (clean dark outlines, soft painted shading), draw an "
  "OUTDOOR scene on Planet Chronosia in warm, still afternoon light. Use the same camera as the attached Landing Field picture: seen "
  "from the front and a little above, like a stage. The sky ends about 37% of the way down the picture, behind low hills or trees. "
  "The sky is made of clear, separate coloured stripes, like a flag (peach, rose, lilac, sky blue, mint), with a few small clouds. "
  "Open ground runs from about halfway down the picture to the bottom edge. Tall things (trees, buildings, rocks) stand only at the "
  "sides and the back; the middle of the ground is open and empty. NOTHING blocks the left or right edge where a path leaves: no wall, "
  "no fence, no river, no bushes across a way out. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no "
  "animals. No text, letters or numbers anywhere: every sign, board, plate, dial and clock face is blank.")
IN_STYLE = ("Match the attached Docking Bay picture's drawing style and camera exactly: the same hand-drawn cartoon style with clean "
  "dark outlines and soft painted shading, seen from the front and a little above, like a stage with its front wall taken away. The "
  "back wall meets the floor about 40% of the way down; the side walls slant in. Keep the middle of the floor open, with tall "
  "furniture against the walls. The bottom eighth of the picture is plain floor. Wide 16:9 picture. Warm afternoon light. No people, "
  "no animals, no small loose objects. No text, letters or numbers anywhere: every screen, board, chart, plate, dial and clock face is blank.")
SHEET_STYLE = ("In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, {what} "
  "Spread out and not touching. No shadows on the background. No text, letters or numbers.")
EVENING = ("Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but at "
  "early evening, after sunset: the same striped sky, deeper and dusky; warm lamplight glowing in every window and lamp; soft long "
  "shadows. Change nothing else. No text, letters or numbers.")
LEFT = "a path runs off the LEFT edge of the picture, about three quarters of the way down"
RIGHT = "a path runs off the RIGHT edge of the picture, about three quarters of the way down"
BACK = "a path runs back into the distance through a gap at the back"
DOWN = "a path runs down off the BOTTOM edge of the picture, in the middle"
# Row C stands on the north bank: the river crosses the picture low down, so its side paths run higher, along the bank.
RIVER_FRONT = ("A wide river runs ACROSS the picture from left to right, about three quarters of the way down; below it, the bottom "
  "eighth is the plain near bank. The open grassy bank where one walks lies between the far trees and the river, in the middle of the picture.")
BANK_LEFT = "a path runs off the LEFT edge of the picture along the grassy bank, about 60% of the way down, above the river"
BANK_RIGHT = "a path runs off the RIGHT edge of the picture along the grassy bank, about 60% of the way down, above the river"

def outdoor(desc, ways, extra=''):
    return f"{OUT_STYLE} The place: {desc} Ways out: {'; '.join(ways)}.{(' ' + extra) if extra else ''}"

# ---- the screens: code, name, board place, box text, check, evening? --------------------------------------------------
# [Source for every place, thing and person: the game (CSC, FINDS.chrono) and the Chronosia story note; the board and new screens:
#  GMQ_Chronosia_Painted_v1_2026-11-29.md, with the story thread's answers (its section 14).]
SCREENS = {}
def S(code, name, where, box, check, evening=False, redo=None):
    SCREENS[code] = dict(name=name, where=where, box=box, check=check, evening=evening, redo=redo)

S('KA1', 'Mountain Foot', 'row A, west corner',
  outdoor("the foot of the Backward Mountain: a tall mountain rises at the back left, and strangely its top is green and young, with small "
          "new trees, while its foot is old and grey. A narrow trail starts up the mountain at the back. On the right, a tiny wooden "
          "climbers' hut with its door open and a small blank board beside it.",
          [RIGHT, DOWN, "the mountain trail climbs away at the back left"]),
  "the trail up the mountain is clear; the hut's board is blank; the ground runs off the right edge and the bottom.")
S('KA2', 'Quake Hill', 'row A',
  outdoor("a grassy hilltop. At the back, a round stone hut with a wide wooden door and a thin aerial on its roof: the Quake Station. "
          "On the left, an old tree stump with many rings. In the open middle-left, an old stone sundial on a short pillar, with NO "
          "shadow at all.",
          [LEFT, RIGHT, DOWN], "The hut's door stands at the back of the open ground and is tall: taller than a child and a half."),
  "the sundial casts no shadow (the game draws it, because it must not move until the day turns); the door is tall and at the back.")
S('KA3', 'The Meter Wood', 'row A',
  outdoor("a quiet wood. Trees stand thick along the back, with ONE dark gap between two old trees, just wide enough to walk into: it "
          "leads to a hidden glade. On the right, a tall post with a round dial on top: the dial is blank, with no needle.",
          [LEFT, RIGHT, DOWN, "the gap between the trees at the back"]),
  "the gap at the back is clear but easy to miss; the dial is blank (the game draws the needle).")
S('KA4', 'White Arch', 'row A, east',
  outdoor("a broken arch of white stone stands at the back: one side still up, the top fallen in big smooth blocks on the grass. The "
          "blocks are plain and smooth. On the right, a small tree with round golden-orange fruit. Far at the back right, a grey hill "
          "with a small round stone door in it, shut.",
          [LEFT, DOWN, RIGHT + " (towards a lookout)"]),
  "the arch's stones are smooth and blank (the game draws the notches a child counts); the stone door is in the hill at the back.")
S('KB1', 'Hollow Tree', 'row B, west',
  outdoor("a huge, very old tree stands at the back left, with a big hollow in its trunk at a child's height. Inside the hollow hang "
          "many tiny clocks on strings, all with blank faces. Soft moss and roots around it. On the right, open grass.",
          [LEFT + " (towards a lane of houses)", RIGHT, BACK, DOWN]),
  "the tiny clocks in the hollow have blank faces; four ways out.", evening=True)
S('KB2', 'Tower Square', 'row B', None,
  "four ways out: left, right, back past the tower, and down; the clock face is blank; the door is tall.", evening=True,
  redo="CT2_new_chat")
S('KB3', 'Chart House', 'row B',
  outdoor("a crossing of paths on open grass. At the back, a small round house with a pointed roof and round windows, its door open; "
          "maps can be glimpsed on the walls inside, but they are only coloured shapes, with no writing.",
          [LEFT, RIGHT, BACK, DOWN]),
  "four paths cross; the maps inside show no writing.")
S('KB4', 'Council Hall', 'row B, east',
  outdoor("a grand hall of tall white pillars stands at the back, with wide steps up to a tall open doorway. In front of it, on the "
          "left, a wooden board on two posts, blank; on the right, a small notice post, blank.",
          [LEFT, BACK + " (past the side of the hall)", DOWN], "The hall's doorway is tall: taller than a child and a half."),
  "the board and the notice are blank; the doorway is tall and at the back; nothing blocks the left edge.", evening=True)
S('KC1', 'The Bridge', 'row C, west',
  outdoor("a riverbank. " + RIVER_FRONT + " The water on the left rushes white and fast. In the middle, an old stone bridge starts "
          "on the bank and crosses the river towards the viewer, running off the bottom edge.",
          [BANK_LEFT + " (towards the rapids)", BANK_RIGHT, BACK, "the bridge crosses the river and runs off the BOTTOM edge"]),
  "the river crosses the front; the bridge is the only way down; the bottom eighth is the bridge and water, not open ground.")
S('KC2', 'River Walk', 'row C',
  outdoor("a quiet grassy bank. " + RIVER_FRONT + " A few reeds at the water's edge. Low trees at the back.",
          [BANK_LEFT, BANK_RIGHT, BACK]),
  "the river runs across the front; no bridge here.")
S('KC3', 'Tin Box Bank', 'row C',
  outdoor("a sunny bank by the river. " + RIVER_FRONT + " An open patch of short grass in the middle of the bank, with nothing on "
          "it. A few rocks at the sides.",
          [BANK_LEFT, BANK_RIGHT, BACK]),
  "the middle is empty (the tin box is a cut-out the game places, because it is taken).")
S('KC4', 'Portal Terrace', 'row C, east',
  outdoor("a stone terrace by the river. At the back right, a tall ring of carved stone, as tall as two grown-ups, standing upright: "
          "the time portal, with a faint shimmer inside the ring. Beside it, a tall plain standing stone with one flat, smooth face. A "
          "wooden stand with a closed book on it. " + RIVER_FRONT + " On the LEFT side, a shelf of flat stepping stones crosses the river "
          "towards the viewer, a ford, and runs off the bottom edge.",
          [BANK_LEFT, BACK, "the ford of flat stones on the left crosses the river and runs off the BOTTOM edge"]),
  "the standing stone's face is smooth (the game carves its numbers); the ford is on the LEFT, well away from the right side.")
S('KD1', 'Still Pool', 'row D, west',
  outdoor("the near bank of the river. At the back, the river runs across the picture, and an old stone bridge comes from it straight "
          "towards the viewer, landing in the middle of the ground. On the left, a small, perfectly still pool reflecting the striped sky.",
          [LEFT + " (towards the rapids)", RIGHT, "the bridge at the back leads up and over the river"]),
  "the bridge lands in the middle back; the pool is still and clear.")
S('KD2', 'Landing Field', 'row D (arrival)', None,
  "already made: CT1_new_chat.", evening=True)
S('KD3', 'Cave Mouth', 'row D', None,
  "the river at the back only; paths off both side edges; the flat rock empty.", redo="CT3_new_chat")
S('KD4', 'Ring of Stones', 'row D, east corner',
  outdoor("the near bank of the river, which runs across the BACK of the picture. On the riverbank at the back right, a short wooden "
          "post stands far out in the deep water. Beside the river, a small wooden wheel turned by the water, with a blank dial on it. "
          "In the open ground, a ring of old grey stones around a flat patch of earth. On the far right, a big nest of twigs on the "
          "ground, empty. On the LEFT, a shelf of flat stepping stones crosses the river at the back, a ford, well away from the post.",
          [LEFT, "the ford of flat stones at the back left leads over the river"]),
  "the post is far out on the right, the ford on the left (the boat must stay out of reach); the nest is empty (the eggs are cut-outs); the wheel's dial is blank.")
S('KN1', 'The Rapids', 'new: west of the bridge',
  outdoor("a fast river rushes across the middle of the picture from left to right, white and foaming over rocks. A few flat stones "
          "stick up through the spray in an uneven, wandering line, half hidden by foam and reeds, so they are easy to miss. Grassy "
          "banks before and beyond.",
          [RIGHT + " on the near bank", "the far bank at the back, reached only over the stones"],
          "The stones must NOT make a neat line or a pattern: they wander, and some are half hidden."),
  "the stones wander and are half hidden (found by exploring, never by a number or pattern: the story's rule); white rushing water.")
S('KN2', 'Tick Lane', 'new: west of the Hollow Tree',
  outdoor("a narrow lane of small, cosy stone houses on both sides, with round windows and coloured doors. Over every door hangs a "
          "small round clock with a blank face and no hands. A few faces of children are pressed to the windows, looking out. In one "
          "sunny patch of the lane, a washing line with a few dripping clothes. A small bakery with a wide window at the back.",
          [RIGHT + " (towards the hollow tree)", BACK, DOWN]),
  "every door has a clock with a blank face (the game draws 5:04, then the right time); children only at the windows.", evening=True)
S('KN3', 'The Lookout', 'new: east of the White Arch',
  outdoor("a grassy cliff edge high above a wide valley. Far away below and beyond, ONE other valley lies under its own single stripe "
          "of sky, a different colour, with tiny houses. A low wooden rail runs along the cliff edge at the back. One windswept tree "
          "on the right.",
          [LEFT, DOWN], "Show only one far valley, not many."),
  "one far valley only (the story's limit: all eight belong to the tower top).")

# ---- ON: option (b) for the samey frame [Source: Marc chose (b), 29 November, relayed by the main thread, commit 722f521] ----
# Every outdoor screen made so far copied CT1's side trees, clouds and hills (measured 30 November: 14 of 17 differ from CT1's
# side fifths by only 4 to 8 grey levels of 255). Only screens not yet made get the sentence: KN2 and KN3 (and their evening
# copies, which copy the day picture), and the tower-top view KP8, which sits in PLACES. KC2 to KD4 and KN1 are made (batch 3).
FRESH_FRAME = True
OWN_FRAME = ("Keep the drawing style of the attached pictures, but NOT their trees, hills or clouds: give this place its own "
  "trees, its own skyline and its own clouds.")
NOT_YET_MADE = ['KN2', 'KN3']
NOT_YET_MADE_PLACES = ['KP8']

PLACES = {
  'KP1': ('The Clock Tower, inside', "Draw the inside of the old Clock Tower: a round stone room. On the back wall, a big wooden board "
          "holding eight small round clock frames, all with blank faces and no hands. Behind them, a few big brass gears. On the right, a "
          "heavy wooden door to a spiral stair, shut. A wooden stool by the left wall. " + IN_STYLE,
          "eight blank clock faces (the game draws each child's times on them)."),
  'KP8': ('The tower top: the view', "Draw the view from the top of the Clock Tower on Planet Chronosia, looking out over a wide land "
          "at sunset: in the near middle, our valley with a river, a bridge, a little hall with pillars and green woods; beyond it, "
          "eight valleys spread out to the far hills, each under its own stripe of the sky, each stripe a different colour. A stone "
          "parapet runs along the bottom of the picture. Same hand-drawn cartoon style as the attached pictures. Wide 16:9. No people. "
          "No text, letters or numbers.",
          "eight valleys under eight stripes; the evening copy lights their lamps."),
  'KP2': ('The Quake Station, inside', "Draw the inside of a round stone hut: on the left, a desk with a thick closed log book; in the "
          "middle back, a small machine with a needle resting on a long roll of paper, the paper blank; on the right, a tall machine of "
          "shining brass coils with one big switch and two blank round dials. " + IN_STYLE,
          "the paper roll and the two dials are blank (the game draws the quake lines and the minutes)."),
  'KP3': ('The Council Hall, inside', "Draw the inside of a grand hall of tall white pillars: a round wooden table in the middle back, "
          "with four chairs; on the left, a big closed book on a wooden stand; on the back wall, a long blank board for a timetable; on "
          "the right wall, a very long blank board for a line of history. " + IN_STYLE,
          "both boards are blank (the game draws the timetable and Sara's history wall)."),
  'KP4': ('Tortoise Grove', "Draw a hidden glade on Planet Chronosia in soft afternoon light, seen like a stage: tall trees all round, "
          "a very old tree on the left, and a still, dark pond on the right, so still it looks like glass. Soft grass in the middle. A "
          "gap between the trees at the front left is the way out. Same hand-drawn cartoon style as the attached pictures. The sky, if "
          "it shows, is in clear stripes. Wide 16:9. No people, no animals. No text, letters or numbers.",
          "the pond is still; the middle is open (the tortoise is a cut-out)."),
  'KP5': ('The Dark Cave', "Draw the inside of a cave, as if lit by a lantern: rough rock walls, water drips from the roof, a smooth "
          "flat slab of rock on the left wall (blank), and a small stone water clock beside it. On the right, a passage leads down to a "
          "round door made of big interlocking gears. Daylight comes in from the way in on the left. " + IN_STYLE,
          "the slab is blank (the game draws the Clockmaker's table of times); the gear door is clear."),
  'KP6': ("The Clockmaker's Workshop", "Draw a low room under a hill: gears turn on every wall; one wall is covered in pinned papers, "
          "all blank; a long dusty workbench; an empty wooden chair with a dusty coat hanging on it; a small door in the far right wall; "
          "a smooth stone panel by the door, blank. Dust on everything. " + IN_STYLE,
          "the papers and the stone panel are blank (the game draws the plans, the makers' marks and their tallies)."),
  'KP7': ('The Lamp Room', "Draw a small stone room at the top of a stair: a lamp fixed to the wall, glowing; a round stone door on the "
          "left leading out to the hills; a stair going down on the right. " + IN_STYLE,
          "a lamp, a stone door, a stair down."),
}

if FRESH_FRAME:
    for c in NOT_YET_MADE:
        SCREENS[c]['box'] += ' ' + OWN_FRAME
    for c in NOT_YET_MADE_PLACES:
        n, txt, chk = PLACES[c]
        PLACES[c] = (n, txt + ' ' + OWN_FRAME, chk)

SHEETS = {
  'KX1': ('Temporal Tortoise', "draw a gentle Temporal Tortoise: its shell has rings like a clock with no hands. Draw it five times: "
          "from the front, the back, the left side, the right side, and once tucked into its shell. Then, apart, a big nest of twigs with "
          "pale eggs in it, and the same nest with three tiny tortoises hatching.", "the same tortoise each time; the shell's rings have no hands or numbers."),
  'KX2': ('Clockwork Cougar', "draw a friendly Clockwork Cougar made of polished brass, with a small round clock set in its chest (blank "
          "face) and a tail that hangs like a pendulum. Draw it six times: sitting still like a statue; standing from the front, the "
          "back, the left side and the right side; and sitting on guard, alert.", "brass, friendly, the chest clock blank."),
  'KX3': ('Birds, fish and leaves', "draw: a small round bird flying, seen from the side, twice: wings up, and wings down; a striped fish "
          "jumping, seen from the side, twice: nose up, and nose down; four leaves, two green and two golden; two small striped clouds.",
          "the two bird drawings match; so do the two fish."),
  'KX4': ("Tick Lane's cat and the digger", "draw: a fluffy cat curled up asleep, twice: once asleep, once in the middle of a big yawn; and "
          "a small, shy furry digger creature, twice: peeking out of a hole with only its eyes showing, and sitting up outside it.",
          "friendly, not scary."),
  'KX5': ('Things to find', "draw these things separately: a small brass key shaped like a gear; a small tin box with a lid; a glass "
          "bottle with a rolled paper inside; a broken lantern with smashed glass; the same lantern mended and glowing; a small round "
          "glowing stone; a coiled spring of bright metal; a round golden-orange fruit; a flat warm stone with heat shimmering above it; "
          "a loaf of round bread.", "no words on the bottle's paper."),
  'KX6': ("The Clockmaker's boat and Sara's map", "draw: a small wooden rowing boat with a tin box tied in it, seen from the side; and a "
          "very old rolled-out map with simple drawings of an arch, a ring of stones, a cave and a big tree, and no writing.",
          "no writing on the map."),
}
PEOPLE_NOTE = ("Chronosians [Proposal; Marc may change it]: friendly grown-ups of many shapes and skin colours, some with one eye and "
  "some with three, in long coats or robes with brass buttons and small clock shapes sewn on.")
PEOPLE = {
  'KQ1': ('The Tower Keeper and the Quake Watcher', "draw two Chronosians. The Tower Keeper: old, with kind eyes, a ring of keys at the "
          "belt. The Quake Watcher: three tired eyes, a pencil behind one ear. Draw each four times: from the front, the back, the left "
          "side and the right side. " + PEOPLE_NOTE, "four views each; the same person each time."),
  'KQ2': ('The Council of Timekeepers', "draw four Chronosians standing in a row, seen from the front: Sara, the Senior Historian, "
          "holding a very old rolled map; Tim, Head of Astro-Tech, with one big eye and star charts poking out of every pocket; Alex, of "
          "Prehistoric and Robotic Studies, with a small robot dog at his feet; and Zara, the Quantum Physics Director, gazing up at "
          "something that is not there. " + PEOPLE_NOTE, "four different people; Tim has one big eye; the robot dog is small."),
  'KQ3': ('The runners and the old climber', "draw eight young Chronosian runners in a row, seen from the front, each in a runner's "
          "tunic of a different colour (peach, rose, lilac, sky blue, mint, gold, coral, teal); and, apart, an old climber with a rope "
          "over her shoulder and a walking stick. " + PEOPLE_NOTE, "eight different colours; the climber is old and cheerful."),
  'KQ4': ("The family, the baker and the children", "draw: a family of two Chronosian parents holding a newborn baby wrapped in a "
          "blanket; a baker in a flour-dusted apron holding a round loaf; and four Chronosian children ready to play, one of them "
          "pointing at her own shadow. Each seen from the front. " + PEOPLE_NOTE, "warm, friendly faces."),
}

def box(text):
    return "```\n" + text + "\n```\n"

SITTINGS = [
  ('Sitting 1: the redos, the main road and the Keeper', ['KB2r', 'KB2e', 'KD3r', 'KD2e', 'KP1', 'KQ1', 'KA2', 'KP2', 'KB4', 'KB4e', 'KP3', 'KQ2']),
  ('Sitting 2: the rest of the valley', ['KA1', 'KA3', 'KP4', 'KA4', 'KB1', 'KB1e', 'KB3', 'KC1', 'KC2', 'KC3', 'KC4', 'KD1', 'KD4']),
  ('Sitting 3: the new screens, the cave and the tower top', ['KN1', 'KN2', 'KN2e', 'KN3', 'KP5', 'KP6', 'KP7', 'KP8', 'KP8e']),
  ('Sitting 4: the creatures, things and people', ['KX1', 'KX2', 'KX3', 'KX4', 'KX5', 'KX6', 'KQ3', 'KQ4']),
]

REDO = {
  'KB2r': ('KB2 Tower Square: try again (from CT2). OPTIONAL: CT2 already works as it is (below its low walls, the cobbles run off both side edges, so the side ways out exist); run this only for wider side paths, and keep CT2 if anything else changes', 'CT2_new_chat',
           "Try again. Keep everything exactly the same, but take away the low stone walls and the bushes on the left and right: the "
           "cobbles run off the LEFT and RIGHT edges of the picture as two wide paths. Keep the benches at the sides, turned along the "
           "paths. Change nothing else. No text, letters or numbers.",
           "the cobbles now run off both side edges; nothing else moved."),
  'KD3r': ('KD3 Cave Mouth: try again (from CT3)', 'CT3_new_chat',
           "Try again. Keep the cave, the rock face, the flat rock and the stones exactly the same, but the river must not run down the "
           "left side: it runs only far at the BACK, across the picture behind the rocks. The sandy ground runs off the LEFT and RIGHT "
           "edges of the picture. Change nothing else. No text, letters or numbers.",
           "no water at the left or front; sand off both side edges; the cave and the flat rock unchanged."),
}

def entry(code):
    if code in REDO:
        t, attach, txt, chk = REDO[code]
        return f"**{t}.** Attach `{attach}` only (it is the picture to change). Save as `{code[:3]}.png`.\n" + box(txt) + f"*Check:* {chk}\n"
    if code.endswith('e'):
        base = code[:-1]
        nm = SCREENS[base]['name'] if base in SCREENS else PLACES[base][0]
        day = 'CT1_new_chat' if base == 'KD2' else base
        return f"**{base} {nm}, evening.** Attach its daytime picture (`{day}`) only. Save as `{base}-evening.png`.\n" + box(EVENING) + "*Check:* nothing moved; windows and lamps glow.\n"
    if code in SCREENS:
        s = SCREENS[code]
        return (f"**{code} {s['name']}** ({s['where']}). Attach the Docking Bay and `CT1_new_chat`. Save as `{code}.png`.\n" + box(s['box']) +
                f"*Check:* {s['check']}\n")
    if code in PLACES:
        n, t, chk = PLACES[code]
        att = "the Docking Bay" if 'IN_STYLE' and IN_STYLE in t else "the Docking Bay and `CT1_new_chat`"
        return f"**{code} {n}.** Attach {att}. Save as `{code}.png`.\n" + box(t) + f"*Check:* {chk}\n"
    if code in SHEETS or code in PEOPLE:
        n, what, chk = (SHEETS.get(code) or PEOPLE.get(code))
        return f"**{code} {n}.** Attach the Docking Bay and `CT1_new_chat`. Save as `{code}.png`.\n" + box(SHEET_STYLE.format(what=what)) + f"*Check:* {chk}\n"
    raise KeyError(code)

def count(codes): return len(codes)

lines = []
A = lines.append
A("# Chronosia in Gemini: the prompt book\n")
A("**Date:** 29 November 2026. **From:** the painted rooms thread. **For:** Marc, to run in Google Gemini.")
A("**Made by** `checks/rooms_chronosia_promptbook.py` from one table, so every box carries the same style words. Everything is **[Proposal]**. "
  "The places, things and people are Marc's [Source] or the Chronosia story's, approved 23 November; the board and the three new screens "
  "are the plan's (`GMQ_Chronosia_Painted_v1_2026-11-29.md`), with the story thread's rules (its section 14).\n")
A("---\n")
A("## 0. The short version\n")
total = sum(len(c) for _, c in SITTINGS)
A(f"- **{total} pictures in 4 sittings**, about 30 minutes each (a picture takes Gemini about a minute, plus a minute to look and save).")
A("- **One Gemini chat for all of Chronosia: the new chat** where you made CT1, CT2 and CT3 (its outlines are nearest the station's).")
A("- **Before each outdoor picture,** attach two pictures: the dark Docking Bay and `CT1_new_chat`. Before an inside picture, the Docking Bay only. Before a redo or an evening copy, only the picture being changed.")
A("- **Copy one grey box at a time.** Each box is complete.")
A("- **Download each picture on its own** with Gemini's download button (that keeps it full size), name it by its code, and zip each sitting yourself.")
A("- **Already made and kept:** CT1 (`KD2`, the Landing Field). CT2 is kept as `KB2` (its side ways out run along the cobbles below the low walls; its redo is optional). CT3 is kept as the start of `KD3`, which needs one redo (sitting 1).\n")
A("## 1. What every picture must do (the outdoor rule, measured on CT1 to CT3)\n")
A("- The sky ends about 35% to 40% down, in clear stripes. Open ground from about halfway down to the bottom. The bottom eighth plain.")
A("- Tall things only at the sides and the back. **Nothing blocks a way out:** CT3 ran the river down the left side, closing the way west, and CT2's low walls closed the sides of the square (the cobbles in front still reach both edges, which saved it), so every box now says so in words.")
A("- No text, letters or numbers. Everything a child reads or counts is drawn by the game on a blank face: clock faces, dials, the arch's notches, the count stone, the boards.")
A("- No people or animals in a screen: they are cut-outs on magenta (sitting 4), so the game can move them and change them.\n")
A("**If a picture fails twice, stop and move on;** tell the main thread its code. A missing picture is better than a wrong one.\n")
for k, (title, codes) in enumerate(SITTINGS):
    A(f"## {k + 2}. {title} ({len(codes)} pictures)\n")
    for c in codes:
        A(entry(c))
A("## 6. Counting\n")
A("| Sitting | Pictures |\n|---|---|")
for title, codes in SITTINGS:
    A(f"| {title} | {len(codes)} |")
A(f"| **All** | **{total}** (plus CT1, already made) |\n")
A("**The evening copies** are for the five busiest screens (the plan's pick, decision 2): the Landing Field, Tower Square, the Hollow Tree, "
  "the Council Hall and Tick Lane, plus the tower-top view. The other screens get their evening from the game's dusk tint. If Marc chooses "
  "evening copies for every screen, each screen's box is followed by the evening box: 13 more pictures.\n")
A("## 7. The story's rules, kept in the boxes\n")
A("- **The Rapids' stones** wander and are half hidden: found by exploring, never by a number or a pattern [the story thread, section 14].")
A("- **The ford** is on the LEFT of the Portal Terrace and the Ring of Stones; the boat's post is far out on the RIGHT, so the boat stays out of reach (Task 16).")
A("- **Tick Lane:** a blank clock over every door (the game draws 5:04, then the true time); children only at the windows by day.")
A("- **The Lookout** shows one far valley; all eight belong to the tower top (`KP8`).")
A("- **The sundial casts no shadow:** the game draws it, because the shadow must not move until the day turns (rule R13).")
A("- **Clock faces:** Gemini may paint the 12 hour marks, and that is fine. The game always adds the 60 minute ticks and the hands, and a tap opens the clock big with its numbers. Hour marks alone let a child read 5:04 as 5:05 (found on CT2 by the main thread, 29 November).")
A("- **Counted things are blank:** the arch's notches, the count stone, the makers' marks and tallies. The game draws them, so each stays true to the story's numbers.\n")
A("## 8. If Marc asks this thread for the next sitting\n")
A("He can write to \"GMQ painted rooms thread\": \"next sitting\" or \"next box\". This thread answers with the boxes ready to paste, one at a time if he asks, and checks each picture he sends back.\n")
open(OUT, 'w').write('\n'.join(lines))
print('wrote', OUT, total, 'pictures')
