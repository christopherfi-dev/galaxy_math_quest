# Free samples in the Dining Hall

23 December 2026 · “Try it now in the separate test copy.” Only this experiment was requested. [Marc’s reason](../../direction/README.md#different-crates--23-december-2026) · [Try list](../../ROADMAP.md#free-samples)

## A crate that opens

The crate on the left has a paper label. The other crates in the Dock still move or stay sealed. Putting this one at lunch leaves the count for the locker, the load for the lift and the passage alone. The counter, toast, boot print and three doorways stay in place.

A new test cadet starts at lunch. Tap the labelled crate to walk over. Choose **Look closer**, **Open**, **Shake** or **Leave**. Reading the small print and shaking the crate are optional. The lid lifts, showing silver packets. The cadet can leave them for now or take one. Other cadets get the rest. The middle packet disappears after the child takes it.

**One card per saved test cadet.** The sample uses KIS’s existing rare battle cards and its card reveal. The collection remembers where the card came from. The pilot record keeps the claim and the card together. Reloading while it is being revealed should bring back the same card. The guest has no account or class server. No training task, original find, battle credit or new battle rule comes with this experiment. Starting a different guest or clearing its browser storage creates a different cadet.

## Files

[Interactions and artwork](samples.js) · [Assembly](build.py) · [Single-file guest](Samples.html) · [Export hash](build.log) · [Touch checks](check.py)

Run `python -B build.py` here to build on the [archived object trial](../2026-12-23-crate/README.md) with its hash checked. The closed crate uses the same C5_4 art as the Dock. The label, inner lid, packet shapes and reduced motion support are local to the test. The test uses the same Tally walking engine. Both its pilot and its story have their own save keys. The original trial, standard KIS, Tess and Tally are separate.

## First play and changes

[Fresh player](player/README.md) · [First build](https://github.com/christopherfi-dev/galaxy_math_quest/commit/8f07debd1f34143485efd877dfae7a339c14f8c6). The visitor shook the crate and expected food. One packet disappearing made the choice clear. We changed the line above the collection button to “Cards found” for this sample. The count includes the new card while the child is still looking at it. The player used the map to find the exit to the Dock. That observation stays on the room review list.

The [first portrait check](first/walk.log) found a separate issue. The command parser split “take one” into “take” and the name of an object. A request after collection produced “Which thing?” The test now tries the full phrase both before and after collecting. Existing buttons still work without typing.
