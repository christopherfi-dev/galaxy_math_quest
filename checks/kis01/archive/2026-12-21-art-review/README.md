# KIS art review · Breakfast at the station

21 December 2026 · Conductor review of Marc’s three Gemini returns. The game and public demos are unchanged. [Original request and references](../2026-12-21-gemini/README.md) · [Trial page source](index.html) · [Review on a phone](phone.jpg)

**Try painting 2 in one furnished room. Keep all five ship ideas.** The bright walls, broad blue frames and view of Earth feel like a new flight school. In the [Tally Galley](../../discoveries/gemini/pilot/Tally-Galley.webp), the cup on the table suggests someone will be back. KIS still needs a reason to look around. Test a breakfast place with a half-eaten piece of toast on a little side bench, near Lou in one boot. That can hint at a hurried morning without revealing the boot’s location. Leave the jar in the fridge and let the child decide what to do. Keep everything they might examine on a separate layer. This is a proposal, pending a space and walking check.

## What happens when the player arrives?

| View | Painting 1 | Painting 2 |
| --- | --- | --- |
| [Layout](../2026-12-21-gemini/Dining-plan.png) and original returns | [Panel joints, warm light, wider exit](dining-1.jpeg) | [Heavier blue frames and a clear lower gap](dining-2.jpeg) |
| Enter with the current crew | [Bea covers the sunrise](1-entry.jpg) | [Light clears the edge of Bea’s hat](2-entry.jpg) |
| Zoom | [Four mugs hover above the shelf](1-zoom.jpg) | [Two separate supports and a stray shadow](2-zoom.jpg) |
| Right rear corner, near the photo | [Boots near the seam](1-rear.jpg) | [Boots on the blue wall trim](2-rear.jpg) |
| Low tap inside the left opening | [Stops on the threshold](1-sill.jpg) | [Stops on the track](2-sill.jpg) |
| Just left of the planned bottom gap | [Visible floor, no exit](1-gap.jpg) | [A wall, no exit expected](2-gap.jpg) |
| Open the fridge | [Choice preserved](1-fridge.jpg) | [Choice preserved](2-fridge.jpg) |

The second painting places the bottom opening at roughly 40–60% of the width, matching the planned exit. The first opening extends from about 35–65%. The first painting has the nicer floor details and its back corners fit the game better. In the second painting the back wall ends at about 24% and 76% across, while the [walkable floor](../../connected/layout.js) starts near 21% and ends near 79%. That difference matters to a child trying to reach the photograph. The left side of the fridge also hangs over the corner. The mug gap comes from [temporary prop drawing](../../discoveries/art.js). The [scenery code](../../connected/scenery.js) adds a second base and shadow. Changing the background cannot solve those.

**Next trial.** Trace the floor in painting 2, keeping boot clearance on both sides. Check the right corner and its mirror, door posts and the narrow band where the front wall begins. Match each side tap area to the actual passage, keeping the wall and nearby props separate. Test the two zoom settings. Shift the fridge and photo onto the back wall, support Bea at a serving counter and seat the four mugs on their shelf. Leave the fifth mug for the player and keep the photo accessible for Bea’s story. Retain the ability to examine, decline and return. A new painting can wait until these tests establish whether the remaining problem is really in the picture.

## Five ship designs

[Original sheet](five-ships.jpeg) · [64 px cells](cells-64.png) · [40 px cells](cells-40.png) · [Measurements](ships.txt) · [Fleet proposal](../../day-review/FLEET.md)

| Ship | What survives in the small picture | Test next |
| --- | --- | --- |
| Manta | Continuous curved wing | First full-size trial. Keep the near wing accessible and make a newly added shield easy to spot behind the canopy. |
| Tug | Box cab and wide shoulders | Keep its square outline. Check that the pilot still looks like one cadet and the cab remains the focus. |
| Halo | The clearest instant identifier, a ring | Stress-test the pad, holes and shadow. Check the ring edge-on from above. |
| Twin | Two rails and the central pod | Keep the gap clear so equipment does not turn the ship into one solid mass. |
| Sailfin | Tall triangular sail | From above it may resemble Skipper. Test the outline before ordering a set of map icons. |

The three-quarter shapes are distinct at both sizes to this reviewer. Halo appears smaller within its square. At the dock, the [current image slot](../../connected/cradle.js) assumes Skipper’s 960 × 464 aspect ratio. Halo’s visible outline measures about 533 × 597. A direct swap would squash the ring. Fit each hull proportionally and give it its own ground contact, equipment and name positions. For a first full-size return, use [the existing single-ship request](../../discoveries/gemini/pilot/03-Selected-ship.txt) with **top left** and **Manta**.

The sheet is a JPEG. Only 67 pixels are exactly pure magenta. An exact colour match would leave nearly the entire background. Four cells fall short of the requested 12% minimum clear border, but the tips are intact. Keep the sheet for choosing. Test one isolated high-resolution ship on a light and a dark surface before asking for a fleet. No recolour, cutout or map icon was made here.

## What was checked

The three originals match the checksums of “dining hall - 1st output.jpeg”, “dining hall - 2nd output.jpeg” and “initial 5 ships on magenta.jpeg” in Drive. The rooms are 2720 × 1530. The ship sheet is 2496 × 1664. [File hashes](originals.sha256)

[Guest build](../2026-12-21-flight/KIS-Station.html) at c626949, a simulated 1024 × 768 tablet, fresh local guests, both backgrounds swapped only in browser memory. Temporary art, including the placeholder cook and photo. No pupil, physical iPad or independent playtest. The room screenshots document these specific inputs. The other cadet moves between shots.

- [Centre tests](run.txt) used real simulated touch at (261,555), (1740,550) and (1000,1040). Both rooms led to Engine Bay, Survey Room and Arrival Dock respectively. Scripted return visits used the existing spot IDs. At (480,302) the fridge offered the choice to take or leave the mustard.
- [Edge tests](edges.txt) used the same 2000 × 1125 coordinate system. At (1560,470) both walks completed but only painting 2 put the boots clearly on the wall. At (226,750), just below the left tap box’s y=736 limit, both stopped at (244,756). At (750,1040), outside the planned lower tap area, neither exited.
- [Gallery checks](review.txt) cover changing between images and ship sizes. This gallery is a screenshot comparison. The original games remain at [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) and [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/).

Reproduce from this folder with Chromium, Playwright, Pillow, NumPy and SciPy. Use a new directory for the gallery. Only the presentation files are copied there.

```sh
python3 trial.py
python3 trial.py --edges
python3 measures.py
python3 review.py /tmp/kis-art-review
```
