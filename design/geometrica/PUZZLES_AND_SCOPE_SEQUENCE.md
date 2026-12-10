# Orrindell: the puzzles, and the maths in them

**Date:** 10 December 2026. **From:** the Geometrica writer. Everything is **[Proposal]**.
**Numbers checked by** `checks/geometrica_numbers_check.py` on 10,000 seeds (each child gets their own sizes).

## The rules every puzzle keeps (from `CLAUDE.md`)

- **The story gives the reason before the maths.** No line names the maths. Ostra says a word only at the moment it is used ("a square corner: we glass-cutters call it a right angle").
- **The task fills the picture.** Gemini paints a plain close-up backdrop; the game draws every cell, edge, patch and cut on it.
- **The first try is the child's own. Help comes after a miss** (Marc, 8 December, choice A):
  - after a miss, say what the child's answer did;
  - after a second miss, or on "Show me", an example on a smaller quantity, done together (the game does the first step, does the next with the child, and the child finishes);
  - then back to the job.
- **Nothing gives the answer away.** No running totals, no labels on the cells, no ticks on a right choice before it is tried.

## G1. Which panel is gone? (OR09, the Moonwell; the Panel Book from OR04)

**The story:** Ostra cannot climb the frame now. "Look at the gap, traveller, and tell me which panel I must ask for back."
**In the picture:** the gap, close up. The reed-wood frame is scored in **cells** (small equal squares, as Pellifer glass is cut). The gap is a rectangle **w cells by h cells** (w < h). Beside it, **the panel page** Ostra gave the child (the Panel Book's loose page for the lowest row). Among its panels are several with the gap's number of cells:
- the right one (its name is always "the Long Window");
- a strip one cell wide;
- an L-shape;
- and, when the cells allow, another rectangle with the same count.
- **the Dribbet** [Proposal: the builder of version 138; kept by the writer, 10 December]: the gap's width, one row taller (w by h + 1). Its cells are never N and it never fits, so counting the sides matters, not only the cells. Its line after a miss: "The Dribbet has four square corners too, but it is one row too tall. Its top row sticks out above the gap."

**What the child does:**
1. Taps cells to count them (each tap leaves a small chalk dot, drawn by the game).
2. Holds **Ostra's corner glass** (a small square tile) against each corner of the gap: a square corner fits; a slanted one shows a gap.
3. Taps the panel in the book that fits.

**What it tests:** that **the same number of cells can make different shapes**, and that sides and square corners tell them apart.
**After a miss** (each line is built from the child's own numbers: the gap is w by h, with N = w × h cells):
- **The strip (1 by N):** "The Reed Stalk has N cells too, but it is one cell wide. The gap is w cells wide."
- **The L-shape (N cells):** "The Heron has N cells, but it has six corners. Count the gap's corners."
- **The other rectangle, only when N has one** (12 cells: 2 by 6 against 3 by 4): "Four square corners, yes. But the Wide Pane is p cells by q. Count along the gap's sides." For 6, 8, 10 and 15 cells there is no second rectangle, so this line never appears.
**Example done together** (after a second miss, or "Show me"): **Ostra's practice frame** on the mending table (OR04). It has a gap of 2 by 2 cells, with two pieces of 4 cells each: a 2-by-2 square and a 1-by-4 strip.
1. The game counts the gap's cells: 4.
2. Together, they hold the corner glass to two corners: both square.
3. The child picks the piece that fits.

**The numbers (per child):**
- The gap is one of 2×3, 2×4, 2×5, 3×4, 3×5 or 2×6.
- Its cells (6 to 15) always match at least two other panels on the page.
- Exactly one panel has 4 sides, 4 square corners and sides w and h.
**Levels:**
- Area by counting unit squares: **Grade 3** (3.MD.5, 3.MD.6).
- Same area, different shapes: **Grade 3** (3.MD.8).
- Shapes by sides and square corners: **Grade 3** (3.G.1).
- Calling a square corner a **right angle**: the Grade 4 word (4.MD.5), said once, by Ostra, at the moment of use. No degrees.

## G2. Where is it now? (OR05 and OR03, the patches of light; OR12)

**The story:** "A panel that is gone still shines somewhere. Its light keeps its shape."
**In the picture:** each doorstep's **patch of light**, drawn by the game on the step's planks. Each plank is one cell wide, so a child can count the planks a patch covers. On the dark-step lane:
- a round patch (an ordinary roof mirror);
- a square patch (the Mosses' hand mirror, wedged on their pole);
- a crooked four-sided patch with no square corners (the Orrows' mirror, tipped);
- **one patch w planks by h planks, with four square corners: the Long Window's**, on the Dask step.

**What the child does:** looks at the patches (the corner glass works on them too) and says whose step holds the Long Window's light.
**The lie:** Bram Dask says, "That is our old round mirror." The child can answer: "A round mirror makes a round patch." The game offers that answer among others, worded by the story editor. Up on the porch (OR12), the long glass hangs in a sling on the pole. Tib owns up.
**After a miss** (picking another step):
- "The Mosses' patch has four square corners too, but all four sides are the same."
- "The Orrows' patch has four sides, but look at its corners."

There is no example here: it is looking, not working, and G1 has taught the corner glass.
**Levels:** **Grade 3** (3.G.1): rectangles, squares, and quadrilaterals that are neither.

## G3. Putting the panel home (OR09; the cord from OR04)

**The story:** "A panel sits true only with its setting piece. Then the binding goes all the way round, or the marsh damp gets in."
**In the picture:** the gap with the Long Window back in it. The setting piece goes in first: it is **the Notched Glass**. If the child hasn't found it, Tib says where he hid it. Then the **binding cord**: four of Ostra's coils, which Tib took from the mending table that night, wound on four spools the same size. Each spool has Ostra's tag with its length in cell edges (the game draws the number). The frame's groove is marked at every cell edge. [Changed 11 December: the coils travel with Tib; same-size spools with tags, decided by the conductor, so the child counts rather than tries every coil.]
**What the child does:** counts the way round the marked groove and chooses the coil whose tag matches: the cord that goes **exactly** once round the panel's edge. Too short leaves a gap in the groove; too long leaves a loose end. The game shows either one when the cord is laid.
**The numbers (per child):**
- The right cord is the way round: 2 × (w + h) cell edges.
- The other coils:
  - w × h (the number of cells: the mix-up between "inside" and "round the edge");
  - w + h (only halfway);
  - 2 × (w + h) + 2.
- All four lengths are always different (checked).

**After a miss:**
- **Too short:** "The cord stops before it meets its own end. There is still groove left, along these sides."
- **The cells' count:** "N is how many cells are inside. The cord goes round the outside."
- **Halfway (w + h):** "The cord stops halfway round. There is still groove left, along two sides."
- **Two over:** "The cord goes all the way round and two edges more. A loose end lets the marsh damp in."
**Example done together:**
1. The game shows a single cell: 4 edges.
2. Together they try a 1-by-2 piece: 6 edges.
3. The child counts a 2-by-2: 8.
4. Then back to the Long Window.

**Levels:** Perimeter: **Grade 3** (3.MD.8). The difference between area and perimeter: **Grade 3** (3.MD.8).

## G4. Sharing the light (OR04, then OR10)

**The story:** The helper stand's mirror cracked when it fell. Ostra has one spare square glass. "Four small helpers stand round this slope. Each must have an **equal** piece, or one throws a weaker light, and someone's step goes soft."
**In the picture:** the square glass on the cutting board, scored in cells (4 by 4). The child draws cut lines along the scores. The game shows the pieces, and lays each piece on the others to compare.
**What the child does:** cuts the glass into **4 pieces that are all the same size**. Many answers are right:
- 4 small squares (a cross through the middle);
- 4 strips;
- 4 triangles (the two diagonals, drawn by tapping corner to corner);
- 4 L-shapes;
- and others.
The child may find more than one. Ostra is pleased by a second way ("Glass can be shared many ways, traveller").
**After a miss:** the game lays the pieces side by side and chalk-dots each piece's cells (no number shown). "This piece has more cells than that one. One pane would throw a stronger light." **Equal means the same number of cells** (or the four triangles of the two diagonals): an L and a square of four cells each are equal, though they will not stack. (Fixed in `SLICE_2.md`, 10 December.)
**Example done together:** a strip of 2 cells into 2 equal parts.
1. The game shows the strip.
2. Together they cut it in the middle.
3. The child stacks the halves to see that they match.
4. Then a 2-by-2 into 4.

**Levels:**
- Shapes cut into equal parts, each part a quarter of the whole: **Grade 3** (3.G.2).
- The words "half" and "quarter" are said by Ostra when the pieces are stacked.

## Not a maths puzzle: crossing the shadows (OR02, OR08)

- The hand mirror's spot sets one shadow hard until the child moves it.
- Waiting at an ironslate stone moves the moon one step.

This is exploration and route choice: no numbers, no timer, no penalty but a muddy leg.

## Scope and sequence

| Order | Puzzle | Main idea | Level | Where Grade 4 is used, and why |
|---|---|---|---|---|
| 1 | G1 the gap | Area by counting cells; same area, different shapes; sides and square corners | Grade 3 (3.MD.5–6, 3.MD.8, 3.G.1) | The word "right angle" for a square corner (4.MD.5). Ostra says it, because glass-cutters would; nothing depends on it. |
| 2 | G2 the patches | Rectangles, squares and other four-sided shapes | Grade 3 (3.G.1) | None. |
| 3 | G3 the binding | Perimeter; perimeter is not area | Grade 3 (3.MD.8) | None. |
| 4 | G4 sharing | Equal parts of a shape | Grade 3 (3.G.2) | None. |

**What is left out on purpose:**
- Angle measuring in degrees, angle sums, and parallel sides: the Grade 4 heart of Marc's cases (4.MD.5–7, 4.G.1–2). The main path stays Grade 3; Marc's class does those on paper now.
- A later Geometrica world, or an optional Orrindell job (the Lodge's tipped mirror, OR06), could take the angle ideas, as Tamber took Grade 4 ideas where its scenes needed them.

## What could prove this wrong

- **Counting cells may become the whole task,** with no thinking about shape. The checker makes sure counting alone never picks one panel, but a child may guess among the same-count panels. The corner glass and the side counts must be the natural next move. Watch a child play.
- **The light patches** must be drawn exactly, on planks a child can count, or G2 is a guess.
- **"The same shape when the light falls" is a simplification:** real light from a tilted mirror would stretch the patch. The story says the roof mirrors throw straight down. Keep it consistent.
