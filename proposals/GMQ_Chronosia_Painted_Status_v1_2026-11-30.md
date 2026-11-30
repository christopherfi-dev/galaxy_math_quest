# Chronosia's painted world: where it stands, and what a builder needs

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the main thread, and the Chronosia builder when one starts.
Everything is **[Proposal]** unless it says [Source]. The pictures are Marc's, made in Gemini [Source].

---

## 0. The short version

- **Every Chronosia picture is made** [Source: the main thread, 30 November]: the book's 42 pictures plus KX7 and KX8. All are measured, and none waits for a redo.
- **8 of the 19 outdoor screens can be walked on the test page** (`rooms/?world=chronosia`). Each has its walk map, taps, words, moving life, trees and rocks, and the walking cadet.
- **All 11 cut-out sheets are cut into game pieces** by code: 66 pieces, with the key colour unmixed from the edges.
- **What a builder still needs** is in section 4: walk maps for 11 outdoor screens and 7 inside places, a short list of covers the game draws, and the decisions in section 5.

## 1. Batch 5 verdicts (the last pictures)

| Picture | Verdict | What I measured |
|---|---|---|
| KB4-evening, KN2-evening, KP8-evening | keep | each lines up with its daytime picture at 0 px shift (edge match); 25% to 35% darker |
| KX2 (cougar) | **keep KX2**; KX2b unused | Six views, separate, nothing touching the edge. Its joints are drawn as gears, which say "clockwork" best; KX2b's are plain bolts. The chest clock is blank. |
| KX3 (birds, fish, leaves, clouds) | keep | Two bird poses, matched. The two fish are mirror images, not "nose up / nose down", so the game turns one fish along its jump instead (built). |
| KX4 (cat, digger) | keep | The cat asleep and yawning; the digger peeking and sitting. |
| KX5 (things to find) | keep | Hot-pink key. The glowing lantern and glow stone have soft halos. The cutter unmixes the key out of the glow: no pink rim is left (0.0%), and the glow stays soft (checked on light and dark). |
| KX6 (boat, map) | keep | The map has pictures only, no writing. |
| KQ3 (runners, climber) | keep | Eight runners in eight colours, and the old climber. Hot-pink key. |
| KQ4 (family, baker, children) | keep | The pointing girl points at nothing: **the game draws her shadow**. |
| KX7 (rope and hook, thrown rope, capsule, pendulum) | keep | Four pieces, all separate. |

**For every builder:** the coat clocks (KQ4), the runners' badges (KQ3) and the climber's coat clocks have tiny painted hands. They are decoration. **Never use them in a task.**

## 2. What the test page has now

`https://christopherfi-dev.github.io/galaxy_math_quest/rooms/?world=chronosia`

| Screen | Board place | On it |
|---|---|---|
| KN1 The Rapids | west of C1 and D1 | the stones are a tap ("crossing them comes later"); a fish jumps, sometimes tail first |
| KD1 The Still Pool | D1 | the pool (your face is a moment late); the bridge's near end |
| KD2 The Landing Field | D2, the start | **the digger peeks out of the burrow when it is tapped** |
| KD3 The Cave Mouth | D3 | **the Clockwork Cougar sits on Cougar Rock**, still as a statue |
| KD4 The Ring of Stones | D4 | the post is out of reach (Task 16's words); the ford to KC4 |
| KC4 The Portal Terrace | C4 | the portal, the smooth count stone, the book; the sky softened by code |
| KB2 Tower Square | B2 (joined to KC4 for the test only) | the great clock at 5:04 (rule R14), its close-up |
| KN2 Tick Lane | west of B1 (joined to KB2 for the test only) | six door clocks covered and set to 5:04; **the cat asleep on a step, yawning when tapped** |

**On every one of them:**
- **Marc's KX8 trees and rocks** at the sides and corners, a different set on each screen.
- **The moving life:** KX3's clouds, a bird now and then (sometimes flying backwards), and leaves rising under the trees.
- **The walking cadet:** drawn steps from the side (CW1); cut-out legs from the front and back; breathing when still.
- **Reduce Motion** stops all of it.

**Checks:** `node checks/rooms_test.js`, `node checks/rooms_dress_test.js` and `node checks/rooms_alive_test.js` all PASS. The last two have the creatures' and the fish's rules: clear of every way out; the creature's tap comes before the ground's; the fish never jumps over the stones.

## 3. The tools that make the pieces

| Tool | Makes |
|---|---|
| `checks/rooms_sheet_cut.py` | every creature, person and thing from its sheet (KX1 to KX7, KQ3, KQ4) into `docs/rooms/img/<sheet>_<name>.webp` |
| `checks/rooms_kx8_cut.py` | the nine KX8 trees and rocks (it paints over the twisted tree's knothole) |
| `checks/rooms_walkcycle_measure.py` | the measure for a walk sheet (heights, feet line, helmet, colours) |
| `checks/rooms_cw_frames.py` | a walk sheet into four lined-up frames |

All four take the key colour from the picture's corners, so magenta, hot pink or any other flat colour works.

**Note:** KQ1 and KQ2 (the Keeper, the Watcher and the Council) were cut before these tools existed. Run `rooms_sheet_cut.py` on them when the builder needs them; add their names to `SHEETS` first.

## 4. What a Chronosia builder still needs

**A. Walk maps** (each is about half an hour of measuring here, plus a look at three sizes):

- **Outdoor, 11:** KA1, KA2, KA3, KA4, KB1, KB3, KB4, KC1, KC2, KC3, KN3. They use the outdoor size rule, except where a screen's own furniture says otherwise (as in Tick Lane, at 0.7 of it).
- **Inside, 7:** KP1 to KP7. Each gets its own size numbers, about 1.15 to 1.5 times the station's, set by eye beside a chair or a door. Measured so far: KP2 about 1.15; KP1 and KP3 about 1.3 to 1.5.
- **Evening copies, 6:** these need no walk maps; they use the daytime screen's map.

**B. Covers the game draws over a painted face** (all found by measuring; none needs a redo):

| Picture | Cover |
|---|---|
| KB1 Hollow Tree | the tiny clocks' painted hands (in the hollow, x 590–750, y 400–630 of 2000 × 1125) |
| KP2 Quake Station | the lower dial's needle (first version); the redo's dials are blank. Use the redo. |
| KP6 Workshop | three pinned papers with faint lines |
| KA2 Quake Hill | the sundial's shadow is drawn by the game (rule R13) |
| KQ1 | mirror the Keeper's back view (his keys are on the wrong side) |
| KX1 | the egg nest shows 3 eggs; Task 5 shares 24, so the game shows its own eggs during the task |
| KQ4 | the pointing girl's shadow |
| KN3 Lookout | the fence's middle gap is a tap that stops the cadet at the edge |
| KD4 | its words say why the boat is out of reach |

**C. Pieces placed but not yet in a task:** the boat, the tin box, the key, the lantern (broken and lit), the glow stone, the spring, the fruit, the warm stones, the bread, the map, the capsule, the rope and hook, the tortoise and her nests, the people. Each is a cut-out ready to place. **Where each one goes is the story's** (the story thread's table, `GMQ_Chronosia_Story_v1_2026-11-23.md`, sections 2c and 2d).

**D. Two pieces I deliberately did not place:**
- **The pendulum (KX7):** the great clock is stopped at 5:04 (rule R14), so a swinging pendulum there would contradict the story. A pendulum hanging still fits inside the Clock Tower (KP1), and it starts swinging when the day turns.
- **The hook (KX7):** it belongs in Task 16's throw at the Ring of Stones, which is a task to build, not a picture to place.

**E. Code to merge** (the builder's job): the test page's rooms piece (`docs/rooms/index.html`, between `GMQ ROOMS: start` and `end`) and the life piece in `docs/rooms/chronosia.html` (`GMQLife`). The test page now has its own life layer with Marc's KX3 pieces, so `GMQLife`'s stand-in drawings can go.

## 5. Decisions still with Marc

1. **The walking cadet's full set** (`GMQ_Painted_Rooms_Cadet_Alive_v1_2026-11-30.md`, section 9). Pick: one cadet's three walk sheets first (3 pictures), then the other seven (21).
2. **Which cadet each child plays** (CV1 to CV8, from Stardust's batch). The walk sheets attach the chosen cadet.
3. **More KX8 trees?** Four trees make only six different pairs. Six screens have two KX8 trees; the rest have one tree and a bush. Pick: enough for now; add two or three trees on Stardust's next sheet if Marc wants more variety.
4. **The story thread's:** crossing the Rapids' stones; Task 16's throw; where each found thing lies.

## 6. What could prove this wrong

- **Nothing here has run on a real iPad.** The cost numbers are from a computer with its processor slowed four times. The test page now loads about 8 MB of WebP across all its rooms. A real screen loads only the room it is in, plus its pieces, but check the first load on Marc's iPad.
- **The creatures are placed by eye on the test screens.** In the game their places are the story's, and each needs the same checks: clear of ways out, its tap first, and the cadet not standing in front of it. The cadet first stood in front of the cougar and hid it; I caught that by eye and moved its stand point.
- **The cut-outs are judged at test-page size.** At full screen on a 2× iPad, look again at the edges of KX5's glow and the cougar's back. Those had the most key colour left before unmixing: about 3% of their rim pixels.

**Later, 30 November:** the main thread saw the cougar as a toy (45% of the cadet on screen). Nothing in the story sets its size; it is a machine the Clockmaker built, not a wild animal. It now sits 125 cm tall in real terms (0.96 of the 130 cm cadet). It sits further back on the rock than the cadet stands, so on screen it is 71% of the cadet's height. Picture: `cougar_sized_up.webp`. The checks pass.
