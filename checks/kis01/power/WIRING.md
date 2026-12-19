# Which wire goes where?

[Seven-page phone review](../archive/2026-12-19-wiring/KIS-Engineering.pdf) · [634 and 1,432](../archive/2026-12-19-wiring/Circuit-Bench.html) · [Walk the station](../archive/2026-12-19-wiring/KIS-Engineering.html) · [Source at bb29bcb](https://github.com/christopherfi-dev/galaxy_math_quest/tree/bb29bcbc21999dea0301cf7ae381978fc67e5649/checks/kis01/power) · [Rebuild](../connected/README.md#rebuild-the-local-walk)

**19 December 2026 · Guest study.** The owner remembers drawing a wiring diagram in Google Docs. The [2023 instructions](https://github.com/christopherfi-dev/galaxy_math_quest/blob/codex/tally-build-07/reference/gmq-site-2023/pages/space-station-tasks__power-module__5-1-circuit-connection-not-done.txt) ask for a different colour for each connection. The printed drawing in *Power Module - Print*, checked visually via its PDF and against [the archived maths check](../../5-1_check.py#L69-L78), puts 634 in the middle. Clockwise from the upper left, the contacts read 4, 60, 30, 600, 40, 400, 6, 300, 3. Keep the original private working files outside this record. The practice panel uses those positions. The owner's 1,432 example extends the idea to thousands.

## A mistake the earlier board could miss

[<img src="../archive/2026-12-19-circuit/evidence/1024-first.jpg" width="390" alt="The previous 267 board offered nine buttons labelled in hundreds, tens and ones.">](../archive/2026-12-19-circuit/evidence/1024-first.jpg)
[<img src="../archive/2026-12-19-wiring/evidence/circuit-1024/1024-first.jpg" width="390" alt="The new 276 board has a socket under each digit and nine values around the edge.">](../archive/2026-12-19-wiring/evidence/circuit-1024/1024-first.jpg)

The first picture shows the previous walk. The second shows the new Power Bay. Try the following two orders on the same practice board.

[<img src="../archive/2026-12-19-wiring/evidence/bench/1024-swapped.jpg" width="390" alt="The 6 leads to 30, the 3 to 600 and the 4 to 4. One wire works.">](../archive/2026-12-19-wiring/evidence/bench/1024-swapped.jpg)
[<img src="../archive/2026-12-19-wiring/evidence/bench/1024-on.jpg" width="390" alt="After changing two wires, all three values match their digits.">](../archive/2026-12-19-wiring/evidence/bench/1024-on.jpg)

Both pictures use 600, 30 and 4. The [earlier selection task](CIRCUIT.md) could check the set but could never see which end the pupil meant. Now **6 → 30, 3 → 600, 4 → 4** gives one out of three. The pupil decides which connections to keep. Wires can cross. Only the sockets at their ends count.

Tap a digit and a socket, in either order, or drag between them. The cable gets its colour from the digit. No matching colour gives away the destination. Tap either attached end to remove that wire. A busy socket cannot silently take another wire. Switch on tests the whole board. Help illustrates a change of place with other digits. Keep the attempts and whether help had been seen at the time.

## A reason to wire the second board

[<img src="../archive/2026-12-19-wiring/evidence/circuit-1024/1024-lit.jpg" width="390" alt="Two rows lit after the pilot connects 276 and 267.">](../archive/2026-12-19-wiring/evidence/circuit-1024/1024-lit.jpg)
[<img src="../archive/2026-12-19-wiring/evidence/circuit-1024/1024-four.jpg" width="390" alt="The 1,432 board has four separate leads and the landing strip stays lit.">](../archive/2026-12-19-wiring/evidence/circuit-1024/1024-four.jpg)

Load the trolley in Navigation, take the lift and inspect the panel on the left in Power Bay. Each of two related numbers lights one row of landing lights. The digits move and one place stays the same. Ask “What happened to the 7?” after 276 becomes 267. The player can walk away with both rows lit or try 1,432. There are no new rewards or classroom requirements. The [zero study](README.md) remains separate. In the standalone version either example is available immediately.

## Evidence and limits

- [Shared model](wires.js) and [panel](schematic.js) drive both builds. [Checks](wires.test.js) enumerate 254,016 possible wirings for the 504 three-digit numbers and 11,880 for 1,432. Exactly one layout of connections works per board. The four-digit example uses twelve sockets chosen for this trial.
- [Guest migration](../connected/circuit-model.js) keeps the older record. Completed rows stay lit and carry a legacy flag. Dots mark previous unfinished selections without assigning an end to them. This applies when an old guest save is available in the same browser storage.
- [Bench checks](../archive/2026-12-19-wiring/evidence/bench/check.log) used simulated taps and a mouse drag at 390 × 844, 768 × 1024 and 1024 × 768. The [landscape](../archive/2026-12-19-wiring/evidence/circuit-1024/) and [portrait](../archive/2026-12-19-wiring/evidence/circuit-768/) walks retained one cable and one loose end on the second board through a reload and a return via Navigation. The Help history, both rows, the extra challenge and unchanged card count were checked. Rebuild the PDF with `python3 -B wiring_review.py` using ReportLab, Open Sans and the archived screenshots.
- Conductor reviewed offline Chromium pictures. On a school iPad, watch a pupil trace two crossing wires with a finger. Can they keep one correct wire, choose between tapping and dragging and explain why 4 changes from 4 to 400? Record the explanation before helping. A successful test alone cannot establish that understanding.

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/). These are the unchanged releases.
