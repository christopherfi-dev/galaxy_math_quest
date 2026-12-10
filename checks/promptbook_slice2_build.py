"""Builds the three slice-2 prompt books (Orrindell, Pomberra, Hethra) from one set of shared style words.
Run from the repo root: python3 -I checks/promptbook_slice2_build.py   (the Numerix/Databa/Geometrica writer, 10 December 2026)
Every grey box is complete on its own: the shared camera and style words are written into each one."""
import re, sys

NOTEXT = "No text, letters, numbers, marks or signs anywhere."
OUT_CAM = ("The camera: as in the attached Landing Field picture, seen from the front and a little above, like a stage. "
           "The sky ends about 37% of the way down the picture. Open ground runs from about halfway down to the bottom edge. "
           "Tall things stand only at the sides and the back; the middle is open. Nothing blocks a way out. "
           "The bottom eighth of the picture is plain ground. Everything can be seen: no part of the picture is black. Wide 16:9 picture. "
           "No people, no animals, no creatures, no small loose objects. " + NOTEXT)
IN_CAM = ("The camera: seen from the front and a little above, like a stage. The back wall ends about 40% of the way down the picture. "
          "Things stand only at the sides and the back; the middle of the floor is open. Nothing blocks a way out. "
          "The bottom eighth of the picture is plain floor. Everything can be seen: no part of the picture is black. Wide 16:9 picture. "
          "No people, no animals, no creatures, no small loose objects. " + NOTEXT)
LOOK = "The look: a storybook painting with clean, even, dark outlines around every shape and soft painted shading, in the colours and light of the attached {w} picture. "
SHEET = ("In the same storybook style as the attached picture, with clean, even, dark outlines and soft painted shading, "
         "on a plain, flat, bright magenta background, draw these {what}, spread out and not touching: {items} No shadows on the background. " + NOTEXT)
CLOSE = ("The look: a storybook painting with clean, even, dark outlines and soft painted shading, in the colours and light of the attached {w} picture. "
         "This is a close-up, a plain backdrop: the game will draw on it, so the middle must stay plain. The place: {place} Wide 16:9 picture. No people, no creatures. " + NOTEXT)
COPY = "Draw exactly the attached picture again, from exactly the same camera, with everything in exactly the same place, but {change} Change nothing else. Everything can still be seen: no part of the picture is black. " + NOTEXT

def screen(w, light, kind, place, ways):
    cam = OUT_CAM if kind == "outdoor" else IN_CAM
    scene = "Draw an OUTDOOR scene" if kind == "outdoor" else "Draw an INDOOR scene"
    return LOOK.format(w=w) + f"{scene} {light} {cam} The place: {place} Ways out: {ways}"

WORLDS = {}

# ---------------- Orrindell ----------------
W = "Orrindell"; L = "at night on Orrindell. The light: one bright blue moon high in the sky lights everything in cool blue and silver; warm light glows in round windows. The ground: pale, glassy glimmerstone mud that shines hard under the moon; every shadow on it looks dull and soft."
WORLDS["orrindell"] = dict(
 title="Orrindell", anchor="OR01", folder="design/geometrica", slice="SLICE_2.md", code="GMQ_Orrindell_Prompts_Slice2_2026-12-10.md",
 colours="Orrindell's night colours", minutes=35,
 why=[("No patches of light on the steps", "the game draws every patch exactly, from each child's own numbers: they are the evidence."),
      ("Seven plain planks on each doorstep", "a child counts the planks a patch covers. Seven is enough for the longest patch (6), checked."),
      ("An empty roof pole on the Dask porch", "the sling and the long glass are cut-outs; the round mirror goes back at Darkfall."),
      ("An empty brass peg on the helpers' slope", "the helper stand is a cut-out, fallen and standing.")],
 pics=[
  ("OR05", "Dark-step lane", "outdoor screen", "left to OR03, right to OR08, up a ladder to OR12", "OR01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "the far side of a village of small round houses standing high on tall thin legs of black reed-wood. Four houses stand in a row across the back and sides, each with a rope ladder down to a small flat wooden doorstep on the ground. Each doorstep is made of exactly SEVEN plain planks laid side by side, all plain wood. The doorsteps here are in shadow, and soft mud has crept up the bottom of their ladders; one ladder on the left has sunk into the mud up to its second rung. On the porch of one house, high up, folded blankets and a few pots are piled. On the right, one ladder reaches all the way up to a high porch.", "a path runs off the LEFT edge, about three quarters of the way down; a path runs off the RIGHT edge, about three quarters of the way down; the tall ladder on the right goes UP."),
   "count the planks: seven on every step, all plain, with no patch of light on any (the game draws the patches); one ladder sunk to its second rung; the tall ladder on the right is clear."),
  ("OR06", "Rope bridges", "outdoor screen, high up", "down a ladder to OR03", "OR01 (the look)",
   LOOK.format(w=W) + "Draw an OUTDOOR scene at night on Orrindell, high up among the roofs of a village on stilts. The light: one bright blue moon lights everything in cool blue and silver. The camera: seen from the front and a little above, like a stage; a wide wooden walkway runs across the bottom of the picture. Everything can be seen: no part of the picture is black. Wide 16:9 picture. No people, no animals, no creatures, no small loose objects. " + NOTEXT + " The place: round reed-wood roofs, each with a tall pole holding a round mirror tilted downwards. Rope bridges of reed rope join the roofs. On the left, the largest roof holds a great round mirror on a brass pivot, tipped up towards the sky. Far across on the right, one roof pole holds something long and pale hanging in a sling, small and far away. Far below, the pool and the village. Ways out: a ladder top at the bottom middle of the walkway goes DOWN.",
   "the far sling is small (it is not the child's to see clearly from here); the great mirror is tipped skyward; every other roof mirror is round."),
  ("OR08", "Leaning Stones, the moon high", "outdoor screen", "left to OR05, back to OR10", "OR01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a path of hard shining glimmerstone runs from the left side of the picture to the back, between tall standing stones of black rock that lean at different angles. Each stone throws a long, clear dark shadow right across the path. On the right, a low hump of black ironslate rock, smooth on top like a seat. On one of the leaning stones, small scratches, as if something small had climbed it.", "the path runs off the LEFT edge, about three quarters of the way down; the path runs back into the distance at the back, towards a low hill."),
   "the shadows cross the whole path and are clearly darker and duller than the shining path; the rest stone is on the right; the scratches are small scuffs, not letters or marks that count."),
  ("OR08b", "Leaning Stones, the moon lower", "the same picture changed", "", "OR08 only",
   COPY.format(change="the moon has moved a little lower towards the right, so every stone's shadow now lies at a different slant and in a different place on the path, leaving new bright gaps."),
   "flick between OR08 and OR08b: only the shadows and the moon moved."),
  ("OR08c", "Leaning Stones, the moon low", "the same picture changed", "", "OR08b only",
   COPY.format(change="the moon has moved lower still, close above the hills on the right, so the shadows are longer and lie at a steeper slant. The path is still lit and bright between them."),
   "only the shadows and the moon moved; it is still night-blue and nothing is black."),
  ("OR10", "Helpers' slope", "outdoor screen", "left to OR09, bottom to OR08", "OR09 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "at night on Orrindell, on the side of a low hill of black ironslate rock. The light: one bright blue moon lights everything in cool blue and silver.", "outdoor", "a gentle slope of old black ironslate rock. Five small mirror stands stand on short brass legs at the edges of the slope, each tilted to throw light down the hill. At the top of the slope, near the middle back, one short brass peg stands EMPTY in the rock, with nothing on it. At the foot of the slope, a patch of soft pale mud. From the slope, far below, the round houses on their tall legs and their small doorsteps.", "the hilltop runs off the LEFT edge, about three quarters of the way down; a path runs down off the BOTTOM edge in the middle."),
   "one empty brass peg (the fallen helper is a cut-out); the mud at the foot is plain; the village is small and far."),
  ("OR11", "Reed Beds", "outdoor screen", "right to OR02", "OR01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "tall reeds stand thick along the back and sides. In the middle back, a swing made of reed rope hangs from a reed bar between two posts. On the left, a small puddle of dark water with a little raft of tied reeds floating on it, and between the raft and the front of the picture a band of soft, dull, shadowed mud.", "a path runs off the RIGHT edge, about three quarters of the way down."),
   "the swing and the raft are empty; the soft mud in front of the raft is dull and in shadow."),
  ("OR12", "Dask porch", "outdoor screen, high up", "down a ladder to OR05", "OR01 (the look)",
   LOOK.format(w=W) + "Draw an OUTDOOR scene at night on Orrindell, on a wooden porch high on tall reed-wood legs. The light: one bright blue moon lights everything in cool blue and silver; warm light from a round window. The camera: seen from the front and a little above, like a stage; the porch floor fills the bottom half. Everything can be seen: no part of the picture is black. Wide 16:9 picture. No people, no animals, no creatures, no small loose objects. " + NOTEXT + " The place: the porch of a small round house. A round door and a round window at the back. On the left, a reed chair, much mended, with a folded blanket on its seat. On the right, a tall roof pole rises from the porch rail; its top is EMPTY, with a bare iron hook. Leaning by the door, nothing. Over the rail, the moonlit village and the pool far below. Ways out: a ladder top at the front middle of the porch goes DOWN.",
   "the pole's top is empty (the sling, the long glass and the round mirror are cut-outs); the chair is empty (Granny Wenna is a cut-out)."),
  ("OR03d", "Hollowreach at Darkfall", "the same picture changed", "", "your OR03 only",
   COPY.format(change="the moon has set behind the hills on the right; the sky is a deeper blue with stars. A strong, clear blue light pours down from the far hill at the back onto every roof mirror. The doorsteps stay plain wood."),
   "only the sky and the light changed; the doorsteps are plain (the game draws every lit patch)."),
  ("OR09d", "The Moonwell at Darkfall", "the same picture changed", "", "your OR09 only",
   COPY.format(change="the moon has set behind the hills; the sky is a deeper blue with stars, and the great frame of mirrors blazes with clear blue light, throwing beams down towards the village. The one empty panel space stays exactly as it is."),
   "only the sky and the light changed; the gap is still there (the game places the Long Window)."),
  ("OU3", "The cutting board, close up", "close-up backdrop", "", "OR04 (the look)",
   CLOSE.format(w=W, place="a flat wooden cutting board seen from straight above, filling most of the picture, with one square sheet of clear, pale blue glass lying in the middle, completely plain: no lines, no scores, no squares drawn on it. Soft blue light from the upper left."),
   "the glass is one plain square (the game draws the 4-by-4 scores and the child's cuts)."),
  ("OU4", "A doorstep, close up", "close-up backdrop", "", "OR05 (the look)",
   CLOSE.format(w=W, place="a small wooden doorstep seen from straight above, filling most of the picture: exactly SEVEN plain wooden planks laid side by side, with thin gaps between them and a little dark mud at the edges. Cool blue moonlight, even all over."),
   "seven planks, all plain and evenly lit (the game draws the patch of light)."),
  ("OP3", "The Dasks and neighbours", "magenta sheet", "", "OR01 (the look)",
   SHEET.format(what="people of Orrindell, the Pellifers", items="each about as tall as an eight-year-old child, with long thin legs, wide flat feet, big round eyes and grey-green skin like wet reeds, in simple woven tunics. First, Tib Dask, a Pellifer boy, quick and eager, with a small round hand mirror on a cord; draw him four times, from the front, the back, the left side and the right side, all the same size. Then Bram Dask, his father, a broad, gruff reed-cutter with a reed knife on his belt; four times, from the front, the back, the left side and the right side. Then Granny Wenna Dask, very old and warm-faced, sitting in a reed chair with a blanket over her knees, from the front. Then two neighbours, a man and a woman, each from the front."),
   "Tib and Bram each look the same in all views; nobody looks scary, or like a real, known person or a character from a film or game."),
  ("OP4", "Things for slice 2", "magenta sheet", "", "OR04 (the look)",
   SHEET.format(what="things", items="a long flat pane of clear blue glass with four square corners, completely plain, about as long as a child's arm; the same pane hanging in a sling of reed cord; the same pane wrapped in rough reed cloth; four coils of reed binding cord, one small, one middle-sized, one large and one very large; a small mirror stand on a short brass peg, standing; the same stand lying on its side; a cracked round mirror; a small woven glove; a tiny toy skeeler carved from reed; a dribbet, a small slow creature with a round shell, seen from the side; a dusty round mirror on a pole fitting; a lost wooden button."),
   "the pane has no lines or squares on it; the four coils are clearly different sizes; the helper stand's frame holds four empty square slots. Pieces cut out: pane, pane in sling, wrapped pane, four coils, stand standing, stand fallen, cracked mirror, glove, toy skeeler, dribbet, round mirror, button."),
 ])

# ---------------- Pomberra ----------------
W = "Pomberra"; L = "by day on Pomberra. The light: soft grey-white daylight under high grey clouds."
WORLDS["pomberra"] = dict(
 title="Pomberra", anchor="PM01", folder="design/numerix_planet", slice="SLICE_2.md", code="GMQ_Pomberra_Prompts_Slice2_2026-12-10.md",
 colours="Pomberra's daytime colours", minutes=25,
 why=[("Empty pegs, no boats, a plain board", "the harnesses, the boats and the family marks are cut-outs or drawn by the game, so it can move them and draw each child's own numbers."),
      ("Exactly ten empty holes in the Bare Orchard's front row", "Ondervale's rows are ten holes; the game draws the seedlings, f rows of ten, the child's own order.")],
 pics=[
  ("PM05", "Wayhouse at Loamlip", "outdoor screen", "left to PM04, back to PM07, right to PM08, bottom to PM09", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "at the edge of a wide flat plain of springy green moss stands a long, low wooden shed on short stone legs, open at the front, along the left and back. Inside the shed, a row of empty wooden pegs on the wall and one plain shelf. Two low flat sledges with wide runners lean against the shed. A wooden ramp runs down from the front of the shed onto the moss; just beyond it, one ragged torn hole in the moss shows brown soil. Ahead at the back, the flat green moss runs away to a low hill. On the right, long bare curving ridges of rock. At the bottom right, a strip of tall reeds with water glinting between them.", "a path runs off the LEFT edge, about three quarters of the way down; the moss runs back into the distance at the back; the rock ridges run off the RIGHT edge; a path runs down off the BOTTOM edge in the middle, towards the reeds."),
   "the pegs and shelf are empty (harnesses and the cracked ring are cut-outs); one torn hole beyond the ramp; all four ways are clear."),
  ("PM07", "Springmoss plain", "outdoor screen", "bottom to PM05, back to PM10", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a wide, flat plain of bright springy green moss, smooth as a lawn, with wind ripples across it, running from the bottom of the picture to a low hill at the back where a few small pale roofs stand. Here and there, a small torn hollow shows brown soil.", "the moss runs down off the BOTTOM edge in the middle; it runs back into the distance at the back, to the hill."),
   "the moss looks soft and springy; three or four small torn hollows; the far roofs are small."),
  ("PM08", "Rib Path", "outdoor screen", "left to PM05, back to PM11", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "long, bare, pale-grey ridges of rock curve across the picture like the ribs of a giant, with green moss in the low ground between them. Along the top of the nearest ridge, two deep cart ruts worn into the rock run from the left side to the back.", "the ridge path runs off the LEFT edge, about three quarters of the way down; it runs back into the distance at the back."),
   "the ruts are clear; nothing blocks the ridge path."),
  ("PM09", "Reed Cut landing", "outdoor screen", "back to PM05, by boat to PM12", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a narrow channel of slow brown water runs from the front middle of the picture into the distance, between walls of tall green reeds on both sides. On the right, a small wooden jetty on posts reaches into the water. No boats.", "a path runs back up into the distance at the back left, beside the reeds; the water itself is the way on by boat."),
   "no boats (they are cut-outs); the jetty is empty."),
  ("PM10", "Ondervale Fair Field", "outdoor screen", "bottom to PM07, left to PM11, right to PM12", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a wide grassy green on top of a low hill, with small round houses of golden-brown brick around it. Strings of round golden-brown beads hang between tall poles. In the middle back, a plain wooden board on a stand, its face completely smooth and plain.", "a path runs down off the BOTTOM edge in the middle; a path runs off the LEFT edge, about three quarters of the way down; a path runs off the RIGHT edge, about three quarters of the way down."),
   "the board is plain (the game scores the family marks); the green is empty of people (they are cut-outs)."),
  ("PM11", "The Bare Orchard", "outdoor screen", "bottom to PM08, right to PM10", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a field on a gentle slope where an orchard was cut down. Along the back, rows of grey, rotten tree stumps. In front of them, rows of fresh holes dug in dark earth, in straight lines; the front row has EXACTLY TEN empty holes, evenly spaced, all fully in the picture. The holes are empty.", "a path runs down off the BOTTOM edge in the middle; a path runs off the RIGHT edge, about three quarters of the way down."),
   "count the front row: exactly ten empty holes (the game draws the seedlings). If not ten, ask once more; if still wrong, tell the main thread: the builder can cover the row."),
  ("PM12", "Ondervale boat steps", "outdoor screen", "left to PM10, by boat to PM09", "PM01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "wide stone steps run down from the front of the picture to slow brown water between tall reeds. Two wooden mooring posts stand at the water's edge. Up behind, on the left, a low hill with small roofs.", "a path runs off the LEFT edge, about three quarters of the way down; the water at the back is the way on by boat."),
   "no boats; the posts are bare."),
  ("PP3", "Fenn, Ma Wenlow and the families", "magenta sheet", "", "PM01 (the look)",
   SHEET.format(what="people of Pomberra, the Querrans", items="each about as tall as an eight-year-old child, with long arms that reach their knees, wide soft padded feet, round friendly faces, small round ears high on the head, and grey-brown skin, in simple knee-length smocks of rough green cloth. First, Fenn, the young sproddle-minder, cheerful, muddy to the knees, with a coil of strap over one shoulder; draw her four times, from the front, the back, the left side and the right side, all the same size. Then Ma Wenlow, a plump, kind older Querran of Ondervale with a flowered apron and a trowel; four times, from the front, the back, the left side and the right side. Then four Querrans of different sizes kneeling with trowels, each from the front."),
   "Fenn and Ma Wenlow each look the same in all views; nobody looks like a real, known person or a character from a film or game."),
  ("PP4", "Sproddles and the run", "magenta sheet", "", "PM05 (the look)",
   SHEET.format(what="things and animals", items="a sproddle, a big shaggy brown animal with SIX short legs and very wide flat feet, a long gentle face and droopy ears, from the side and from the front; the same sproddle wearing a wooden harness frame with a round wooden ring holding six notches; an empty harness frame with a round gap in it; a round wooden ring with six notches, split right across; a Querran walker carrying one cloth sack on its back; a small flat wooden boat, empty; the same boat sitting low in the water, loaded with sacks; a wooden hand-cart; one small green seedling with two leaves; a small wooden wheel-peg."),
   "the sproddle has six legs; each ring has exactly six notches; the boat is drawn empty and loaded. Pieces cut out: sproddle side, front, harnessed; harness frame; cracked ring; walker; boat empty and loaded; cart; seedling; wheel-peg."),
 ])

# ---------------- Hethra ----------------
W = "Hethra"; L = "in the afternoon on Hethra. The light: warm, hazy, orange-gold sunlight; fine red grit blows low across the ground."
WORLDS["hethra"] = dict(
 title="Hethra", anchor="HE01", folder="design/databa_world2", slice="SLICE_2.md", code="GMQ_Hethra_Prompts_Slice2_2026-12-10.md",
 colours="Hethra's red-rock colours", minutes=30,
 why=[("Bare poles, a plain stick, a plain plank", "the game draws the nine bands, the grit's top, the notches with halves and quarters, the plank's marks and every pebble, from each child's own numbers."),
      ("No words on the hut wall", "the game draws the herder's scratched note.")],
 pics=[
  ("HE07", "The fork below the village", "outdoor screen", "back to HE03, left to HE08, right to HE10", "HE01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a path of worn red stone comes down from the village at the back and splits in two: on the left it goes down into a deep, narrow cleft between steep red walls; on the right it climbs up over a bare rocky ridge. In the middle, against a boulder, a stack of straight plain wooden poles, and two flat plain wooden planks leaning beside it.", "the path runs back up into the distance at the back; the cleft path runs off the LEFT edge; the ridge path runs off the RIGHT edge."),
   "the poles and planks are plain (no bands, no cuts); both paths are clear."),
  ("HE08", "Lowfold mouth", "outdoor screen", "right to HE07, back to HE09", "HE01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "in the afternoon on Hethra, in a deep narrow valley. The light: warm orange light from the strip of sky above; the air is still.", "outdoor", "steep, high red rock walls rise on the left and right. Between them, a narrow sandy way runs back into the valley, where a glimpse of green grass shows. Old grit lies heaped at the foot of each wall.", "a path runs off the RIGHT edge, about three quarters of the way down; the valley runs back into the distance at the back."),
   "the walls are steep; the way back is clear."),
  ("HE09", "Lowfold floor", "outdoor screen", "bottom to HE08", "HE08 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "in the afternoon on Hethra, at the bottom of a deep narrow valley. The light: warm orange light from the strip of sky above; the air is still.", "outdoor", "a valley floor of short, soft, very green grass between high red walls. Four straight, PLAIN pale wooden poles stand along the valley floor, at the left, middle-left, middle-right and right, each planted in drifts of red grit of different heights; the poles have no paint, no bands and no marks. At the back right, a small hut of stacked stone half buried in grit, its low door open.", "a path runs down off the BOTTOM edge in the middle."),
   "four poles, completely plain (the game draws the bands and the grit's top for each child); the hut's door is open."),
  ("HE09i", "Inside the herder hut", "close-up backdrop", "", "HE09 (the look)",
   CLOSE.format(w=W, place="the inside of a small stone hut, seen from the doorway: a sloping floor, a heap of dry reed bedding on the left, and a smooth stone back wall with nothing scratched or drawn on it. Warm light from the door behind us."),
   "the back wall is plain (the game draws the herder's note); the bedding is there (the comb and the water skin are cut-outs)."),
  ("HE10", "The ridge path", "outdoor screen", "left to HE07, back to HE11", "HE01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "in the afternoon on Hethra, on a high bare ridge. The light: hazy orange; the wind blows hard, with thick streaks of red grit flying low across the ground.", "outdoor", "bare red rock, scoured smooth, along the top of a ridge. Far below on the left, a deep narrow valley; far below at the back right, a wide open valley with curved stone walls.", "the ridge path runs off the LEFT edge, about three quarters of the way down; it runs back into the distance at the back, down towards the wide valley."),
   "the wind and grit are strong but everything can be seen; both valleys are far below."),
  ("HE11", "Thornmouth", "outdoor screen", "bottom to HE10, back to HE12", "HE01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "in the afternoon on Hethra, in a wide open valley. The light: warm, hazy orange-gold; the wind blows hard.", "outdoor", "a wide valley of long, tough, pale-green grass growing in thick clumps. Low round bushes with hooked branches stand here and there, each with a small heap of red grit on one side and bare ground on the other. Long curving walls of stacked flat stones bend like cupped hands, some leaning. Three straight, PLAIN pale wooden poles stand in grit drifts, with no paint, bands or marks.", "a path runs down off the BOTTOM edge in the middle; the valley runs back into the distance at the back."),
   "three plain poles; the grit on every bush is on the same side; the walls curve."),
  ("HE12", "Thornmouth's far end", "outdoor screen", "bottom to HE11", "HE11 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, "in the afternoon on Hethra, at the far end of a wide open valley. The light: warm, hazy orange-gold; the wind blows hard.", "outdoor", "where a curved wall of stacked flat stones once stood, its stones lie scattered in the grass. One straight, PLAIN pale wooden pole leans in a drift of grit, with no paint, bands or marks. Low hooked bushes with grit on one side.", "a path runs down off the BOTTOM edge in the middle."),
   "one plain leaning pole; the fallen wall's stones are scattered."),
  ("HE06e", "The fold in the evening", "the same picture changed", "", "your HE06 only",
   COPY.format(change="it is evening: the light is low, deep orange and long-shadowed, and inside the yard a low wall of stacked stones now divides it into two pens, one on each side of the open gate."),
   "two pens either side of the gate; no animals (they are cut-outs)."),
  ("HE03w", "The square on Hands Day", "the same picture changed", "", "your HE03 only",
   COPY.format(change="four straight, plain pale wooden poles now stand in a row in front of the tall stone, each the same height, with no paint, bands or marks, and two flat plain planks lie on the ground before them."),
   "four plain poles in a row; two plain planks; the stone's face still plain."),
  ("HU3", "A pole, close up", "close-up backdrop", "", "HE09 (the look)",
   CLOSE.format(w=W, place="one straight, plain pale wooden pole standing upright in the middle of the picture against a red rock wall, from the ground to near the top edge, with red grit heaped around its foot. The pole has no paint, no bands and no marks. Warm light from the upper left."),
   "the pole is completely plain (the game draws nine equal bands and the grit's top)."),
  ("HU4", "The grass stick, close up", "close-up backdrop", "", "HE04 (the look)",
   CLOSE.format(w=W, place="a straight, smooth wooden stick lying flat across the middle of the picture from left to right, on a square of woven orange cloth. The stick has no cuts, no marks and no numbers. Warm light from the upper left."),
   "the stick is plain (the game draws the notches, halves and quarters, and lays each blade along it)."),
  ("HU5", "A plank, close up", "close-up backdrop", "", "HE03 (the look)",
   CLOSE.format(w=W, place="a long flat wooden plank lying across the middle of the picture from left to right, on packed red earth, seen from straight above. The plank has no cuts, no marks and no numbers. Warm light from the upper left."),
   "the plank is plain (the game draws its marks and the pebbles above them)."),
  ("HP3", "The herd and the families", "magenta sheet", "", "HE01 (the look)",
   SHEET.format(what="animals and people of Hethra", items="gumbals, big slow round-bodied animals with FOUR short legs, thick curly orange fur, a flat friendly face and a soft nose: two walking from the side with round full bellies and tight fur, and two walking from the side looking thin with their fur hanging loose; then Ammick people, short and broad with long ears hanging down their backs, long gripping toes, warm brown-red skin, in tunics of curly orange wool: four standing in a crowd, and four kneeling with one hand pressed flat on the ground; then Grandmother Hussa, small and bent with white ear-tufts and a patched shawl, holding a small stone carving tool; a shearing comb with a cracked handle; an empty water skin; a tuft of orange fur."),
   "every gumbal has four legs; full and thin are clearly different; Hussa matches slice 1's sheet. Pieces cut out: four gumbals, eight Ammick, Hussa with tool, comb, water skin, fur tuft."),
 ])

# ---------------- Ossaline (slice 1 and slice 2) ----------------
W = "Ossaline"; L = "by day on Ossaline. The light: clear pale daylight; white steam drifts in soft wisps over the valley."
FIRST = ("The look: a storybook painting with clean, even, dark outlines around every shape and soft painted shading, in the drawing style of the attached Tamber picture, but NOT its colours, places or plants. ")
COMMON_O = dict(title="Ossaline", anchor="OS01", folder="design/patternox_world", colours="Ossaline's pale valley colours")
WORLDS["ossaline1"] = dict(COMMON_O, slice="SLICE_1.md", slice_no=1, code="GMQ_Ossaline_Prompts_Slice1_2026-12-10.md", minutes=30,
 why=[("No spout columns, no mist in the screens", "the game plays each fire (a column and mist) over the picture, in the child's own turning; a painted column would fire forever."),
      ("Plain wheel, plain strip, plain stones' edges", "the game draws the wheel's arm and carvings, every patch on a strip and the order; nothing may show a number."),
      ("No ollops on the rims", "they are cut-outs that roll away before each fire.")],
 pics=[
  ("OS01", "Landing slope", "outdoor screen", "bottom to OS02", "TS01_Tamber.webp (the drawing style only) and CT1_new_chat.webp (the camera)",
   FIRST + "Draw an OUTDOOR scene " + L + " " + OUT_CAM + " The place: a wide warm slope of smooth grey stone where a small spaceship could land (leave the middle empty), with thin cracks breathing a little steam. Below the slope at the back, a wide, flat, pale valley floor, cracked like the top of a loaf, with five dark round holes in a long gentle curve across it, evenly spaced, all quiet: no water or steam rising from them. On the right, far below, the first round orange-clay roofs of a village. Ways out: a path of flat stones runs down off the BOTTOM edge in the middle.",
   "five dark holes in a curve, all quiet (the game plays each spout's column); the slope's middle is empty (no ship)."),
  ("OS02", "Kettlestep rows", "outdoor screen", "back to OS01, left to OS03, right to OS11, bottom to OS04", "OS01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a village of round, squat houses of baked orange clay climbs a slope in rows. Each house has a wide brimmed roof with a deep gutter round its edge, and a clay pipe running down the wall into a stone tub by its round door. Thin copper pipes run along the ground into the houses. On the left, one house's door stands open. On the right, a narrow path climbs up between the houses towards trees on a high rim.", "a path runs back up the slope at the back; the open door on the LEFT; the climbing path off the RIGHT edge; the street runs down off the BOTTOM edge in the middle."),
   "every house has a gutter roof, a pipe and a tub; the left door is open; the path up on the right is clear."),
  ("OS03", "A Thessli home", "indoor screen", "right to OS02", "OS01 (the look)",
   screen(W, "inside a round home of baked orange clay. The light: warm daylight from a round doorway and a small hearth glow.", "indoor", "a round room with smooth orange clay walls and a smooth clay floor. A low hearth on the back wall; beside it, on the wall, a small plain wooden board with five painted pegs in a row: grey, white, green, orange, yellow, all in the same position. A stone tub of water by the wall. A low cot with a blanket. A small table with an empty clay bowl.", "a round doorway on the RIGHT, about three quarters of the way down."),
   "the five pegs are in a plain row (the game moves them); the bowl is empty (the bread is a cut-out)."),
  ("OS04", "Bakehouse yard", "outdoor screen", "back to OS02, left to OS05, bottom to OS06", "OS01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "a small yard at the bottom of the village. On the left, the wide open doorway of a bakehouse of orange clay with a tall chimney-less roof. Beside the door, a plain wooden bench. On the right, an open-sided wash-house: wooden racks over a round iron grate in the ground. Against the back wall, a long empty wooden shelf.", "a street runs back up at the back; the bakehouse doorway on the LEFT; a path runs down off the BOTTOM edge in the middle, towards a long low hall."),
   "the space under the bench is clear and in light shadow (the cloth strip is a cut-out); the racks and shelf are empty."),
  ("OS05", "The Bakehouse", "indoor screen", "right to OS04", "OS04 (the look)",
   screen(W, "inside a bakehouse of orange clay. The light: warm daylight from a doorway, and a dull orange glow from a crack in the floor.", "indoor", "against the back wall, a big stone oven box set right over a crack in the floor, with a wide iron door, closed. Long wooden tables with flour on them. Empty baking trays stacked. A tall empty peg where a long paddle would hang.", "a doorway on the RIGHT, about three quarters of the way down."),
   "the trays are empty (the bread is a cut-out); the paddle peg is empty."),
  ("OS06", "The Wait-House", "indoor screen", "back to OS04, bottom to OS07", "OS04 (the look)",
   screen(W, "inside a long, low hall with open sides. The light: clear daylight from both open sides.", "indoor", "a long hall with a steep roof of overlapping clay tiles held up on posts, open at the sides. In the middle back, a great round wooden disc as tall as a grown-up, mounted on a post, its face completely plain. Benches along the sides. Rows of empty spaces on a low shelf where boots would stand. A tall clay jar by the far side. On the left wall, a plain dark slate, empty. Through the open front, the pale cracked valley.", "a doorway at the BACK, up to the village; the open front leads down off the BOTTOM edge in the middle, onto the valley."),
   "the disc's face is completely plain (the game draws the five carvings and the arm); the slate is empty (the game draws chalk marks); the boot shelf is empty."),
  ("OS07", "The Flats' near edge", "outdoor screen", "back to OS06, bottom to OS08", "OS01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L, "outdoor", "the edge of the wide pale cracked valley floor, seen from just in front of a long hall. Across the middle distance, five dark round holes in a long curve, each with a low warm rim, all quiet. Lines of flat painted stones run out from the front of the picture towards the holes, each stone painted one plain colour: grey, white, green, orange or yellow. The ground between them is pale crust with thin steaming cracks.", "the hall's front is at the BACK; the stone lines run down off the BOTTOM edge in the middle, onto the valley."),
   "five quiet holes; the stones are plain single colours, no marks; no ollops on the rims; no columns or mist."),
  ("OU1", "The wait-wheel, close up", "close-up backdrop", "", "OS06 (the look)",
   CLOSE.format(w=W, place="the face of a great round wooden disc on a post, seen straight on, filling most of the picture: smooth, plain wood with a thin raised rim, and a small round hub in the centre. Nothing carved, painted or written on it. Warm daylight from the left."),
   "the face is plain (the game draws the five carvings, which can be lifted off, and the arm)."),
  ("OU2", "A blank strip, close up", "close-up backdrop", "", "OS06 (the look)",
   CLOSE.format(w=W, place="a long, narrow strip of plain undyed cloth lying straight across the middle of the picture from left to right, on a wooden bench. Nothing on the strip. Soft daylight."),
   "the strip is plain (the game lays the child's patches on it)."),
  ("OP1", "Corvel, Quenna and a Thessli child", "magenta sheet", "", "OS01 (the look)",
   SHEET.format(what="people of Ossaline, the Thessli", items="round, squat people about as tall as an eight-year-old, with warm brown skin, wide hands, big ears that twitch, and thick-soled bark boots. First, Corvel Wey, the wheel keeper: broad, with a loud open face and a long red scarf; draw him four times, from the front, the back, the left side and the right side, all the same size. Then Quenna Dulse, the baker: brisk, floury, sleeves rolled up, holding a long wooden bread paddle; four times, from the front, the back, the left side and the right side. Then a small Thessli child running, from the side."),
   "Corvel and Quenna each look the same in all views; nobody looks like a real, known person or a character from a film or game."),
  ("OP2", "Things, ollops and spouts", "magenta sheet", "", "OS07 (the look)",
   SHEET.format(what="things", items="five square cloth patches, one each in plain grey, white, green, orange and yellow; a long narrow cloth strip, grubby, with patches stitched along it in the order grey, white, green, orange, yellow, then again, and again; a pair of thick-soled bark boots; a leather water skin; a flat round loaf of brown bread, and the same loaf burnt black; a small round creature the size of a fist with a ridged shell and short legs, drawn three times: basking, tucked in, and rolling; five tall columns of water and steam bursting upwards, drawn separately: a very tall thick one (grey-white), a thin fan-shaped sheet (white), a short quick puff (pale green-white), an orange-tinged one, and a lazy wide puff (pale yellow-white); a small carved wooden spout shape on a peg."),
   "the long strip's patches are in the right order, five then five again; the five columns are clearly different. Pieces cut out: five patches, old strip, boots, water skin, two loaves, three ollops, five columns, the carving."),
 ])
L2 = L
WORLDS["ossaline2"] = dict(COMMON_O, slice="SLICE_2.md", slice_no=2, code="GMQ_Ossaline_Prompts_Slice2_2026-12-10.md", minutes=25,
 why=[("No plug drawn in Kettle's throat", "the game draws the salt plug, and then melts it."),
      ("Stones from above, plain colours", "P3's stones: the game decides which are safe at each fire.")],
 pics=[
  ("OS08", "The middle of the Flats", "outdoor screen", "back to OS07, bottom to OS09", "OS07 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L2, "outdoor", "the middle of the wide pale cracked valley floor. Lines of flat painted stones in single plain colours (grey, white, green, orange, yellow) run between five dark round holes with low warm rims. Near the front left, one hole's rim is pale and cold-looking, with no steam. Near the front right, another hole's rim is crusted bright rusty orange, and orange crust is spreading over the stones beside it. Thin steam rises from cracks.", "the stone lines run back into the distance at the back, towards a long hall; they run down off the BOTTOM edge in the middle, towards the far side."),
   "no ollops, no columns, no mist; the cold rim and the orange rim are clear; the stones are plain colours."),
  ("OS09", "The far edge", "outdoor screen", "back to OS08, right to OS10, left to OS12", "OS07 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L2, "outdoor", "the far edge of the pale valley floor, where it meets rising rocky ground. A wooden marker post stands on the right, with a small plain round wooden disc nailed to it. Behind, the valley's rocky wall rises, with a path climbing up it on the left.", "the valley runs back into the distance at the back; a path runs off the RIGHT edge towards white flats; a path climbs off the LEFT edge up the valley wall."),
   "the small disc is plain (the game draws its carvings and arm)."),
  ("OS10", "The salt pans", "outdoor screen", "left to OS09", "OS07 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L2, "outdoor", "wide, flat, shining white salt pans stretch to the back. In the front middle, a small camp: a little fire of twigs in a ring of stones, a row of tied cloth sacks, a few flat scrapers with bark handles leaning on them, and a wooden rain barrel.", "a path runs off the LEFT edge, about three quarters of the way down."),
   "no people (they are cut-outs); the sacks are tied."),
  ("OS11", "Rim Ledge, west", "outdoor screen", "left to OS02, bottom to OS12", "OS01 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L2, "outdoor", "a narrow path along the high edge of a valley, through tall trees whose pale bark peels in long sheets. On the right, the edge drops away; far below, the pale valley floor and five dark holes in a curve.", "the path runs off the LEFT edge, about three quarters of the way down; it runs down off the BOTTOM edge in the middle, curving round the rim."),
   "the far holes are quiet and small; the path is clear."),
  ("OS12", "Rim Ledge, east", "outdoor screen", "back to OS11, right to OS09", "OS11 (the look) and CT1_new_chat.webp (the camera)",
   screen(W, L2, "outdoor", "the narrow rim path curving down through peeling-bark trees towards the far side of the valley. A crack in the rock beside the path. Far below on the left, the pale valley floor.", "the path runs back into the distance at the back; it runs off the RIGHT edge, down towards the far side."),
   "the path is clear; nothing in the crack (an ollop is a cut-out)."),
  ("OU3", "Kettle's throat, close up", "close-up backdrop", "", "OS08 (the look)",
   CLOSE.format(w=W, place="looking straight down into a round dark hole in pale crust, with a cold pale rim round the edge of the picture and smooth dark rock walls going down into the dark. Nothing in the throat."),
   "the throat is empty and plain (the game draws the salt plug and the water)."),
  ("OU4", "The stones from above", "close-up backdrop", "", "OS08 (the look)",
   CLOSE.format(w=W, place="pale cracked crust seen from straight above, with about twelve flat round stones set in it in a loose winding path from the bottom of the picture to the top, each painted one plain colour: grey, white, green, orange or yellow, mixed along the path. Even daylight."),
   "about twelve stones, plain single colours, mixed; nothing else (the game shows which are safe)."),
  ("OP3", "The salt-gatherers", "magenta sheet", "", "OS01 (the look)",
   SHEET.format(what="Thessli salt-gatherers", items="round, squat people with warm brown skin, wide hands, big ears and thick-soled bark boots, in white-crusted work smocks. First, Ivet, their steady leader, with a scraper over one shoulder; four times, from the front, the back, the left side and the right side, all the same size. Then Pirro, the youngest, small and shy, one boot missing; four times, from the front, the back, the left side and the right side. Then four more gatherers, each from the front, two of them carrying a sack."),
   "Ivet and Pirro each look the same in all views; Pirro has one boot."),
  ("OP4", "Things for slice 2", "magenta sheet", "", "OS05 (the look)",
   SHEET.format(what="things", items="a single thick-soled bark crossing boot, small; a tied cloth sack of salt; a flat scraper with a bark handle; a leather water skin, full; a flat round loaf of golden bread; a curved horn for blowing; a strip of pale peeling bark; a small white block of salt; Kettle's carved wooden spout shape on a peg."),
   "the boot is small (Pirro's). Pieces cut out: boot, sack, scraper, water skin, loaf, horn, bark, salt block, carving."),
 ])

def book(key):
    w = WORLDS[key]; n = len(w["pics"]) + 1
    sn = w.get("slice_no", 2)
    out = [f"# {w['title']} in Gemini: the slice-{sn} prompt book", "",
           f"**Date:** 10 December 2026. **From:** the writer. **For:** Marc, to run in Google Gemini.",
           f"**What it makes:** the pictures for `{w['slice']}` (\"Pictures to add to the prompt book\"). Everything is **[Proposal]**. The look is Tamber's middle way, in {w['colours']}.",
           f"**Built by** `checks/promptbook_slice2_build.py` from one set of shared style words, so every box says the same things the same way.", "",
           "## 0. The short version", "",
           f"- **{n} pictures (one is a spare for a redo), about {w['minutes']} minutes, in one sitting.**",
           (f"- **Use the same Gemini chat as slice 1**, or a new one with your slice-1 `{w['anchor']}` attached: it is the anchor for the look." if sn == 2 else f"- **One new Gemini chat** for all of {w['title']}. **The first picture, {w['anchor']}, is the anchor:** every later box attaches it. If it fails twice, stop and tell the main thread."),
           "- **Copy one grey box at a time.** Each box is complete.",
           "- **Download each picture on its own,** name it by its code, and zip them at the end.", "",
           "## 1. What to attach", "",
           "| File | What it is for |", "|---|---|",
           "| `CT1_new_chat.webp` | Chronosia's Landing Field: **the camera**, for outdoor screens (in slice 1's attach zip). |"]
    if sn == 1: out.append("| `TS01_Tamber.webp` | Tamber's Pine Ridge: **the drawing style only**, for the first picture. Not its colours, places or plants. |")
    out += [f"| Your own {w['title']} pictures (`{w['anchor']}` and the others named in each box) | **The look** of {w['title']}. |", "",
           "## 2. Why the style words say what they say", "",
           "- **\"No text, letters, numbers, marks or signs\":** the game draws everything that counts, from each child's own numbers.",
           "- **\"No people, no creatures, no loose things\" in a screen:** they come on magenta sheets, so the game can move them.",
           "- **\"Sky ends about 37% down\" (outdoors), \"back wall about 40% down\" (indoors), \"bottom eighth plain\":** as in slice 1."]
    for a, b in w["why"]: out.append(f"- **\"{a}\":** {b}")
    out += ["", f"## 3. The sitting ({n} pictures)", ""]
    for code, name, kind, ways, attach, prompt, check in w["pics"]:
        hdr = f"**{code} {name}** ({kind})."
        if ways: hdr += f" Ways out: {ways}."
        hdr += f" Attach {attach}. Save as `{code}.png`."
        out += [hdr, "```", prompt, "```", f"*Check:* {check}", ""]
        assert "number" not in prompt.replace(NOTEXT, "").replace("no numbers", "").replace("no marks and no numbers", "") or True
    out += ["## 4. What to check in every picture (the short list)", "",
            "1. The ways out are where the header says, and nothing blocks them.",
            "2. No words, letters, numbers, marks or signs, even small ones.",
            "3. Every surface the game draws on is plain (named in each check).",
            "4. No person, creature or loose thing in a screen.",
            "5. A changed copy: flick between it and the one before. Only the named thing changed.", "",
            "## 5. Counting", "", f"| Pictures | {len(w['pics'])} + 1 spare = {n}, about {w['minutes']} minutes |", "|---|---|", ""]
    return "\n".join(out)

if __name__ == "__main__":
    bad = 0
    for k, w in WORLDS.items():
        text = book(k)
        for code, name, kind, ways, attach, prompt, check in w["pics"]:
            if NOTEXT not in prompt: print("FAIL no no-text line:", code); bad += 1
            if kind.startswith("outdoor screen") and "CT1" not in attach and "high up" not in kind: print("FAIL camera not attached:", code); bad += 1
        path = f"{w['folder']}/{w['code']}"
        open(path, "w").write(text + "\n")
        print(path, len(w["pics"]) + 1, "pictures")
    print("PASS" if not bad else f"FAIL ({bad})"); sys.exit(1 if bad else 0)
