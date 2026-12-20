# Power the ship

**Retired digital version.** See [Battery swap](../swap/README.md). The final row could be filled without calculating it. Marc also reported confusion with large piles and repeated tapping. Keep this page as a historical record.

**Power Allocation · Power Bay · 20 December 2026 · Guest trial 4b85678**

[Try the bench](../../archive/2026-12-20-power/Power-Bench.html) · [Walk the station](../../archive/2026-12-20-power/KIS-Power-Bench.html) · [Rebuild and test](../../connected/README.md#rebuild-the-local-walk) · [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

## What is the child's job?

“Match the number on each row.” A pilot gives the ship’s four systems exactly the power each needs. They decide which system to start with, what to put in each row and what to change. In the station, load the Navigation lift first. Inspect the small bench with four coloured piles between the wires and the door. This trial runs on one device. A second player can share it.

[<img src="../../archive/2026-12-20-power/evidence/bench/768-open.jpg" alt="The four piles and target amounts before a tap" width="475">](../../archive/2026-12-20-power/evidence/bench/768-open.jpg)
[<img src="../../archive/2026-12-20-power/evidence/bench/614-over.jpg" alt="Weapons has the thousand. The message addresses Weapons first" width="222">](../../archive/2026-12-20-power/evidence/bench/614-over.jpg)

- Tap a system name, then a pile at the top. Start with one block per tap. The quantity control allows a group. Tap blocks in a row to return them. Undo reverses the last move.
- **Pilot 1 ⇄** opens the move list and offers a handover. Both pilots can work on any row. The list attributes current moves to the selected pilot, newest first. It cannot establish who held the device or what they understood. Undo removes a move. Clearing the rows needs confirmation.
- **Send power** checks all four. Each row shows Ready, Needs more or Too much. A correct set lights the bench and identifies where ten hundreds made a thousand. Review and leave. No forced replay, reward, scan, launch or classroom status change.
- **Help** offers a separate gem order. With no bag of 1,000, the trader starts at five hundreds. Finish the thousand and make 1,040. A shortcut to the example appears after two failed sends. Returning restores the ship layout. **Use real blocks** provides a partner alternative. A teacher can check the physical work without a digital repeat. The guest has no teacher-code or account integration.

## Why this problem is worth keeping

The [Power Bay decision](../README.md) and [pinned KIS activity](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4953-L4967) preserve a deliberate constraint. There are only two thousands. The 22 hundreds, 24 tens and 20 ones are already available. Three systems need more than 1,000. Partners must work out which one to build using ten hundreds. They never have to break a block or request more. In the table below, each entry shows the number of blocks in thousands, hundreds, tens and ones order. Keep this table away from a first playtest.

| System | Units | Engine takes ten hundreds | Navigation takes ten hundreds | Shield takes ten hundreds |
|---|---:|---|---|---|
| Engine Core | 1,237 | 0 · 12 · 3 · 7 | 1 · 2 · 3 · 7 | 1 · 2 · 3 · 7 |
| Navigation | 1,193 | 1 · 1 · 9 · 3 | 0 · 11 · 9 · 3 | 1 · 1 · 9 · 3 |
| Shield | 1,097 | 1 · 0 · 9 · 7 | 1 · 0 · 9 · 7 | 0 · 10 · 9 · 7 |
| Weapons | 933 | 0 · 9 · 3 · 3 | 0 · 9 · 3 · 3 | 0 · 9 · 3 · 3 |

## What changed after looking at both games?

[<img src="../../archive/2026-12-20-power/before/kis-check.jpg" width="352" alt="KIS lists four errors after one placed block">](../../archive/2026-12-20-power/before/kis-check.jpg)
[<img src="../../archive/2026-12-20-power/before/tally-touch.jpg" width="352" alt="Tally preserves the old level and marks the limit on the board">](../../archive/2026-12-20-power/before/tally-touch.jpg)

In [KIS 07](../../archive/2026-12-20-power/before/kis-start.jpg), the number on each bin is small. Trying one thousand and sending gives four red outlines and a paragraph. On [return](../../archive/2026-12-20-power/before/kis-return.jpg), the block remains. In Tally, a different power problem gives the player a reason for the red line. The old setting is visible after moving a bar. [One short response](../../archive/2026-12-20-power/before/tally-check.jpg) refers to what to try. Both observations used direct guest handlers in a [local comparison](../../flight-checks/allocation_reference.py).

The new trial keeps targets beside the pieces, lines up each denomination and omits running sums. A single block keeps its size when it moves. We caught two further problems on small screens. [Weapons was overloaded but the prompt discussed Engine](../../archive/2026-12-20-power/before/other-row.jpg). The selected incorrect row now comes first. [A second miss pushed the exit below the frame](../../archive/2026-12-20-power/before/short-overflow.jpg). [The shorter control row](../../archive/2026-12-20-power/evidence/alloc-390/390-short.jpg) keeps the exit available.

## What remains to learn

Try the first visit without instructions. Which piece of equipment looks like the power bench? Can the child tell how to move a block, count a group of nine and explain what happens when the thousands run out? Watch a pair pass control. Ask each child separately how they know their row works. A child who keeps tapping Send power or lets their partner do the reasoning can finish without demonstrating the skill. In that case retain the smaller [place value probes](../../FOUNDATIONS.md).

[Model checks](../../archive/2026-12-20-power/evidence/model.log) enumerate the three solutions and test conservation, retries and restored moves. [Practice](../../archive/2026-12-20-power/evidence/bench/check.log) and the [phone](../../archive/2026-12-20-power/evidence/alloc-390/), [portrait](../../archive/2026-12-20-power/evidence/alloc-768/) and [landscape](../../archive/2026-12-20-power/evidence/alloc-1024/) walks use scripted Chromium touch. The walk crosses the cargo gate, returns after changing rooms and reloading, completes the task, reopens it and leaves. There is no pupil, independent or physical iPad sign-off. Small groups of rods on a short phone especially need a real touch check. The cabinet is temporary art.
