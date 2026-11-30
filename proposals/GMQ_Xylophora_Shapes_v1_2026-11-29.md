# Xylophora: sorting the offcuts (a shapes job for 3.G.1), version 1

**Date:** 29 November 2026. **From:** the standards builder thread. **For:** the main thread, to review before anything is built.
**Why:** Marc's decision 2 (29 November, "all Picks"): "shapes: the built shape questions now, a shapes-sorting job on Xylophora next (it covers 3.G.1)". This is the "next" part (G1a in `proposals/GMQ_AERO_Map_v2_2026-11-29.md`, section 6).
**Marks:** [Source] = Marc's material or the game. [Proposal] = mine. Everything below is [Proposal] unless it says otherwise.

**Built (29 November), option A, with the main thread's review.** The changes from this design:
- **Answers to section 9:** after the floors; a card; the patch is needed for the card.
- **The names at the end:** when the rings check out, the Chief says "Every window piece is a rectangle. Every sign piece is a rhombus. The pieces in both rings are squares: a square is a rectangle and a rhombus too." The maths word box gives the three words. The patch is refused by name ("That is a rectangle: all four corners are square. It is a window piece.").
- **No tape. A string instead,** for every side. Lay it along one side; tap another: "the same" or "not the same". Why: whole-number slanted sides need 3-4-5 triangles, and a rhombus that is not a square always has slanted sides. A 3-4-5 rhombus is 8 squares wide, and a tilted rectangle 10. Ten such pieces do not fit on one board on a phone. The string never shows a number, so nothing is a decimal or a root.
- **The Chief's piece first:** she tests one offcut aloud with the set square, then the string, and says where it goes. It is a different kind from the cadet's first piece: a right trapezoid (2 square corners, so not a window piece), or a rectangle if the cadet's first is an "other".
- **The bench:** a tapped offcut opens alone, big, cropped to its size, with the two tools. On a phone, a 3-by-1 piece is then about 60 px a square, so a corner can be tapped. The five places are buttons on the desk.
- **Two trapezoids changed** after the 20,000-seed check found sides 2 and 2¼ long (too close to tell by eye): now 4, 2, 2 and 2.8, and 5, 2.2, 3 and 2.2. The scrap pieces (a triangle and a pentagon) keep near sides, since only their number of sides matters.
- **Code:** `xOffcuts` and its helpers in the game; check `checks/xylophora_shapes_test.js`.

---

## 1. What 3.G.1 asks [Source: AERO Grade 3]

- Shapes in different kinds can share attributes (for example, four sides), and the shared attributes can define a larger kind (quadrilaterals).
- Know rhombuses, rectangles and squares as examples of quadrilaterals.
- Draw examples of quadrilaterals that do not belong to any of these kinds.

So a child must see that **a square is a rectangle and a rhombus too**, and must **make** a four-sided shape that is none of them. Naming shapes (the skills bank's `shape_basic` and `shape_more`) does neither. That is Grade 2 (2.G.1).

## 2. The story reason, told before the maths

**Where it sits:** at the camp, after the four buildings stand (`done.floors`). The skin has been cut for walls. The offcuts lie in a heap. [Source: the game. The cutters, the walls of skin, "this whole planet is made of shapes".]

**What the Site Chief says** (draft):
> "The walls are up. Now the windows and the colony's sign. The windows need pieces with four square corners, or the frames will not close. The sign on the roof is a pattern of pieces with four equal sides. The cutters laid two rope rings on the ground: the window ring and the sign ring. Sort the offcuts into them. Nothing on Xylophora is wasted."

**Why two rings that overlap:** a piece can be right for both jobs. The cutters' rings lie on the ground, so they can overlap. That is the picture of "a square is both".

**What happens with the answer:** the windows are fitted and the sign goes on the roof (seen on the map afterwards). A wrong sort shows on the map: a window frame that will not close, a gap in the sign. [Source: Marc, 22 November: "it's OK for the students to fail... and see something happen".]

## 3. What the child looks at (the picture area)

- **The whole picture area:** the ground, seen from above, with a dot grid.
  - A big box marked out in sticks: **Four-sided pieces**.
  - Inside it, two rope rings that overlap: **Window ring: four square corners** and **Sign ring: four equal sides**.
  - Outside the box: **the scrap pile**, for pieces that do not have four sides.
  - Along the top: the heap of offcuts, about 10, each drawn on the dot grid.
- **Two cutters' tools,** drawn in the picture:
  - **The set square** (a square corner). Tap a corner of a piece: the set square lies in it and fits, or shows a gap.
  - **The tape.** Tap a side: the tape lies along it and reads its length in squares.
  - The tools measure. They never say the kind. The child decides.
- **The desk** holds only the words, "Check the rings", "Leave", and a count after a check.

## 4. What the child makes or decides

**Part 1, sort.** Tap a piece, then tap where it goes (a ring, the overlap, the box outside both rings, or the scrap pile). Tap it again to move it. When all are placed, "Check the rings".
- A wrong sort gets a count only: "The cutters try the windows. 2 pieces do not fit where you put them." Never which ones. [Source: the game's rule for open sheets, for example the eight clocks.]
- After two checks with faults, the Chief offers a nudge (as other Xylophora jobs do): "Try the set square on every corner of each window piece." The nudges run out.

**Part 2, make.** The roof has a leak in an odd place. The Chief: "Cut me a four-sided patch that is not for the windows and not for the sign." The child taps four dots on the grid. The game checks it has four sides (no crossing, no three dots in a line), and that it is in neither ring. This is the "draw examples" part of 3.G.1. The child may cut as many as they like before one is right; each wrong cut is shown and named by the property it has ("All four corners are square. That piece is for the windows.").

**Time:** about 10 pieces, each checked with two tools, then one piece made. Longer than one question; about as long as the herder's field.

## 5. A finished example first, about different shapes

Before the offcuts, the cutters show yesterday's job, already done, with **triangles**:
- Two rings: "a square corner" and "two equal sides".
- A right triangle with two equal sides sits in the overlap. A right triangle with no equal sides sits in the first ring only. A tall thin triangle with two equal sides sits in the second only. A triangle with neither sits outside both.
- One line under it: "A piece can belong in both rings. Then it goes where they overlap."

Different shapes (triangles, not four-sided), so the example does not do the child's job.

## 6. The numbers (each child's own pieces)

**The families** (all corners on the dot grid, so every fact can be measured exactly):

| Kind | Where it goes | Examples (sides in squares) |
|---|---|---|
| square | the overlap | 2 by 2, 3 by 3; one **tilted** square (sides 1 across and 2 up) |
| rectangle, not a square | window ring only | 2 by 4, 1 by 3, 3 by 5; one tilted |
| rhombus, not a square | sign ring only | sides of 5 (a flat side of 5, and a slanted side 3 across and 4 up); sides 1 across and 2 up, tilted |
| other four-sided shapes | the box, outside both rings | a trapezoid, a kite, a slanted parallelogram, a four-sided shape with no equal sides |
| not four-sided | the scrap pile | a triangle, a pentagon |

**The rule for each child** (to be checked on 20,000 seeds before it is called solvable):
- 10 pieces: at least 2 in each ring-only part, at least 2 squares, at least 2 others, 1 or 2 for the scrap pile.
- At least one tilted square and one tilted rectangle, so a child cannot sort by "it looks straight".
- No piece that is nearly a kind: every corner is a square corner or differs from one by at least 15°; equal sides are exactly equal, and unequal ones differ by at least 1 square. (So no question can be read two ways.)
- All pieces fit on the board at iPad upright and on a phone, with a finger-sized gap between them.

**How the game decides the kind:** from the corners' coordinates (square corner: the two sides meet at a right angle exactly; equal sides: the same squared length). The check file works it out a second way (angles and lengths in decimals) and compares.

## 7. How it is checked

- `checks/xylophora_shapes_check.py`: the per-seed rule on 20,000 seeds (the list in section 6), the kind of every piece worked out a second way.
- `checks/xylophora_shapes_test.js`: play on an iPad sideways, upright and a phone: the Chief's words first; the example; a wrong sort gets a count, never a name; leaving keeps the pieces where they were put; closing and opening the game keeps them; the patch: a rectangle, a rhombus and a square are refused with their property, and a kite is taken.
- Pictures at 1180 × 745, 820 × 1180 and a phone. Check that the tools are big enough to tap, and the rope rings' labels are not covered by pieces.
- The tracker row (the standards thread's file) moves 3.G.1 from "none" to "once".

## 8. What could prove this design wrong

- **Grade 3 children may not use the tools.** If they sort by look, a tilted square goes to "other". Watch three children. If most never tap a tool, the tools need to be part of the first piece (the Chief does the first one with them).
- **Tilted equal sides are hard to compare.** The tape reads them, so the child need not know why a side 3 across and 4 up is 5 long. A rhombus that is not a square always has slanted sides, so they cannot be avoided. If the tape feels like a giveaway, the other way is a "string" tool: lay a string along one side, carry it to another, and see if it matches. Slower, and closer to a real hands-on check.
- **"Rhombus" is a new word.** `shape_more` has it as a name. Here it needs a maths word box: "A rhombus has four equal sides."

## 9. Options, with costs (for the main thread; Marc only if it changes his story)

| Option | What | Cost | Covers |
|---|---|---|---|
| **A (my pick)** | The two overlapping rings, the scrap pile, and the patch to make (this note) | About the size of the herder's field: one picture, two tools, tap to place, a per-seed rule, a check file and a play test | All of 3.G.1 |
| B | Four bins (square, rectangle, rhombus, other), no overlap | Smaller | Naming only. It teaches the wrong idea: a square would sit in one bin, not three kinds. Not recommended. |
| C | A sorting path of two questions ("four square corners?", "four equal sides?") for each piece | Smaller than A | All of the sorting, but not the picture of "both", and no making |
| D | Wait for Zephyron (Geometrica): landing pads by shape | Waits for Zephyron's design | All of 3.G.1, later |

**Questions for the main thread:**
1. Where in Xylophora: after the floors (my pick), or a side job open from the start, like the stone paths?
2. A card for it? Other Xylophora quests give one; side jobs (the stone paths) do not.
3. Should part 2 (make a patch) be required, or a second card?
