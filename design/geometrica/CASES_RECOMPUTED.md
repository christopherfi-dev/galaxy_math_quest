# Marc's Gallery Mysteries, recomputed (the maths source for Geometrica)

**Date:** 10 December 2026. **From:** the Geometrica writer.
**Read:**
- `reference/marc-2026/7_Gallery_Mysteries/Case1_Missing_Masterpiece.pdf` (3 pages);
- `reference/marc-2026/7_Gallery_Mysteries/Case3_Broken_Window.pdf` (4 pages).

I read the text and looked at every page as a picture, to read the diagrams. Every answer was worked out again by hand, and again in `checks/geometrica_cases_check.py`.
**What these are for:** inspiration only [Source: Marc, 20 November: the samples are "to inspire you"]. No case, name, place or picture is copied into Geometrica. They tell us which ideas Marc's class is working on now, and how a mystery can turn those ideas into evidence.
**Levels:** US Common Core codes, the scale Marc's notes use.

## Case 1: The Missing Masterpiece

| Part | What the child does | Answer (recomputed) | Level |
|---|---|---|---|
| 1. Gallery map | Find which hallways are parallel or perpendicular, then follow "the hallway perpendicular to D" | A and B are parallel. A and B are perpendicular to C. E is parallel to D. F is perpendicular to D: the shadow took **Hallway F**. | Parallel and perpendicular lines: **Grade 4** (4.G.1). The right-angle square mark: Grade 4 (4.MD.5). |
| 2. Shape Room | An L-shaped floor: count the walls, find the missing wall, walk the edge | **6 walls, a hexagon.** Missing wall: 11 − 7 = **4 m** (the right side checks: 3 + 5 = 8 = the left side). Edge: 11 + 3 + 4 + 5 + 7 + 8 = **38 m**. | Perimeter, with an unknown side: **Grade 3** (3.MD.8). Naming by sides: Grade 2–3 (2.G.1, 3.G.1). |
| 3. Painting wall | Match each frame to the Gallery List by its shapes | Frame 1 City Windows, 2 Desert Sun, 4 Tall Towers, 5 Mountain Steps, 6 Ocean Tiles. Missing: **Night Kite** (1 rhombus, 1 triangle, 1 hexagon). | Naming shapes, rhombus and parallelogram: **Grade 3** (3.G.1). |
| 4. Shape count | Tally the shapes on the wall, graph them, compare quadrilaterals to half | 3 sides: 4. 4 sides: 8. 5 sides: 2. 6 sides: 1. 8 sides: 1. Total 16. Quadrilaterals: 8 of 16 = **half**. | Bar graph: **Grade 3** (3.MD.3). Half of a set: Grade 3 (3.NF, as an idea). |
| 5. Angle hunt | Sort angles a to f as acute, right or obtuse; a camera turning 90° a minute | A right angle is 90°. The camera faces the door again after **4 minutes**, having turned **360°**. | Angle names and degrees: **Grade 4** (4.MD.5, 4.G.1). |
| 6. Dropped badge | Name four quadrilaterals; check right angles and equal sides | The badge (4 equal sides, no right angle) is the **rhombus** (shape 3). | Quadrilaterals by sides and square corners: **Grade 3** (3.G.1). |
| 7. Storeroom lock | Missing angle in a triangle and in a quadrilateral | Triangle: 180 − 90 − 60 = **30°**. Quadrilateral: 360 − 80 − 100 − 70 = **110°**. Code **30 and 110**. | Angle sums of 180° and 360°: **beyond Grade 4** (the triangle sum is Grade 8, 8.G.5; it is given here as a rule to use). |
| 8. Prove it | Is every square a rectangle? | **Yes:** a square has 4 right angles. | Shape categories: **Grade 3** (3.G.1), Grade 5 for the full family (5.G.3–4). |
| Solve | Match hallway, badge and lock code to the four suspects | **Gigi the Guide** (Hallway F, rhombus, 30 and 110) took **Night Kite**. Pim: Hallway B. Carl: a rectangle badge. Fred: 45, not 30. Exactly one suspect has all three. | |

## Case 3: The Broken Window

| Part | What the child does | Answer (recomputed) | Level |
|---|---|---|---|
| 1. The window | Read the lead lines; list the pieces still there | Lines a and b are parallel. Corner A (where a and c meet) is **90°**. | Parallel and perpendicular: **Grade 4** (4.G.1). |
| 2. Corners of the hole | Find each corner from the measured pieces next to it | **A = 90°.** **C** = 180 − 110 = **70°** (a straight line). **D** = 360 − (70 + 120 + 60) = **110°** (all the way round). **B**, way 1: the little triangle's third corner is 180 − 40 − 50 = 90, so B = 180 − 90 = **90°**. Way 2: 360 − (90 + 70 + 110) = **90°**. The two ways match. | Adding and subtracting angles; straight line 180°, round a point 360°: **Grade 4** (4.MD.7). The triangle sum: beyond Grade 4, given as a rule. |
| 3. What shape was stolen | Name the hole from its corners | Corners 90, 90, 70, 110. Acute: C. Obtuse: D. Right: A and B. **1 pair of parallel sides** (the two sides that meet AB at right angles). Names that fit: **quadrilateral, trapezoid**. Not a parallelogram, a rectangle, a rhombus, a square or a kite. The order: "a new gold **trapezoid**". | Classifying by parallel sides and angles: **Grade 4–5** (4.G.2; 5.G.3–4). |
| 4. Glass in the bags | Find each photo's missing angle, its true name, and whether it fits the hole | **Ploy:** 110 + 70 + 70 = 250; ? = **110**. No right angle, 1 parallel pair: a trapezoid. **Told the truth; no match.** **Arun:** 110 + 90 + 90 = 290; ? = **70**. 2 right angles, 1 parallel pair: a trapezoid, not the "rectangle" he said. **Lied; matches the hole (90, 90, 70, 110).** **Sasha:** 60 + 120 + 60 = 240; ? = **120**. 2 parallel pairs: a parallelogram. **Truth; no match.** **Mr Lee:** 120 + 90 + 90 = 300; ? = **60**. A trapezoid. **Truth; no match** (60 and 120, not 70 and 110). | Missing angles: Grade 4 (4.MD.7). Names: Grade 4–5. |
| 5. Shoe print | Match the print's shape pattern | The print is **hexagons** (6 sides, 6 angles). Hexagon shoes: **Arun and Sasha** (looked at up close). Ploy's shoes are triangles; Mr Lee's are squares. | Naming shapes: Grade 2–3. |
| Evidence board | Shoe, glass and truth must all point one way | **Arun the window cleaner**: shoe ✓, glass ✓, lied ✓. Sasha has the shoe only. Ploy and Mr Lee have none. This agrees with the main thread's reading. | |
| Bonus | The pentagon next door | Two corners 180 − 40 = **140°** and 180 − 50 = **130°**, three right angles: 140 + 130 + 270 = **540°**. Three triangles: 3 × 180 = 540. **They match.** | Grade 7–8. |

## What the two cases teach us for Geometrica [Proposal]

- **The best evidence is something you can test with your hands:** a paper corner held against a corner, two shapes laid on top of each other, a wall walked round. Lines on a page are the weakest evidence.
- **The thief is caught by three clues that agree, and one lie.** That structure is good for a child: one clue alone is never enough, and a wrong clue shows up as a disagreement.
- **Much of the maths is Grade 4,** the angle sums beyond. Marc's class is doing it now, with the written steps as scaffolding. On screen the child chooses what to test, and those steps become help after a miss.
- **Grade 3 fits naturally as the main path:**
  - sorting shapes by sides and square corners (3.G.1);
  - cutting a shape into equal parts (3.G.2);
  - area by counting squares, and walking a perimeter (3.MD.5–8).
- **Grade 4 ideas, used only where a scene needs them:** a right angle as the "square corner" test, and parallel sides. The angle sums stay out of the main path.
