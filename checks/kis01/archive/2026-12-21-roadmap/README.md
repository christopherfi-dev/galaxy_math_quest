# KIS readiness evidence · 21 December 2026

[Current roadmap](../../ROADMAP.md) · [Source reviewed at 0aaa853](https://github.com/christopherfi-dev/galaxy_math_quest/tree/0aaa8534ec6576fe20871bc76c89c6457b8404ba/checks/kis01) · [Exact guest files](../2026-12-21-card-draw/files.tsv) · [Release reference](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html)

This review changed tests and records. It left the playables and real saves untouched. The [inventory and older save probe](probe.cjs) reads the two archived walking guests. Their only differences are the two storage key prefixes. Both begin from the same opening with empty storage. The 15 named jobs each have one location. Being present in a room says nothing about the progress or card the job saves. [Output](probe.log).

## Independent source review

Audit checked the actual guest against the earlier release. In KIS 07 [a job](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L2376-L2397) saves a log and calls [stationCard](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L9857-L9861). Previously earned starter cards are recognised by task or older reason. Preserve those identifiers if a job changes rooms. A child's card book is distinct from the ship part. A chart scanned at the [guest desk](../../discoveries/story.js#L138-L139) marks the map. It does not open a class battle or launch the ship.

The [new Shield](../../connected/shield-award.js) stores its reservation in `kisShield.choice`. The [release](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html#L4532-L4549) uses `kisDraws.Shield`. We reproduced the auditor’s counterexample using disposable data. Give the guest a completed old Shield record with a reserved Nova but no installation. If passed through unchanged, it reads no choice and would permit a new one. There is no direct import today. This is a migration risk. No real Nova was lost. A future migration must resume the original result, keep the original number of rolls, avoid duplicate cards and honour earlier confirmations.

## Scripted checks

The [Standard route](standard.log) earned the three marks with known answers, skipped the chance lesson, took Standard and chose Later. Reload returned to the same reservation through Rae. Adding it once produced [the field](standard/1024-protected-ship.jpg) and [1 of 5 in My ship](standard/1024-my-ship.jpg). The deck did not change when choosing or adding a part.

The [second route](early.log) checked the point of credit and counted deck cards and log rows before any equipment choice. The shield was already full after Send energy. Leaving before Test shield and reloading preserved [one mark](early/1024-shield-1-of-3.jpg). The fourth wave and first successful grid made three. The second grid remained optional. The route included the probability challenge, draw, Later and installation. Both runs were offline Chromium touch simulations at 1024 × 768 with fresh storage.

Run from `checks/kis01` at the revision containing this review. Use Python Playwright, Chromium and Node.

```sh
out=$(mktemp -d)
game=archive/2026-12-21-card-draw/KIS-First-Day-Shield.html
node archive/2026-12-21-roadmap/probe.cjs
python3 -B connected/check.py "$game" qualify --standard --width 1024 --out "$out/standard"
python3 -B connected/check.py "$game" qualify --leave-before-test --width 1024 --out "$out/early"
python3 -B day-review/first-look/play.py "$game" "$out/visitor" 1024 768
```

The last command is interactive. It accepts screenshot coordinates. Give a fresh player only the opening and the ordinary controls. Do not send the archive or this review.

## First visit

A fresh AI visitor saw only the ordinary opening. No source, destinations, job names, hints from the team or answers were supplied. [54 screenshots](visit) · [Full first-person record](visit/observations.md) · [Tap sequence and game hash](visit/taps.tsv) · [Offline driver](../../day-review/first-look/play.py). The visitor used the reading button but could not verify the sound. The visitor stopped at the dock after collecting a card.

| Moment | Player action | Conductor reading |
|---|---|---|
| [Quick Otter](visit/012.jpg) | Chose another set of names. Looked for the name on the ship. Tapped before closing the acknowledgement. | The story says the pilot paints a name on the hull. Look for a readable consequence at the dock. Keep the choice to name it later. |
| [Repair](visit/020.jpg) and [test](visit/035.jpg) | Followed the red crack and changing amounts, found the missing 35, switched from tapping to entering 7, tested against rocks. | Two ways of sharing served this player. They could distinguish the ship they helped. One successful route does not show how other children reason. |
| [Shield Generator](visit/036.jpg) and [five lights](visit/038.jpg) | Read 1 of 3 as two jobs left. Wondered whether three would mean permission to fly. Looked under the wing. | The counter already names Shield Generator. The relationship between these three activities and building the whole ship remains easy to miss. Jo explains it [when asked](../../connected/arrival.js#L18-L21). A child can explore without having asked. |
| [Wrench](visit/040.jpg), [Bag](visit/047.jpg) and [vent](visit/049.jpg) | Expected a direct tap to use the tool. Paused, then tried Use in the Bag. | Preserve that discovery and the physical route. The player recovered independently. |
| [Meteor Net](visit/052.jpg) | Expected the chip alone. Saw why the card was earned, recognised defence, wondered about HP. Wanted to read the note and then talk to Jo. | This existing reward gives a useful model for identifying a maths job on a new card. Keep its optional vent origin separate. A rare card on this trip does not establish a fixed reward. |

**Comparison to Tally.** [Tally Entry Hall](../../mechanics/tally-arrival.jpg) and [Quick Otter’s dock](visit/037.jpg) keep the same bottom controls. Tally’s visible mission gives a particular question to pursue. The guest still says to explore and learn how the ship works even after the first repair. Compare [the earlier goal behaviour](../../TALLY_PARITY.md) with [today’s generic prompts](../../connected/layout.js#L137-L139). Test a specific, optional question at the pad before adding more labels.

The player never left the dock in this session. That is evidence of a worthwhile detour. It cannot tell us whether they would find the other jobs or Rae on a later visit. The [practice visitor](../2026-12-21-card-draw/evidence/visitor/observations.md) began with the instructor and was asked to improve their odds. The two visits answer different questions. A physical iPad and a pupil are still needed to judge reading and discovery in class.
