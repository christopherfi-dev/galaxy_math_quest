# Doors, 25 December

Marc played the test link on a new iPad and found faults at the doors. He was right about all of them.

| What Marc saw | What was happening | Now |
|---|---|---|
| Walking from Arrival to Navigation, the cadet goes through the wall | The cadet was drawn on top of both rooms while the picture slid | The cadet walks into the doorway and out of sight first |
| The cadet grows from Navigation to Launch Bay, and changes size at Shield Bay and Weapons Bay | The cadet was resized in view during the slide, by up to 80% | The size changes only while the cadet is out of sight |
| A double glitch at the Observatory and the Dining Hall | The slide put the cadet in the middle of the next room, took them back out of its door and walked them in again | The cadet comes out of the matching door once |

Four more were found while filming the doors:

- Six rooms had an old sliding door over the painted back doorway. It split the painting apart and showed a black box, which covered the frame in Shield Bay and Navigation. The painted doorway now stays as Marc painted it.
- In upright view, the Arrival Dock and Shield Bay were drawn 16% larger than the other rooms, so the whole picture jumped. Every room now has the same size.
- The person in the next room appeared after the slide. They are now there from the start, and so is the robot in Shield Bay.
- The Arrival Dock draws people slightly smaller than other rooms do. That stays, and it no longer shows as a jump.

The code is [doorwalk.py](../../revision/doorwalk.py). The test is [walk.py](../../revision/door-tests/walk.py). It watches every frame at each door. It fails at all 12 doors tried on the version Marc played (`a66919b7…`).

**Why it was missed:** earlier door tests checked that each door opened and led to the right room. Nobody watched the walk between them.

**The rooms Marc saw:** his link still had the old drawings of Navigation, Engine, Weapons and Power. The new paintings were waiting on a separate copy.

**The drone and the ammo box** are drawn in code. The room art kit never asked for them. [GEMINI.md](GEMINI.md) is the message for painted ones.

**Not checked:** a real iPad.
