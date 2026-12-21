# A cadet’s day at KIS

**[Current station roadmap](../ROADMAP.md) · 21 December 2026.** [First visit, both choices and save audit](../archive/2026-12-21-roadmap/README.md). Fifteen activities are playable. Shield alone can be earned and added. Next, connect a real repair to the starter deck, activity record and ship progress, then test a return. The review left gameplay and public releases unchanged.

**Earlier review · [From cadet to pilot](SHIP.md).** Marc wants the cadet to learn and to build a personal ship with five chosen parts. Two fresh AI players on First Day Bag could see the repair work but could not tell how it helped their own ships. That finding led to the current Shield trial. Graduation and choosing to leave are distinct. No change to gameplay or publication in this review. Previous steps follow.

20 December 2026 · Conductor review for KIS-01–03 · Team copy with spoilers

[First Day](../archive/2026-12-20-bag/KIS-First-Day-Bag.html) · [Station](../archive/2026-12-20-bag/KIS-Bag.html) · [Compare the rooms](index.html) · [Try the headset](headset/index.html) · [Resume the project](../CONDUCTOR.md)

Use a browser to play the archived files. The owner previews use /arrival/, /station/, /day-review/ and /day-review/headset/ respectively. First Day and Station have separate saves. The map is for designers. The headset is an independent experiment. Only the first two links are connected walks. Nothing here changes the published demos.

## What the new player did

A separate AI player received the opening and controls, without source, route or answer key. [Screens and taps](../archive/2026-12-20-day/evidence/reader/) record one unbriefed journey through the **earlier Cargo First Day** at 8f86946. These are observations of that route, with no inference about a class.

- After choosing a cadet and trying the planet in the opening, the player understood why Earth needed another home. They named the orange ship Shining Comet. A nearby person labelled “Cadet” made it hard to tell which character was theirs.
- They checked under the wing first, found a wrench, followed the moon symbols, used the separate locker clue, counted six boxes and found the magnet. [At the Bag](../archive/2026-12-20-day/evidence/reader/027.jpg) they had to press Use twice. Opening the vent led to a star chip and Pebble Popper.
- They returned to repair Shuttle 3. The green lights made the repair feel worthwhile. Navigation, the unused magnet and Geometrica gave them reasons to come back. **They could not say what earns their wings.** The pictures could not establish whether Read to me was audible.

**Decision.** Keep the pleasure of finding something before knowing what it does. Give the two stand-in trainees provisional names, Cadet Sam and Cadet Lou. Give simple tools one Use followed by a target or Cancel. Keep a separate choice where it changes the tool, as with joining string and magnet. Recheck both changes with a fresh player. The first observer already knows the answers.

## What broke when stories met

[Quest and Conversation](../connected/conversations_test.py) reproduced missing topics on the Cargo guest. The [old log](../archive/2026-12-20-day/evidence/conversation/old.log) says PASS because it expected the loss. The photo, reply and lessons now coexist. Jo can keep the card or offer it back. Both outcomes preserve questions. No reward is added. The [390-wide rerun](../archive/2026-12-20-day/evidence/conversation/final.log) used the intermediate **Connections** build, with synthetic progress. Its earlier incomplete attempt is in trial.log. The early Jo-only draft is archived separately.

[Independent informed audit](../archive/2026-12-20-day/evidence/audit/Audit.md) checked Connections at 320 × 568. The reviewer saw the setup and later consulted source. Both orders retained the relevant questions. The late taps reply survived reload. This reviewer also tapped [Leave it here](../archive/2026-12-20-day/evidence/audit/Bea-extra.png) at Bea’s invitation. The generic pickup rule heard “Take a photo” and supplied a third, meaningless action.

The cadet now discovers why Bea is missing. Bea asks where the cadet would be if they took the photograph. **Set the timer** includes them both. **Maybe later** leaves the invitation open. Preserve the original photo, the choice to leave the copy, the four mugs and the separate fifth mug. The timer text changed once in each final export. The generic pickup behaviour still serves real objects. Test future invitations that begin with “Take”.

## Where should lessons live?

[World](WORLD.md) compared the current nine public rooms to a Fitting Room and Stores west of Shield and Weapons. [Maths](MATHS.md) considered what the child actually has to notice or predict. [Systems](SYSTEMS.md) checked credit, doors, older saves and rewards. These are different questions.

| Tour from Arrival Dock through all current job rooms to Launch Bay | Dining Hall available | Avoid Dining Hall |
|---|---:|---:|
| Current nine | 11 crossings | 12 crossings |
| Eleven, with racks moved to Stores | 13 crossings | 14 crossings |

The [map check](evidence/map.log) independently searches ordinary doors, requiring Navigation before Power. It counts crossings for a shortest tour of the job rooms. It ignores hidden routes, time spent in rooms and voluntary returns. It cannot decide how fun walking feels.

**Conductor recommendation.** Keep nine as the comparison. First try the headset on an existing bench. Put it near a worker who needs to hear a signal. Check whether a cadet comes back to test it without a reminder. Compare that with a temporary Fitting Room and a clear walkway past the robot before commissioning two paintings. Keep the Shield to Weapons door. Compare the practice stand beside the racks with its current home at Launch. Only move a job after testing the people and clues it displaces. Leave room to visit the Dining Hall just to talk.

The [headset](headset/README.md) uses equal steps. Predict two rising charges. The last reading becomes the starting point for two falling readings. A short signal and a visible pattern confirm the result. Try a different pack without Help and ask the child to point to what stayed the same. Compare with the proposed radio clock, balloon heights and zero in circuit wiring. The six packs are examples of one skill. Fifteen jobs remain in the guest. There is no agreed ceiling or new flight requirement.

**Stop before changing credit.** In a synthetic KIS 07 save, adding a fourth Shield job made five fitted parts count as four. Removing a job could break deck access. Moving a job could leave its card naming the old room. See the [probe and outcomes](systems-results.txt). Isolate optional practice from graduation until stable skill credit and old saves have a tested rule.

## What a new team can repeat

Use the build at [6381430](https://github.com/christopherfi-dev/galaxy_math_quest/commit/638143014ec3821a11ea4eefbe1e85f495f7dd23) with the evidence additions at the head of this branch. From checks/kis01, with Python Playwright, Chromium and Node installed, write screenshots to a scratch directory.

```sh
python3 -B archive/verify.py
python3 -B day-review/verify_map.py /tmp/kis-map
python3 -B day-review/headset/check.py /tmp/kis-headset
node day-review/systems-probe.cjs
old=archive/2026-12-20-day
new=archive/2026-12-20-bag
python3 -B connected/check.py "$old/KIS-First-Day-Connections.html" day --out /tmp/kis-day
python3 -B connected/check.py "$old/KIS-Connections.html" photos --width 768 --out /tmp/kis-photos
node "$new/evidence/timer-replay.js" "$old/KIS-Connections.html" --previous
node "$new/evidence/timer-replay.js" "$new/KIS-Bag.html"
node "$new/evidence/timer-replay.js" "$new/KIS-First-Day-Bag.html"
```

The [mechanics suite](../archive/2026-12-20-day/evidence/mechanics.log) and [day walk](../archive/2026-12-20-day/evidence/day.log) cover technical regressions. [Use and cancel](../archive/2026-12-20-bag/evidence/use/README.md) covers the pre-timer Station. The two final menu logs in [Bag evidence](../archive/2026-12-20-bag/evidence/) each cover 12 combinations of the reply, handover and picture state. Their save check serialises state. The independent browser reload above was on Connections. A [final Station walk](../archive/2026-12-20-bag/evidence/final/README.md) connected the wrench, card, Dining Hall door, deferral and timer successfully. Review the speaker overlap and the cut to the old chairs before final art.

**Next ownership.** Conversation and Systems should agree what Jo can truthfully tell a pilot about earning wings. Let a fresh player show what a repair changed and what they would try next. Keep graduation, rewards, part selection, installation and the decision to leave distinct. This guest does not implement full graduation. Keep the physical iPad, actual audio, pupil observation, signed-in classroom, multiplayer, Tally comparison on final art, original wall and floating crates open. No public release or Gemini order.
