# Dining Hall playtest

**Follow-up** · [Corrected controls and a second independent run](RETEST.md). Use `trial.py --play` for the current study. This page preserves the earlier failed taps and control versions.

19 December 2026 · [Seven-page phone report](Playtest.pdf) · [Picture trial](../../discoveries/README.md) · [Shared mechanics](../../../../WORLD_MECHANICS.md)

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**Keep the camera story. Try the room again before commissioning its art.** A player who followed a clue about a mug found a photograph, noticed the photographer was missing and came back to include her. The player also tried to use a lock that could never respond. Both observations matter more than a successful route trace.

## What one fresh player did

A fresh AI reviewer received no previous thread, solution, code or project notes. They used a screenshot driver with taps, digit entry and reload and confirmed they inspected no source, DOM or project files. This was a procedural restriction in a shared workspace. It was not a filesystem sandbox. This is one AI playthrough, with no observations of children, reading speeds or physical iPads.

**First visit.** In the [original picture trial](https://github.com/christopherfi-dev/galaxy_math_quest/tree/01dfaca389490ddf56426423fdc11037c619f0dc/checks/kis01/discoveries) the reviewer went to Jo first. “I now want to find that mug.” They read the note, counted nine stacked crates and tried ten with the loose crate to see what would happen. They chose a fish mug, recognised the island in another room and traded mustard for string. They tried Use before discovering Join with. They balanced seven crates at 30 tons, reached Power and fished out two keys. A dark tunnel made them leave and come back after finding a light switch. They found a badge and the old photo behind the curtain. They stopped back at the dock after nine public rooms and two hidden ones.

**Return visit.** After the separate walking trial, they followed their own leads. Jo explained that Bea had held the camera. Comparing these pictures was their favourite payoff. They opened the drawer, found the Trophy Room, returned Jo’s moon card and got the offer to keep it. They tried the badge at Launch, then used the star chart. All 12 locations visited. No outstanding stars seen. The picture study has no clear ending. This does not establish completion of the 15 KIS jobs.

[<img src="old-photo.jpg" width="275" alt="Old crew photo">](old-photo.jpg) [<img src="new-photo.jpg" width="275" alt="New photo with Bea and the cadet">](new-photo.jpg)

| What the player tried | What to test next |
| --- | --- |
| Tapped 1, 3, 5, 7, 9 on the yellow lock. Only Look around worked. Power felt empty after Cargo. | Cargo is the playable maths task in this picture study. Avoid giving a direct instruction until the equipment can respond. Let working equipment show the effect of the maths. |
| Tapped a map room, asked to see a drawing, wondered where Sal was. | Distinguish a map from a travel menu. Show the drawing when offered. Make the speaker visible. |
| Read short replies comfortably but questioned Crew Mess, slot, sealed and aboard. | Use **Dining Hall** as a working name. Try Canteen if pupils use that word at school. Test what a pupil expects to find behind that door. |
| Found the star clue compelling but the overall purpose unclear. | Give Jo one short reason for the visit. Keep the mystery and optional paths undisclosed. |

## Walking with the Tally controls

The same reviewer used a second, independent build at 1024 × 768. It borrows Tally scenery and the three neighbouring rooms only support return journeys. The first tap on Bea had to wait for the room-name prompt. A sun mug and the open fridge survived all three trips and a reload. The player liked the floor ring, turns, scale changes and matching return entrances.

[<img src="dialogue.jpg" width="315" alt="Mission panel overlaps the lower edge of OK">](dialogue.jpg) [<img src="choices.jpg" width="315" alt="Mug choices far to the right of the smaller picture">](choices.jpg)

* The task panel covers the lower edge of OK. The picture shrinks when the replies appear at top right. Try the question and replies together with narration enabled. A shared control change requires checking Tally too.
* Actions closed before the reviewer could choose the noun for Look under. The pictured mugs worked. The menu still said parcel after unwrapping. Keep direct taps useful and update names when pictures change.
* The map helped them spot the south exit. At 1024 × 768 the tap at (510,567) stayed put. At (520,529) the player reached Arrival. Both are in the painted opening. The first maps to y ≈ 1058 and the second to y ≈ 982. Tally reserves y ≥ 1000 before checking any door. Enlarging the rectangle alone failed. The proposed stripe at (512,511) worked. A fresh player has yet to see this version.
* The first standing position obscured the edge of the fish mug. Moving the stop from (1110,511) to (1190,543) and facing left cleared the motif. The fish still needs a recognisable silhouette. The PDF shows both views.

[<img src="dining-hall.jpg" width="480" alt="Dining Hall trial with a yellow floor marking above the inactive band">](dining-hall.jpg)

## The jar and the Bag

[<img src="../../discoveries/mustard-390.png" width="270" alt="You see a jar of mustard. Do you want to take it? Yes, take it or No, leave it.">](../../discoveries/mustard-390.png)

The original walking trial closed the fridge when the reviewer touched the jar. TAKE also failed. The original picture trial offered a vague Take next to three foods. The revised picture trial and the walking study with `--mustard` ask about the jar by name. Tally’s own fridge is nearly empty. Its cupboard and spare box offer specific items, and its ordinary find uses Take … and Leave it here. The walking study uses the latter callbacks with Yes, take it and No, leave it. Only Yes transfers the jar. No, an interruption and returning later preserve the choice. Taking it reveals no recipient.

Keep one Bag. In the picture trial, a pilot can collect mustard before meeting Kit. Seeing Kit alone changes nothing. Hearing Kit wish for mustard moves it to the front, even after reload. The player can still decline to share. String remains available another way. The new shared ordering helper groups visible items by current world first and known requests within each group. It preserves the saved order within each priority. A test switches between sample Tally and KIS entries. No transfer between live saves, new tabs, item limit or global storage. The full Kit exchange is only in the picture study. The walk checks picking up the jar and seeing it in the Bag.

## Evidence and limits

* 26 shared unit tests. The two-room smoke run covered menu, map, walking, lock, Bag, recovery and return at 1024 × 768 and 768 × 1024. The standard Tally and starter routes matched on 204 samples at 50 ms intervals. Visual comparison showed the same entrance framing with different content. This comparison applies only to the starter routes.
* Four local walking runs with the revised mug position, landscape and portrait at fit and zoom. Each ran all six directed crossings plus a pass straight through to Survey and back. Zoom was reapplied before each crossing. Sampled feet stayed on permitted floor. Interrupting the mug choice did not assign one. Leaving it wrapped, opening the fridge, choosing Fish, checking the photo, returning and reloading retained the right state. A simulated second cadet appeared and the walk completed. Heads can still overlap. No live classmate test.
* A separate local replay checked the lower doorway before and after the floor cue. The mustard variant checked both tablet orientations at fit. Engineering runs dismissed the opening card and disabled further read-aloud. The reviewer saw the default prompts.
* Direct entry into the pinned KIS 07 Weapons Coding grid accepted one odd number, reported 15 missing, retained the exact grid and light on leaving and returning, then accepted all 16. This bypasses finding the lock. It cannot close the visual, movement, recovery or help findings KIS-01 through KIS-03.

## Repeat locally

Run from this folder with Python Playwright, Chromium and Node. Use the reference clients at commit `048902c80877b107cdb98a1eea1c03495ba662db`. Supply the matching rooms image tree. See the [reference setup](../../../../WORLD_MECHANICS.md). All tests use isolated guest sessions.

```bash
root=$(git rev-parse --show-toplevel)
pin=048902c80877b107cdb98a1eea1c03495ba662db
work=$(mktemp -d)
git show "$pin:docs/tally-demo/index.html" > "$work/tally.html"
git show "$pin:docs/kis-demo/index.html" > "$work/kis.html"
git archive "$pin" docs/rooms/img | tar -x -C "$work"
args=(--client "$work/tally.html" --images "$work/docs/rooms/img")
node --test "$root/mechanics/world.test.js"
python3 -B "$root/mechanics/smoke.py" "${args[@]}"
python3 -B "$root/mechanics/motion.py" "${args[@]}" --art "$work/docs/rooms/img/tally" --captures "$work/ref"
python3 -B ../../discoveries/check.py
python3 -B coding.py "$work/kis.html"
python3 -B threshold.py "${args[@]}" --out "$work/threshold"
for width in 1024 768; do
  python3 -B check.py "${args[@]}" --width "$width" --revised --out "$work/room"
  python3 -B check.py "${args[@]}" --width "$width" --revised --zoom --out "$work/room"
  python3 -B check.py "${args[@]}" --width "$width" --revised --mustard --out "$work/jar"
done
python3 -B trial.py "${args[@]}" --revised --threshold --mustard
```

For the original walking study omit the three last flags. Open the local demo URL printed by the host. Nothing here changes a published game.
