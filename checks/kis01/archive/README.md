# KIS development history

[Current work](../TAKEOVER.md) · [Design process](../../../WORLD_DESIGN.md) · [Permanent review register](../../tally07/REVIEW_LOG.md) · [Tally reference](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [KIS 07 reference](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/)

Start on branch `codex/tally-build-07` of `christopherfi-dev/galaxy_math_quest`. This history explains **why** the design changed. The register gives the tests and counterexamples. Use the named Git revisions for the files as they were then. The default branch and Pages can move independently.

## 19 December 2026 · From KIS 07 to the connected walk

| Revision | What prompted the change | What to recover |
|---|---|---|
| `9bcd202` → `ba5730f` | The owner saw floating crates, a wall crossing and different walking even after automated success. | [Movement](2026-12-19/01-walking.jpg), [door](2026-12-19/02-doorway.jpg), [crates](2026-12-19/03-crates.jpg), [robot](2026-12-19/04-robot.jpg), [locker](2026-12-19/05-locker.jpg), [clip](2026-12-19/walk.mp4). Keep KIS-01–03 open. |
| `1fd94e0` → `79a2883` | A room full of labels removes the chance to notice, try and return. Other cadets should have their own lives. | [Three proposals](2026-12-19/KIS-three-designs.pdf), [cadet comparison](2026-12-19/KIS-cadet-test.jpg), [opening prompts](2026-12-19/KIS-opening-prompts.txt) and [reference pack](2026-12-19/KIS-opening-Gemini.zip). Draft illustrations only. |
| `f075e3e` → `55c8e28` | A day in a working school gave each person a reason to be there. Short optional questions keep control with a reader learning English. | [Branching story](../story/README.md), [four maps](../maps/README.md), [first Dock draft](../arrival/README.md). |
| `dde521d` → `87c1757` | Build once against Tally's actual walker. Check feet and interruption as well as success. | [Mechanics](../mechanics/README.md), [storage](../mechanics/storage/README.md). |
| `6a867da` → `cbb6772` | A lift moving can hide a lucky guess. Record which mathematical decision the student made. | [Job review](../flight-checks/REVIEW.md), [starting skills](../FOUNDATIONS.md). |
| `6aa08fa` → `46fc9f5` | A jar can be useful before a child knows why. Allow refusal and either discovery order. A missed doorway tap led to a larger usable threshold. | [Object study](2026-12-19/KIS-Between-flights.html), [revision](2026-12-19/KIS-Between-flights-revised.html), [Dining Hall](2026-12-19/KIS-Dining-Hall.html), [walking study](2026-12-19/KIS-Dining-Hall-walk.html), [retest](../crew-mess/walk/RETEST.md). |
| `83187c7` → `e0de45e` | Pupils liked Tally’s secret vent. A two-way ladder now saves three crossings. An early tester also got into the tunnel in the dark. The guard was restored and retested. | [Exact connected build](2026-12-19/KIS-connected.html), [map](../connected/Student-map.pdf), [adult guide](../connected/Station-guide.pdf), [test results](2026-12-19/evidence/) and [rebuild instructions](../connected/README.md). |

### Recover the files without this conversation

The [manifest](2026-12-19/files.tsv) maps the 27 initial download names to repository paths and SHA-256 checksums. Fifteen files were added from the working archive. Twelve already matched tracked files. Download raw HTML or open the saved file from a local web server. GitHub's file viewer does not run the game. Use `python3 checks/kis01/archive/verify.py` from a checkout of the archive revision. If a working file has changed, check it at the revision where its manifest was added. See `git log -- checks/kis01/archive`. The [historical scripts](2026-12-19/sources/) include early experiments and old workspace paths. Use the current build instructions for replay. The connected PDF generator lives in [maps.py](../connected/maps.py).

**Known gap.** The released HTML at `048902c80877b107cdb98a1eea1c03495ba662db` is separate from the editable KIS 07 integration bundle. The original `560ec5597b81ed26c7b3dc8a9346bd2226341f0a` could not be found by GitHub commit lookup, in this workspace or by bundle name in connected Drive. The old KIS development branch points to KIS 02. See the [handoff](../TAKEOVER.md) for recovery instructions. Preserve the full source if recovered. No private chat transcript or identifiable pupil records belong in this archive.
