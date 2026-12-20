# Which spare would you take back?

**Launch Bay · 869d65e** · [Nia’s practice cannons](lock/README.md) use the existing Weapons Coding grid. The practice stand, supply racks and target wall have separate states. The model below still needs the target wall.

**Later walk at `00f40ed`** · [Charge and test the model ship](targets/STATION.md). The five racks remain a separate choice.

[Five-page phone review](../archive/2026-12-19-racks/KIS-Picture-Review.pdf) · [Complete offline guest](../archive/2026-12-19-racks/KIS-Racks.html) · [Source at 7420c9e](https://github.com/christopherfi-dev/galaxy_math_quest/tree/7420c9ef686b4f2d3cd0c1864b8bcf867c86e104/checks/kis01/connected) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**19 December 2026 · Offline guest.** From Arrival go to Shield Bay and then Weapons Bay. Nia tests a model ship. A single shot could push it sideways. The two cannons fire together, so every counter needs a partner. The rack is optional. There is no launch, part, reward or class credit for this practice.

## First ask what the child notices

![Two spares, one mistake](../archive/2026-12-19-racks/evidence/1024-miss.jpg)

The red spare finishes a pair. The green spare starts a new row on its own. The child can take back either, both or neither. A plus identifies a spare. The game waits for **Lock the racks** before responding. Help shows one pair with a spare. Ask what happens to the other rows if the child removes just one counter. A correct lock cannot tell us whether they can explain why adding one changed an even number to an odd number.

| After leaving and reloading | Take back just one spare |
|---|---|
| ![Red and green retained](../archive/2026-12-19-racks/evidence/1024-reload.jpg) | ![Red retained, green removed](../archive/2026-12-19-racks/evidence/1024-undo.jpg) |

## What a successful tap missed

| First trial at 25d73db | Revised walk at 7420c9e |
|---|---|
| ![Helmet covers the counters](../archive/2026-12-19-racks/before/1024-shelf.jpg) | ![Five racks clear of both cadets](../archive/2026-12-19-racks/evidence/1024-shelf.jpg) |

The first pass preserved the choices but the returning pilot covered the middle rack. Nia's [name](../archive/2026-12-19-racks/before/1024-start.jpg) could also cover counters. The shelf is higher, the pilot stops farther back and Nia walks beside the model. The deals differ between these two trials. Compare what the pilot can see from each stopping point. In the revised guest, [locking the racks](../archive/2026-12-19-racks/evidence/768-room-locked.jpg) visibly closes one bar over all five. The live room and the close-up draw the same counters.

## What was tested

The [pinned original](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L5314-L5328) uses five racks of 3–9 counters, at least two odd racks and at least one even. Keep those rules. The [handler probe](../flight-checks/racks_reference.py) skips reading delays and adds a spare to one odd and one even rack. [Leave](../archive/2026-12-19-racks/before/check.log) changed the counts. [Reload](../archive/2026-12-19-racks/before/reload-after.jpg) kept the counts. Both lost both spares.

The Conductor compared pictures and ran scripted touch checks on the new guest. Both [1024 × 768](../archive/2026-12-19-racks/evidence/racks-1024.log) and [768 × 1024](../archive/2026-12-19-racks/evidence/racks-768.log) start at the Dock, try a wrong lock, use Help, go to Shield Bay, return, close and reload. Compare the shelf image, original counts and selected spares. Undo one choice, try again, correct the rest, lock and reload. The first submission keeps its original help state. Locking freezes the arrangement for Look back. No extra cards appear. The [rules checks](../archive/2026-12-19-racks/evidence/racks-model.log) test all 13,920 permitted deals and all 32 spare choices for each.

The same build passed [Shield Calibration](../archive/2026-12-19-racks/evidence/mat-768.log) and [Circuit Connection](../archive/2026-12-19-racks/evidence/circuit-1024.log) return routes. [Repeat the checks](../connected/README.md#rebuild-the-local-walk). Rebuild the PDF with Python 3, ReportLab, Open Sans and [picture_review.py](picture_review.py). The PDF uses actual screens from the three studies.

**Evidence boundary** · The [fresh AI player](../power/CIRCUIT.md) tried Power Bay before its visual corrections. No independent player or pupil tried the racks in this round. Next watch whether a pupil recognises the same spare on the wall after returning, and whether they can find Nia and the racks without instructions. Check the small plus signs on an actual school iPad. Keep all three KIS register findings open.
