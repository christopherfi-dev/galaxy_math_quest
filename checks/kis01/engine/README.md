# How can I tell which plug is missing?

[First walk at a329bc7](../archive/2026-12-19-engine/KIS-Engine-Plugs.html) · [Walk with the wiring board](../archive/2026-12-19-wiring/KIS-Engineering.html) · [Phone review, pages 6 and 7](../archive/2026-12-19-wiring/KIS-Engineering.pdf) · [Rebuild](../connected/README.md#rebuild-the-local-walk)

**19 December 2026 · Engine Bay guest trial.** Walk from Arrival through Shield Bay into Engine Bay. Look at the socket panel near Pip. Ask about the test light or try the panel first. A working test light leaves the real part, graduation and class progress unchanged.

## What we learned from the two earlier games

[<img src="../archive/2026-12-19-engine/before/tally-mark.jpg" width="390" alt="Tally visitor book with one landing marked and the tally still empty">](../archive/2026-12-19-engine/before/tally-mark.jpg)
[<img src="../archive/2026-12-19-engine/before/kis-short.jpg" width="390" alt="KIS 07 says some diamonds are empty. All the sockets still have empty centres.">](../archive/2026-12-19-engine/before/kis-short.jpg)

In Tally the child can mark a landing and separately [add a tally](../archive/2026-12-19-engine/before/tally-add.jpg). In KIS 07 the sockets, one mark and the order of three diamonds [survived a return](../archive/2026-12-19-engine/before/kis-return.jpg). The response said some diamond sockets were empty. Every socket in the picture still looked empty. Keep the marks and order. Show exactly what the order would do.

The [comparison](../flight-checks/core_reference.py) opened the activities directly on local copies of revision 048902c. It skipped the reading delay. This establishes what happened on the panels. It cannot establish how a child would find either panel.

## An order can have the right total and still fail

[<img src="../archive/2026-12-19-wiring/evidence/plugs-1024/1024-mixed.jpg" width="390" alt="A spare circle, an empty diamond and the light off">](../archive/2026-12-19-wiring/evidence/plugs-1024/1024-mixed.jpg)
[<img src="../archive/2026-12-19-wiring/evidence/plugs-1024/1024-fit.jpg" width="390" alt="One more diamond and one fewer circle turn the test light on">](../archive/2026-12-19-wiring/evidence/plugs-1024/1024-fit.jpg)

In this trial both orders contain 22 plugs. The first order has five diamonds and eight circles. A round plug is left over. One diamond socket remains an outline. The child can change just those two quantities. Six diamonds, seven circles, five triangles and four squares turn the light on. The machine and its close view show the same positions.

The [panel](../connected/plugs.js) keeps the four shapes and four different quantities from two through seven. The child can mark, undo or hide marks. Counting without marks is fine. A small yellow corner shows a mark. A solid centre with a metal pin shows a fitted plug. Only the child enters a number. Help suggests looking for one shape row by row. The [saved order](../connected/plugs-model.js) keeps each attempt with its Help state.

## What to watch

- [Four runs at two tablet sizes](../archive/2026-12-19-engine/evidence/) cover returning via the Dining Hall and reloading with marks, a partly entered order and the same active shape. Direct runs used neither marks nor Help. The [newer walk](../archive/2026-12-19-wiring/evidence/plugs-1024/test.log) repeats the mixed order above. [Model checks](../connected/plugs-model.test.js) cover 360 quantity combinations and 14,400 one-digit trials.
- Ask a pupil to show how they know they counted each socket once. Watch for one-by-one counting, grouping or skip counting. Try leaving partway through. Can they find their place again? Can they explain how a spare and a gap happen together? A correct order cannot answer those questions.
- Conductor reviewed temporary art and Chromium screenshots. Pupil, fresh-player and school iPad observations remain open. Keep KIS-01–03 open.

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)
