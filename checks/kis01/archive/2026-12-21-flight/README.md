# A cadet’s first question and first ship part

21 December 2026 · [Cast and playable story](../../connected/FIRST_DAY.md) · [Roadmap](../../ROADMAP.md) · [Conductor](../../CONDUCTOR.md) · [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Public KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/)

**Private review only.** [Cadet](KIS-Cadet.html) is a separate save for a first visit. [First Day](KIS-First-Day.html) and [Station](KIS-Station.html) keep their previous slots. Each link in the repository is an archive file. Serve the matching file at each route in [files.tsv](files.tsv) for the private preview. Never clear the other two slots to show the introduction. [Byte checks](preview.log) cover all seven routes. No change to Pages, live accounts or class data.

**Question for a real player.** Let them choose a cadet and a route. When they stop, ask “What changed because of something you did?” If they earn something, ask “What did you get? What do you still need to fly?” Keep the information below away from a first-time player.

[<img src="final/390-ask.jpg" width="166" alt="A first question about the island">](final/390-ask.jpg)
[<img src="final/390-water.jpg" width="166" alt="Sal remembers water">](final/390-water.jpg)
[<img src="other/390-book.jpg" width="166" alt="The starter card in the book">](other/390-book.jpg)
[<img src="other/390-installed.jpg" width="166" alt="The installed Standard Shield">](other/390-installed.jpg)

## Two visitors, no source or route

Each independent AI player received a [screenshot and touch interface](player.py), with no code or solution. They played different candidates. The second was asked to try to earn something for the ship. They are evidence of possible interpretations. Neither is a pupil or a complete unaided playthrough.

- [First visit](visit/observations.md) · [65 screens and touches](visit/taps.tsv) · [exact game](review-a.html). Zippy Dragon’s pilot understood the five-part goal. The request for help sent them under a wing and away to Launch. They plotted Scout’s route, noticed the boot and tried all three Star Map flights. They could not tell whether the three lights earned a part. They found Sal through Hint, remembered the water question and wanted to investigate the green dots.
- We changed the ship action to **Help Shuttle 3**, named the ship that needs repair and made the practice limit explicit. Control now has a clue about Sal in Survey. The final line points directly to [the visible jar](jar/control-water.jpg). An earlier version mentioned a radio that the drawing did not show separately.
- [Second visit](second/observations.md) · [38 screens and touches](second/taps.tsv) · [exact game](review-e.html). Golden Navigator’s pilot went to Coach Rae, returned to help Shuttle 3, [earned Triple-Ten Wall](second/029.jpg) and correctly distinguished one mark from a finished part. They then recognised the island in the Dining Hall and reached Sal. Both visitors picked water. Only a scripted route exercised the hill.
- Both visitors tried tapping rooms on the map. They worked out the correct door from the layout. The [updated map](final/390-map.jpg) explains walking. After one or two jobs Mission now keeps a clue available. These last edits received scripted checks. A fresh pupil has yet to try them.

## What review changed

| Review | Finding and correction |
|---|---|
| [Grade 3 reading review](audit/reader.md) | Identify explorer Sal, give the child a visible place to find the answer, preserve Jo’s welcome when a ship is named and explain why the child’s ship can help another shuttle. |
| [Independent audit](audit/findings.md) | Jo’s two taps could sound like permission to launch. Her greeting now follows actual progress. An Earth reply can teach the knock. A previously repaired grid changes her reply. [Jo checks](audit/retest/jo.log) used synthetic milestones. |
| [Lost choice](audit/choice.log) | A second tab could erase a saved Nova and replace it with Standard. A return to Rae could also hide the reveal. Both the pilot and the story now reject older writes. Reopen the same result at Rae and take it to the dock. |
| [First retest](audit/retest/findings.md) | Merely loading a fresh dock in another tab could pause the original. Initialising the host’s empty job record at entry resolved that false pause. [Independent retest](audit/retest/findings-e.md) and [repeated check](audit/retest/final.log) cover ordered actions across two guest tabs. Simultaneous writes and signed-in devices remain open. |

## Checks with known actions

- [Opening](final.log) covers eight portraits, the introduction, a skipped story, Later, a name change, the map and repeat visits at 390 × 844, 768 × 1024 and 1024 × 768. An [earlier upgrade run](upgrade-check/first.log) failed a position comparison without recording the numbers. Both images showed the same room. The test now waits for the walking animation to finish and prints exact room, position and box rows before and after loading. [Repeat on the packaged build](upgrade.log). Do not infer that every older save is safe.
- [Crew](crew.log) and [Jo](questions.log) cover the [hill](crew/sample-hill.jpg), [water](jar/sample-water.jpg), [skip](crew/sample-skip.jpg), a [revised answer](crew/note.jpg), [Kit’s sketch](crew/sketch.jpg), [Lou’s return](crew/boot.jpg) and the two helmet stories. The photo flag and several radio and ownership checkpoints were supplied. No optional exchange is a condition for earning the Shield.
- [Repair first with Lucky Draw](qualify.log) and [grid first with Standard](other.log) completed all three real jobs by scripted taps. Recover a card before opening it, inspect [why the cadet got it](qualify/1024-book.jpg), return to Rae after Later, install at the hull, test and reopen [My ship](qualify/1024-my-ship.jpg). The optional lesson changes the chance from 2 in 10 to 4 in 10. It never guarantees Nova. [Waves](waves.log) and [the second grid](share.log) include changed answers, re-entry and the duplicate award check.
- [World and Shield models](models.log), [Power](power.log) and [routes](solo/routes.log) cover 72 passing Node tests. Separate scripted screen checks cover [Scout](solo/Signal.log), [Star Map](solo/Star-Map.log), [Emergency Power](solo/Air.log) and [Battery Swap](solo/Swap.log).

## Recover or repeat

From this branch in a full checkout, work in `checks/kis01`. The packer checks the Tally client against [the pinned revision](../../../../mechanics/preview.py). No network, credentials or classroom state are needed to play an assembled guest. The scripts use Python, Playwright, Chromium and Node.

```sh
mkdir -p /tmp/kis
python3 -B connected/pack.py --fresh /tmp/kis/cadet.html
python3 -B connected/pack.py --arrival /tmp/kis/arrival.html
python3 -B connected/pack.py /tmp/kis/station.html
python3 -B connected/opening_check.py /tmp/kis/station.html /tmp/kis/cadet.html /tmp/kis/start
python3 -B connected/cast_test.py /tmp/kis/cadet.html /tmp/kis/crew
python3 -B connected/conversations_test.py /tmp/kis/cadet.html --width 390 --out /tmp/kis/jo
python3 -B connected/check.py /tmp/kis/cadet.html qualify --leave-before-test --out /tmp/kis/draw
python3 -B connected/check.py /tmp/kis/cadet.html qualify --grid-first --standard --width 390 --out /tmp/kis/standard
node --test connected/shield-award.test.js shield/{repair,asteroids,grid}/model.test.js ../../mechanics/world.test.js power/{air,swap}/*test.js navigation/signal/route.test.js survey/routes.test.js
python3 -B archive/2026-12-21-flight/audit/retest/compare.py /tmp/kis/cadet.html
python3 -B archive/2026-12-21-flight/audit/retest/dock.py /tmp/kis/cadet.html
```

**Evidence by revision.** A is [3d1dc99](https://github.com/christopherfi-dev/galaxy_math_quest/commit/3d1dc99734253ffaf0c84b212f48b6d43e433065) with draw and the first visit. [B](flight-b.html) supplied the first Standard check. [C](review-c.html) is the first tab guard and [D](flight-d.html) has the early opening edits. [E](review-e.html) at [1b48910](https://github.com/christopherfi-dev/galaxy_math_quest/commit/1b48910da6d5f510937ea9a5eb1bf0d479ca52db) supplied the second visitor, crew, questions, main, other, waves and share. [F](review-f.html) adds the map and Mission cues and supplied final and qualify. [verify.py](verify.py) checks that only the two jar lines changed from F and that the three packaged guests differ only by save slot. [Jar retest](jar.log).

**Release limits.** One part can be earned and installed. The other four, full personal deck, departure, classmate battle, final painted rooms and character poses are pending. Keep KIS-01–03 open for actual visual, movement and pupil comparisons with Tally.
