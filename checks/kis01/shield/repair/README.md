# Shuttle 3 needs a shield repair

**Current build · [Two ways to share](TWO_WAYS.md)** · [Repair](../../archive/2026-12-20-sharing/Shuttle-3-Sharing.html) · [Station](../../archive/2026-12-20-sharing/KIS-Shield-Sharing.html) · [First day](../../archive/2026-12-20-sharing/KIS-First-Day-Sharing.html). The child now picks **Tap to share** or **Enter a number** once the 35 arrive. The earlier keypad-only build and its original checks follow. To reproduce them use the source revision linked below.

20 December 2026 · [Play the repair offline](../../archive/2026-12-20-shuttle/Shuttle-3.html) · [Station](../../archive/2026-12-20-shuttle/KIS-Shield-Repair.html) · [First day](../../archive/2026-12-20-shuttle/KIS-First-Day-Shield.html) · [Build 1fc54cd](https://github.com/christopherfi-dev/galaxy_math_quest/commit/1fc54cda87857459d0281f544ed92f6b907d3242)

In **Arrival Dock**, tap the orange ship, then **Look at the pad → Repair shield**. The pad lets the cadet work on another ship. Jo explains why a pilot needs the skill. The player can walk away, investigate the wing, use the old mat or come back later. There is no new marker in the room.

## Watch before explaining

Ask **“What happened to this ship?”** Give the child time to point or try something. After a move, ask **“Where did that unit come from?”** When the gap closes, wait to see whether they think they are finished. After the test, ask **“What did the 7 tell you? What did the 19 tell you?”** Accept pointing and drawing. Record when an adult had to explain a control.

[<img src="../../archive/2026-12-20-shuttle/evidence/phone/390-find.jpg" width="190" alt="Shuttle 3 has a break under the section with 8 units">](../../archive/2026-12-20-shuttle/evidence/phone/390-find.jpg)
[<img src="../../archive/2026-12-20-shuttle/evidence/sizes/390-moved.jpg" width="190" alt="One transfer changes 14 to 13 and 8 to 9. The gauge still shows 60">](../../archive/2026-12-20-shuttle/evidence/sizes/390-moved.jpg)
[<img src="../../archive/2026-12-20-shuttle/evidence/phone/390-order.jpg" width="190" alt="All five sections show 12. The child has to work out what to add to 60 to reach 95">](../../archive/2026-12-20-shuttle/evidence/phone/390-order.jpg)
[<img src="../../archive/2026-12-20-shuttle/evidence/phone/390-fixed.jpg" width="190" alt="Five green sections with 19 each. The child can test the repair">](../../archive/2026-12-20-shuttle/evidence/phone/390-fixed.jpg)

## Why this change

In [Tally](../../archive/2026-12-20-first-day/before/tally-back.jpg), the objects in the world give a reason to count. In the earlier dock study a child saw a [damaged test shuttle](../../archive/2026-12-19-mat/evidence/1024-test.jpg), then [a different ship and 35 tokens](../../archive/2026-12-19-mat/evidence/1024-before.jpg). They could [finish the groups](../../archive/2026-12-19-mat/evidence/1024-balanced.jpg) without finding out how much energy was lost.

Marc proposed a ship hit in the asteroid belt, a shield that normally holds 95, and 60 left. The trial keeps Shuttle 3 on screen from the call through the test. We interpreted the damage as a gap. The starting split, the name and the test are design choices for review. The five lights describe sections of **one shield**. They do not count ship parts. The cadet keeps their own ship, name and progress.

| What the player decides | What changes on screen |
|---|---|
| Where is the weak spot? | Starting clockwise from upper right, the sections hold 14, 12, 8, 14 and 12. The dent and the low number agree. The first tap diagnoses the damage. |
| Where can one unit come from and where should it go? | Tap a giver, then a receiver. Both numbers change. The gauge stays at 60. For example, each 14 can give two units to the 8. All five reach 12. Other routes, mistakes, cancel and undo are allowed. |
| Is an even shield full? | The gap closes. The meter still shows 60 of 95. The child requests the missing 35. A short or excessive request shows the resulting total without spending anything. |
| What should each section get? | The 35 repair units stay separate from the 60 on board. Requesting 19 per section prompts a look at the 12 already there. Sending 7 to each spends the 35 once. All five sections now hold 19. |
| Will it hold? | Choose **Test shield**. Each section deflects a rock. Jo remembers the repair. Returning to the dock retains the result. The separate practice copy offers a replay with the same quantities and a rotated layout. |

**Help** offers a strategy for the current step. The player can return to the same selection or entry. The speaker uses device speech when available. No timer, penalty, auto-award or new graduation condition. The original [35-token practice](../../arrival/FIVE_LIGHTS.md) is still under **Practise sharing**. Preserve its teacher and physical alternatives. The four-section Energy Grid and Asteroid Field remain separate jobs in Shield Bay.

## Evidence and limits

[Phone walk](../../archive/2026-12-20-shuttle/evidence/phone/) · [Phone log](../../archive/2026-12-20-shuttle/evidence/phone.log) · [Tablet walk](../../archive/2026-12-20-shuttle/evidence/station/) · [Upgrade log](../../archive/2026-12-20-shuttle/evidence/station.log) · [Layout checks](../../archive/2026-12-20-shuttle/evidence/sizes.log) · [Model and movement checks](../../archive/2026-12-20-shuttle/evidence/node.log)

Touch checks use headless Chromium with offline documents. The portable exercise was played through at 390 × 844, 1024 × 768, 768 × 1024, 375 × 667, 320 × 568 and 844 × 390. Visible HTML buttons measured at least 44 × 44 CSS pixels. The tests tap the actual numbers on the shield. The first visual review found an ambiguous instruction after selecting a giver. The revised prompt asks where to send the unit. Two equations show the effect of the move.

On the [phone deck](../../archive/2026-12-20-shuttle/evidence/phone/390-green.jpg) the five lights are small. Check whether a child notices the change before [asking Jo](../../archive/2026-12-20-shuttle/evidence/phone/390-jo-reply.jpg). The full-size ring and the pad message also give the result.

A strong visual cue may let a child find the weakest section by colour alone. A repeated answer can be memorised. Neither the test route nor a perfect score proves the learner understands conservation or equal sharing. Observe an unprompted child and a physical iPad before accepting this as a classroom task. Audio quality, finger accuracy and real-world interruptions still need observation.

## Repeat the checks

Run from `checks/kis01` with Node, Python, Playwright and Chromium. The three archived files open independently with **Download raw file**. For a fresh station build, follow [the pinned client instructions](../../connected/README.md#rebuild-the-local-walk).

```sh
d=archive/2026-12-20-shuttle
out=$(mktemp -d)
python3 -B shield/repair/pack.py "$out/Shuttle-3.html"
cmp "$out/Shuttle-3.html" "$d/Shuttle-3.html"
node shield/repair/model.test.js
node connected/mat-model.test.js
node ../../mechanics/world.test.js
python3 -B shield/repair/check.py "$out/Shuttle-3.html" "$out/sizes"
python3 -B connected/check.py "$d/KIS-First-Day-Shield.html" shuttle --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Shield-Repair.html" shuttle --previous archive/2026-12-20-cannons/KIS-Cannons.html --out "$out/station"
python3 -B archive/verify.py "$d/files.tsv"
```

[Released KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/). These two public builds are unchanged.
