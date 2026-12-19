# Can a cadet see where to board?

**19 December 2026 · Arrival Dock study** · [Download the standalone build](../archive/2026-12-19-cradle/KIS-Dock.html) · [Source and local launch](../connected/README.md) · [Earlier walk](FIRST_FIVE.md) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/)

The cadet should recognise their own ship and choose whether to inspect it, speak to Jo, or head straight for breakfast. Give them the room first. Keep these notes for the observer.

## The view from the shuttle

[<img src="../archive/2026-12-19-arrival/evidence/tally-approach.jpg" width="365" alt="In Tally a small ship sits on a marked pad beside the walking route.">](../archive/2026-12-19-arrival/evidence/tally-approach.jpg)
[<img src="../archive/2026-12-19-arrival/evidence/1024-start.jpg" width="365" alt="In the earlier KIS draft a vertical rocket and a portrait shared a wall shelf.">](../archive/2026-12-19-arrival/evidence/1024-start.jpg)

**Earlier comparison** · Tally on the left, then the first KIS study. The shelf made the rocket look like a model. Jo looked like a picture on the wall.

[![New Arrival Dock with two cadets, a full-height pilot and a ship standing on a pad to the right](../archive/2026-12-19-cradle/evidence/1024-arrival.jpg)](../archive/2026-12-19-cradle/evidence/1024-arrival.jpg)

**Current proposal** · Keep the ship on the right for now. The loose crate needs the left floor and the nearest door needs the centre. This is the [original orange-and-white ship](../story/ship.webp) with temporary landing gear. Jo's temporary figure keeps her cap and star. The note stays on its own rail. A second local cadet walks between the crate and the centre aisle, stops to chat and then goes back to walking.

The path to Navigation passes behind the ship. The stopping point for the wing is on the left of the pad, clear of the nose and the nearby door. The path to Jo ends at her side. The door to the Dining Hall stays usable even if a player has never met her.

## What the comparison changed

- **Five lights**. A landing foot crowded the last light in the [first version](../archive/2026-12-19-cradle/first-pass/1024-dock.jpg). Moving the foot inward and changing its yellow trim to metal leaves five yellow lights to count.
- **Two taps**. The first wording said Jo touched the ship from several steps away. Now she taps the screen in her hands. It glows twice unless reduced motion is on. Asking why still gives the child the option of answering on the ship. The exchange gives no credit and opens no gate.
- **A real question**. The equipment draft mentioned a [switched-off screen](../archive/2026-12-19-cradle/route-checks/screen-before.jpg) on a pad with no screen. A tap on the ship now allows inspection. The child can then ask for the [35-token example](../archive/2026-12-19-cradle/evidence/1024-example.jpg) or leave. The lights stand for the five shield sections. This is a preview. Physical tokens, the teacher check and the unfinished model still belong to [Shield Calibration](../flight-checks/REVIEW.md).
- **Two cadets**. The first walking line put the classmate's tap area over the edge of the crate. Moving it slightly right gives the child a place to tap the crate even while the other cadet is passing. The other cadet is simulated. Two live pupils still need their own check.

[<img src="../archive/2026-12-19-cradle/evidence/768-zoom-jo.jpg" width="233" alt="Zoomed portrait view of Jo and her three optional questions.">](../archive/2026-12-19-cradle/evidence/768-zoom-jo.jpg)
[<img src="../archive/2026-12-19-cradle/evidence/768-zoom-note.jpg" width="233" alt="The clue can still be read beside Jo.">](../archive/2026-12-19-cradle/evidence/768-zoom-note.jpg)
[<img src="../archive/2026-12-19-cradle/evidence/768-zoom-nose.jpg" width="233" alt="The cadet stands beside the wing after tapping the nose.">](../archive/2026-12-19-cradle/evidence/768-zoom-nose.jpg)

## What we verified

| Revision or stage | Check | Result |
|---|---|---|
| [Initial layout](https://github.com/christopherfi-dev/galaxy_math_quest/commit/3ae391ceaf6eae22714da5f0209a021a3efaf6a9) | Chat and return in landscape, walk past in portrait | Both passed. [Original views and logs](../archive/2026-12-19-cradle/first-pass/). |
| [Revised placement](../archive/2026-12-19-cradle/route-checks/) before the example wording | Jo, all three Dock exits and returns, note, locker, moved crate and dark steps | Passed. One reload exceeded the original 7.2-second test timeout under concurrent browser load. Retested with the same 45-second load allowance as startup. |
| Revised placement with synthetic guest saves | Restore an older pilot under the new ship, one under Jo and one on unchanged floor | Both blocked positions moved to nearby safe floor. The clear position was unchanged. The open locker, array and gesture survived. [Restore log](../archive/2026-12-19-cradle/route-checks/oldfloor-1024.log). |
| [Final build f7dad12](https://github.com/christopherfi-dev/galaxy_math_quest/commit/f7dad120d4e4b8f0d81e00665a08326f885f52dd) | Touch the wing and front lamp, request the example, speak to the second cadet, tap the crate edge and Jo, zoom, tap Jo, note and nose, then go to Navigation and back | Both [1024 × 768](../archive/2026-12-19-cradle/evidence/cradle-1024.log) and [768 × 1024](../archive/2026-12-19-cradle/evidence/cradle-768.log) passed with reading enabled. [Screenshots and mechanics checks](../archive/2026-12-19-cradle/evidence/). |

All 28 shared checks passed. The [two-room starter](../archive/2026-12-19-cradle/evidence/starter.log) also passed in both orientations. A separate rebuild matched the saved HTML byte for byte.

The layout is easier for the designer to read than the earlier shelf. We have no pupil evidence yet. The illustrated ship has more detail than Jo and the temporary room, and the two cadets can look close together. Watch where a child tries to stand and which character they identify as the pilot. Ask “Which ship is yours?” after their first free choice. Then let them show how to get to breakfast. Repeat on an iPad with a second pupil. Keep KIS-01–03 open.

**Next design comparison** · The ship already has a panel under its wing. Test a child discovering the small door, leaving the wrench and coming back for it. Check that a child who ignores the panel still has the five lights and Jo’s reply. Keep a wrench tightening a loose part separate from powering a robot. Preserve the original reward and physical alternatives. The panel and robot are outside this build.
