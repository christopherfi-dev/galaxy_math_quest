# Dining Hall controls after the first playtest

[Original findings](README.md) · [Tally controls](../../../../WORLD_MECHANICS.md) · [Picture story](../../discoveries/README.md)

[Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally Station](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**These are two development trials.** The walking room uses Tally's guest engine and borrowed paintings. Its neighbours exist for return journeys. The separate picture story supports 12 locations, optional encounters, Cargo and the odd-number lock. The other 13 activities are previews. The links above still open the published reference games.

## What changed when a player tried again?

[<img src="choices.jpg" width="340" alt="Previously the picture shrank and the replies appeared at the far right">](choices.jpg)
[<img src="bea.jpg" width="340" alt="Question and four replies in one panel with the room still visible">](bea.jpg)

A new AI player had only a screenshot and tap interface. They reported using no other access. They received no code, solution, previous transcript or route. This was a shared workspace without an enforced filesystem lockout. They chose the parcel first, recognised their fish mug, asked for water, collected mustard, inspected the island picture and checked their Bag. The purpose of the jar stayed a mystery. They went through the right doorway and returned. After reload they recognised the same mug, empty fridge, position and saved jar.

On a follow-up request to try other ways out without the map, they found all three, each on the first tap. They said the arrows were easiest to spot. They learnt where each door went by using it. This is one adult-level AI trial. It cannot establish how a pupil will read the room or how a physical iPad will feel.

[<img src="crossing.jpg" width="340" alt="A cadet steps through the lower yellow floor arrows">](crossing.jpg)
[<img src="bag.jpg" width="340" alt="Mustard has a picture in the Bag">](bag.jpg)

The tester saw two remaining problems. Filling the mug produced no visible water. The Bag asked for a tap on a picture while showing a text card. The subsequent revision added a visible blue surface, an optional drink and a picture for the jar. These received automated and visual checks after the independent session. The reviewer did not see those final changes.

## Why the earlier tests missed things

* The repeated room title consumed the first tap. A persistent title already identifies the room. Entering now leaves the player free to move.
* The previous route check aimed at the centre of the exit. The missed tap at (510,567) was below Tally's input cutoff. Only the marked passage now accepts that tap. It calls the regular door path. Side taps at the same height stay in the room. At zoom the camera clips the lowest part, so the test uses the lowest visible point it finds.
* The reading card and replies used to compete with the menu. The opt-in presentation keeps the room scale, original Tally reading delay, item callbacks and log. Replies appear immediately beside the question and become active after the delay. The player can decline. Pressing Enter cannot accept a default answer.
* Actions now keeps the nearby words available for Look under. The unwrapped parcel becomes **my mug**. Looking under the mugs gives the name on the star mug. Walking, scale, camera, door travel and saves still use the shared host.

## The picture trial

[<img src="mobile-choice.jpg" width="230" alt="Phone view of Bea and the four mug choices in the walking room">](mobile-choice.jpg)
[<img src="lock.jpg" width="230" alt="Phone view of the separate picture trial showing 36 selectable numbers">](lock.jpg)

To try the lock, go from Arrival Dock through Navigation Bay to Launch Bay. Tap the padlock. The picture study follows KIS 07's Weapons Coding rule. The 12 V positions and four other cells hold odd numbers. All 16 matter. Leave and reopen to keep the exact grid and lit cells. Checking a mistake gives counts without choosing the cells for the child. The completed V stays visible. This practice interaction never unlocks the Trophy Room, grants rewards or writes to a classroom account. Kit now shows a drawing when asked and Sal answers by radio.

## Repeat the checks

Use the pinned materials and shell variables in the [original setup](README.md#repeat-locally). From this directory run

```bash
for width in 1024 768; do
  python3 -B playtest.py "${args[@]}" --width "$width" --out "$work/after"
  python3 -B playtest.py "${args[@]}" --width "$width" --zoom --out "$work/after"
done
python3 -B ../../discoveries/check.py
python3 -B ../../discoveries/breakfast.py
python3 -B ../../discoveries/pack.py "$work/story.html"
python3 -B offline.py "${args[@]}" "$work/walk.html"
python3 -B trial.py "${args[@]}" --play
```

The four tablet journeys ran with the guest reading guard enabled. Both zoom runs crossed and returned through all three passages. The full-room runs checked the lower entrance and neighbouring non-exit taps. All four covered the mug, water, Actions, interrupted pickup, later acceptance, no duplicate and the Bag image. The discovery journeys passed at 390 × 760, 1024 × 768 and 768 × 1024. The two-room smoke checks passed in both tablet orientations, 26 mechanics tests passed and the standard Tally comparison matched 204 movement samples. The downloadable HTML files were served as isolated browser documents with networking disabled. Local file opening on iOS and physical tablet play have not been verified.

These checks do not establish that KIS 07's original Navigation–Launch wall, crates, robot scale or station-wide walking issues are fixed. Keep KIS-01–03 open. Compare the actual connected rooms against Tally before approving production artwork.
