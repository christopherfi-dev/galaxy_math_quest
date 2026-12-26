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

## The look check of all twelve rooms

A separate look check then went over every room, plus films of nine doors. It found faults the door test had passed. These are fixed in [lookfix.py](../../revision/lookfix.py):

- **Arrival Dock, right door:** the cadet still walked into the wall beside the opening, both ways. They now go through it.
- **Trophy Room door:** the cadet faded out one step before the opening.
- **Three floor grates** (two in Shield Bay, one in the Observatory) leaned against the floor’s own lines.
- **Leo** was about one and a half times the cadet’s height for where he stands. He is now about the same size.
- **Lou’s name tag** covered the moon note on a phone.
- **The Shield Bay robot** had a dim face and no arm until the slide ended. **Sal’s name** also appeared late.

The door test now also checks that the cadet leaves and comes in through the painted opening. It fails the old Dock and Trophy Room doors.

The check also reported Power to Navigation, where the cadet appears beside the trolley. That can’t happen in play: Power Bay’s only door stays shut until the crates are loaded, and the film had skipped that step.

**Left as they are:** Jo and Bea are drawn larger than the cadets. Pip’s locker overlaps the corner of the Dock. The Observatory photos stand with nothing behind them. The crates on Navigation’s trolley face the front while the trolley is turned. The pipe steam, Lamp Bot, Power’s fan, the Launch targets and the rocket stand are drawn in code, in the same flat style as the drone.

**Why it was missed:** earlier door tests checked that each door opened and led to the right room. Nobody watched the walk between them.

**The rooms Marc saw:** his link then still had the old drawings of Navigation, Engine, Weapons and Power. The new paintings were waiting on a separate copy.

**The drone and the ammo box** are drawn in code. The room art kit never asked for them. So are Lamp Bot, the steam pipe, the target stand and the fuse box. [GEMINI.md](GEMINI.md) has the two messages for painted ones. Every other person or robot standing in a room is a Gemini picture. The repair robot’s face, lamp and arm are drawn on top of his.

**Checks:** all 159 pass on `c0e6bdaf…`. The door test ran in every room at iPad sideways, iPad upright and phone size. It can’t open the blue door from Launch Bay or the Observatory ladder, so other checks cover those.

**Published 25 December** when Marc asked for the latest build: [play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=0aacf32f). The live page was walked on iPad and phone sizes afterwards, with no faults.

**Not checked:** a real iPad.

## 26 December: the walk, the sizes and the card

Marc tested the build above on an iPad. “Scale of Sal is way off. Weird walking between [Navigation] bay and power bay. It should be smoother. Is it exact same as tally station in the demo. And the lamp bot is huge. Should show the card image immediately after ‘you get a card’. Then do the rest of the info abt the finished task after that.” Then: “Leo. Looks tiny. Why?”

**The walk was not the same as the Tally demo.** The 25 December version hid the cadet for about 0.7 seconds and brought them out of the next door. In the demo the cadet stays in view, rides out with the old picture, and is already walking when the new one stops. KIS now does exactly that, with the same timing. Each side door also has Tally’s standing place, in the middle of the opening. This replaces the first row of the table at the top of this page.

| | Before | Now |
|---|---|---|
| Sal, Nia, Rae, Pip | As tall as the cadet | 1.2 to 1.3 times the cadet, as adults are beside Tally’s 130 cm cadets |
| Lamp Bot | Wider than the cadet and as tall | As tall as Tally’s repair robot |
| Leo | Cadet size, but at the back wall where everyone is smallest | Same size for where he stands, now out on the floor |
| A finished task | The news, then the card | The card, then the news. In Engine Bay, Pip speaks after both |
| Tapping the floor or a door | A blue flash over the picture on tablets | No flash |

**Words that changed.** The news no longer announces a card the child has just seen. Only these parts went; nothing was added:

- “You passed Weapons Coding and earned a battle card!” is now “You passed Weapons Coding!”
- “You passed Target Practice and earned a battle card!” is now “You passed Target Practice!”
- “You earned a battle card!”, “You earned the Weapons Coding battle card!”, “You earned a battle card for packing the ammo!” and “You earned a battle card for turning on the test light!” are gone from the news. The rest of each message is the same.

The code is [doorwalk.py](../../revision/doorwalk.py), [crewsize.py](../../revision/crewsize.py) and [cardfirst.py](../../revision/cardfirst.py). [walk.py](../../revision/door-tests/walk.py) now tests Tally’s walk.

**Checks on `c0760c6b…`:** the main set of 116, the 43 on the five newest rooms, and the card order for all 15 tasks at three sizes. Four of the 116 failed first. Three expected the old order, news before card, and were updated. One was pointed at the wrong old build. All pass now. The door test ran in every room at three sizes. [same.py](../../revision/tally-tests/same.py) compares the room code with the Tally demo and also passes.

**Published 26 December:** [play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=4c6d1a64).

**Not checked:** a real iPad.
