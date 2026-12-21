# Engine Bay and Weapons Bay

Maths self-review of the painted guest from f15b00c, 21 December. KIS-01 and KIS-03 remain open. [Earlier wording](../2026-12-21-text-review/weapons.tsv) includes a retired static lock. The new moving Launch Bay safety check, no-shot group, stars and optional test shot stay separate.

## What the child sees

- The racks used to promise “Both cannons can fire together.” Now each counter stands for one shot. “Each pair has one shot for each cannon.” An unpowered model points to the target wall and still offers one cannon. If the child powered it first, the racks recognise that. Starting another round keeps the previous charge. Nia and Pip in the shared crew file also now describe these independent jobs.
- On the wall, odd and even hits both earn points. The **total** must be even and within range, then both cannons need equal whole shares. The child can still request the share after finding the total. A worked share is identified separately from a child's answer. Either powers the model. Neither earns a part. The wall distinguishes waiting once from running out of time again, a paused round from a completed round, and timed from untimed play. Only a hit makes stopping possible.
- Plug marks are optional reminders. Failed tests explain empty outlines even with hidden marks. Spare counts are visible and spoken. “One Engine task” now says how Engine Plugs contributes to the three tasks without implying it must come first.
- Pip’s extra test asks what would happen if it got hotter. The display says the pipes are still cool and uses a copy of the scan. Help names the two bar tops and asks children to count the steps at the current scale. The regular repair, reward and optional work remain distinct. No save format, scoring or award rules changed.

## Checks and limits

The focused [panel check](weapons.py) uses a packed guest’s wall, real modules and substitute room drawing, dialogue and storage. It exercises both orders, a shown and a submitted share, invalid inputs, firing before and after power, starting over and reopening the racks. Run it with Python Playwright, Chromium and the packed HTML path. Early phone checks caught vertical overflow for the extra scan and wall choices and review. The example board now steps aside for alternative modes on phones. The read-only last hit sits beside its board.

All 18 Node tests passed across engine/heat, connected/plugs-model, connected/racks-model and weapons/targets/rules. The heat component passed its three Chromium touch sizes including a retry, help, reload and the optional comparison. The separate wall check passed three sizes and a real-clock timeout on the initial wording candidate. The 1024 × 768 walking checks for plugs, heat, racks and target-other all passed on the initial candidate with updated selectors in a temporary copy. Both orders passed in the revised panel check at 390 × 844, 768 × 1024 and 1024 × 768. See the [check log](weapons.log). These are synthetic checks. They cannot establish independent reasoning, speech or iPad usability. Ask a pupil what the ammo changed, what still powers the model and whether starting Pip’s extra trial puts the repair at risk.

Selector changes include **Continue optional test** for the heat return only, **See my round** for the wall return, **No waits left** for the last wait, **Show me the share** and **Start over**. Active number targets still use “Hit” and the value. Example and review labels describe inactive values. The local wall check now expects the new wait label. Shared checks belong to the Conductor.
