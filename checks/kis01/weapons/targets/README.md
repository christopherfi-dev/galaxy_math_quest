# Can I afford to wait?

**Update** · [The connected guest at 00f40ed](STATION.md) adds the wall to Weapons Bay. The original proposal and first trial follow.

[Three-screen phone example](../../archive/2026-12-19-targets/Quick-Targets.pdf) · [Standalone HTML](../../archive/2026-12-19-targets/Quick-Targets.html) · [Tested source](https://github.com/christopherfi-dev/galaxy_math_quest/tree/a19bd61e99bb315d160e142b9ab6236e7a5adcbc/checks/kis01/weapons/targets) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**Conductor trial · 19 December 2026 · KIS-03.** Marc proposed four random digits in changing positions on the 3 × 3 wall and a short time to act. Shooting needs to feel quick. He questioned a guaranteed rescue at 39 and wanted very few opportunities to wait. The duration, refresh allowance and deal rules below are proposals for testing. The connected guest remains at seven activities. The public stations, physical activity, Tally mechanics, class saves and rewards are untouched.

## Three possible endings with the same four lights

The pilot has hit 4, 8, 8, 8 and 2. At 30 the choices are 2, 5, 8 and 9. Hitting 2 then stopping makes [32](../../archive/2026-12-19-targets/evidence/end-32.jpg). Hitting 8 makes [38](../../archive/2026-12-19-targets/evidence/end-38.jpg). The same wall also allows the player to take a risk.

| Choose 9 at 30 | No 1 at 39 | Spend the only refresh |
|---|---|---|
| ![Four possible hits](../../archive/2026-12-19-targets/evidence/at-30.jpg) | ![Every shot overshoots](../../archive/2026-12-19-targets/evidence/at-39.jpg) | ![A 1 appears this time](../../archive/2026-12-19-targets/evidence/last-refresh.jpg) |

In this [seeded touch example](../../archive/2026-12-19-targets/evidence/example.log) the player gets lucky. The 1 leads to 40, then 20 for each cannon. On other draws there may be no 1. Keep the outcome separate from the quality of the decision. Reaching 39 can be a deliberate gamble.

## Rules being tried

* **Four lights** show four distinct digits from 1 to 9. A hit takes that exact value. The used socket goes dark for the next throw. Reappearing digits move. The set of digits and the lit positions both change.
* **Six seconds** to hit or tap Stop & add. Each hit gives a new board with six seconds. The first timeout replaces the four lights once, keeping every hit. The second timeout ends this round even if several shots came between the waits. A hit never restores the refresh. The clock continues after a legal stopping score until the pilot chooses to stop. Passing 40 ends the round.
* **A fair first opportunity.** From 23 to 31, include at least one digit that could bring the score to 32, 34, 36, 38 or 40. No light indicates which. No earlier single-digit hit can reach 32. Starting at 32, remove that safeguard. Of the 126 possible sets of four digits, 70 lack a 1. The exact previous set is excluded from a redraw, so 70/126 describes the unrestricted pool. Scripting a 1 after a risky throw would remove the cost of the choice.
* **The player does the addition.** The hit list shows the terms. After stopping, take time to type the sum and predict each cannon's share. A pilot can ask to see the share. The final view highlights the last target hit among its alternatives. It cannot by itself prove the pilot predicted the total or share.
* **Practice** uses the same offers, with no clock and no refresh by waiting. Normal tab hiding and reload pause and save the same board, time and remaining refresh allowance locally. This is a guest study. Keep the published game's separate bouncy ball and physical throwing options available when deciding how to integrate it.

## Compare the decisions

Try both speeds with pupils on a real iPad. Record whether a pilot plans a hit, looks for the largest number, waits on purpose, or runs out of time while scanning. Ask what they could have done a throw earlier. A timed miss alone gives weak evidence about addition. Check that the timer and Stop button stay visible at classroom zoom. No pupil or independent agent has evaluated this trial.

[Rule tests](../../archive/2026-12-19-targets/evidence/rules.log) include the legal crossing sets, 5,000 layout changes and both possible outcomes at 39. [Offline Chromium](../../archive/2026-12-19-targets/evidence/test.log) tested 390 × 844, 768 × 1024 and 1024 × 768, including wrong entry, reload and a real timeout, hit and second timeout. The example fixes the random seed only. To repeat from this directory with Node, Python, Playwright, Chromium, ReportLab and Open Sans installed, run

```sh
set -e
out=$(mktemp -d)
node rules.test.js
python3 -B build.py "$out/Quick-Targets.html"
python3 -B check.py "$out"
python3 -B example.py "$out"
python3 -B review.py "$out"
```
