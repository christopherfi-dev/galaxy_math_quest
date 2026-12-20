# What happens to a returning pilot if a job changes?

**Systems · 20 December 2026 · KIS-01–03 open.** Keep the room, the evidence earned and the decision to fly separate. A new practice panel can be tried on its own. Adding a row to the old task list would change existing pilots’ eligibility. Marc has not chosen a new rule for credit, rewards or departure.

## Two different clients

**[KIS 07](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L1182-L1198).** The supplied HTML and Git object matched blob `3e02d0579738851a03fb54b1d52c1561b3bbfcb8`. Each task has an ID, system, title, physical option, object and hint. The object gives its room. `build` and `taskDone` recompute parts from **every** listed job for each system (1385, 2300–09). The message and part prompt use **exactly three**. Fitted means both earned and installed in `S.pv` (2394–97). The console tests for missing parts before departure (2644–47).

**[Connected guest](../connected/pack.py) at 8f86946, reviewed at b6429a8.** All 15 [job IDs and systems](../discoveries/rooms.js#L5-L44) match. Calibration moved to Arrival, Star Map to Survey and Weapons Coding to Launch. The [ship panel](../connected/opening.js#L123-L136) edits identity. The [desk](https://github.com/christopherfi-dev/galaxy_math_quest/blob/b6429a8de126015ad99c0ff67075023bba52ca99/checks/kis01/discoveries/story.js#L221) offers a chart slot. Practice saves include [cargo](../connected/cargo.js), [shield work](../connected/shield.js) and [radio crew](../connected/allocation.js). The [lift and map](../connected/connect.js#L139-L149) check `s.loaded`. First Day and Station have separate story and host saves. These paths do not certify KIS 07 credit, parts, graduation or a classroom migration.

## Counterexamples in the old logic

Run `node checks/kis01/day-review/systems-probe.cjs` in a clone with both Git revisions. The [probe](systems-probe.cjs) executes pinned functions in memory, using synthetic states and editing only their test copies. It records card arguments and disables timed presentation, storage and sound. These are conditional failures under the changes below. Neither playable was modified by this probe.

| Change tested | Observed result |
|---|---|
| Move the mat to Arrival, keep `calib` | Goal follows the mat. Shield credit and duplicate-card guard hold. The card still says “in the Shield Bay” because its reason uses the system’s bay. |
| Add one Shield job | Job three says “You earned the Shield!” and “0 of 5 parts earned.” Choosing is blocked by the earned check. Job four earns it with “4 of 3” and no fresh prompt. |
| Recompute a five-fitted save with that extra row | Four count as fitted. The Shield selection survives. In a separate deferred case, the saved draw survives but falls off the list to fit. Personal deck eligibility stays true at 15. Job 16 passes zero remaining slots including itself to the card engine. |
| Remove Calibration instead | The old complete save still has five fitted parts. Only 14 jobs count, so the personal deck check fails. |
| Change only the Cargo ID and complete the replacement | Focusing the Power board from Navigation normally directs the pilot to Cargo and then south. With the changed ID Power stays shut and the goal falls back to Launch despite five missing parts. The console still blocks departure. |

## Smallest checks for a candidate

1. **Move or combine.** Keep distinct starts and records for the proposed lock and racks comparison. Check both orders via touch, typing, map, My ship, spoken directions and card history. Preserve the open route to Launch. If testing the [weather recording](MATHS.md), keep the boot message and verify it cannot set `radioCrew.reply`, report Earth to Jo or award credit.
2. **Replace or retire.** Have Maths and Quest identify equivalent evidence and refer unresolved substitutions to Marc. Compare old completed, teacher-confirmed and [partial saves](../flight-checks/REVIEW.md) with help, misses, accepted rounds and drafts after Leave and reload. Cover all four physical alternatives (`calib`, `starmap`, `target`, `alloc`). Keep the former bins distinct from the radio reply. Check Cargo’s load, map, actual door, selected Power goal and later Council cargo check (2400–41, 6502, 10538).
3. **Change credit.** Retest part eligibility against the agreed matrix, starter pack, personal deck and server checks separately. Verify one log and card per eligible completion across repeat, restart and reload (2376–92, 4348–59, 9857–61, 9940). Preserve card IDs and legacy reasons. Resume the same draw after Later without changing odds or rerolling (4527–4614). Repeat the [installation and launch checks](../flight-checks/REVIEW.md#between-jobs) including no secrets, explicit launch and the timed belt warning.

**Next owner.** Systems and independent Audit should replay a fitted and a deferred save against any proposed credit change in the editable candidate. The bundle, signed-in devices, pupil and physical iPad checks remain outstanding.
