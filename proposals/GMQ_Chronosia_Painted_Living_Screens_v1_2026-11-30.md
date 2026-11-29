# Chronosia: screens that do not all look the same, and feel alive

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the main thread, then Marc.
Everything is **[Proposal]** unless it says [Source]. Marc's words are [Source: Marc, 29 November].

---

## 0. The short version

- **Batch 3 (10 pictures) is checked.** Keep 8. KC4 needs a quick redo (its sky is upside down). KD4 needs a redo (its boat post stands on the near bank, and its wheel dial has a hand). Redo lines are in section 1.
- **Marc is right that the screens look the same.** I measured it: 14 of the 17 outdoor screens made so far carry CT1's side trees, almost pixel for pixel (section 2).
- **The fix: a new magenta sheet, KX8.** Six trees and six small things (a bush, reeds, boulders, flowers, ferns, a flower tub). The game stands two or three of them at each screen's sides and front corners, a different set on each screen, and a few sway gently (section 3).
- **It is working on the test page now,** with stand-in shapes, on the Landing Field, the Cave Mouth and Tower Square. A switch turns them off to compare. A new check proves the rules (section 5).
- **Every outdoor screen gets the moving life too:** clouds, a bird now and then, rising leaves under trees, jumping fish on river screens (section 4).
- **Marc's calls are in section 7,** each with a pick.

---

## 1. Batch 3, measured

I drew 10% lines on each picture at full size (2730 × 1536) and checked it against its box in the prompt book.

| Picture | Verdict | What I measured |
|---|---|---|
| **KA1 Mountain Foot (redo)** | keep | The path leaves only by the right edge (75–82% down) and the bottom. Trees close the left. The trail up the mountain is clear. The hut's board is blank. **Fixed.** |
| **KB4 Council Hall (redo)** | keep | The path leaves by the left edge (73–82%). On the right it ends in grass, so there is no false way east. The doorway is 19% of the picture tall (30–49% down). A cadet there is about 12%, so the door is 1.6 cadets tall. **Fixed.** KB4-evening can be made now. |
| **KP2 Quake Station (redo)** | keep | The front desk is now about 21% tall where the station rule gives a 25% cadet (it was 35%). No roof beams. Both dials on the brass machine are blank (checked close up). The paper roll is blank. **Fixed.** Its size numbers will be about 1.15 times the station's. |
| **KB1-evening** | keep | It lines up with KB1 exactly (no shift at all, by an edge match). The tiny clocks still have painted hands, as in KB1. The same game cover applies. |
| **KC2 River Walk** | keep | The river crosses the front (77–90% down). The walking bank is 50–73%. Paths leave both edges at about 65%, and one goes back. No bridge. |
| **KC3 Tin Box Bank** | keep | The middle is empty (the tin box is a cut-out). Paths leave both edges at 62–68%, and one goes back. |
| **KD1 Still Pool** | keep | The bridge lands in the middle at the back (its deck 50–58% down). The pool on the left is still. Paths leave both edges at 75–82%. |
| **KN1 The Rapids** | keep | White rushing water across the middle. The stones wander in two loose groups, some in foam, with no neat line. A path leaves the right edge on the near bank. No tall trees on the right, so it already looks different. |
| **KC4 Portal Terrace** | redo once, or keep | **The sky's stripes are upside down:** mint at the top, peach at the horizon. Every other screen has peach on top, so walking in from KC3 the sky flips. Everything else passes: the ford is on the left (15–35% across) and runs off the bottom; the path leaves the left edge; nothing leaves the right; the standing stone is smooth; the book is closed. |
| **KD4 Ring of Stones** | **redo** | **(1) The post stands on the near bank,** on the grass, with a rope lying beside it. A child will tap it and expect to pull the boat in. That breaks Task 16, where the boat must stay out of reach. The river there is thin (about 7% of the height), so "far out" has no room. **(2) The wheel's dial has hour marks and a hand.** Everything else passes: the ford is at the back left, well away; the nest is empty; the path leaves the left edge; nothing leaves the right. |

**KC4 redo line** (attach `KC4` only):
```
Try again. Keep everything exactly the same, but turn the sky's stripes the other way up: peach at the very top, then rose, lilac and sky blue, with mint lowest, just above the hills. Change nothing else. No text, letters or numbers.
```
*Fallback:* keep it. It is not a learning fault. The game cannot flip the sky, because the trees overlap it. *My pick:* redo once (2 minutes); keep the first if anything else moves.

**KD4 redo line** (attach `KD4` only):
```
Try again. Keep everything exactly the same, but make the river at the back wider on the right, and move the short wooden post off the grass into the middle of that deep water, with water all around it and no rope reaching the bank. Give the water wheel's dial a plain blank face with no hands and no marks. Change nothing else. No text, letters or numbers.
```
*Fallback if it fails twice:* keep KD4. The game covers the near post and its rope with a clump of reeds (a KX8 piece), draws its own post out in the water, and covers the wheel's dial with a blank face (as with the Hangar's gauges).

Nothing in these 10 gives an answer away. **Not done yet:** walk maps for them on the test page.

## 2. The samey frame, measured

I compared the left and right fifths of each outdoor picture (from 12% to 50% down) with CT1, the Landing Field. The number is how different they are, from 0 (the same) to 255.

| Differs from CT1 by | Screens |
|---|---|
| 4 to 8 (the same trees, copied) | KB2, KA1, KA2, KA3, KA4, KB3, KB4, KC1, KC2, KC3, KC4, KD1, KD4 (and CT1 itself) |
| 25 or more on one side | KB1 (the big tree on the left), KN1 (the open right side) |
| 45 or more on both sides | KD3 (the cave) |

So **14 of 17 outdoor screens share one frame**. This happened because every box attaches CT1 [Source: the prompt book]. Marc chose (b) on 29 November [Source]: the fresh-frame sentence is now in the prompt book, but only KN2, KN3 and KP8 are still to make. **It cannot fix the 14 made already.** Redoing them all would take about 30 minutes in Gemini, and every redo risks moving a way out. KX8 fixes them without a redo.

## 3. KX8: trees, bushes, rocks and flowers

**What Marc asked** [Source: Marc, 29 November]: "certain items like trees ... that you could move around to different places ... different styles of trees", and screens that "feel alive, like it's breathing".

### 3a. The sheet

Six trees along the top half, six small things along the bottom half. Each piece is a cut-out the game can place, mirror and scale. The box is in the batches file (step 10), in the book's sheet words, word for word:

```
In the same hand-drawn cartoon style as the attached pictures, on a plain, flat, bright magenta background, draw twelve plants and rocks for the outdoor screens, each one whole and standing upright on its own flat base, seen from the front and a little above like the attached Landing Field. Along the top half, in a row, six trees, each as tall as the top half: a tall, slim, dark green tree shaped like a candle flame; a wide tree with a flat top like an open umbrella, on a thin, bent trunk; a weeping tree with long pale green branches hanging down like a curtain; a round tree covered in rose-pink blossom; a tree with golden autumn leaves; an old tree whose trunk twists round and round like a spring, with a small crown of lilac leaves. Along the bottom half, in a row, six small things, each as tall as the bottom half: a round bush with small peach flowers; a clump of tall reeds and grasses; two round mossy boulders side by side; a low patch of wildflowers in mint, lilac and peach; a low clump of curling ferns; a round stone tub of flowers. No fruit, no holes, no nests, no doors, no faces and no marks on any of them. Spread out and not touching. No shadows on the background. No text, letters or numbers.
```
Attach the Docking Bay and `CT1_new_chat` (as for every sheet). Save as `KX8.png`. *Check:* six trees on top, six small things below; each whole, upright, on a flat base, not touching; no fruit, holes, nests, doors or faces. *If Gemini crowds the twelve,* make it twice: the six trees alone, then the six small things alone.

**Why the pieces are drawn the same height on the sheet:** the game sets each piece's real size from where it stands. A small piece drawn small would come out blurry when the game enlarges it.

**Why "no fruit, no holes, no nests, no doors, no faces"** [Proposal; my own check]: on Chronosia those are things to tap. The TimeTweak fruit, the hollow tree, the big nest, the stone door, the old stump's rings and the count stone are all finds or locks. A decoration that looks like one would send a child tapping at nothing. For the same reason there is no tree stump and no flat-faced stone.

### 3b. The twelve pieces

| Piece | Real height (the cadet is 130 cm) | Sways | Suits |
|---|---|---|---|
| Candle-flame tree (spire) | 520 cm | gently | the mountain, the wood, open fields |
| Umbrella tree (parasol) | 380 cm | gently | hills, river banks |
| Weeping tree | 420 cm | gently | water, the square |
| Blossom tree | 400 cm | no | the town, the arch |
| Golden tree | 430 cm | gently | anywhere; it sheds the rising golden leaves |
| Spring tree (twisted trunk) | 450 cm | gently | Chronosia's own tree: its trunk is a clock spring |
| Bush with peach flowers | 110 cm | no | sides, near rocks |
| Reeds | 130 cm | yes, more | every river bank |
| Two boulders | 80 cm | no | rocky screens |
| Wildflowers | 35 cm | yes, more | front corners |
| Ferns | 70 cm | yes, more | the wood, the cave |
| Flower tub | 70 cm | no | the square, Tick Lane, the Council Hall |

### 3c. How the game places them

- **Each screen lists its own pieces as data:** the piece, where its base stands, and whether it is mirrored. On the test page: `dress: [['spire', 120, 650], ['blossom', 1890, 640, 1], ...]`. Moving a tree is changing two numbers, as Marc asked ("move around to different places"). No new picture is needed.
- **Its size comes from where it stands,** by the same rule as the cadet. A tree further back is smaller.
- **It stands in front of the painted side trees,** so the copied frame is broken up. The painted trees still show behind it.
- **The cadet walks behind a piece that stands nearer the front,** and in front of one further back, so the screen has depth.
- **A few sway:** a slow lean of about one degree for a tree (7 seconds each way), more for reeds, flowers and ferns (about 4½ seconds). No two sway in step. At most two on a screen.

### 3d. The rules (each one is checked by `checks/rooms_dress_test.js`)

1. **Nothing covers what a child taps.** A piece may stand in front of the painted trees, the sky and the cliff, and nothing else.
2. **Nothing blocks a way out.** Each exit's tap area, widened by 120 units across and 40 up and down, stays clear.
3. **A piece stands off the walk floor,** so the cadet never walks through a trunk.
4. **The cadet is never more than a quarter hidden** where it starts or stops, or on its walk in from a way in.
5. **Nothing stands in the game's icon row** (the bottom 11%).
6. **At most two pieces sway** on a screen.
7. **No two screens carry the same set,** and two screens joined by a way out share at most one piece.

**It caught four faults while I built it:** the Landing Field had three swaying pieces; reeds stood in front of the flat rock's tap area and hid a cadet standing there (31%); a tree touched the far river's tap area; the flower tubs touched the benches. All fixed by moving them. **Later the same day, on the Still Pool:** a bush in front hid the cadet walking in from the Landing Field. The check now also tests the walk in from every way in, and the pool has low wildflowers there instead. A piece can be held still on one screen (a fifth number in its data).

### 3e. Each screen's own set

**Replaced on 30 November by section 11** (Marc's KX8 has nine usable pieces, not twelve).

This is a first pick for the whole valley. Each screen's exact places are set when its walk map is made, by the rules above. The set is unique on every screen, and neighbours share at most one piece (checked in code over the board's 27 links).

| Screen | Left side | Right side | Front corners |
|---|---|---|---|
| KA1 Mountain Foot | candle-flame | umbrella | boulders |
| KA2 Quake Hill | — (the stump is a find) | golden | bush |
| KA3 The Meter Wood | weeping | candle-flame | ferns |
| KA4 White Arch | blossom | spring | wildflowers |
| KN3 The Lookout | umbrella | — (the windswept tree is painted) | wildflowers |
| KB1 Hollow Tree | — (the big tree) | golden | ferns |
| **KB2 Tower Square** (on the test page) | weeping | golden | two flower tubs |
| KB3 Chart House | candle-flame | blossom | flower tub |
| KB4 Council Hall | umbrella | spring | flower tub |
| KN2 Tick Lane | blossom | — | two flower tubs |
| KC1 The Bridge | weeping | — | reeds, both corners |
| KC2 River Walk | umbrella | golden | reeds |
| KC3 Tin Box Bank | spring | candle-flame | boulders |
| KC4 Portal Terrace | blossom | — (the portal) | reeds |
| **KD1 Still Pool** (on the test page) | golden | weeping | wildflowers, held still (two trees already sway) |
| **KD2 Landing Field** (on the test page) | candle-flame | blossom | wildflowers, boulders |
| **KD3 Cave Mouth** (on the test page) | bush | spring | ferns |
| KD4 Ring of Stones | umbrella | bush | reeds |
| **KN1 The Rapids** (on the test page) | — | candle-flame | boulders, ferns (reeds are too tall for the front: they hid the stones) |

**Inside places get none.** Their furniture is part of the story.

## 4. The moving life, on every outdoor screen

The test page already has it on its three screens: striped clouds drifting, a bird now and then (one in three flies backwards), and leaves rising under the trees (`life` in each room's data). [Built on the test page, 29 November.] The plan for the rest:

| Thing | On which screens | Rule |
|---|---|---|
| **2 or 3 striped clouds** | every outdoor screen | in the sky band only; slow (7 to 11 units a second) |
| **A bird** (one in three backwards) | every outdoor screen | every 15 to 30 seconds; always above every tap box |
| **Rising leaves** | screens with trees: under the painted side trees and under any golden or blossom KX8 tree | two a tree, fading in and out |
| **Swaying KX8 pieces** | every outdoor screen | at most two |
| **Fish jumping backwards** [Source: the plan, N1] | the Rapids; one fish now and then on KC1 to KC4, KD1, KD4 | only in the water band; never over the ford, the post or a tap area |
| **Time wisps** [Built] | the River Walk (and where the story puts them) | they are taps themselves |
| **A far tortoise** | one or two far screens (the Lookout, the Meter Wood) | on the far hills, very slow |

**"Like it's breathing":** I read this as slow, quiet movement all the time, not busy movement now and then. So the sway is very slow and small, the clouds are always drifting, and the bird is rare. A screen should feel calm.

**What is still the game's own drawing, until Gemini's cut-outs come:** the bird, the clouds, the leaves (KX3 has them, in batch 4) and the KX8 pieces (stand-ins on the test page).

## 5. What it costs, and how it is kept safe

- **Cost:** the pieces are still pictures, moved only by the browser's cheapest kind of motion (`transform`). Measured on a computer with its processor slowed four times (a rough stand-in for an old iPad, **not an iPad**): frames while walking across the Landing Field were the same with the pieces on and off (median 16.7 ms, slowest 5% 16.8 ms). The real KX8 will be one picture, loaded once.
- **Reduce Motion:** an iPad set to "Reduce Motion" sees nothing sway (checked). The test page also has a "Swaying: off" switch.
- **Taps:** pieces take no taps. A tap on a piece goes to whatever is behind it.

## 6. What could prove this wrong

- **Stand-ins are not paintings.** The shapes on the test page are flat and plain, and they clash with Gemini's style. Judge the places and the sizes, not the look. The real test is KX8 itself.
- **The painted copies still show behind the new trees.** KX8 breaks up the frame; it does not remove it. If two screens still look alike to Marc with KX8 on, the honest fix is a redo of the worst pair with the fresh-frame sentence.
- **Gemini may draw the twelve in different styles or sizes.** If the trees are not the same style as CT1's, they will look stuck on. Then make the trees alone, attaching CT1.
- **A child may try to tap a tree.** Today a tap on a piece falls through to what is behind it. If children keep tapping the trees, the game could give each tree one line of words (for example "A tree whose trunk twists like a spring."). Watch for it in class.

## 7. Marc's calls (each with my pick)

1. **KC4: redo the sky, or keep it?** *My pick: redo once* (2 minutes).
2. **KD4: redo.** *My pick: redo* (the boat must be out of reach for Task 16). The fallback is in section 1.
3. **Make KX8?** *My pick: yes,* one picture after batch 4.
4. **The first pick of pieces for each screen (section 3e).** *My pick: as listed;* Marc can move any of them later by changing two numbers.
5. **How much movement?** *My pick:* clouds always, a bird every 15 to 30 seconds, at most two swaying pieces, and Reduce Motion stops the sway. The teacher's on / calm / off switch from 29 November stays.

## 8. Tests

- `node checks/rooms_dress_test.js`: **ALL PASSED** (the seven rules on all three test screens, Reduce Motion, no errors, pictures at iPad sideways, iPad upright and phone sideways, the cost).
- `node checks/rooms_test.js`: **ALL PASSED** (walk maps, play-through, the Chronosia walk and clock, no errors). `node checks/rooms_life_test.js`: **ALL PASSED**.
- `python3 -I checks/rooms_gemini_batches_test.py`: **PASS** (with FRESH_FRAME on and KX8 added).
- **Not done:** walk maps for batch 3's kept screens; looking at the page on a real iPad.
- **Shortcut I took:** the side-tree comparison in section 2 is a grey-level difference on shrunken pictures, not a judgment by eye on each one. I looked at 10 of the 17 by eye; they agree.

## 9. Added later on 30 November: two screens walkable

- **The Still Pool (KD1) and the Rapids (KN1)** are on the test page, in their board places: Rapids → Still Pool → Landing Field → Cave Mouth.
- **The Still Pool:** you can walk up onto the bridge's near end (the far side is not in this test). The pool is blocked, and tapping it says "Your face looks back at you, a moment late" [Source: the plan, D1: "your face is one second late"].
- **The Rapids:** the near bank is the walking ground. The stones are a tap ("half hidden in the foam ... Crossing them comes later"). They are found by looking, never by a number, as the story says. The far bank is not reachable yet. The west edge says plainly that the bank ends, so a child who tries it is told.
- **Checked:** `rooms_test.js` ALL PASSED after one fix (the river tap on the pool screen sent the cadet into a gap 30 units thin between the pool and the bank, too thin to walk; its stand point moved). A play-through (Landing Field → Still Pool → Rapids and back, the pool's words, the stones' words, the dead end, closing and reopening): ALL PASSED. Pictures at iPad sideways, iPad upright and phone.
- **Not done:** crossing the stones (the story thread's task); KC2, KC3, KA1, KB4 and KP2 (across the river or further away; their screens' neighbours are not on the page yet).
- **Seen, not changed:** walking through a way out leaves the desk's words empty until the child taps something. That was so before; the builder may want a short line on arrival.

## 10. Batch 4 measured (30 November)

- **Keep all ten; no redo.** KC4 (the stripes are now the right way up; the sky was twice as saturated as the others, 93 against 47, so `KC4_softsky.webp` softens only the stripes, by code, to 47.6); KD4 (the post is out in the water, the dial is blank; the river was not widened, so the words must say why the boat is out of reach); KN2 (the ways out are right; six door clocks have painted hands, which the game covers); KN3 (the fence's middle gap must be a tap that stops at the edge); KP5; KP6 (three papers show faint lines, which the game covers); KP7; KP8 (eight upright stripes); KX1 (the egg nest shows 3 eggs while Task 5 shares 24: the game shows its own eggs during the task); KX8 (made from the main thread's box; it cuts out cleanly; the berry bush and the hollow log go unused; the twisted tree's knothole will be painted over).

## 11. Marc's KX8 in the game (30 November)

- **Marc ran the main thread's simpler box** [Source: the main thread, 29 November]: a pine, a birch, a twisted tree, a weeping tree, a bush with pink flowers, a berry bush, reeds, wildflowers, a boulder, stacked rocks, a hollow log.
- **Cut by code:** `checks/rooms_kx8_cut.py` writes `docs/rooms/img/kx8_*.webp`. It trims the pink fringe along every cut edge only, so the purple flowers keep their colour. It also paints over the twisted tree's knothole with bark from beside it; on Chronosia a hollow in a tree is a find.
- **Left out:** the berry bush (berries look like fruit, a find here) and the hollow log (a hole).
- **On the test page now,** in place of the stand-ins, on all five Chronosia screens. `checks/rooms_dress_test.js` passes: nothing covers a tap or a way out, and the cadet is never hidden. Two fixes were needed: the boulder at 90 cm stood over the burrow's tap area (now 75 cm), and the pine is wider than the stand-in (the Rapids' water tap now stops at 1720 across).
- **Found by eye, not by the check:** the Still Pool and Tower Square first had the same two trees. The check only compares screens joined by a way out, so the pool now has a different set.

**The pick for every outdoor screen, with the nine pieces** (revised the same evening, after the main thread saw Tower Square and the Still Pool with the same two trees; my first picture was taken before my fix). **The rule now:** no two screens stand the same two trees at their sides, joined or not, because a child walking the valley meets them all. Four trees make only six pairs, so **six screens get two KX8 trees** (the busiest, and the three on the test page), and the rest get one tree and a bush, or one tree beside their own painted frame. Checked in code: no pair twice, no same left-and-right twice, every set its own, and screens joined by a way out share at most one piece. `checks/rooms_dress_test.js` now checks the pair rule on the test page.

| Screen | Left side | Right side | Front corners |
|---|---|---|---|
| KA1 | pine | twisted | boulder |
| KA2 | — | birch | pinkbush |
| KA3 | weeping | pinkbush | flowers |
| KA4 | twisted | — | boulder |
| KN3 | pine | — | flowers |
| KB1 | — | weeping | rocks |
| KB2 | birch | twisted | flowers ×2 |
| KB3 | pinkbush | pine | rocks |
| KB4 | weeping | — | pinkbush ×2 |
| KN2 | — | — | — (its own trees; a bush in the corner hid the cadet walking in) |
| KC1 | — | twisted | reeds ×2 |
| KC2 | birch | pine | reeds |
| KC3 | twisted | weeping | boulder |
| KC4 | birch | — | — (rocks or reeds at the front stood in the water and looked like a second way across) |
| KD1 | birch | weeping | rocks |
| KD2 | pine | weeping | flowers, boulder |
| KD3 | pinkbush | twisted | rocks |
| KD4 | pine | pinkbush | reeds |
| KN1 | — | pine | boulder, rocks |

- **Pictures:** `proposals/pictures_chronosia_painted_2026-11-29/kx8_marc_on_test_page.webp` (five screens, and the Landing Field with the pieces off).

## 12. Three more screens walkable (30 November)

- **The Ring of Stones (KD4)** is now east of the Cave Mouth, as on the board. Its ford crosses to **the Portal Terrace (KC4)**, which uses `KC4_softsky`. Tapping the post says it is far out in the deep water and cannot be reached (Task 16).
- **Tick Lane (KN2):** the game covers its six painted door clocks with blank faces and draws 5:04 on each. A tap on any of them opens the close-up. Gemini drew the houses small: the front door is 230 units tall where the outdoor rule's cadet would be 280. So the lane gets its own size numbers (0.7 of the outdoor rule), and the door is then 1.2 cadets tall. This is data, not a redo.
- **For this test only:** the Portal Terrace's back path leads to Tower Square (really the Council Hall), and the square's left path leads to Tick Lane (really the Hollow Tree, then the lane).
- **KX8 on these screens:** the rocks on the Portal Terrace stood in the water and looked like a second way across, so they were taken out. A bush in Tick Lane's corner hid the cadet walking in, so the lane has no piece (it has its own trees). The table in section 11 now says so.
