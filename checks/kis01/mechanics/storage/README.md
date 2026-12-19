# Which lantern did I put away?

[Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Mechanics guide](../../../../WORLD_MECHANICS.md) · [Walking comparison](../README.md)

The screenshots show the shared two-room rehearsal. The playable links open the previous published games. The box and lanterns use existing project art. They are props for testing, with no new KIS story attached.

## What can I find?

Start with the picture. A gold lantern sits on the left. The wooden box has no label above it. Before the child opens it, Actions gives away nothing about what is inside. Trying to put something in the full box leaves it in the Bag.

![Training Dock with the lantern on the crates and the wooden box beside the door](1024-dock.jpg)

The first version used an open basket. Its picture showed an empty bottom while the text claimed a lantern was inside. The closed lid makes the question fair. The child can look, leave the crystal lantern and return later.

## Which one?

Once both lanterns are in the Bag, try “put lantern in box”. A child can choose by the shape and light of the lantern, or cancel. The game waits for that choice. Picking an item directly in the Bag already identifies it.

![The round gold lantern and the white crystal lantern in the Bag](1024-pair.jpg)

![In portrait the same two pictures appear beside the choices and Cancel](768-choose.jpg)

## What happens if I change my mind?

| Try this | What happened |
|---|---|
| Start putting the gold lantern in the box. Tap a different part of the floor, open the Bag or reload during the walk. | All three attempts left both lanterns in the Bag. The cadet can finish walking after closing the Bag, but the old transfer is cancelled. |
| Finish putting the gold lantern away. Try putting the crystal lantern in too. | The one-item box stayed full. The gold lantern stayed inside and the crystal lantern stayed in the Bag. |
| Go to the hall, check Actions, return, reload and tap the box. | The shortcut was absent in the hall. Back in the dock the child could leave the gold lantern again or retrieve it. The Actions shortcut named the box and recovered the same lantern. |
| Drop both in one spot. Walk away and try the second drop again. | The second lantern stayed in the Bag until there was space. After both drops, “take lamp” let the child choose the crystal lantern. Tapping the remaining picture recovered the gold lantern. |

![Returning to the box gives a choice to take the gold lantern or leave it there](768-return.jpg)

## Can an older save still be played?

An earlier version allowed the cadet and a dropped lantern to occupy the spot under the new box. A simulated earlier save reopened with the cadet beside it and the lantern on the floor in front. The child could pick it up again. This adjustment applies only to the specified patch in the practice room.

![The restored gold lantern is clear of the crew member, the box and the player](1024-restored.jpg)

## What to watch with a pupil

Ask “Can you leave one lantern here and bring the other one back?” Give no directions. Watch whether the pupil can find the box, recognise the two choices, remember the place and recover the intended lantern. In portrait the lantern on the left is small. Record whether a pupil notices it or reaches for zoom. Check whether the child thinks a paused walk will still put the item away.

The [browser check](../../../../mechanics/smoke.py) uses touch Chromium at 1024 × 768 and 768 × 1024. It taps the screen and sends some phrases directly to the command handler. This leaves keyboard entry, physical iPad use, pupil understanding and connected players unverified. The [rules checks](../../../../mechanics/world.test.js) also cover stale choices, wrong locations and conflicting saves. Reproduction instructions are in the [mechanics guide](../../../../WORLD_MECHANICS.md).
