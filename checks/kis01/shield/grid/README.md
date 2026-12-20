# Can the ship keep its shield on?

**Update · [The cargo ship](CARGO.md)** adds a second, independent attempt with 24 cells. The account below describes the original single ship. Its repair is still the introduction.

20 December 2026 · [Energy Grid](../../archive/2026-12-20-grid/Backup-Dial.html) · [Station](../../archive/2026-12-20-grid/KIS-Energy-Grid.html) · [First day](../../archive/2026-12-20-grid/KIS-First-Day-Grid.html) · [Source dcea5d4](https://github.com/christopherfi-dev/galaxy_math_quest/commit/dcea5d4d0579af7551cc5cc5c51d9c0e95d21e9e)

From Arrival Dock, go left into **Shield Bay**. Inspect the four rows of blue lights to the right of the back door. A mechanic needs to switch off section D for repairs. The cadet can test a backup plan for the practice ship. The player can leave at any time. No other practice or companion is required.

## What to observe

Start without naming a button. After the mechanic asks for help, watch what the child thinks will happen when D switches off. Can they show where the cells went? At the dial, ask **“What will that number change?”** Wait to see whether they point to the whole row or just the new cell. After the test, can they tell how many cells still work?

[<img src="../../archive/2026-12-20-grid/evidence/phone/390-choice.jpg" width="180" alt="Choose to move cells or enter a share after D is switched off">](../../archive/2026-12-20-grid/evidence/phone/390-choice.jpg)
[<img src="../../archive/2026-12-20-grid/evidence/phone/390-all-moved.jpg" width="180" alt="D is empty. Each of the three rows has three blue cells and one gold cell">](../../archive/2026-12-20-grid/evidence/phone/390-all-moved.jpg)
[<img src="../../archive/2026-12-20-grid/evidence/phone/390-dial.jpg" width="180" alt="The before and backup rows line up above a dial from zero to four">](../../archive/2026-12-20-grid/evidence/phone/390-dial.jpg)
[<img src="../../archive/2026-12-20-grid/evidence/phone/390-balanced.jpg" width="180" alt="The shield glows green. Three rows of four keep all twelve cells at work">](../../archive/2026-12-20-grid/evidence/phone/390-balanced.jpg)

## What the child controls

| Decision | Result |
|---|---|
| How many power cells are there? | Four rows of three power the ship. After a count of 12, D switches off for the test. Its three cells are gold and can still be used. |
| How should A, B and C share them? | **Move cells** puts one gold cell on a row per tap. Undo returns the most recently moved cell. **Enter a number** sets the total for each working row. Either an equal arrangement or a setting of 4 is enough. The two drafts are kept separately. |
| How much extra does each section need? | Compare A before and with the backup. The three original cells line up. Choosing 4 on the dial counts the entire new row. Setting 1 and pressing **Start backup** powers the shield. Each of the three working rows has four cells. |

The [earlier desk](../../archive/2026-12-20-grid/evidence/station/1024-previous.jpg) required both placements and typing. The [new desk](../../archive/2026-12-20-grid/evidence/station/1024-resumed.jpg) uses the same choice of methods as [Shuttle 3](../repair/TWO_WAYS.md). The mathematical decisions differ. Shuttle 3 needs 35 additional units. Energy Grid keeps all 12 and changes the number of working sections. As with [Tally's pilots’ notes](../../archive/2026-12-20-first-day/before/tally-back.jpg), the child finds the work through the room. The shield colour, the ship and the light panel give a reason to check the plan.

## Checks and limits

- [Phone walk](../../archive/2026-12-20-grid/evidence/phone.log) and [tablet upgrade](../../archive/2026-12-20-grid/evidence/station.log). The old guest left cells on A and C and a 1 on the keypad. Both survived the change of build. The tablet route used the number to finish. The phone route used movement. Both tested 4 before 1 on the dial, left the room and returned to the saved result. Cards, parts, the other shield jobs and the cadet's identity stayed independent.
- The [first tap layout](../../archive/2026-12-20-grid/evidence/first/390-even.jpg) kept telling the child to move a cell after D was empty. The revised prompt asks them to check their plan and removes the plus signs. The old layout also overflowed by four pixels on a 390 × 844 screen. An early switch between methods turned a rejected 1 followed by 4 into 14. A new digit now replaces a rejected attempt even after a switch.
- [Six touch layouts](../../archive/2026-12-20-grid/evidence/sizes.log), [model and movement tests](../../archive/2026-12-20-grid/evidence/node.log), [Asteroid Field regression](../../archive/2026-12-20-grid/evidence/waves.log). All 27 sequences of three placements preserve 12. Only the six orders with one cell per row pass. The short 320-pixel layout hides the decorative ship during keypad entry to keep all cells and controls visible.
- These are offline Chromium checks. A correct dial tap alone cannot establish whether a pupil understood the difference. Finger accuracy, the read-aloud voice, and recognition of D and the dial still need observation on an iPad. This guest gives no part or graduation credit.

## Reproduce

From `checks/kis01`, use Python, Playwright, Chromium and Node. The three [self-contained exports](../../archive/2026-12-20-grid/files.tsv) can be downloaded from GitHub. For fresh station exports see [the pinned client instructions](../../connected/README.md#rebuild-the-local-walk).

```sh
d=archive/2026-12-20-grid
out=$(mktemp -d)
python3 -B shield/grid/pack.py "$out/Backup-Dial.html"
cmp "$out/Backup-Dial.html" "$d/Backup-Dial.html"
node shield/grid/model.test.js
node shield/repair/model.test.js
node connected/mat-model.test.js
node ../../mechanics/world.test.js
python3 -B shield/grid/check.py "$out/Backup-Dial.html" "$out/sizes"
python3 -B connected/check.py "$d/KIS-First-Day-Grid.html" share --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Energy-Grid.html" share --previous archive/2026-12-20-sharing/KIS-Shield-Sharing.html --out "$out/station"
python3 -B connected/check.py "$d/KIS-Energy-Grid.html" waves --out "$out/waves"
python3 -B archive/verify.py "$d/files.tsv"
```

[Released KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/). The public releases remain unchanged.
