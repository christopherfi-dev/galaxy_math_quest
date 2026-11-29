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
- **A ford in the east** [Proposal]: the river is slow in the east [Built: rule R2], so slow enough to wade, one step at a time. It joins C4 and D4. Then C4 has 3 and D4 has 2. It is a new rule, so the story thread must agree.
- **Leave them short:** they are corners, and both are found again on the way to something else.

### 2b. Three new screens, to "expand the world a bit"

Each has a reason. All three need the Chronosia story thread's yes: they add to the story's world, and the story thread keeps it.

| New screen | Where | Its reason | What lives there |
|---|---|---|---|
| **N1 The Rapids** | west of the bridge, both banks | Shows rule R2 [Built] with your own eyes: here the river **rushes**, and a leaf thrown in is gone in a blink. A path across on stepping stones, for a child who finds it (Marc's Algora stones, [Source: Marc, 28 November: "finding the path of stones that cross the river"]). It gives C1 and D1 a fourth way out. | fish that jump **backwards**, out of the water and in again |
| **N2 Tick Lane** | north of Quake Hill, or west of the Hollow Tree | The Chronosians' homes. Today the culture is "mostly clocks" (the story's own words). Here are the slow-bread baker, the shadow-tag children (indoors until the seventh quake is held: the lane fills with them after it), washing that dries before it is hung. It is the story's decision 14 (the ordinary people). | children, a baker, a cat that naps in the past |
| **N3 The Lookout** | east of the White Arch | The edge of this valley. From here a child sees the next valley under its own stripe of sky: where Chronosia grows later (the story's section 5g, "the eight valleys"). A good place for the bird that flies backwards. | birds, Temporal Tortoises far off, the other valleys' lamps (after the day turns) |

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
| 3 | The two short corners | a ford in the slow east (the story thread must agree) · leave them short | **the ford**: it uses a rule the world already has |
| 4 | New screens | all three · some · none for now | **The Rapids and the Lookout now; Tick Lane when the story thread writes the people** |
| 5 | The old map of squares | keep it as the big map (the one a child opens to see where they are) · drop it | **keep it as the big map**: the screens are what a child walks; the squares become the overview |

## 6. What could prove this wrong

- **Screens may hide what the map showed.** On today's map a child sees the whole valley at once; on screens they see one part. The big map (decision 5) and the mist's old job (showing what you have found) must carry over, or children will get lost.
- **Gemini may not keep 19 outdoor screens alike.** Outdoors has more freedom than a room (hills, trees, sky). The camera rule (step 2) and one shared style paragraph are the guard. Check: the first five pictures before the rest.
- **The quests were placed on squares.** A few things sit close together today (the hall and the case board; the portal and the count stone). Each fits one screen above, but the builder must check every find's tap area on its picture.

## 7. What I read

`proposals/GMQ_Chronosia_Story_v1_2026-11-23.md` (sections 0 to 3, and 5g), the game file's Chronosia section (`CMAP`, `CPL`, `CSC`, `FINDS.chrono`, the TimeTweak tree, the time wisps), and Marc's words of 28 and 29 November in `INFO_FROM_MARC.md`. I did not read the build list or the quest design note line by line: nothing here changes a quest.
