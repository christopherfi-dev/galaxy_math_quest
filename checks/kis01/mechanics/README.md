# Does it feel like Tally?

**Storage** · [Two lanterns, one closed box and an interrupted walk](storage/README.md)

[Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Shared code and test guide](../../../WORLD_MECHANICS.md)

**Keep new world and character production on hold.** These are two test rooms using Tally paintings. The playable KIS link still goes to the previous build.

**First item check** · [Where did I leave the lantern?](items/README.md) covers placing, moving, dropping, giving and retrieving an item.

## Walking through one door

The cadet walks right, returns, walks north through the back door and comes back south. On this route the two clients agreed at all 204 samples taken 50 milliseconds apart. The comparison checks feet, facing, room, walking, transition state, stride frame and the cadet’s height on screen.

The approach shows why that result alone cannot settle the review. The destination ring in Tally crosses the cadet’s shoulders. In the starter the cadet now passes in front of the ring. The yellow circle around Tally’s book is a separate story clue.

| Tally reference | Shared starter |
|---|---|
| [![Ring on the cadet](tally-approach.jpg)](tally-approach.jpg) | [![Ring on the floor behind the cadet](starter-approach.jpg)](starter-approach.jpg) |
| [![Tally at the open door](tally-door.jpg)](tally-door.jpg) | [![Starter at the open door](starter-door.jpg)](starter-door.jpg) |
| [![Step into the Entry Hall](tally-arrival.jpg)](tally-arrival.jpg) | [![Step into the Practice Hall](starter-arrival.jpg)](starter-arrival.jpg) |

## Can a child find the way back?

The first starter map put two names side by side, even though the hall is north of the dock. The new map puts the hall above the dock and connects them with a door. The current room is gold. Open it while crossing and the marker follows the arrival.

| Tally reference | Shared starter |
|---|---|
| [![Tally map](tally-map.jpg)](tally-map.jpg) | [![Two connected rooms](starter-map.jpg)](starter-map.jpg) |

## Interruptions worth trying

| Try this | What the test checked |
|---|---|
| Tap the book, open the Bag on the way and change direction after closing it | The cadet waits. The abandoned book choice never opens behind the Bag. |
| Choose Look under and tap the book | The cadet goes to the book and reports the stand. The pass stays where it is. |
| Decline the pass, come back, take it and inspect the door | There is exactly one pass in the Bag. Looking at the door leaves the cadet outside. |
| Tap the door twice and open the map mid-crossing | Only one trip occurs. The map shows the correct floor plan, door and current room. |
| Tap the way out during a practice setback, then reload | The choice remains available. Retry and Leave preserve the pass. |

## What remains open

1. Check live ownership separately from the local recipient. Test agreed battle stakes separately from practice, including an interrupted result and a second attempt to claim it.
2. Check the route on a physical school iPad with a pupil. Watch where they tap and what they expect. Can they turn back and find the way without a spoken hint? Check zoom, rapid taps, reading time and walking with a second cadet.
3. Keep the KIS 07 crate, wall and walking findings open until the actual KIS candidate passes the visual comparison. These screenshots cannot establish the geometry of a different painting.

## Reproduce this review

[Motion comparison](../../../mechanics/motion.py) · [Touch journeys](../../../mechanics/smoke.py) · [Rules tests](../../../mechanics/world.test.js)

Chromium ran offline against the Tally guest from commit 048902c and the shared starter. The movement comparison used 1024 × 768, enabled lights and access, and disabled reading delays. The two clients kept their own story props. The separate touch journeys used reading cards and normal pass acquisition at 1024 × 768 and 768 × 1024. The screenshots are selected moments. They do not measure frame smoothness on a physical device.
