# Which battery has the same value?

**Emergency Power · owner review b228cc8 · 20 December 2026**

[Practice](../../archive/2026-12-20-tray/Pips-Tray.html) · [Station walk](../../archive/2026-12-20-tray/KIS-Pips-Tray.html) · [Previous version and original task](README.md) · [Rebuild](../../connected/README.md#rebuild-the-local-walk) · [Public KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

Marc saw two problems in the first phone trial. The question asked which battery could give more ones. Both could. A hundred is worth a hundred ones. On the next screen, all ten new ones were visible directly above the question. Choosing 10 made sense if a player thought the task was to count the ones they had just made. Pip’s existing contribution was easy to miss.

The two pictures below reproduce the older build on a simulated phone. The second repeats Marc’s selection. These are recreated screens with no personal phone details.

[<img width="228" alt="Earlier question asking which battery could give more ones" src="../../archive/2026-12-20-tray/before/previous-choice.jpg">](../../archive/2026-12-20-tray/before/previous-choice.jpg)
[<img width="228" alt="Earlier screen with 10 selected and all ten batteries gold" src="../../archive/2026-12-20-tray/before/previous-ten.jpg">](../../archive/2026-12-20-tray/before/previous-ten.jpg)

## The new sequence

1. **Match the value.** The picture shows two rows of five ones. “Which battery is worth exactly 10 ones?” Choosing 100 brings up “100 is worth 100 ones. We need exactly 10 ones.” The pump asks about exactly 10 tens.
2. **Count Pip’s tray.** The tray holds a hundred, a ten and two ones. The child enters the value. Counting four objects gets a prompt to check the value of each. Keep this separate from deciding what to add.
3. **Find the missing part.** Keep the child's verified 112 beside the 115 needed. The space below starts empty. It shows only the batteries the child chooses to add. A choice of 10 now gets a prompt to count from 112 to 115 by ones. Three ones complete the tray.
4. **Try it with tens.** The physical remainder still supplies the pump. Pip's tray is worth 14. Five more tens reach 64. The air moves and 53 units remain in the rack. The game never displays a running total or fills in a missing answer.

[<img width="207" alt="Match the exact value of ten ones" src="../../archive/2026-12-20-tray/evidence/practice/614-choose.jpg">](../../archive/2026-12-20-tray/evidence/practice/614-choose.jpg)
[<img width="207" alt="Read the value already in Pip’s tray" src="../../archive/2026-12-20-tray/evidence/practice/614-tray.jpg">](../../archive/2026-12-20-tray/evidence/practice/614-tray.jpg)
[<img width="207" alt="112 units and the goal of 115 beside a choice of three ones" src="../../archive/2026-12-20-tray/evidence/practice/614-pick.jpg">](../../archive/2026-12-20-tray/evidence/practice/614-pick.jpg)

## What to check next

Append `?try=tray` to the served standalone URL for a separate teacher preview with the 232-unit opening reading already completed. The normal exercise and the station keep their own saves. Find the fan with the red ribbon in Power Bay.

Watch a child go from the tray to the empty selection without talking them through it. Ask what the 112 means and where the new batteries will go. Can they show why 100 ones would be too many for the first request? Accept pointing, real blocks or a reply in the child’s first language. Watch for a child matching the printed 10 without considering its value. The second round deliberately asks about ten tens. The extra tray reading is a proposal. Check how long both rounds feel.

[Restoring Marc’s 10 selection](../../archive/2026-12-20-tray/evidence/restored-ten.jpg) · [Old saves](../../archive/2026-12-20-tray/evidence/upgrade.log) · [All six supplies](../../archive/2026-12-20-tray/evidence/model.log) · [Four touch layouts](../../archive/2026-12-20-tray/evidence/practice/check.log) · [Station walk](../../archive/2026-12-20-tray/evidence/station/test.log)

A draft from the previous build waits behind the new tray question. Once the child counts the tray, the old choice and feedback return. Previously powered systems stay on. Earlier completions are retained without inventing a tray response. The review shortcut has no effect on station progress. These checks use Chromium with simulated touch. Independent pupil, physical device and owner review remain open.
