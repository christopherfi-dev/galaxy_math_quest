# Gemini F and G · 23 December 2026

[Play the Dock trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=973a4518) · [Marc’s direction](../../direction/README.md#f-and-g--23-december-2026) · [Original prompt kit](../2026-12-23-room-art/README.md)

Start in the Arrival Dock. This trial has its own local cadet. Older tests and their saves stay separate. Marc approved trying the matching crates in this copy and publishing this copy only. Marc played and reported [issues in the Dock](../../direction/README.md#f-and-g--23-december-2026).

## Dock and Shield Bay follow-up

[Play F/G](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=973a4518) · [Source and export](https://github.com/christopherfi-dev/galaxy_math_quest/commit/8e8f3abbcad505577890fba35cc5b306e07ad8e1) · [Pages change](https://github.com/christopherfi-dev/galaxy_math_quest/commit/973a4518a321164053a1dd65be8b3d02d05326f5) · [Deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51318236444) · [Digest](polish/publish.log) · [Exact file check](polish/link.log).

Start in the Dock. Talk to Jo and Sam or explore the room. Take the left door to meet Rae. Marc asked for the picture to make sense when a child uncovers something. He wants a child who spends the first visit helping the crew to have more to discover later. The trial still uses the same crates, actions, rewards and local progress. Marc has yet to try this revision.

### What a child sees

- [Dock](polish/small-arrival.jpg) · [Pip’s number pad](polish/small-pip.jpg) · [After the push](polish/sight-hole.jpg) · [At phone zoom](polish/link-discovery.jpg) · [With the light on](polish/small-lit.jpg). The paper and the photo keep their purpose. The locker drawing gives away no digits. The shaft ends inside the floor, above the sill. The treads narrow into the dark.
- [Shield Bay](polish/upright-room.jpg) · [Folded paper](polish/sight-paper.jpg) · [Light on](polish/upright-light.jpg). The paper and switch share the wall angle. The screen uses the rocks from the task in the original rows. The portrait view brings the rooms closer and keeps the same scale between them. Zoom and Full room remain available.
- [Jo](polish/talk-jo.jpg) answers the question about earning a shield. [Sam](polish/talk-sam.jpg) tries the hat and hands it back. [Rae](polish/talk-help.jpg) introduces the [pilot](polish/talk-rocks.jpg) and [mechanic](polish/talk-mechanic.jpg) and offers the remaining jobs. [Phone dialogue](polish/talk.log) · [Reply checks by progress](polish/crew.log).
- [Reading functions](polish/timer.log) match the previous Pages copy. [Revisit](polish/returning.log) checks the buttons as well as the configured wait. Jo, the towel crate and the hat took 3.5, 1.3 and 2.9 seconds on first reading. All three were immediately available on repeat and in a reopened tab in the same browser context. No full device restart tested.

### Independent visits during development

Four fresh AI players saw the room on screen and chose where to go. Separate touch sessions, screenshots only, no solutions, source, conversation or hints from the Conductor. All wanted to continue. These are first impressions of development builds before the last adjustments. The final guided checks below are separate.

- [Landscape iPad](polish/shoreline/notes.md) found the hatch, [showed Sam the hat](polish/shoreline/13-sam.png) and saved the Firefly. [Old directions](polish/shoreline/29-rocks.png) peeked out from behind the repair panel. The guest hides them during the task. The player also tried putting the hat on their own helmet and wondered why a Probe Drone shows a spy.
- [Portrait iPad](polish/bayside/notes.md) rescued the pilot and reached the second wave. The keypad shifted on a mistake. Compare the corrected [first try](polish/cells-before.jpg) and [retry](polish/cells-retry.jpg). The [keys stay put](polish/cells.log). The objective now allows either screen first. The reward panel still has extra space.
- [Phone](polish/cadet/notes.md) opened the hatch and fixed the robot. The player saw it [follow them](polish/cadet/36.png) and wanted to come back for Pip and the clipped card. An attempt to reach the green button crossed the threshold. The [button now sits farther inside](polish/small-button.jpg). The previous room’s words hide during the slide. The [scrolling Bag](polish/cadet/27.png) can show a partial next row.
- [Second landscape iPad](polish/wonder/notes.md) liked Sam’s story, found the hat and wanted to repair the robot. Jo’s label looks larger than Sam’s. Walking directly behind Sam can [briefly obscure the helmet](polish/wonder/5.png). Keep these observations for the next room check.

**Limits** · These visits cannot show how often pupils will return to explore after a first discovery. Leave the secrets unmarked. Keep battle art, rewards, expanded stories and crate grouping separate. The player reports describe simulated devices. Test on real iPads and phones with Marc.

**Checks** · [World tests](polish/world.log) · [Tally and example movement](polish/motion.log) · [Landscape](polish/sight.log) · [Upright](polish/upright.log) · [Phone](polish/small.log) · [Rotation and repair](polish/shield.log). Run `python3 -B build.py`, `node polish/crew-test.cjs` and `python3 -B check.py MODE` with sight, upright, small, returning, cells, shield or talk. The link check compares the export with the sole changed Pages path and serves those bytes offline to touch Chromium. The network proxy refused direct access to github.io with HTTP 403.

## Earth and Shield Bay

[Play the isolated guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=65efc3db) · [Source and export](https://github.com/christopherfi-dev/galaxy_math_quest/commit/c123dfc4ad5cad6c219db567dc6c439215174769) · [Single Pages path](https://github.com/christopherfi-dev/galaxy_math_quest/commit/65efc3db1ea4c2cec787a87e5b927ad472b4803f) · [Deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51311295060) · [Digest](windows/publish.log) · [Published file check](windows/link.log). The Pages check uses the exact committed bytes at the versioned URL offline. This environment received HTTP 403 requesting the public site directly.

Marc played the earlier correction. He authorised the fixes and Earth. The existing save, crate grouping, rewards, Pip, maths and shared Tally controls stay in place. No approval of this revision yet. The original student game, ordinary guest and other trials remain separate.

- [Earth](windows/home-earth.jpg) is visible above the rail. The lower doorway still leads to the Dining Hall. The optional close-up uses the sky from F1 and gives a child a reason to think about the flight.
- The [hat](windows/home-hat.jpg) and [button](windows/home-button.jpg) were named only after choosing Take. Each of the six small finds now has a name and picture before the choice. The button lies flat. The first attempt to add its picture used a story panel that could not see the station reading card. The phone rerun checks that the actual picture loaded.
- [The card](windows/home-grate.jpg) and [key](windows/home-well.jpg) are still behind bars. Look closer keeps the [clip](windows/home-grate-detail.jpg) and [trophy](windows/home-well-detail.jpg) in view. Neither tool nor destination is named.
- [Shield Bay](windows/home-bay.jpg) has a fitted display, screens and poster. In Zoom, check the [rocks](windows/paths-battle.jpg), [energy cells](windows/paths-grid.jpg) and [poster](windows/paths-poster.jpg). Check the [switch](windows/home-switch.jpg) after the paper folds up. Coach Rae and the helmet leave the rows visible.
- [Reproduced on the previous file](windows/old-behind.jpg) at 740,452. [Restored](windows/old-clear.jpg) with the hat, discoveries and passcode retained. Floor 6 closes the paths beneath the back stack and along the foreground sill before and after the slide. [Stack](windows/paths-back.jpg) · [Front](windows/paths-front.jpg) · [Walking](windows/paths.log) · [Save](windows/old.log).

### What the visitors understood

Three independent AI visitors played builds during the work from screenshots alone, with no answers or code. These are their observations before fixes. Visits were partial. The separate scene checks below cover things the visitors did not find.

- [Phone](windows/reader/notes.md) followed the rescue and made the connection between the wrench and a broken arm. The button looked like a ball. The player expected to use the monitor while Jo’s message was open. The conversation still needs to be dismissed first.
- [Shield Bay](windows/bay/notes.md) found the switch and recognised the shields from the comparison cards. The helmet hid cells and the arm seemed attached to the robot’s mouth. Moved those approaches and the mounting point. I moved a bar off the trophy shape. In a separate picture review the same visitor found the button holes indistinct at phone scale and could not tell whether the key was stamped or cut through. Added a large image beside the item description and described the trophy shape without claiming it was cut through. The close-ups above show the final inspection. Keypad consistency, dial labels and reward layout remain separate observations about approved activities.
- [Sightseer](windows/sightseer/notes.md) imagined the hat and button belonged to one person. They saw Earth, wondered whether the opening was safe and used the map to find the exit. Added a reflection on the glass. The cadet now turns towards the poster. Door destinations still rely on the map.

[Phone](windows/home.log) · [Landscape](windows/case.log) · [Portrait](windows/travel.log). The portrait tablet check was during the work. The final landscape tablet check includes Shield Bay. The final phone check includes both items, Earth and the door, drains, switch, reload and shield display. Use check.py modes home, case, travel, paths and link. Mode old uses FG_LOCAL=1 and the 4d0fd7db guest at /v5.html on the same test server. The reports and images are from Chromium touch simulations. They do not establish pupil understanding or physical iPad behaviour.

Earlier entries describe the prior builds. The shared test path always serves the latest one.

## Dock correction

[Play the repaired trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=65efc3db) · [Development build](https://github.com/christopherfi-dev/galaxy_math_quest/commit/bc07b8bb253fee5882c6ea496f6f8ef8e123edf5) · [Pages file](https://github.com/christopherfi-dev/galaxy_math_quest/commit/4d0fd7db380fcba4b1eaf5d2b19eb23954efaddc) · [Deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51302306417) · [Only path changed](refit/publish.log) · [Phone check against the exact published file](refit/link.log). The workspace received HTTP 403 requesting the public URL. The phone check used the Pages commit offline.

Marc questioned the grouping. The [student Dock](../2026-12-23-keep/wall/before.jpg) has a compact crate store in the upper left and one loose crate against the lower wall. The screenshot shows two rows of three. The live game varies the stack with the cadet. The student index and offline guest are unchanged between aedfce97 and 4d0fd7db. The [student guest](https://github.com/christopherfi-dev/galaxy_math_quest/blob/4d0fd7db/docs/try.html) picks two to four rows and three or four columns on a new save. The [F/G trial](refit/phone-arrival.jpg) has four at the back and four together at the front. This was a design choice, still under discussion. No further layout change authorised. The current guest retains progress. A private tab allows a fresh visit.

The ship is larger, the front row has no puzzle-sized gap and the first crate can slide clear. [The reveal](refit/zoom-discovery.jpg) names the secret staircase after a push. The moon sits on the locker. The wing hatch and [open locker](refit/fittings-shelf.jpg) fit their objects. Dock exits follow the painted openings. [Door, locker and crate checks](refit/fittings.log) include all three exits both ways. [Old save](refit/resume.log) keeps the hat, stairs and passcode and moves feet clear of the new ship. [Landscape](refit/landscape.log) checks all eight menus and the one-time card. [Portrait](refit/portrait.log) covers the switch, drains and hidden rooms. [Phone](refit/phone.log) checks Pip. [Zoom](refit/zoom.log) keeps the staircase visible.

### Fresh visits during the correction

Four fresh AI visitors used only the visible game and touch input. They had no code or solutions. Their reports and screenshots show successive stages before fixes.

- [iPad](refit/ipad/notes.md) completed the repair and tried the wrong exit. Clarified the onward direction and adjusted card alignment.
- [Phone](refit/phone/notes.md) found a moving shield target and confusing text about Jo’s position. Checked [rotation, stationary targets and resume](refit/shield.log). Fast taps still need device testing.
- [Explorer](refit/curious/notes.md) found the samples unaided. After being asked to try more actions on the crates, the player found the stairs. Count that separately. Corrected [Bag text](refit/bagfit.log) and the message for leaving an item.
- [Second phone](refit/last/notes.md) found the hat, wrench and Pip clue. Fixed repeated ship text, visible message fragments and Look behind or under returning just a label. Small objects still need precision in full room. Zoom can crop names at the edge. Check reward spacing on real iPads.

The [Tally movement comparison](refit/motion.log) matched 204 timed samples. [World tests](refit/world.log) · [Walk and menus](refit/smoke.log) · [Items](refit/items.log) · [Storage](refit/storage.log). These tests cannot judge how new art fits. Chromium touch viewports only. No pupil or hardware test.

Run the build below and use the modes in check.py. For resume serve the original Pages file as /before.html and this export as /kis-dev/fg/ on loopback port 4188 with FG_LOCAL=1. Run the link check with revision 4d0fd7db. The original evidence and publication instructions below describe [the earlier revision](https://github.com/christopherfi-dev/galaxy_math_quest/tree/805a9cca/checks/kis01/archive/2026-12-23-fg).

## What changed

- F1 and G1–3 paint the Arrival Dock, Shield Bay, Crawl Tunnel and Old Store. The other six sheets provide 36 objects and states. The monitor, ship, poster, ladder, grilles, chest and curtain still change in play. The drains show their contents on inspection. The switch can be used independently of moving the crate.
- Eight crates use the same closed image. Four are stacked, four sit against the foreground wall. Children can inspect a label and choose Push, Open, Take or Leave. Six contain ordinary supplies. One slides along the wall. A different one opens. Leaving the card for later works, and taking it triggers the existing rare card reveal once per cadet. The rejected Dining Hall attraction is absent from this guest.
- A hat, button, ball, bird, pencil and spoon have short descriptions and can stay in the Bag without giving quest progress. Pip’s revised reminder is included. The remaining rooms keep earlier art until further returns. Shield uses its existing displays pending H. No changes to the approved maths, battle rules, standard deck or class accounts.

## Evidence

[First visit](player/notes.md) · A fresh AI player used the visible game without instructions about secrets, hints or access to the code. They noticed the hat, followed Jo’s request and worked out how to help the robot. Neither crate discovery came up during that visit. This tells us a short visit can pass them by. It does not tell us how easily children will find them later. The player tried the earlier fit of the same art, before the hat moved to clear the lid, the chest and coil were lowered, and standing positions were adjusted. Keep their rescue feedback for Marc. The 15 approved tasks stand.

- [Landscape](landscape.log) · [Ordinary supplies](landscape-ordinary.jpg), [same commands](landscape-sample.jpg), [opening](landscape-opened.jpg), [reward](landscape-reward.jpg) and [Bag](landscape-bag.jpg). All eight labels were distinct. The explicitly chosen card persisted after reload. A repeat visit offered no second card.
- [Portrait](portrait.log) · [Wall](portrait-pushed.jpg), [Shield Bay](portrait-shield.jpg), [inspection](portrait-well.jpg), [tunnel](portrait-tunnel.jpg), [store](portrait-store.jpg) and [return route](portrait-ladder.jpg). Checked the map before entering hidden rooms, darkness before the switch, the ladder both ways and the return walk. The first test expected Back to the room on a drain. Its picture has a Leave button. The corrected run used that button.
- [Phone](phone.log) · [Commands](phone-menu.jpg), [Dining Hall](phone-dining.jpg), [reminder](phone-note.jpg) and Pip’s recognition after reload. Small objects benefit from Zoom +. These are Chromium touch viewports. Physical devices and classroom play remain untested.

## Reproduce

Use the archived [F](originals/KIS-F.zip) and [G](originals/KIS-G.zip) with the [existing compiler](../../connected/paint/atlas.js). Run `python3 -B textures.py` to compile again or use the checked textures. [Input digests and crop boxes](compile.log). Run `python3 -B build.py` for [Station.html](Station.html) from the pinned [locker guest](../2026-12-23-locker/Locker.html), [room objects](station.js) and [paint changes](paint.js). [Export digest](build.log).

Run `python3 -B check.py landscape`, then repeat with `portrait` and `phone`. The default test loads the export offline. The portrait rerun used FG_LOCAL=1 with the same file at the loopback path in [check.py](check.py).

## Publication

[Pages revision 45c17aca](https://github.com/christopherfi-dev/galaxy_math_quest/commit/45c17aca9ae71145a232effa35b829600a2f2600) · [Deployment](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51293112652) · [Path and digest](publish.log) · [Versioned phone check](link.log).

Run `python3 -B check.py link 45c17aca` with the Pages commit and parent fetched. It verifies that only docs/kis-dev/fg/index.html changed, compares that exact blob to the tested [development export](https://github.com/christopherfi-dev/galaxy_math_quest/commit/71d2aca6e2324116f75825524d4b71942416a17f), then runs offline at the versioned URL.
