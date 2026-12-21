# KIS Station · Two parts on the same ship

[Play the development guest](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Roadmap](../../ROADMAP.md) · [Conductor](../../CONDUCTOR.md)

Marc asked to play the developing station on GitHub Pages while working on the Gemini sheets. The public link launches the cadet guest in a browser. It uses that browser’s local save. Opening the page in another browser, on another device or in Cloud gives a different save. No classroom accounts. For this release the station uses temporary room art. The [painted Dining Hall](../2026-12-21-painted-breakfast/README.md) remains a separate test.

## What a pilot can do

Choose a cadet, travel with Jo or skip, and name a ship now or later. Walk through nine public rooms. The three hidden places, conversations and optional cards are still there. The lessons for Weapons, Navigation and Power can be tried. Departure and classroom battles are still ahead. Check **My Ship** for both courses. The child can finish them in either order and can still leave a task to explore.

| What changes | What it means |
|---|---|
| Three lamps on the Survey map | Each safe flight lights one. Landing back at KIS on the third flight earns one Engine mark and one starter card. |
| Three marks with Pip | The plug test, cooling all four pipes and the Star Map earn one Engine Core. Extra water settings and refilling the tank are optional. |
| Three marks with Coach Rae | Repairing Shuttle 3, stopping the four waves and restoring the first backup grid earn one Shield Generator. |
| A person offers four versions | Compare HP and AP. Standard is certain. Lucky Draw saves one random result before the card orbit and reveal. Later stays available. Only Rae can change the odds, once. The displayed bag reflects earlier installations. |
| Two visible parts on the named ship | Walk back to the hull to add each one. Test the engine or shield on the pad. An added part gives no extra starter card. The ship still needs three other systems. |

## What we learned

The maths reviewer recommended saving the first submitted work. Only the initial pump setting contributes to the heat record. The route log distinguishes a correct sum over the tank limit from an incorrect sum. Reopening, Help during an extra test or a refill cannot change that first record. The original activity keys remain in the save.

[Independent visitor](visit/observations.md) · [73 screens and touch log](visit/taps.tsv) · [First candidate](trial-a.html). One AI player with no code, route or answer key completed the journey. They left after the first lamp, understood the difference between the flights and the tasks and got their reactor running. They missed moving Pip three times. They also read the gold extra test as compulsory. The final build lets **Actions** approach the current person, gives Pip a steadier position, makes the return button primary and shows the total for the whole ship once. Compare [earlier Heat Scan](reverse/390-pipes.jpg) with [the release](phone/390-pipes.jpg). Ask a pupil to explain the lamps, 3 of 3 and 2 of 5 in their own words. No pupil or physical iPad acceptance is implied.

| Check | Evidence |
|---|---|
| Original candidate | [Plugs first, Lucky Draw](first.log) · [Survey first, Standard](reverse.log) · [Shield and its one-time lesson](shield.log) |
| [Second candidate](trial-b.html) | [Touching Pip and drawing](b/final.log) · [Actions and Standard](b/actions.log) · [Card orbit](b/final/1024-spin.jpg) |
| [Release](KIS-Cadet.html) | [390 × 844 touch journey](phone.log) · [Actions](phone/390-actions.jpg) · [Choices](phone/390-choices.jpg) · [Engine running](phone/390-test.jpg) |
| Save recovery | [Fixture and method](upgrade.py) · [Output](upgrade.log) · [Two pending](two-choices.jpg) · [Adding the second](two-installed.jpg) · [My Ship](two-on-ship.jpg) |
| Rules | [79 model tests](models.log) include all six job orders, both installation orders, old task titles, ten draw positions, secret and starter card accounting. |

The recovery check loaded the first Pages file locally, supplied [completed activity records](b/actions/completed.json) from a touch journey and seeded a pending Shield draw. It switched the same browser origin to the release. It checked credit and the old choice before seeding a Standard Core reservation, then installed both by touch and reloaded. That test isolates migration and the dock. It does not simulate a child earning both parts unassisted.

## Public check

[Live browser test](pages-smoke.py) · [Result](public.log) · [Arrival Dock](pages-dock.jpg) · [My Ship](pages-ship.jpg). The public response matched the archive at the plain URL. A first automated tap on More was [blocked by the arrival reading card](blocked-menu.log). Dismissing the card normally allowed the menu to open. At 390 × 844 the room occupies a narrow strip and My Ship scrolls down to show both records. The top row of the menu is partly out of view in that position. Check touch accuracy and return to the menu on actual phones and iPads, in portrait and landscape. Preserve the walking scale comparison with Tally.

## Reproduce and publish

- The [development source](https://github.com/christopherfi-dev/galaxy_math_quest/tree/1abc78aaea201952073577c6cbc825c5587e1f36/checks/kis01/connected) is on `codex/tally-build-07`. The game and tests are archived together here. With the archived verification scripts and this revision of the mechanics, run `python3 -B rebuild.py` in this folder with Git history available. It takes the pinned Tally client from Git and the embedded guest sprites from the [earlier game](../2026-12-21-flight/KIS-Cadet.html). [Byte comparison](rebuild.log).
- With Python Playwright and Chromium, use `python3 -B ../../connected/check.py KIS-Cadet.html engine --width 390 --standard` and repeat without the two options for the other route. Run `python3 -B upgrade.py` in a disposable copy for the recovery fixture.
- GitHub Pages currently serves `docs` on `claude/trusting-edison-vl78nc`. [First guest](https://github.com/christopherfi-dev/galaxy_math_quest/commit/b1ea7a6052fe71b1c885a61784a03bd5b2890fdf) and [Engine release](https://github.com/christopherfi-dev/galaxy_math_quest/commit/99bc6aa6f3fe17409aaad3a58069cbc82efdee51) changed only `docs/kis-dev/index.html`. The guest has its own storage namespace. Retain it for updates.
- For an authorised development update, check the current Pages source and expected blob. From the repository root use `bash checks/kis01/archive/2026-12-21-engine-core/publish.sh FILE EXPECTED_BLOB MESSAGE`. [The script](publish.sh) fetches the tip, checks the old blob, builds a separate index, guards the single path and uses a normal push. The Engine blob is `b8f119588e28e14edbaafe9ebfcd40edb08ba1b3`. Run [pages-check.py](pages-check.py) with the guest path and new Pages revision, then test the plain link in a clean browser. [Deployed bytes](pages.log).
- Next, check which mathematical decisions qualify for Weapons with Nia across Weapons and Launch Bay. Keep access to the cannon stand, its challenge, choosing a part and clearance to leave KIS distinct. Continue the art checks separately.
