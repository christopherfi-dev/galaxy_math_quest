# The five thin standards: a second, required place for each, version 1, 3 December 2026

**For:** Marc, then the story and builder threads.
**From:** the design review thread. Nothing in the game was changed.
**Why:** Marc said yes to ChatGPT's point that five standards are met in one task only (3 December: "I agree with your yes") [Source: `INFO_FROM_MARC.md`, the end].

**Marks:**
- **[Source]:** the game, the tracker, or Marc's words.
- **[Proposal]:** mine.
- **[Conflict]:** two sources disagree.

**The number check:** `checks/thin_standards_rule_check.py`, 20,000 seeds for each rule. Its results are in section 7.

---

## 0. In short

**The facts [Source: `proposals/GMQ_Tracker_v1_2026-11-29.md`, item 2, and `GMQ_AERO_Map_v2_2026-11-29.md`]:**

| Standard | In words | Its one task today | Required? |
|---|---|---|---|
| 3.OA.5 | properties of multiplying | Xylophora, the cutters' strips (XY-10) | **No.** Optional, no card. |
| 3.MD.5 | what area is: unit squares, no gaps or overlaps | Xylophora, the roofs (XY-5) | yes |
| 3.MD.6 | area by counting unit squares | Xylophora, the roofs (XY-5) | yes |
| 3.G.2 | cut a shape into equal areas; each is a unit fraction | Xylophora, the herder's field (XY-8) | yes |
| 3.G.1 | kinds of shapes; quadrilaterals | Xylophora, the offcuts (XY-12) | yes |

**What the table shows that the count does not:** all five are on **one planet**. A child meets them in one week, then never again. The fix is not only "a second task". It is a second task **somewhere else, at another time**.

**My picks [Proposal]:**

| Standard | Second place | Built? | Main trail? |
|---|---|---|---|
| 3.OA.5 | Tally Station, J9: packing the food two ways | built (J9) | yes: the launch needs it |
| 3.MD.5, 3.MD.6 | Brindaro: the floor of Hesk's cable basket | built (being rewritten, v3) | yes: LE-4, before the bridge is lit |
| 3.G.2 | Brindaro: the festival slab, shared fairly | built (being rewritten, v3) | yes: the festival, the story's goal |
| 3.G.1 | Zephyron: the city's signs are shapes | planned | yes: finding the Engine Core |

**One insight about order:** 3.MD.5 and 3.MD.6 (counting unit squares) come **before** 3.MD.7 (rows × columns). Xylophora teaches area as rows × columns, after the times tables (Marc's decision 6) [Source]. A unit-square task on Brindaro gives a child who goes there first the right first step. A child who goes to Xylophora first gets it as a second look.

**A conflict to settle first, about the small worlds (section 6):** Marc said yes to "small worlds A" on 28 November: no maths at the small worlds' secret [Source: `INFO_FROM_MARC.md`, line 980]. The game still has the four dial locks (`wLockQ`, line 5588), and the tracker counts them. So "new kinds of locks" goes against his decision. Section 6 proposes **jobs that the creature shows a need for**, not locks.

---

## 1. 3.OA.5, properties of multiplying: Tally Station, J9

**Today [Source: the tracker, TA-9]:** J9, packing the food. Per food group: cartons a month × 5 people × 3 months (1 or 2 cartons, so 15 or 30). The child works it out, reads labels, tallies and checks. The launch needs J9.

**The proposal:** the same sum, packed two ways. The child sees that the order of multiplying does not change the total, and uses it to make the sum easier.

- **The story reason, told first:** the crew on Planet Nourish will be in two places. Nok: "Ravi wants a bag for each person, for the whole trip. I want a box for each month, for all five. We can't both be right… can we?"
  - The Chief says it before any numbers. It is about who carries what.
- **What the child looks at (it fills the picture):** the Food Storage floor, with the cartons of one food group. Beside them, five empty bags (one per person) and three empty boxes (one per month).
- **What the child makes:** they pack Ravi's way (tap cartons into bags: 2 a month, so 6 in each bag), then Nok's way (10 in each box). They count both.
  - Five bags of 6, and three boxes of 10. Both are 30.
  - Nok: "Same cartons. Same thirty. Just carried differently."
  - Then the child chooses which way to pack the next food group, and says why. "Boxes: ten is easy" is the strategy 3.OA.5 asks for (2 × 5 × 3 = 10 × 3).
- **Example done together first (I do, we do, you do):** the Chief's battery plan is already J9's example, about a different thing [Source: the tracker]. In it:
  - **I do:** Nok packs the batteries one way, by person.
  - **We do:** the game packs the first box by month; the child packs the other two.
  - **You do:** the food.
- **What it adds:** the commutative and associative properties. The cutters' strips (XY-10) cover the third one (splitting, a × b = a × b1 + a × b2).
- **The numbers:** today's rule, c = 1 or 2. With c = 1, both ways give 15 and the strategy has nothing to make easier. **[Proposal]:** c = 2, 3 or 4 for this group (30, 45 or 60). Checked: both ways give the same total for c = 1 to 4. **Needs testing on seeds:** only if the range changes, in `tally_jobs_check.py`, for the crate sizes and the labels.
- **Not chosen [Proposal]:**
  - Make the cutters' strips required. Cheap, but it goes against Marc's decision 3 (optional), and it keeps the standard on Xylophora.
  - Algora's Terrace Hills. Planned, not built, and Algora is a test page.

---

## 2. 3.MD.5 and 3.MD.6, unit squares: Brindaro, Hesk's cable basket

**Today [Source: `GMQ_Lengthar_Story_v3_2026-12-01.md`, LE-3 and LE-4]:** with the bridge broken, the cable basket is the only way across the canyon. Hesk sends the far-side families' things over in it. LE-5 needs LE-4.

**The proposal:** before the cases go in, the basket needs a floor.

- **The story reason, told first:** Hesk: "The storm tore the basket's floor out. Anything I put in now falls into the canyon." She points at a stack of square mats she weaves. "One mat is no good alone. They have to cover it all."
- **What the child looks at:** the empty basket from above, filling the picture. A rope post goes through one corner, so the floor is a rectangle with a corner missing.
- **What the child makes:** lays square mats on the floor, one tap each.
  - **A gap:** a case slides to the gap and drops through. Far below, a splash. (It comes back up on Hesk's line; nothing is lost for good.)
  - **An overlap:** the mats bunch up, and the case on top tips over.
  - When it is covered: Hesk asks "How many mats, so I can weave the far-side basket the same?" The child counts.
  - No running count shows [CLAUDE.md].
- **Words, in passing:** Hesk calls one mat "a square". A floor "six squares big". No box with "Maths word: area".
- **Example done together first:** the baker's tray, about another thing (Market Lane). The baker lines a tray with square wafers, 3 by 4.
  - **I do:** the baker lays the first row, and counts it.
  - **We do:** the game lays the first wafer of the second row; the child finishes the row.
  - **You do:** the child finishes the tray, and says how many. Then the basket.
- **This is ChatGPT's "repair moon" idea, inside a story need.** Its core (cover a damaged floor, and see the gaps and overlaps) is kept. Its place (a separate moon) is not: a separate moon would be optional, and would need its own story reason.
- **The numbers [Proposal, checked on 20,000 seeds]:**
  - The basket is w × h mats, w from 3 to 6, h from 3 to 5. The rope post takes a 1 × 1, 1 × 2 or 2 × 1 corner.
  - The floor is 7 to 29 mats. It is always one piece. It is never 12 (the tray's number). w × h alone is never the answer, so a child who multiplies without looking at the corner gets it wrong.
  - **Needs a test in the game:** the picture fits the basket at every size; a mat cannot go on the rope post.

---

## 3. 3.G.2, equal parts of a shape: Brindaro, the festival slab

**Today [Source: v3, section 6]:** the bridge is lit; the families cross; the festival starts. The baker and Market Lane are in v3.

**The proposal:** the festival can't start until the baker's slab is shared fairly.

- **The story reason, told first:** the baker made one big honey slab for the families. "The storm took the lines off my cutting board too. If I cut by guess, someone gets a smaller piece. On festival night!"
- **What the child looks at:** the slab, filling the picture, on a grid of squares. The families who will share it stand around it.
- **What the child makes:** draws cuts along the grid lines, so each family gets the same.
  - **The child decides how.** The same slab can be cut into strips, or into blocks, or into L shapes.
  - **Uneven:** one family's piece is clearly smaller; that family's child looks at it, then at the others.
  - **Fair:** each family takes its piece. The baker: "Each family has a quarter of the slab." (The child picks the name from three.)
  - **Then one question that matters:** the baker holds up two pieces of different shapes. "This is a strip, and this is a corner. Is one of them bigger?" This is the heart of 3.G.2: equal area, different shape.
- **Example done together first:** Lumm's grandchild and a square of festival paper for 4 lanterns (Lumm's ribbon example already exists, so this uses the same child).
  - **I do:** one cut down the middle: two halves.
  - **We do:** the game draws the next cut on one half; the child draws it on the other.
  - **You do:** the slab.
- **The numbers [Proposal, checked on 20,000 seeds]:**
  - n families: 2, 3, 4 or 6. The slab: w × h squares, each 3 to 6, at most 24 squares, and n divides it.
  - At least one straight cut into strips always works.
  - **My first rule failed:** with slabs 2 rows high, on 6,485 of 20,000 seeds every fair cut has pieces of the same shape. Then the "different shape, same size" question cannot be asked. With 3 rows or more, every seed has a fair cut with differently shaped pieces (0 failures in 20,000).
  - Grade 3 fractions use halves, thirds, quarters, sixths and eighths [Source: AERO 3.NF]. So 6 shares is fine, and 5 is never used.
  - **Needs a test in the game:** the check of "fair" counts each piece's squares and that each piece is one piece.
- **Not chosen [Proposal]:**
  - Tally Station's seed tray (the Greenhouse). Not on the launch's road (J10, J11 are side jobs) [Source].
  - Zephyron. Not built; this standard needs a place sooner.

**A risk:** Brindaro would then hold three new pieces of maths besides length. Its v3 story waits on Marc. If he wants Brindaro to stay about length only, 3.G.2 moves to the Tally Galley instead (a ration slab for the crew), which is less tied to the story.

---

## 4. 3.G.1, kinds of shapes: Zephyron, the city's signs

**Today:** the offcuts on Xylophora (XY-12) cover all of 3.G.1, once. Galaxy Geometrica (Shapes) is empty [Source: the tracker]. Zephyron is Marc's own Geometrica quest, planned, not built. Marc decided on 1 December to keep Brindaro; adding Zephyron as another world is still open [Source: `GMQ_Metrica_Measurement_Worlds_v1`, decision 1].

**The proposal:** in Zephyron's city, the signs are shapes, not words.

- **The story reason, told first:** the Zephyronians do not use our letters. Their signs are four-sided shapes. To find the Engine Core in their city (Marc's Task 2, "find the building with the green flag" [Source]), the cadet must read the signs.
- **What the child looks at:** the city map, filling the picture, with shape signs on the buildings.
- **What the child decides:** a Zephyronian gives the way as shapes: "Past the sign with four equal sides but no square corners. Then the four-sided sign that has no equal sides at all." The child taps the signs in order.
  - Wrong: the cadet walks into a dead-end street (the picture shows it), and the Zephyronian laughs and points back.
  - **The making part (3.G.1's last line):** to come back, the cadet must leave a sign for their own ship, one the city does not use yet: a four-sided shape that is not a square, not a rectangle and not a rhombus. The child draws it on a dot grid.
- **Example done together first:** a Levitiger's way home, with three signs. The game reads the first sign with the child; the child reads the second; the child finds the third.
- **The numbers:** not numbers but shapes. **Needs testing on seeds:** that each child's directions name exactly one sign at each step, and that the drawn shape is checked by its sides and corners, not by its picture.
- **Sooner, if Zephyron waits:** the small-world job "the burrow's door" (section 6) gives 3.G.1 a second place, but not a required one.

---

## 5. Later: a Grade 4 return visit

ChatGPT suggested a Grade 4 return to Xylophora, with area and perimeter (4.MD.3) [Proposal from ChatGPT].
- It fits: the colony grows, and its new buildings need the formula, not counting.
- **Not now.** It is beyond Grade 3, and Marc's class is Grade 3. Leave a hook only: the Site Chief says "Next year, we build the second street." Cost now: one line.

---

## 6. New kinds of small-world jobs, not locks

**[Conflict]:** Marc said yes to "small worlds A" on 28 November (no maths at the secret; the seed found by watching the creature and doing) [Source: `INFO_FROM_MARC.md`, line 980]. The game still has the dial locks (`wLockQ`), and the tracker counts them (SW-1 to SW-4). Either A was never built, or the yes did not mean A. **Marc should say which**, before anyone builds what follows.

If maths stays at the small worlds, it should be a **need the creature shows**, not a password. Each one below is a job; the seed is the creature's thanks. Each fits the kit (a creature, three plants, a rock, a trade post).

| Job | What the creature shows | What the child does | Standards it adds |
|---|---|---|---|
| **The den floor** | Its nest has a hole in the floor; its young keep falling through. Flat stones of one size lie around. | Covers the hole with the stones, no gaps or overlaps; says how many it took. | 3.MD.5, 3.MD.6 |
| **The share** | Two, three or four young ones and one mat of moss. They squabble. | Cuts the moss into equal parts; names each part. | 3.G.2, 3.NF.1 |
| **The burrow's door** | Its burrow mouth is a four-sided hole. Stones of many shapes lie around. | Picks the stone that fits, by its sides and corners ("four equal sides, no square corners"). | 3.G.1 |
| **The nap** | It sleeps by a sun clock, and wakes the young at the same minute every day. | Reads the clock to the minute; sets a stick so the shadow wakes them. | 3.MD.1 (to the minute, now met on one clock only) |
| **The pod rows** | It lays pods in rows, then turns the tray around. It frets that some are lost. | Counts both ways; shows nothing is lost. | 3.OA.5 (order) |

- **Each one's numbers need a seed check** before it is built. None is written yet.
- **The skills bank already has questions** for clocks to the minute, shapes and fractions [Source: the tracker, item 9]. They could feed the jobs.
- **Today's four locks:** if Marc keeps maths there, the dial locks become the trade post's scale (`GMQ_Small_Worlds_Story_v1`, way B). That note's own review found faults in three versions of it [Source]. I would not build it as it is.

---

## 7. The number check

`checks/thin_standards_rule_check.py`, run on 3 December:

```
A. J9 packing: by person = by month = c x 15 for c = 1..4: [15, 30, 45, 60]
B. Basket floor: areas 7..29; disconnected 0; same as the example's 12: 0 of 20000; w x h alone right: 0
C. Festival slab: 29 different (w, h, n); seeds where no fair cut has pieces of different shapes: 0 of 20000
```

- Rule C failed first with 2-row slabs (6,485 of 20,000 seeds). The rule above (3 rows or more) is the fixed one.
- **Not checked:** the Zephyron directions (no rule yet), the small-world jobs (no rule yet), and the game's pictures at each size.

---

## 8. The tracker line

- **Done:** the tracker's first line and its Marks now say version 124.3.
- **Checked [Source: `git diff a07887c 8c93838`, the game file from 123.2 to 124.3]:** 143 lines added and 32 removed. None has a skill label (`skill:`), an AERO code, a standard's code, a seed (`wrng`, `S.seed`) or `Math.random`. So versions 124 to 124.3 changed no maths, as the handoff said.

---

## 9. Decisions for Marc

| # | Question | My pick |
|---|---|---|
| 1 | 3.OA.5: J9 packed two ways (by person, by month), on the launch's road? | **Yes**, with 2, 3 or 4 cartons a month for that group |
| 2 | 3.MD.5 and 3.MD.6: the floor of Hesk's basket, in Brindaro's LE-4? | **Yes.** It is ChatGPT's repair-moon idea inside a need the child already has |
| 3 | 3.G.2: the festival slab on Brindaro, or the crew's ration slab on Tally Station? | **Brindaro**, if you are happy for Brindaro to hold more than length |
| 4 | 3.G.1: the shape signs in Zephyron, when Zephyron is added? | **Yes**, and add Zephyron as another world (your open decision 1 of 1 December) |
| 5 | The small worlds: was your 28 November yes "A, no maths at the secret"? If yes, build A. If maths stays, jobs (section 6), not locks? | **A now; the den floor and the share later**, as jobs |
