# Will the landing lights still be on when I get back?

**Earlier selection trial at `bedc2d5`** · [See the new wiring panel](WIRING.md) for the 2023 layout and the two ends of each connection.

[Walk the station offline](../archive/2026-12-19-circuit/KIS-Circuit.html) · [Source at bedc2d5](https://github.com/christopherfi-dev/galaxy_math_quest/tree/bedc2d555d9add4b39f96a60eaf28e01d783ce44/checks/kis01/connected) · [Repeat the checks](../connected/README.md#rebuild-the-local-walk) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**19 December 2026 · Offline design trial.** Start at Arrival, walk to Navigation and try the lift. After loading the trolley, walk to Power Bay and inspect the left panel. You can walk away. You can revisit both numbers after the lights come on. There is no new card, ship part, class credit or change to either public game.

## The decision belongs to the child

Each board lights one row on a landing strip. In this trial the second number moves two digits of the first. A child who wired **957** as 9 hundreds, 5 tens and 7 ones sees **597** next. Which wire could stay? Why does the 9 have a different job? A correct choice alone cannot tell us whether the child can explain it.

Keep nine shuffled wires, three distinct non-zero digits and two boards. Pairing the numbers is a proposal. KIS 07 deals separate numbers. Keep the [practice with a zero](README.md) separate. Help uses digits absent from the current board. Switching on tests three connections together and reports how many match. The player chooses what to change. Record each submitted triple with the help state it had then.

## What reset in KIS 07

In the [pinned guest](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4440-L4452), the [handler probe](../flight-checks/circuit_reference.py) supplies the first solution and selects one wire on board two. It skips the reading delay. This isolates a save failure, with no claim about how a child plays.

| Before reload | Reopened after reload |
|---|---|
| [![Board two with one connection](../archive/2026-12-19-circuit/before/reload-before.jpg)](../archive/2026-12-19-circuit/before/reload-before.jpg) | [![Board one with no connections](../archive/2026-12-19-circuit/before/reload-after.jpg)](../archive/2026-12-19-circuit/before/reload-after.jpg) |

The **785** and wire order survived that reload. The round and connection vanished. Leave and return also changed **162** to **682**. [Values and order](../archive/2026-12-19-circuit/before/check.log). Compare the row, the whole board and the child's connections every time.

## What a fresh player saw

One AI reviewer started the [first guest](../archive/2026-12-19-circuit/before/KIS-Circuit-first.html) without chat history, code, room directions or answers in the brief. The reviewer used screenshots and input commands in a shared workspace. This was a procedural restriction. The brief named the landing lights and Power Bay, asked for a detour and a reload, and left the route and help use open. [Frames 000–026 and actions](../archive/2026-12-19-circuit/player/).

* The first tap opened the [map](../archive/2026-12-19-circuit/player/001.jpg). Tapping Power Bay there did nothing. Watch for that expectation with pupils. Keep walking through doors.
* The [lift blamed a distant trolley](../archive/2026-12-19-circuit/player/004.jpg). The [revised line](../archive/2026-12-19-circuit/evidence/1024-gate.jpg) describes what the lift needs and where the trolley is. It leaves the loading decisions open.
* The reviewer found seven crates weighing 30 tons. Two wires on 957 survived a trip back to Navigation. A deliberate **7 tens** got a tick even though the game then said only two matched. The tick also changed the accessible name. A selected wire now connects visibly, with a stable name and pressed state.
* On 597 the [partial board](../archive/2026-12-19-circuit/player/019.jpg) matched the [reopened board](../archive/2026-12-19-circuit/player/022.jpg). One more wire lit the runway. The room line still claimed a row was dark until the panel reopened. It now changes immediately after either row lights.

| First player | Revised guest checked by Conductor |
|---|---|
| ![Wrong wire has a tick](../archive/2026-12-19-circuit/player/017.jpg) | ![Connected wires on a different deal](../archive/2026-12-19-circuit/evidence/1024-miss.jpg) |
| ![Both lit but line says one](../archive/2026-12-19-circuit/player/024.jpg) | ![Panel and room line agree](../archive/2026-12-19-circuit/evidence/1024-room-lit.jpg) |

## What the checks establish

[Landscape](../archive/2026-12-19-circuit/evidence/circuit-1024.log) and [portrait](../archive/2026-12-19-circuit/evidence/circuit-768.log) used offline Chromium touch at 1024 × 768 and 768 × 1024, with reading delays. The script tried a wrong triple, Help, Escape, too many and too few wires, reloaded board two, walked out and back, finished and reopened the results. [Gate and route check](../archive/2026-12-19-circuit/evidence/flight-1024.log). Five [model checks](../archive/2026-12-19-circuit/evidence/rules.log) include all 504 numbers × 512 selections. [Shared checks](../archive/2026-12-19-circuit/evidence/core.log) cover the world mechanics. Two builds matched byte for byte.

**Still to observe on an iPad with pupils** · Can a child find a reason to visit the panel without being told? What do they think a straight wire means before pressing Switch on? After leaving, can they tell what they already did and explain the value of one moved digit? Record the child's first action before offering help. Keep KIS-01–03 open.
