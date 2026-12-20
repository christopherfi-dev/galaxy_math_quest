# How much more water?

[Phone review with a choice of hint](../archive/2026-12-20-heat/KIS-Heat-Scan.pdf) · [Practice on its own](../archive/2026-12-20-heat/Heat-Scan.html) · [Full station walk](../archive/2026-12-20-heat/KIS-Heat-Scan.html) · [Source at 7d869de](https://github.com/christopherfi-dev/galaxy_math_quest/tree/7d869de245c4f61dc8685cc8d63d7b547d2f6e99/checks/kis01/engine) · [Repeat the checks](../connected/README.md#rebuild-the-local-walk)

**20 December 2026 · Offline guest trial.** From Arrival, go through Shield Bay to Engine Bay. On the right wall, find four copper pipes with orange spots. Try them before or after [Engine Plugs](README.md). The toolbox and Pip are separate discoveries. No new gate, part, graduation rule, pupil record or card.

## What the earlier games showed

[<img src="../archive/2026-12-20-heat/before/tally-turn.jpg" width="390" alt="A dashed outline shows how far the Engine bar was lowered on the Tally power board.">](../archive/2026-12-20-heat/before/tally-turn.jpg)
[<img src="../archive/2026-12-20-heat/before/kis-short.jpg" width="390" alt="KIS 07 with four pipes and a bar for Pump that is one step short.">](../archive/2026-12-20-heat/before/kis-short.jpg)

Tally lets a pupil move a bar, step away and see both the new height and the old outline. KIS 07 already lets pupils build their own bars, pick the greatest need and compare two pipes. Its [draft of eight](../archive/2026-12-20-heat/before/kis-draft.jpg) disappeared on [return](../archive/2026-12-20-heat/before/kis-resume.jpg). The graph, pipe choice and question survived. The [reference check](../flight-checks/heat_reference.py) invoked both panels directly on local copies at 048902c, with the KIS reading delay off. Arrival is visible behind the original panel because the check opened it there. The probe did not test discovery.

## The child's decisions

[<img src="../archive/2026-12-20-heat/evidence/heat-1024/1024-orange.jpg" width="390" alt="The four hot pipes on the Engine Bay wall.">](../archive/2026-12-20-heat/evidence/heat-1024/1024-orange.jpg)
[<img src="../archive/2026-12-20-heat/evidence/heat-1024/1024-cool-room.jpg" width="390" alt="The same wall with water flowing through all four pipes.">](../archive/2026-12-20-heat/evidence/heat-1024/1024-cool-room.jpg)

1. **Build the graph.** The wall and close view share the same readings. Tap a height for each pipe. Tap its top again to move down one step. A wrong check counts matching bars without pointing out the mistake.
2. **Pick the first pipe.** Choose a pipe, its bar or the name below it. A shorter bar can be reconsidered. The [walk](../connected/heat.js) keeps the historical equipment ID `species` for Heat Scan in Engine Core.
3. **Set the extra water.** Compare the tallest bar with a second, named bar. The older [paper walk](../discoveries/rooms.js) always asked for the least. This trial keeps KIS 07's varying second pipe. Check that the pupil actually compares the two named bars. Help adds a dotted line at the shorter height. An incorrect entry keeps the pipes hot and leaves the number editable. Success changes the wall, the report and Pip's available reply.
4. **Decide whether to try a different scale.** The normal job is over. Pip's optional test uses the same heights with two drops per step. Leaving it unfinished keeps the room cool. It gives no extra credit. The standalone example starts with 7, 4, 2 and 8. New scan deals fresh readings. The walking guest varies them from the start.

[<img src="../archive/2026-12-20-heat/evidence/bench/1024-line.jpg" width="390" alt="Jets is eight and Core is two. The optional dotted guide shows the gap above two.">](../archive/2026-12-20-heat/evidence/bench/1024-line.jpg)
[<img src="../archive/2026-12-20-heat/evidence/bench/1024-tested.jpg" width="390" alt="The same six steps now represent twelve extra drops.">](../archive/2026-12-20-heat/evidence/bench/1024-tested.jpg)

**Listen before helping.** “You picked eight. What does eight tell us?” Ask the pupil to trace the part of the bar measuring *more*. Then change the scale. Can they count the six steps in twos or compare 16 with 4? An answer of 12 could also come from simply doubling the last answer. Ask them what one step means and have them show the two totals. Record guessing, repeated tries and use of Help separately.

## What was checked

- The [model](heat.js) and [instrument](scan.js) are shared. [Tests](heat.test.js) cover 840 different sets of ordered readings and all 2,520 choices of comparison. They include incorrect bars, a total mistaken for a difference, one extra drop, a two-digit answer and interrupted attempts. On restore the model replays the submitted answers to reject impossible completed saves.
- At [1024 × 768](../archive/2026-12-20-heat/evidence/heat-1024/) and [768 × 1024](../archive/2026-12-20-heat/evidence/heat-768/), simulated taps started at Arrival. A tap near the edge set the top bar. Partial work survived reload, and the entered number survived a Dining Hall detour and reload. Both journeys tried a wrong height, wrong pipe and wrong quantity. Additional [landscape](../archive/2026-12-20-heat/evidence/heat-direct-1024/) and [portrait](../archive/2026-12-20-heat/evidence/heat-direct-768/) journeys finished without Help or the second test.
- The [practice panel](../archive/2026-12-20-heat/evidence/bench/check.log) also ran at 390 × 844. The [crew](../archive/2026-12-20-heat/evidence/people-768/test.log) and [plug](../archive/2026-12-20-heat/evidence/plugs-1024/test.log) walks passed. Rebuild the phone review from the archived images with `python3 -B review.py`, ReportLab and Open Sans.
- Conductor reviewed Chromium screenshots and scripted input. The graph rows were about 45 and 54 CSS pixels high on the two tablets and 35 on the practice phone. Check finger accuracy, reading, the comparison and the scale on a real school iPad with pupils. No new independent play observation. KIS-01–03 remain open.

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/). Both public games are unchanged.
