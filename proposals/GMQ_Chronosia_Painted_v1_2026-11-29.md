# Chronosia in the painted style: the plan (step 1)

**Date:** 29 November 2026. **From:** the painted rooms thread. **For:** Marc and the main thread.
**Stage:** a plan. Nothing is built, and no picture is asked for yet.
Everything is **[Proposal]** unless it says [Source] or [Built] (in the game today, version 108).

[Source: Marc, 29 November: "Chronosia new map? I really like how the game is turning out for the new style that we made the Google Gemini images. So we gotta be able to do that for [Chronosia] now. Expand the world a bit put in the individual rectangles. ... see like the random bird flying somewhere ... Maybe it's flying backwards? Be cool if there's like movement in the background as well."]

**What does not change:** every quest, every number, every word of the story. The Chronosia story (approved 23 November) and the game's quests stay as they are. Only where they are drawn changes: from one map of squares to painted screens, like the Docking Bay.

---

## 1. What is there today [Built]

- **The map:** one valley, 20 squares across and 13 down, seen from above, with the mist. A river crosses it, with one bridge.
- **8 places you step into:** the Clock Tower, the Quake Station, the Council Hall, Tortoise Grove, Cougar Rock, the Dark Cave, the Clockmaker's Workshop and the Lamp Room.
- **19 things found on the map** [Built: `FINDS.chrono`]: the backward mountain, the climbers' hut, the old stump, the danger meter, the broken arch, the stone door, the sundial, the hollow tree, the chart house, the case board, the council notice, the carved (count) stone, the time portal, the tin box, the dark cave, the little boat, the small burrow, the still pool and the big nest. **Two more squares of their own:** the TimeTweak tree and the ring of stones.
- **Time wisps** float about the map to be caught.

## 2. The board: 16 screens where the map is now, and 3 new ones

Each screen is one painted picture, wider than tall, like a room on Tally Station. The map's 20 × 13 squares are cut into a 4 × 4 board, about 5 squares by 3 each. The river runs along the foot of the third row; the bridge is the only way across, as today.

```
            west                                                   east
         +--------------+--------------+--------------+--------------+
  1      | A1 Mountain  | A2 Quake     | A3 The       | A4 White     |
 (north) |    Foot      |    Hill      |    Meter Wood|    Arch      |
         +--------------+--------------+--------------+--------------+
  2      | B1 Hollow    | B2 Tower     | B3 Chart     | B4 Council   |
         |    Tree      |    Square    |    House     |    Hall      |
         +--------------+--------------+--------------+--------------+
  3      | C1 Bridge    | C2 River     | C3 Tin Box   | C4 Portal    |
         |    (north)   |    Walk      |    Bank      |    Terrace   |
 ~~~~~~~~+====bridge====+~~~~~~~~~~~~~~+~~~~~~~~~~~~~~+~~~~(ford?)~~~+~~~ river
  4      | D1 Still     | D2 Landing   | D3 Cave Mouth| D4 Ring of   |
 (south) |    Pool      |    Field     |  Cougar Rock | Stones, Nest |
         +--------------+--------------+--------------+--------------+
   new:  N1 The Rapids, west of C1 and D1 · N2 Tick Lane, north of A2 or west of B1 · N3 The Lookout, east of A4
   step in: Clock Tower (B2) · Quake Station (A2) · Council Hall (B4) · Tortoise Grove (A3) · the Dark Cave (D3)
            → the Workshop → the Lamp Room → out by the stone door (A4)
```

### 2a. Every screen, what is in it, and its ways out

The map square each thing comes from is in brackets. "Ways out" counts the edges and doors you can walk through.

| Screen | What is there [Built unless marked] | Quests and clues here | Ways out |
|---|---|---|---|
| **A1 Mountain Foot** | the Backward Mountain (0,2), the climbers' hut (2,1), the old climber | the mountain problem (Sara's capsule); the hut's log book | east, south, **up the mountain** = 3 |
| **A2 Quake Hill** | the Quake Station (4,1), the old stump (6,2), the old sundial (5,3) | **the seventh quake** (inside); the sundial's shadow (it does not move until the day turns) | west, east, south, **the station door** = 4 |
| **A3 The Meter Wood** | the danger meter (8,2), trees, a gap in the trees | a clue for the case (the meter); **the gap** to Tortoise Grove | west, east, south, **the gap** = 4 |
| **A4 White Arch** | the broken arch (15,2), the TimeTweak tree (17,2), the stone door in the hills (16,0) | the arch's notches (Sara's wall); TimeTweak fruit; the stone door (the cave trail's far end) | west, south, **the stone door**, east to N3 = 4 |
| **B1 Hollow Tree** | the hollow tree and its birth clocks (0,6), the family with the newborn [story, not yet built] | the hollow tree's lock; evidence for Sara's wall | north, east, south = 3 |
| **B2 Tower Square** | the Clock Tower (3,5), the eight runners [story] | **the eight clocks** (inside) | west, east, north, south, **the tower door** = 5 |
| **B3 Chart House** | the chart house (7,6), the path crossing | a clue for the case (the map of portal trips) | 4 edges |
| **B4 Council Hall** | the hall (14,5), the case board (12,5), the council notice (16,5) | **the Council's plan** (inside); the case board; the notice | west, north, south, **the hall door** = 4 |
| **C1 Bridge, north end** | the bridge (4,8), the fast river | (nothing) | north, east, **the bridge** (south), west to N1 = 4 |
| **C2 River Walk** | the river, a bank path | time wisps over the water | west, east, north = 3 |
| **C3 Tin Box Bank** | the tin box on the grass (13,7) | the tin box's lock (the guard key trail) | west, east, north = 3 |
| **C4 Portal Terrace** | the time portal (16,7), the count stone (17,6) | the portal's log (a clue); the count stone's lock (Zara's forecast) | west, north, (the ford, if chosen) = 2 or 3 |
| **D1 Still Pool** | the still pool (2,11), the bridge's south end | the pool (your face is one second late) | north (bridge), east, west to N1 = 3 |
| **D2 Landing Field** | your ship (8,10), the small burrow (10,11), the digger, chalk rings from shadow tag [story] | where you arrive; the burrow's lock | west, east, **your ship** = 3 |
| **D3 Cave Mouth** | the dark cave (12,9), Cougar Rock (14,10), the warm stones, the Clockwork Cougar | **the cougar** (wind it, set it, the key); the warm stones; **into the cave** | west, east, **the cave** = 3 |
| **D4 Ring of Stones** | the ring of stones and the buried dial (17,10), the little boat on the river (17,9), the big nest (18,11) | the boat's lock (the dock's minute); the nest's lock (the eggs) | west, (the ford, if chosen) = 1 or 2 |

**Places you step into** keep their own painted screen: the Clock Tower's inside, the Quake Station's inside, the Council Hall's inside, Tortoise Grove, the Dark Cave, the Workshop and the Lamp Room. Cougar Rock is outdoors already, so it becomes part of D3 instead of a place of its own.

**The Zelda rule** [Source: Marc, 28 November: "three or four exits on every board"]: 13 of the 16 screens have 3 to 5 ways out. Two corners are short: **C4** has 2 and **D4** has 1, because the river cuts them off. Two answers, your choice (decision 3):
- **A ford in the east, upstream of the dock** [Proposal; changed by the story thread, 29 November, its section 14]: the river is slow in the east [Built: rule R2]. **D4 is the dock of Task 16**: its boat must stay out of reach, and the child times a hook to catch it. So the ford is **a shelf of stones on the left (west) side of the C4 and D4 screens, well away from the boat**, which is moored at a post out in the deep water on the right. Its words say why the boat cannot be reached: "The ford is a shelf of stones. Off it, the water is deep and slow. The boat keeps to the deep." Then C4 has 3 ways out and D4 has 2. **If the pictures cannot keep the ford clearly away from the boat, the corners stay short.**
- **Leave them short:** they are corners, and both are found again on the way to something else.

### 2b. Three new screens, to "expand the world a bit"

Each has a reason. All three need the Chronosia story thread's yes: they add to the story's world, and the story thread keeps it.

| New screen | Where | Its reason | What lives there |
|---|---|---|---|
| **N1 The Rapids** · **story thread: yes** | west of the bridge, both banks | Shows rule R2 [Built] with your own eyes: here the river **rushes**, and a leaf thrown in is gone in a blink. A path across on stepping stones, for a child who finds it (Marc's Algora stones, [Source: Marc, 28 November: "finding the path of stones that cross the river"]). **The stones are found by exploring, never opened by a number or a pattern** [the story thread's condition; Marc's rule of 25 and 26 November: "Counts and patterns aren't keys"]. It gives C1 and D1 a fourth way out. | fish that jump **backwards**, out of the water and in again |
| **N2 Tick Lane** · **story thread: yes, its people written** (story note 14a) | **west of the Hollow Tree** (the baker's loaf and the children belong to the baby's first sunset there) | The Chronosians' homes. Before the seventh quake: empty, faces at the windows, **every clock over every door at 5:04** (rule R12: each listens for the great clock). The slow-bread baker ("The bread is ready. The evening is not."), the shadow-tag children behind the glass, the runner's shut door. After the seventh quake: the children pour out, the baker carries her loaf to the Hollow Tree, and the first-sunset song is heard. Gives B1 a fourth way out. | the baker, the children, a cat asleep in the lane's one slow patch, yawning all afternoon, beside washing still dripping since morning (rule R1; the story thread changed my "backwards" touches, because rule R15 says only the Watcher winds time back) |
| **N3 The Lookout** · **story thread: yes, with one limit** | east of the White Arch | The edge of this valley. From here a child sees **one** valley far off, under its own stripe of sky: where Chronosia grows later (the story's section 5g). **Limit:** after the day turns, only that one valley's lamps show here; all eight lighting at once belongs to the top of the Clock Tower. A good place for the bird that flies backwards. | birds, Temporal Tortoises far off, that valley's lamps (after the day turns) |

With them: **19 outdoor screens and 7 places to step into: 26 screens.**

## 3. Light: the day is stuck, then it turns

[Built: rules R13 and R14] Until the seventh quake is held, the sun hangs in the afternoon sky. After it, evening comes: lamps are lit in all eight valleys, the baby's clock is wound, the children come out.

- **Every outdoor screen has two states: "stuck afternoon" and "evening".** That is the Docking Bay's dark and lit, the other way round.
- **Two ways to make "evening"** (decision 2):
  - **Gemini paints an evening copy** of each screen, lined up with the first, as Marc's dark and lit rooms were. 19 more pictures, about 30 more minutes. The best look: real lamplight in real windows.
  - **The game makes evening** with the darkening layer Marc chose for the rooms (a warm dusk tint, and a glow at each lamp and window). No new pictures. A flatter look.
  - **My pick:** Gemini for the five screens a child sees most (Landing Field, Tower Square, Hollow Tree, Council Hall, Tick Lane); the game's tint for the rest.
- **The crack in the sky** is drawn by the game over every sky, so it can fade when the story says [Built: the crack fades when the day turns and the night trips stop].
- **The Dark Cave** uses the darkening layer at its darkest, with the glow only round a cadet who carries the lantern [Built: rule R18, the black cave]. That is the same tool Marc chose for Stardust, so it costs nothing new.

## 4. What I will bring next (steps 2 to 5, each sent before the next)

2. **The outdoor camera:** the horizon, the ground the cadet walks on, how big the cadet is near and far, the ways out on each edge, the bar kept clear. Tested on Marc's own style. (Outdoors cannot use the indoor rule "the back wall meets the floor 40% down".)
3. **Life in the scenes:** a bird now and then (sometimes flying backwards), slow striped clouds, falling leaves that rise, a pendulum, the wisps. Few at once, measured on the page, never over a thing a child must tap.
4. **The Gemini prompt book for Chronosia:** the screens, the characters (the Keeper, the Watcher, Sara, Tim, Alex, Zara, the old climber, the runners, the family, the digger), the creatures (Temporal Tortoises, Clockwork Cougars [Source]), TimeTweak fruit [Source], plants, trees and rocks, in Chronosia's own colours.
5. **A test page with 3 or 4 Chronosia screens** and the moving things, before anything goes into the game. The Chronosia builder wires it in later (decision 55).

**About how many pictures in all:** 19 outdoor screens, 7 inside screens, 0 to 19 evening copies, and about 14 sheets of characters, creatures and plants: **40 to 59 pictures, about 1½ to 2 hours of Marc's time, in 4 sittings.**

## 5. Decisions for Marc, shortest first

| # | Decision | Choices | My pick |
|---|---|---|---|
| 1 | The board | 16 screens where the map is now (above) · fewer, bigger screens | **16**, so each screen holds one or two things, like the station's rooms |
| 2 | Evening | Gemini copies for every screen · the game's tint for all · Gemini for the five busiest, tint for the rest | **the five busiest by Gemini** |
| 3 | The two short corners | a ford upstream of the dock, on a shelf of stones, as the story thread changed it · leave them short | **the ford**, if the pictures keep it clearly away from the boat. **Decided: the ford** (Marc, 8 December: "I agree"). The pictures keep it away: on KD4 and KC4 the stones are on the left, the boat's post far out on the right. |
| 4 | New screens | all three · some · none for now | **all three now**: the story thread said yes to each and wrote Tick Lane's people (29 November) |
| 5 | The old map of squares | keep it as the big map (the one a child opens to see where they are) · drop it | **keep it as the big map**: the screens are what a child walks; the squares become the overview. **Decided: keep it as the big map** (Marc, 8 December: "I agree"). |

## 6. What could prove this wrong

- **Screens may hide what the map showed.** On today's map a child sees the whole valley at once; on screens they see one part. The big map (decision 5) and the mist's old job (showing what you have found) must carry over, or children will get lost.
- **Gemini may not keep 19 outdoor screens alike.** Outdoors has more freedom than a room (hills, trees, sky). The camera rule (step 2) and one shared style paragraph are the guard. Check: the first five pictures before the rest.
- **The quests were placed on squares.** A few things sit close together today (the hall and the case board; the portal and the count stone). Each fits one screen above, but the builder must check every find's tap area on its picture.

## 7. What I read

`proposals/GMQ_Chronosia_Story_v1_2026-11-23.md` (sections 0 to 3, and 5g), the game file's Chronosia section (`CMAP`, `CPL`, `CSC`, `FINDS.chrono`, the TimeTweak tree, the time wisps), and Marc's words of 28 and 29 November in `INFO_FROM_MARC.md`. I did not read the build list or the quest design note line by line: nothing here changes a quest.

---

## 8. Step 2: the outdoor camera (29 November)

All [Proposal]. The diagram: `proposals/pictures_chronosia_painted_2026-11-29/outdoor_camera_rule.webp` (drawn by this thread with flat shapes and the real cadet, at the real sizes; not a Gemini picture).

**Why a new rule:** indoors, the back wall meets the floor about 40% down, and that line sets the cadet's size. Outdoors there is no back wall. There is a horizon, open ground, trees and buildings at any distance.

**The rule:**
1. **The horizon sits about 30% down.** Above it: Chronosia's striped sky [Source: "a sky of coloured stripes"], where birds and clouds move. Nothing to tap there.
2. **The far band, 30% to 44%:** hills, the next valley, far trees. Scenery only, and slow creatures far off (a tortoise on a hill). Nothing to tap there, except a building's door that stands on the 44% line.
3. **The walking ground runs from 44% down to 89%.** It is wide and open in the middle. The cadet's size follows the same rule as the rooms, so the cadet is the same size on Tally Station and on Chronosia: **17% of the picture's height at the back (44%), 22% in the middle, 27% at the front.**
4. **The bottom 11% is the game's bar.** Plain ground; nothing to walk on or tap (the icon row Marc chose on 29 November).
5. **Ways out:**
   - **west and east:** a path running off the side of the picture, crossing the ground between about 60% and 75% down;
   - **north:** a path running back into a gap (between trees, rocks or buildings) at the 44% line. The cadet walks into the gap, and the picture slides up;
   - **south:** a path running down to just above the bar. The cadet walks to its end, and the picture slides down (as in Marc's Entry Hall);
   - **into a place:** a door standing on the 44% line, **taller than a cadet standing there** (at least 18% of the picture's height), or a cave mouth, or a gap in the trees.
6. **Tall things stand at the sides and the back,** never in the middle of the walking ground. The game cannot draw the cadet behind a painted tree.
7. **Moving things keep to their own bands:** birds and clouds in the sky; far creatures in the far band; falling leaves under the side trees. None crosses a thing a child must tap (step 3).

**Check on each picture:** a horizon line near 30%; the back of the open ground near 44% (allowed: 40% to 48%); the ways out where the board says; open ground in the middle; plain ground at the bottom.

### 8a. Three test prompts for Marc (one sitting, about 10 minutes)

To see whether Gemini can keep this camera outdoors before the whole prompt book is written. **Attach your dark Docking Bay picture before each one** (for the drawing style only), then paste the box. Name them `CT1`, `CT2` and `CT3`.

**CT1. The Landing Field** (D2: where you arrive)
```
In the same hand-drawn cartoon style as the attached picture (clean dark outlines, soft painted shading), draw an OUTDOOR scene on Planet Chronosia: a wide grassy landing field in warm, still afternoon light. The camera is the same kind as the attached picture: seen from the front and a little above, like a stage. The horizon is about 30% down the picture. Above it, the sky is made of soft coloured stripes (peach, rose, lilac, sky blue, mint), like a striped flag, with a few small clouds. Between 30% and 44% down: low hills and a far line of trees. From 44% down to the bottom: open grassy ground with a few old chalk circles drawn on it. A sandy path crosses the ground from the left edge to the right edge, about two thirds of the way down. A small mound of earth with a dark hole (a burrow) sits on the right side of the ground. Trees stand only at the left and right sides, not in the middle. Leave the middle of the ground open and empty, with room to land a small spaceship there. The bottom eighth of the picture is plain grass. Wide 16:9 picture. No people, no animals, no spaceship. No text, letters or numbers.
```
*Check:* the horizon near 30%; open ground in the middle; the path off both side edges; nothing tall in the middle.

**CT2. Tower Square** (B2: the Clock Tower)
```
In the same hand-drawn cartoon style as the attached picture, draw an OUTDOOR scene on Planet Chronosia: a small cobbled square in warm, still afternoon light. The camera is seen from the front and a little above, like a stage. The horizon is about 30% down. Above it, the sky is made of soft coloured stripes (peach, rose, lilac, sky blue, mint). At the back of the square stands a tall, old stone clock tower with a big round clock face with no numbers and no hands; its big wooden door stands at the bottom, at the back of the square, and the door is tall: as tall as a grown-up and a half. Benches stand at the sides of the square. Four paths leave the square: one off the left edge, one off the right edge, one back past the side of the tower towards the hills, and one down off the bottom of the picture. Leave the middle of the square open. The bottom eighth of the picture is plain cobbles. Wide 16:9 picture. No people, no animals. No text, letters or numbers.
```
*Check:* the clock face is blank (the game draws the hands); the door stands at the back, about 44% down, and is tall; four paths, including one going back into the distance.

**CT3. The Cave Mouth and Cougar Rock** (D3)
```
In the same hand-drawn cartoon style as the attached picture, draw an OUTDOOR scene on Planet Chronosia: a rocky riverside slope in warm, still afternoon light. The camera is seen from the front and a little above, like a stage. The horizon is about 30% down. Above it, the sky is made of soft coloured stripes (peach, rose, lilac, sky blue, mint). At the back, a grey rock face with a dark cave mouth at its foot, big enough to walk into. On the right, a big flat sunny rock, with a few flat stones beside it shimmering with warmth. The flat rock is empty. A sandy path crosses the ground from the left edge to the right edge, about two thirds of the way down. Leave the middle of the ground open. The bottom eighth of the picture is plain ground. Wide 16:9 picture. No people, no animals. No text, letters or numbers.
```
*Check:* the cave mouth stands on the back line and is clearly enterable; the flat rock is empty (the cougar is a cut-out); the ground is open.

**What I do with them:** check each against the rule above, draw its walk map, and put CT1 to CT3 on a test page with the cadet walking between them (that is step 5, early). If Gemini will not keep the horizon near 30%, the rule moves to fit what it does, not the other way round: every picture gets its own measured lines anyway.

---

## 9. Step 3: life in the scenes (29 November)

**Try it:** https://christopherfi-dev.github.io/galaxy_math_quest/rooms/chronosia.html (a stand-in picture drawn by this thread, until Marc's Gemini screens come). The piece is `GMQLife`, between `GMQ LIFE: start` and `GMQ LIFE: end` in `docs/rooms/chronosia.html`. Pictures: `proposals/pictures_chronosia_painted_2026-11-29/life_*.webp`. All [Proposal].

**What moves** (each screen lists its own; a screen's life is data, not new code):

| Thing | Where | How | Why |
|---|---|---|---|
| **A bird** | the sky band only | one bird, now and then (every 15 to 30 seconds), crossing in about 12 seconds. **About one in three flies backwards:** it travels one way, tail first, wings beating backwards. | Marc's idea [Source: "Maybe it's flying backwards?"]; a quiet sign that time is wrong here |
| **Striped clouds** | the sky | three clouds, drifting slowly, each striped like the sky | Chronosia's striped sky [Source] |
| **Leaves that fall upwards** | under the side trees | two leaves a tree, rising from the ground to the branches, fading in and out | time running backwards, calm |
| **A pendulum** | on a wall clock (here, above the door) | swings once a second | a clock world; the Tower Square's real clock gets one |
| **A far Temporal Tortoise** | the far band, on the hills | creeps across, very slowly | your creature [Source], seen far off |
| **Time wisps** | the walking ground | two, drifting gently; **tap one to catch it** [Built: catching wisps] | already part of Chronosia |

**Rules the page keeps** (and `checks/rooms_life_test.js` checks):
- **Nothing moving ever covers a thing a child must tap** (here, the door). Each moving thing keeps to its band, and a bird's path stays above the top of every tap box. The check samples every moving thing for 30 seconds, and sends 500 birds: none crosses the door. **It caught two faults while I built it:** the pendulum first hung into the door's tap area, and a low bird could fly across it. Both fixed.
- **Few at once:** 12 moving things on this screen, most of them small.
- **Calm and off:** a switch (on, calm, off). Calm moves only the clouds, slowly. **An iPad set to "Reduce Motion" starts in calm.** In the game, this would be one setting for the teacher or the child.
- **Stops when hidden:** nothing moves while the page is out of sight.
- **Moving things never block a tap:** none of them takes taps, except the wisps, which are meant to be caught.

**Cost** (measured in Chromium; **not an iPad**): the page's own work is 0.1 ms a frame (slowest 0.3 ms); with the computer's CPU slowed four times, as a rough stand-in for an old iPad, 0.1 ms (slowest 1.1 ms), and frames stayed at 60 a second. Everything moves by `transform` only (the cheapest way a browser can move a thing). The real cost on an iPad is the drawing of the pictures themselves, which only an iPad can show.

**Gemini's part:** the game draws these stand-ins today. In the prompt book (step 4), each becomes a cut-out on magenta: a bird with its wings up and down (two pictures in one sheet), a striped cloud, a leaf, the tortoise from four sides, a wall clock with its pendulum apart.

**For the story thread:** whether the backwards bird is a clue to something (and what a child learns by noticing it) is the story's. Today it is only a sign that time is wrong here.

---

## 10. The story thread's answers, folded in (29 November)

[Source: `proposals/GMQ_Chronosia_Story_v1_2026-11-23.md`, section 14] **The Rapids: yes** (stones found by exploring, never by a number or pattern). **Tick Lane: yes**, west of the Hollow Tree, its people in 14a (two touches changed by rule R15). **The Lookout: yes**, one valley far off only. **The ford: changed**: upstream of the dock, on a shelf of stones, with its line; else the corners stay short. Sections 2a, 2b and 5 above now say so. The prompt book (step 4) will keep these rules in each screen's box and check line.

---

## 11. CT1 measured, and the outdoor rule adjusted to what Gemini does (29 November)

Marc made CT1 (the Landing Field) twice: in a **new** Gemini chat (`CT1_new_chat.webp`) and in the **old** Stardust chat (`CT1_old_chat.webp`). Both 2730 × 1536, full size. Measured on the pictures (`CT1_measured_lines.webp`: lines at 30%, 36%, 44% and 89%).

| | New chat | Old chat | The rule asked |
|---|---|---|---|
| Where the sky ends (the hills' tops) | about 37% | about 35% | 30% |
| Where the open ground ends (the far tree line) | about 45% | about 46% | 44% |
| The path from edge to edge | 74% to 82% | 73% to 82% | 60% to 75% |
| Plain ground at the bottom | yes | yes | yes |
| Nothing tall in the middle | yes | yes | yes |
| A clearly striped sky | soft bands | soft bands | stripes |
| Outlines like the station's | **closer**: firmer dark outlines | softer | the station's style |

**I agree with the main thread's pick: the new chat for all of Chronosia** (its outlines are nearer the station's), with the Docking Bay and `CT1_new_chat` attached before each screen.

**What Gemini does, and how the rule changes** [Proposal]:
1. **The sky ends about 35% to 38% down,** not 30%. The rule now says: **the sky's edge between 33% and 40%.** Birds and clouds keep above it.
2. **The far band runs from the sky's edge to about 46%:** hills and the far tree line.
3. **The cadet's size outdoors is not the rooms' size.** Stood in CT1 with the rooms' rule, the cadet at the back was as tall as the trees behind it: a giant (`CT1_cadet_old_size_rule.webp`). Outdoors the ground runs much further back than a room's floor. **The outdoor rule: 12% of the picture's height where the walking ground ends (about 50%), 27% at the front (88%), in a straight line.** With it, the cadet stands right beside the trees and the burrow (`CT1_cadet_outdoor_size_rule.webp`). The cadet is still the same size at the front everywhere, so the slide from a room to the outside does not jump.
4. **The walking ground runs from about 50% down to 89%.** The strip between the far tree line (46%) and 50% is grass a child sees but does not walk on: it keeps the cadet from walking "into" the far trees.
5. **West and east exits** follow the path where Gemini puts it (here about 78% down). Fine: it is above the bar.
6. **Stripes:** both skies are soft pastel bands, not the clear stripes of the story [Source: "a sky of coloured stripes"]. Two ways: say "clear, separate stripes, like a flag" in every prompt; or let the game draw faint stripe edges over the sky (cheap, the same on every screen). **My pick: both**: ask, and let the game even them out.

**Check for each Chronosia picture, updated:** the sky's edge between 33% and 40%; the open ground ending between 44% and 50%; a path or gap for each way out; nothing tall in the middle; plain ground at the bottom.

CT2 (Tower Square) and CT3 (Cave Mouth) come next from the new chat. They test the hard cases: a tall building with a door at the back, and a cave to walk into.

---

## 12. CT2 and CT3 measured; the outdoor rule finished (29 November)

Both from the new chat, with "clear, separate coloured stripes, like a flag". Pictures: `CT2_CT3_measured_lines.webp`, `CT2_CT3_cadet.webp`.

| | CT2 Tower Square | CT3 Cave Mouth |
|---|---|---|
| The sky ends | about 37% | about 37% |
| Stripes | clearer than CT1 | clearer than CT1 |
| The back of the walking ground | about 60% (the tower's foot; the square is cobbled from there down) | about 50% (the cave's foot at 47%) |
| The door / the cave mouth | tall door, 40% to 60%: taller than a cadet standing there (16%) | big, enterable |
| Clock face, flat rock | blank face; | flat rock empty, warm stones beside it |
| **Ways out** | **fails:** low stone walls and bushes close the left and right sides; only the back and the bottom are open | **fails:** the river runs down the left side, so there is no way west |

**The outdoor rule, finished** [Proposal]:
- The sky ends **33% to 40%** down (all three CTs: 35% to 37%).
- The back of the walking ground can sit **anywhere from 46% to 60%** down; each picture's walk map is drawn from what it shows.
- **The cadet's size depends only on how far down its feet are,** the same on every outdoor screen: 12% of the picture's height at 50% down, 27% at 88%. In CT2 and CT3 it stands right beside the tower door and the cave mouth.
- **Every prompt now says, in words, that nothing may block a way out** ("no wall, no fence, no river, no bushes across a way out"), because Gemini closed ways out in two of three tests. The river screens (row C) put the river low across the picture with a strip of plain bank below it, so the side paths run along the bank at about 60%.

**The prompt book is written:** `proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md`, 42 pictures in 4 sittings, made by `checks/rooms_chronosia_promptbook.py` from one table. CT2 and CT3 are kept as the start of Tower Square and the Cave Mouth, each with one "Try again" line (sitting 1, first).

---

## 13. Step 5 begun: walking in the first screen (29 November)

**Try it:** https://christopherfi-dev.github.io/galaxy_math_quest/rooms/?world=chronosia (the same rooms piece as Tally Station's test page, with `?world=chronosia`). Pictures: `walk_landing_*.webp`.
- **Marc's CT1 is the Landing Field,** with its walk map (the open grass from 50% down; the burrow's mound blocked), tap areas (the burrow, the chalk rings, the trees, the sky, the two paths) and the outdoor size rule (12% at the back, 27% at the front; checked).
- **The sky moves:** striped clouds, leaves rising under the side trees, and a bird now and then, sometimes backwards (the same things as `chronosia.html`; the builder merges the two pieces).
- **Not yet:** the other screens. CT2 and CT3 close the ways out the links need, so they wait for their redos (sitting 1). Then Tower Square and the Cave Mouth join the Landing Field with their real ways out, and the Tower's inside with the Keeper.
- **Checks:** `node checks/rooms_test.js` (all passed): the Landing Field's walk map, the size rule, tapping the burrow, the sky's life, no errors, and every Tally Station check as before.

**Correction (29 November, found by the new main thread, confirmed here):** CT2 does not fail. Its low walls sit only between about 62% and 71% down; from about 72% down the cobbles run off both side edges with nothing in the way (`CT2_side_exits_check.webp`). So Tower Square's west and east ways out run along that front band, at about 72% to 87% down, above the bar. The KB2 redo is now optional: keep CT2 if a redo changes the clock face, the tower or the door. CT3 still fails (water at the left edge from 70% to 80% down) and needs its redo.

**Tower Square joined (29 November).** Marc's CT2 is on the test page (`?world=chronosia`) as Tower Square, joined to the Landing Field by the path on the right **for the test only** (on Chronosia the square is across the river). Its walk map uses the front band of cobbles for the west and east ways out, blocks the two benches, and follows the path that winds back past the tower (to Quake Hill, not in this test). **The game draws the great clock's hands** on Gemini's blank face, stopped at 5:04 (rule R14), and its words say the same. The tower door is a tap for now ("the inside comes with Marc's next pictures": `KP1`). Checks: 4 more Chronosia checks in `checks/rooms_test.js`, all passed. Pictures: `walk_square_*.webp`.

**The great clock, fixed (29 November, found by the main thread).** Gemini's face has only the 12 hour marks; with those alone, a child counting by fives reads the stopped time, 5:04, as 5:05, and 5:04 feeds the quake maths (rule R14). Now: **the game draws the 60 minute ticks** on the painted face, as well as the hands (`great_clock_painted_face_with_ticks.webp`); **a tap opens the clock big in the picture**, with the 60 ticks and the numbers 1 to 12 and a Back button on the desk (`great_clock_closeup.webp`); and **the words no longer say the time:** the child reads it. The check reads the time from the hands' own angles: the minute hand sits on the 4th minute tick, the hour hand a little past the 5, on both clocks. The same drawing (`clockMarks`) serves Tick Lane's door clocks and the tower's eight clocks later. The prompt book says so.

**For later (the main thread, 29 November):** when the great clock becomes part of a task (the quake maths), its close-up must fill the picture's height (about 420 px at 1180 × 745, not the test page's 225 px), because the task fills the picture [Source: Marc, 21 November]. Today's close-up is a look, not a task.

**Marc's first Chronosia pictures (29 November).** Measured by this thread after the main thread's check (commit 983c1b5). All [Proposal] unless tagged.
- **Kept and on the test page:** **KD3, the Cave Mouth,** now joined **east of the Landing Field, as on the board.** It has its own walk map: the flat rock, the rocks on the left and the front boulder are blocks; the cave mouth is a tap spot ("You would need a light"). **KB2, Tower Square** (Marc ran the optional redo), has a new walk map for its wide side paths (55% to 75% down). Its great clock still reads 5:04 from the hands the game draws. The square is now reached from the Cave Mouth's right-hand path, **for the test only** (on Chronosia that path leads to the Ring of Stones). Pictures: `walk_cave_*.webp`, `walk_square_kb2_*.webp`.
- **Kept:** KD2-evening, KA2, KP1, KP3. **A finding for the inside places:** Gemini drew Chronosia's furniture bigger than the station's. KP3's chairs are 23% of the picture tall, 61% down, where the station's size rule makes the cadet 20%: the cadet would be shorter than a chair. KP1's stool says the same. **The fix is data, not a redo:** each place gets its own size numbers (about 1.3 to 1.5 times the station's), set by eye with the cadet beside a chair, when the place is built.
- **Redo picks** (sent to the main thread for Marc): **KP2**, the Quake Station, because its camera is so close that a cadet in proportion would be about 60% of the picture tall (the front desk is 35%); the redo also removes the painted needle. **KB4**, the Council Hall, because a path runs off the right edge where the hall has no way east, and its doorway (14%) is shorter than the cadet at the foot of its steps (about 15%). Fallbacks for both are in the message.

---

## 14. Batch 3 measured; KX8 and the living screens (30 November)

**The full note:** `GMQ_Chronosia_Painted_Living_Screens_v1_2026-11-30.md`. All [Proposal] unless tagged.
- **Batch 3:** keep KA1, KB4 and KP2 (the three redos fixed what was asked), KB1-evening (lines up exactly), KC2, KC3, KD1 and KN1. **KC4:** its sky's stripes are upside down; a one-line redo, or keep. **KD4: redo:** its boat post stands on the near bank (Task 16 needs the boat out of reach) and its wheel dial has a hand. Redo lines and fallbacks are in the note, section 1.
- **The samey frame, measured:** 14 of 17 outdoor screens carry CT1's side trees almost pixel for pixel. **Fresh frame is on** [Source: Marc chose (b), 29 November]: the sentence is in the boxes for KN2, KN3 and KP8, the only outdoor pictures still to make.
- **KX8** (six trees, six small things on magenta) is proposed, and its box is step 10 of the batches file. The game stands two to four pieces at each outdoor screen's sides and front corners, a different set on each screen, at most two swaying. **On the test page now, with stand-in shapes,** on the Landing Field, the Cave Mouth and Tower Square, with an on/off switch. `checks/rooms_dress_test.js` checks seven rules (nothing over a tap or a way out, off the walk floor, never hiding the cadet, out of the icon row, at most two swaying, every screen's set its own).
- **Fixed on the test page:** after reloading in Tower Square at the middle spot, it greeted you with "You land on Planet Chronosia" (the start check did not look at the room).
- **Later the same day:** the Still Pool (KD1) and the Rapids (KN1) joined the test page in their board places, west of the Landing Field (Rapids → Still Pool → Landing Field → Cave Mouth). The Landing Field's west path now leads to the pool. Details: the living-screens note, section 9.
