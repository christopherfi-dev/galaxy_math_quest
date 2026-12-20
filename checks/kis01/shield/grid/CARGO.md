# Can the cadet run a second backup?

20 December 2026 · [Two ships](../../archive/2026-12-20-cargo-grid/Energy-Grid-Two-Ships.html) · [Station](../../archive/2026-12-20-cargo-grid/KIS-Cargo-Grid.html) · [First day](../../archive/2026-12-20-cargo-grid/KIS-First-Day-Cargo-Grid.html) · [Build 7ec1ccc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/7ec1cccec0f33e5d4cf1b0a0c206a96a55dd0b4c)

Marc liked the [first repair](README.md) and asked for one more attempt with harder numbers and more independence. The second ship is part of the same Energy Grid activity. A new ship keeps the situation familiar while changing all three answers.

From Arrival Dock, go left into Shield Bay and inspect the lit rows to the right of the back door. The first success screen offers **Next ship**. A player returning after that success can take the cargo job directly or look back at the first result. If you are reviewing the standalone exercise, append `#cargo` to its address to start on the second ship in a separate save. The station never uses this shortcut.

## First look with a learner

Let the child start the second ship. Give them time to make a plan without pointing to a method or the dial. Watch what they do when each working row has received one cell and there are still cells left in D. After they choose a setting, ask **“Can you show me what that number changes?”** If they want help, the same Help button brings back the gold comparison. Observe whether they could set the dial before that prompt. A child can explain by pointing.

[<img src="../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo.jpg" width="182" alt="The second ship has a cargo container. Each of four rows has six cells">](../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo.jpg)
[<img src="../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-even.jpg" width="182" alt="The gold cells have moved from D. Each working row has eight">](../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-even.jpg)
[<img src="../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-dial.jpg" width="182" alt="Compare two aligned blue rows before setting the dial">](../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-dial.jpg)
[<img src="../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-help.jpg" width="182" alt="Help picks out the additional cells in gold">](../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-help.jpg)

| What changes | Practice ship | Cargo ship |
|---|---|---|
| Original grid | 4 rows of 3, total 12 | 4 rows of 6, total 24 |
| D switches off | Move 3 cells or enter 4 per working row | Move 6 cells or enter 8 per working row |
| Extra per working row | 1 | 2 |
| Before and backup | The new cell is gold | All cells start blue in the comparison. Help highlights the two extra cells. |

The new values are a design choice for this trial. The four rows and three working sections stay familiar. A child can distribute by counting, use a known multiplication fact, or notice that the quantities doubled. Neither route requires a second answer for the same plan. The dial asks about the change. No timer, ship part, launch condition, new station activity or assessment credit was added.

## What the checks caught

- A rule that accepted one placement in every row was sufficient for three loose cells. With six, placing three, two and one also touches every row. The check now compares each working row with its correct share. All 729 complete sequences conserve the 24 cells. Only the 90 sequences placing two per row pass.
- In the [first uneven layout](../../archive/2026-12-20-cargo-grid/evidence/first/390-cargo-uneven.jpg), the long row had smaller cells. In the [revision](../../archive/2026-12-20-cargo-grid/evidence/sizes/390-cargo-uneven.jpg) all rows use the same scale. An [earlier instruction](../../archive/2026-12-20-cargo-grid/evidence/first/390-cargo-even.jpg) still said to move cells after D was empty. The revised line keeps the 24-cell target visible.
- [Rules and shared mechanics](../../archive/2026-12-20-cargo-grid/evidence/node.log) · [Six screen sizes](../../archive/2026-12-20-cargo-grid/evidence/sizes.log) · [Phone station walk](../../archive/2026-12-20-cargo-grid/evidence/phone.log) · [Previous guest upgrade](../../archive/2026-12-20-cargo-grid/evidence/station.log). The phone walk used the [first two-ship build](https://github.com/christopherfi-dev/galaxy_math_quest/commit/daf5272d8a102e39bcf777c4b57ca286ebccc055) before the one-line prompt correction. Use the portable screenshots above for the final text.
- The original single-ship guest remains in the [previous archive](../../archive/2026-12-20-grid/). It has no job index. Treat its saves as the first ship and preserve completed work. The Cargo ship keeps its own step, moves, typed answer and dial choice in the same station save. The independent review shortcut never overwrites that save.

These automated checks use Chromium touch emulation. They do not establish that a pupil can transfer the idea or that the voice, text and tap targets work well on a physical iPad.

## Repeat the review

Use the [pinned station packer](../../connected/README.md#rebuild-the-local-walk) to regenerate the two walks. To check the exports, run these commands in `checks/kis01` with Node, Python, Playwright and Chromium.

```sh
d=archive/2026-12-20-cargo-grid
out=$(mktemp -d)
python3 -B shield/grid/pack.py "$out/Two-Ships.html"
cmp "$out/Two-Ships.html" "$d/Energy-Grid-Two-Ships.html"
node shield/grid/model.test.js
node shield/repair/model.test.js
node connected/mat-model.test.js
node ../../mechanics/world.test.js
python3 -B shield/grid/check.py "$out/Two-Ships.html" "$out/sizes"
python3 -B connected/check.py "$d/KIS-First-Day-Cargo-Grid.html" share --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Cargo-Grid.html" share --previous archive/2026-12-20-grid/KIS-Energy-Grid.html --out "$out/station"
python3 -B archive/verify.py "$d/files.tsv"
```

Public references remain [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) and [Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/).
