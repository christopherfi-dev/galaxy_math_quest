# Two ways to share the repair energy

20 December 2026 · [Build 1e6a1a3](https://github.com/christopherfi-dev/galaxy_math_quest/commit/1e6a1a3aff81b9a12de1df0ab003f95554d0acbf) · [Standalone exercise](../../archive/2026-12-20-sharing/Shuttle-3-Sharing.html) · [Station](../../archive/2026-12-20-sharing/KIS-Shield-Sharing.html) · [First day](../../archive/2026-12-20-sharing/KIS-First-Day-Sharing.html)

**Arrival Dock → orange ship → Look at the pad → Repair shield.** A returning player may see **Continue repair** or **Check shield**. To review just the sharing step, open the standalone exercise with `#share` at the end of its address. It has a separate guest save. The station always keeps the earlier diagnosis, redistribution and repair request.

## What changed

Marc could see the buttons more easily than the next instruction. He also wanted a child to choose a way to share the new energy. The [earlier repair](README.md) had only a keypad at this point. Leaving to use the optional [practice mat](../../arrival/FIVE_LIGHTS.md) meant leaving the story and the ship. Keep both methods on the shuttle, at the moment the player has worked out that 35 units are missing.

[<img src="../../archive/2026-12-20-shuttle/evidence/phone/390-share.jpg" width="185" alt="Before, small yellow words and only a keypad">](../../archive/2026-12-20-shuttle/evidence/phone/390-share.jpg)
[<img src="../../archive/2026-12-20-sharing/evidence/sizes/390-choice.jpg" width="185" alt="A pale instruction strip and two choices, Tap to share or Enter a number">](../../archive/2026-12-20-sharing/evidence/sizes/390-choice.jpg)
[<img src="../../archive/2026-12-20-sharing/evidence/sizes/390-three.jpg" width="185" alt="Three repair units on the ring. The original twelves remain white. The new units are gold and 32 are left">](../../archive/2026-12-20-sharing/evidence/sizes/390-three.jpg)
[<img src="../../archive/2026-12-20-sharing/evidence/sizes/390-share.jpg" width="185" alt="The child can enter an amount for each section or switch to tapping">](../../archive/2026-12-20-sharing/evidence/sizes/390-share.jpg)

**Tap to share.** Each tap on a section adds one gold dot and increases the gold number beside its original 12. The supply counts down. A child can deal in rounds, count out one group at a time or make a different plan. Choose **Take 1 back** and tap a section to recover a unit. The game accepts an uneven draft, including all 35 in one place. There are no seven-slot outlines or stops that solve the sharing by filling up each section.

**Enter a number.** A child who knows the share can enter 7 immediately. They can also tap a few times, recognise the pattern, then enter the number for each section. Switching views keeps both drafts. Only the visible plan is sent. If a child has entered 19, the prompt points back to the 12 already there.

**Send energy.** A complete tap plan is sufficient. The child need not type a second answer. The original 60 stays on the ship until the delivery. Five equal groups use all 35. The 12 on each section becomes 19. The player can test the shield and return to Jo. The older practice mat, physical alternative, ship identity, other jobs and graduation rules stay unchanged.

## What to watch

Give the tablet to a learner without explaining the buttons. Watch their first move after requesting the 35 units. Can they tell what the new gold quantity means? Do they notice where the next instruction is? If they stop after sharing [8, 6, 7, 7, 7](../../archive/2026-12-20-sharing/evidence/sizes/390-uneven.jpg), ask **“How could you make these match?”** Wait to see whether they move one unit. After a [successful repair plan](../../archive/2026-12-20-sharing/evidence/sizes/390-matched.jpg), ask them to point to what was there before and what they added. Both approaches count. Do not require the keypad as proof of learning.

The [first landscape layout](../../archive/2026-12-20-sharing/evidence/first/844-tapping.jpg) showed both the 60 on the ship and the 35 being shared. It needed nine extra pixels of height. The [revised view](../../archive/2026-12-20-sharing/evidence/sizes/844-three.jpg) keeps the supply in view during tapping. Compare the [first dots](../../archive/2026-12-20-sharing/evidence/first/390-three.jpg) against the centred dots above. The next instruction is dark on a pale strip, above the ring on narrow screens. The main button is teal.

## Repeat the checks

[Touch layouts](../../archive/2026-12-20-sharing/evidence/sizes.log) · [Phone guest](../../archive/2026-12-20-sharing/evidence/phone.log) · [Tablet upgrade](../../archive/2026-12-20-sharing/evidence/station.log) · [Model and shared movement](../../archive/2026-12-20-sharing/evidence/node.log) · [Archived file hashes](../../archive/2026-12-20-sharing/files.tsv)

The phone walk placed three dots, left the pad, came back and finished all 35 taps. The tablet walk started with an [old typed digit](../../archive/2026-12-20-sharing/evidence/station/1024-previous-entry.jpg), then [kept it through the upgrade](../../archive/2026-12-20-sharing/evidence/station/1024-kept-entry.jpg). After trying 19, the player placed three dots and [switched to 7](../../archive/2026-12-20-sharing/evidence/station/1024-number.jpg). All five sections reached 19. The first attempt to open the archived guest exceeded the automation wait even though the [picture showed the repair had opened](../../archive/2026-12-20-sharing/evidence/first/previous/after-tap.jpg). Only the automated wait was increased.

Use Node, Python, Playwright and Chromium in `checks/kis01`. For a new station export, use the [pinned build instructions](../../connected/README.md#rebuild-the-local-walk). To check the archived copies directly, run the following commands.

```sh
d=archive/2026-12-20-sharing
out=$(mktemp -d)
python3 -B shield/repair/pack.py "$out/Shuttle-3-Sharing.html"
cmp "$out/Shuttle-3-Sharing.html" "$d/Shuttle-3-Sharing.html"
node shield/repair/model.test.js
node connected/mat-model.test.js
node ../../mechanics/world.test.js
python3 -B shield/repair/check.py "$out/Shuttle-3-Sharing.html" "$out/sizes"
python3 -B connected/check.py "$d/KIS-First-Day-Sharing.html" shuttle --width 390 --out "$out/phone"
python3 -B connected/check.py "$d/KIS-Shield-Sharing.html" shuttle --previous archive/2026-12-20-shuttle/KIS-Shield-Repair.html --out "$out/station"
python3 -B archive/verify.py "$d/files.tsv"
```

All touch checks are simulated in Chromium. The six portable layouts include tablet portrait and landscape, small phones and a landscape phone. Pupil understanding, real finger accuracy, speech and Safari on a physical iPad still need observation. The [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) and [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) public demos are unchanged.
