# Asteroid Field · Can the same shield stop the next wave?

20 December 2026 · [Play file](../../archive/2026-12-20-asteroids/Asteroid-Field.html) · [Station](../../archive/2026-12-20-asteroids/KIS-Asteroid-Field.html) · [First day](../../archive/2026-12-20-asteroids/KIS-First-Day-Asteroids.html) · [Build 874bbc9](https://github.com/christopherfi-dev/galaxy_math_quest/commit/874bbc9fb84c8af3c013fde188e46fd6b8583f12)

From Arrival Dock, go left to Shield Bay. Look at the screen of orange rocks on the left of the back door. Choose **Try it**. This is a practice simulator. The cadet can leave at any point. It gives no part, score, card or mark. The timed asteroid belt after launch is a separate experience.

## The old test passed

In the [previous station](../../archive/2026-12-20-cargo-grid/KIS-Cargo-Grid.html) I charged the shield with 12, 6 and 30. I could read “Your shield stopped 30 rocks” above the next field, type 30 again and finish. The [original walk](../../archive/2026-12-20-asteroids/evidence/before.log) passed. Both thirties were correct. A learner could have counted every rock, recognised two equal products or copied the line above the rocks. The walk could not tell us which.

[<img src="../../archive/2026-12-20-asteroids/evidence/before/390-row6.jpg" width="175" alt="Old screen, six rows of five">](../../archive/2026-12-20-asteroids/evidence/before/390-row6.jpg)
[<img src="../../archive/2026-12-20-asteroids/evidence/before/390-row3.jpg" width="175" alt="Old screen, three rows of ten with the previous total still printed above">](../../archive/2026-12-20-asteroids/evidence/before/390-row3.jpg)
[<img src="../../archive/2026-12-20-asteroids/evidence/before/390-clear.jpg" width="175" alt="Both totals were accepted">](../../archive/2026-12-20-asteroids/evidence/before/390-clear.jpg)

## What the cadet can try

This is a design trial building on Marc's request for independent practice. Keep all four [flight school examples](../../flight-checks/index.html) in their original order. A change to the task on the last wave lets us see what the cadet does with the same amount of power.

| Wave | What the pilot sees | Decision |
|---|---|---|
| 1 | Four rows of three rocks | Charge one cell per rock. Help marks a single horizontal row. |
| 2 | Three rows of two | Work out a new total. A partial answer survives leaving the room. |
| 3 | Six rows of five | Charge 30 cells. On success see where each cell fits. The pilot chooses when to continue. |
| 4 | Three longer rows, with the previous shield still set to six by five | Set the number of rows and the cells per row. Use all 30 and protect each rock. |

[<img src="../../archive/2026-12-20-asteroids/evidence/phone/390-charged.jpg" width="172" alt="All 30 cells in six rows of five">](../../archive/2026-12-20-asteroids/evidence/phone/390-charged.jpg)
[<img src="../../archive/2026-12-20-asteroids/evidence/phone/390-fourth.jpg" width="172" alt="The starting shield misses half the rocks">](../../archive/2026-12-20-asteroids/evidence/phone/390-fourth.jpg)
[<img src="../../archive/2026-12-20-asteroids/evidence/phone/390-plan.jpg" width="172" alt="A partial plan, three rows of six">](../../archive/2026-12-20-asteroids/evidence/phone/390-plan.jpg)
[<img src="../../archive/2026-12-20-asteroids/evidence/phone/390-clear.jpg" width="172" alt="Both shield shapes side by side">](../../archive/2026-12-20-asteroids/evidence/phone/390-clear.jpg)

The simulator previews the proposed shape as the child changes either setting. A solid outline surrounds a protected rock. A dashed square is a planned cell with no rock in it. The rocks stay still. The product shows how much energy this plan would use. Trying a plan costs nothing. A pilot who lengthens the rows first can see a plan needing more power than is available. The test only fires when the shape fits. Help marks one row and keeps the plan intact.

## Observe before prompting

Give a pupil time to act at the start of the last wave. Watch what they change first. If they make a shield with the right total and some rocks exposed, pause before explaining it. After their attempt, ask **“Can you show me why the first shield missed?”** A child may point to the empty cells and the exposed rocks. If they want to explain further, ask **“How could you make one long row out of the short rows?”** Two groups of five can become one ten.

The picture and changing product support trial and correction. Success alone cannot distinguish a known fact from matching the outlines. The last wave supplies 30 as a constraint. It gives no independent evidence of recalling a ten-times fact. Keep that question open for a different example. Only the first three waves require the child to supply a total.

## What was checked

- [Nine activity tests and 52 related tests](../../archive/2026-12-20-asteroids/evidence/node.log) compare the original arrays, 300 total entries, all 84 shield shapes, both orders of changing settings, earlier saves, Energy Grid, Shuttle 3, sharing and the shared world mechanics. The earlier six-by-five shield has 15 uncovered rocks. A [six-by-ten plan](../../archive/2026-12-20-asteroids/evidence/sizes/1024-too-many.jpg) covers them all but needs 60 cells. Both must fail.
- [Phone station walk](../../archive/2026-12-20-asteroids/evidence/phone.log) and [tablet upgrade](../../archive/2026-12-20-asteroids/evidence/station.log). A previous [typed 30](../../archive/2026-12-20-asteroids/evidence/station/1024-old-wave-four.jpg) remains an [earlier prediction](../../archive/2026-12-20-asteroids/evidence/station/1024-fourth.jpg). It cannot set either dimension. A completed old save stays complete. The first upgrade script [tried to enter Shield Bay from itself](../../archive/2026-12-20-asteroids/evidence/early/room.log). The revised check verifies the saved room before inspecting the device.
- [Six touch layouts](../../archive/2026-12-20-asteroids/evidence/sizes.log). A [first small phone test](../../archive/2026-12-20-asteroids/evidence/early/overflow.log) overflowed by three pixels with Help or feedback. Shorter text and tighter spacing fit the 320 × 568 view. The scripted checks measure visible controls and card size. They use offline Chromium emulation. Real iPad, speech and pupil observations remain open.

## Reproduce

Run in `checks/kis01` with Node, Python, Chromium and Playwright. Use the [station instructions](../../connected/README.md#rebuild-the-local-walk) for the pinned Tally guest and images. Open the standalone page with `#last` to review wave four separately. The shortcut, full practice, regular walk and first day have independent saves.

```sh
set -e
d=archive/2026-12-20-asteroids
out=$(mktemp -d)
python3 -B shield/asteroids/pack.py "$out/game.html"
cmp "$out/game.html" "$d/Asteroid-Field.html"
for t in shield/asteroids/model.test.js shield/grid/model.test.js shield/repair/model.test.js connected/mat-model.test.js ../../mechanics/world.test.js
do
  node "$t"
done
python3 -B shield/asteroids/check.py "$out/game.html" "$out/sizes"
python3 -B connected/check.py "$d/KIS-First-Day-Asteroids.html" waves --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Asteroid-Field.html" waves --previous archive/2026-12-20-cargo-grid/KIS-Cargo-Grid.html --out "$out/station"
python3 -B archive/verify.py "$d/files.tsv"
```

Published references remain [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) and [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/).
