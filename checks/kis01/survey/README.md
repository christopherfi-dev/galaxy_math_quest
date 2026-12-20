# Star Map · Can you get home with 40 drops?

[Phone walkthrough](../archive/2026-12-20-stars/Star-Map.pdf) · [Standalone web game](../archive/2026-12-20-stars/Star-Map.html) · [Full station guest](../archive/2026-12-20-stars/KIS-Star-Map.html) · [Source at 7846f82](https://github.com/christopherfi-dev/galaxy_math_quest/tree/7846f826f3bffdd81e169e5c185bf90c8a0b9ed6/checks/kis01/survey) · [Rebuild](../connected/README.md#rebuild-the-local-walk)

**20 December 2026 · Web prototype.** Marc reported that pupils were confused because the mathematics was hard to see. In the original classroom activity they painted, then the teacher added the path. The online activity must work without paper, paint or someone drawing the route. This supersedes the earlier handoff on physical painting. The earlier work stays in the history. The new route lengths, 40-drop tank and optional refill are proposals to try with pupils.

## Why the opening changed

[<img src="../archive/2026-12-20-stars/before/kis-paint.jpg" width="390" alt="KIS 07 first asks the player to paint 24 empty circles.">](../archive/2026-12-20-stars/before/kis-paint.jpg)
[<img src="../archive/2026-12-20-stars/before/tally-lamp.jpg" width="390" alt="Tally lights one lamp. A pupil can stop playback before making a mark.">](../archive/2026-12-20-stars/before/tally-lamp.jpg)

[The comparison](../flight-checks/star_reference.py) opened the real panels directly in pinned 048902c guests. KIS 07 required at least three of each kind across 24 circles. The [numbers and orange rings](../archive/2026-12-20-stars/before/kis-math.jpg) arrived after painting. Answering with the number of rings gave useful feedback. A mark and route persisted but [the typed draft disappeared](../archive/2026-12-20-stars/before/compare.log). In Tally the child can pause after one signal and decide which mark to add. An earlier AI player solved KIS 07. That does not settle Marc's pupil observation.

## What the child controls

[<img src="../archive/2026-12-20-stars/evidence/bench/1024-start.jpg" width="390" alt="The first flight asks for the water to cover 5 and 10.">](../archive/2026-12-20-stars/evidence/bench/1024-start.jpg)
[<img src="../archive/2026-12-20-stars/evidence/bench/1024-pause.jpg" width="390" alt="A paused prediction of 12 drops shows 7 left after the yellow star.">](../archive/2026-12-20-stars/evidence/bench/1024-pause.jpg)

Go through the Dining Hall to Survey. Inspect the ship screen on the right. The nearby jar and the hidden passage are independent. The three lights below the screen show completed flights. The exercise still belongs to Engine Core, ID `starmap`. The water carries over the idea from [Heat Scan](../engine/HEAT.md). Every flight is a fresh test of the engine. No classroom or reward changes.

1. **Satellite.** The two numbers on the flight path appear in the sum before the first tap. Choose the exact water needed. Try 12. Pause after using 5. Ask “Will 7 get you past the white star?” A correct prediction of 15 gets the pilot there. A surplus wastes water. Reduced motion gives the outcome directly.
2. **Telescope.** Choose either three-star path. Each has its own draft. Change paths and return. The guide is optional. Each symbol has its printed water cost. Red dwarf 1, yellow star 5, white star 10, blue giant 25. The child can add without remembering a colour key.
3. **Home.** Compare two five-star paths. Only one fits 40 drops. The first standalone trip offers 42 versus 40. A sum of 42 on A is acknowledged as correct even though that flight cannot launch. A different sum over 40 asks the child to check the calculation or change paths. New trips vary the order and the usable path.
4. **Optional refill.** Arriving completes the flight. The log shows the ten stars as three subtotals from the child's actual trip. Adding those amounts refills the practice tank. There is no extra reward. This tests addition in groups and planning under a limit. It no longer tests finding a route among distractors, decoding a key from memory or independently organising one long sum.

[<img src="../archive/2026-12-20-stars/evidence/bench/1024-over.jpg" width="390" alt="42 is correct but there are only 40 drops.">](../archive/2026-12-20-stars/evidence/bench/1024-over.jpg)
[<img src="../archive/2026-12-20-stars/evidence/bench/1024-log.jpg" width="390" alt="A trip through the satellite and telescope, with drops recorded for each leg.">](../archive/2026-12-20-stars/evidence/bench/1024-log.jpg)

## Evidence and limits

- [Model checks](routes.test.js) run 1,000 seeded trips, both choices on the second flight and 630,000 comparisons of amounts from zero to 125 with route costs. Stored attempts include path, water, help and result. The attempt commits when Fly is tapped. Replays and interrupted animations cannot award another arrival.
- [Standalone checks](../archive/2026-12-20-stars/evidence/bench/check.log) cover 390 × 844, 768 × 1024 and 1024 × 768. [Landscape](../archive/2026-12-20-stars/evidence/stars-1024/) and [portrait](../archive/2026-12-20-stars/evidence/stars-768/) station runs left mid-flight, kept both drafts through travel and reload, and checked the log. The [direct](../archive/2026-12-20-stars/evidence/stars-direct-1024/) [runs](../archive/2026-12-20-stars/evidence/stars-direct-768/) skipped the refill. [People](../archive/2026-12-20-stars/evidence/people-768/test.log) and the [shortcut](../archive/2026-12-20-stars/evidence/passage-1024/test.log) passed. Run `python3 -B review.py` with ReportLab and Open Sans for the linked sample.
- Conductor examined scripted Chromium runs and pictures. No new independent player, pupil, physical iPad or production check. Ask a pupil what they need to find **before** giving instructions. Ask why a correct 42 can still leave the ship at the telescope. Check whether the child estimates both paths or just tries them. Count a retry separately from independent reasoning. Keep KIS-01–03 open.

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/). Both public games are unchanged.
