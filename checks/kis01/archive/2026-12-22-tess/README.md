# Tess in the Old Store

[Play the separate guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/tess/?v=0bb7cefe) · [Source](../../connected/tess.js) · [Earlier design](https://github.com/christopherfi-dev/galaxy_math_quest/blob/2ae1f704/checks/kis01/ROADMAP.md#tess-in-the-old-store)

Marc asked for one person with a life beyond a single optional errand. This guest starts at Tess with a separate cadet and story key. The crate and light are already set for the walk out. The phone page uses the same [HTML](Tess.html) as [22d1fc92](https://github.com/christopherfi-dev/galaxy_math_quest/commit/22d1fc921e54e8da1040c1d9ab3c0c0acd40bb32). The normal KIS entry stays where it was. Tess uses an existing cadet image. Lou has short responses to Tess’s story. No new battle card or other character. Reward and acceptance remain open.

## What can change

A paper ship can stay with Tess or go into the Bag with the child's choice of name and a detail from folding it. A secret knock can stay between two people or travel to Lou. A cardboard radio is for pretend play. Tess uses her real radio only for an invited audience. Signal, audience, duet and last landing survive a return. The story has no microphone, live AI, real travel or change to training. Revisit the character to explore other topics. Start a separate browser profile for a completely fresh story.

## Checks and limits

Use Python with Playwright and Chromium. From this directory run `python -B build.py`, `node --test branches.test.js` and `python -B test.py`. From the repository root use `node --test checks/kis01/connected/*.test.js mechanics/world.test.js`. [Build](build.log) · [Model](branches.log) · [Other unit checks](unit.log) · [Final synthetic run](final.log) · [Earlier route](test.log) · [Page checks](publish.log)

The synthetic route shortens reading waits. It checks the opening buttons in two tablet orientations and two phone sizes, restores a saved choice, opens the Bag, uses the ship, tries a pause, a private duet, a code for Lou and a new cadet with a crew flight. [Phone](checked/hello390.jpg) · [Portrait tablet](checked/hello768.jpg) · [Landscape tablet](checked/hello1024.jpg) · [Bag](checked/bag.jpg) · [Private](checked/quiet.jpg) · [Crew](checked/crew.jpg) · [Promise](checked/promise.jpg) · [Lou](checked/reply.jpg). This is a focused check. The 15 training tasks were not replayed. Real iPad, pupil and Marc play remain outstanding.

## Fresh AI players

Each saw pixels and could request taps, waits or reloads through [the viewer](player_view.py). They had no source, hints or target route. The inputs and frames are in the visit folders. Run `python -B player_view.py serve Tess.html NEW_FOLDER` and send `python -B player_view.py send NEW_FOLDER "tap X Y"` from a second terminal.

- [First](visit/one/taps.tsv) chose the clunk and “I miss you.” The player promised to tell Lou, returned by mistake via the boot prints, then found the dock. The map initially showed an isolated Old Store and the reminder still named Jo.
- [Second](visit/two/taps.tsv) opened the staging file during assembly. Its missing Tess handler stopped the first walk. Exclude it from dialogue results. After reloading the player noticed the moving paper and found the ladder. The trial now starts with the tunnel mapped and explains the ladder connection once discovered.
- [Fresh retest](visit/three/taps.tsv) on the completed map revision reached Lou, delivered the same code and got a heart in reply. The visible reminder still named Jo. The final version updates the dock text as well as Mission, and says “Read first…” during the reading delay. The [map](checked/map.jpg) and [visible reminder](checked/promise.jpg) were checked again in the final automated run.

Both players who reached Tess independently chose the same first mystery. How often children find the other routes is still unknown. The two other topics were checked by script. No fresh player saw the final reminder revision.

[Deployment succeeded](https://github.com/christopherfi-dev/galaxy_math_quest/actions/runs/51068956230). The workspace proxy blocked direct HTTP access to the hosted URL. [Phone test](phone.py) loaded the matching Pages file offline at 390 × 844 with normal reading delays. [Log](phone.log) · [After reload](checked/phone-return.jpg)
