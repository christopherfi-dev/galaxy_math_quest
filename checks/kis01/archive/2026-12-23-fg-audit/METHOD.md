# What was tested

23 December 2026 · Conductor · [Findings](README.md) · [Independent visits](PLAYERS.md) · [Rooms](ROOMS.md) · [Jobs](TRAINING.md)

## Revision and scope

- Instructions and earlier evidence at [864345b4](https://github.com/christopherfi-dev/galaxy_math_quest/commit/864345b4f34ece888258bc611a25854c33100b0f), branch `codex/tally-build-07`. Read the handoff and Marc’s full *Chat total* document. The [public copy](../../../tally07/CONVERSATION.md) excludes private material. Current instructions govern.
- The [requested Pages URL](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v=973a4518) returned HTTP 403 here. Extracted [the publication file](https://github.com/christopherfi-dev/galaxy_math_quest/blob/973a4518a321164053a1dd65be8b3d02d05326f5/docs/kis-dev/fg/index.html) from Git. Compared the bytes with [Station.html](../2026-12-23-fg/Station.html). Both SHA-256 values were `0d2fa7add2c6de69197ed087d0c0ec11b99688cb1bbbc507f71a9ca06d1d2cdf`.
- Served just that file at `http://127.0.0.1:8497/Station.html`. Some initial guided checks used request interception to supply the same file offline. No build, remote save, real account, class action, release or change to a game. The actual CDN response, caches and state on Marc’s phone remain unverified.

## Before guided testing

Four separate agent starts with no parent history and four empty Chromium touch profiles. No code, DOM, answer key, hints, story targets, other reports, quotas or grading. Each player saw only its own screenshots and could tap, wait, swipe, type, rotate and reload. The free-play brief, in substance, was to try this game on the assigned screen, follow their own interests, say what felt right or wrong, what surprised them, what they would tell a friend and what they wanted to do next. Each could return to its own save. Player visits were staggered. The Conductor had the handoff, played on a fifth isolated screen before solution review and kept guided testing separate from each player.

| Image prefix | Simulated viewport | Record |
|---|---|---|
| 1 | 1024 × 768 landscape | A, shield training and return for the robot |
| 2 | 1180 × 820 landscape | B, ship, equipment and locker |
| 3 | 768 × 1024 portrait | C, rescue, personal mystery and engine jobs |
| 4 | 390 × 760 phone | D, Jo, rescue, locker, robot and plugs |
| 5 | 1024 × 768 landscape | Conductor’s first play |

[Selected original frames](evidence/) accompany the reports. The [touch controller](tools/touch.py) used one Chromium process per player with device scale factor 1. No one was instructed to find a particular thing. The summaries are paraphrases. Playthroughs are observations of AI behaviour, never pupil testimony.

## Guided coverage

I inspected screens and used targeted taps, selectors, direct game actions and isolated synthetic states for repeatable probes. I consulted the [earlier review](../2026-12-23-fg/README.md#dock-and-shield-bay-follow-up) after free play. Fixtures can establish what is available in a given state. They cannot establish whether someone finds a path unassisted.

| Area | Devices and states | Logs |
|---|---|---|
| Public circuit | 1024 × 768. Dock ↔ Shield, Dining, Navigation. Shield ↔ Engine and Weapons. Dining ↔ Engine and Survey. Survey ↔ Launch ↔ Navigation. Checked locked Power then Navigation ↔ Power after cargo. Both directions across separate runs. | [Circuit](tools/logs/map3.log) · [Power](tools/logs/alloc.log) |
| Hidden routes | 768 × 1024 and 1024 × 768. Stairs before light and light before stairs. Tunnel ↔ Dock and Store, Store ↔ Survey, Launch ↔ Trophy Room. Locked, opened, refused, returned and reloaded. | [Portrait](tools/logs/portrait.log) · [Objects](tools/logs/deep2.log) · [Commands](tools/logs/verbs.log) |
| F/G rooms | 1024 × 768, 768 × 1024, 390 × 660. Close, far, room approaches, before and after. Zoom at 390 × 614 and 393 × 694. Switch, green button, ordinary supplies, samples, crew, former robot and vent awards. | [Paths](tools/logs/paths.log) · [Supply labels](tools/logs/landscape.log) · [Phone](tools/logs/link.log) · [Crew](tools/logs/talk.log) · [Repair](tools/logs/robot.log) |
| Locker | 1024 × 768, 768 × 1024, 390 × 614. Visit order, wrong guesses, different cards, shelf, reload and recognition. | [Photo](tools/logs/pipphoto.log) · [Shelf](tools/logs/pipshelf.log) · [Early](tools/logs/pipearly.log) · [Portrait](tools/logs/pipportrait.log) · [Phone](tools/logs/pipphone.log) |
| Layout | Turn during Jo, partial Firefly transfer, Bag single item and ten-item test, touch swipe, menu and tab centre. Asteroid retry at seven sizes. | [Repair](tools/logs/shield.log) · [Swipe](tools/logs/swipe.log) · [Rotation](tools/logs/turn2.log) · [Keys](tools/logs/sizes.log) |
| Training | Shield and Engine earned separately from zero at 1024 × 768. Weapons jobs in distinct tests including a two-job run, plus fitting from three stored credits. Later jobs mixed direct and staged saves. Power Allocation via Cargo, Circuit and Emergency Power with prior credit. Layout samples from 320 × 533 to 1180 × 820 and 820 × 1180 on selected later jobs. | [Shield](tools/logs/qualify.log) · [Engine](tools/logs/engine2.log) · [Nia](tools/logs/weap2.log) · [Cargo](tools/logs/cargo.log) · [Last card](tools/logs/air.log) · [All logs](tools/logs/) |
| Comparisons | Unchanged student client at 1180 × 820 and Tally demo at 1024 × 768, extracted at publication revision. Offline intercepts. Disposable student client state, synthetic lobby. In Tally placed a test cadet in Greenhouse with power off and disabled reading pauses for the comparison only. Tried the vent before power and Nok’s locker with a cup and then a key card available. Wrong item stayed in Bag. | [Tally](tools/logs/tally2.log) · [Class rules](tools/logs/class.log) |

A new save gave a different Firefly problem from my first one. The room arrays also varied. I sampled variation without testing its distribution. The reading check included a local synthetic read-aloud of [16 excerpts in context](tools/lines.txt) using [eSpeak NG](tools/voices.py). This did not exercise a real iPad voice.

### Limits and reruns

The older script expected Pip to offer the finished part immediately. His actual first reply is saved [here](evidence/engine-pip.jpg). The rerun chose Engine training. The old phone coordinate for the Weapons exit missed the new threshold. Both positions are in the [room review](ROOMS.md). Early driver stops involved a still-open menu, changed button names, a pending card in a staged save and offline resource routing. I corrected the drivers and reran those routes. The evidence logs cover the completed runs. Older driver headers with a locker or F/G URL ending in `v=local` are inherited print labels. They do not indicate a live request.

Remaining checks include Safari and real finger reach, device speech, keyboard and scroll behaviour, transition smoothness, every possible old save and reward interruption, all synonyms, every edge of every doorway, the optional cargo ship round, a full continuous five-part run, launch, server battles and actual pupil interest on a later day. The prior sampling cannot close these. Keep Marc’s verdict separate.

### Repeat selected checks

Use Python 3, Chromium, Playwright (tested with 1.62.0 and Chromium 156) and GNU patch. In a full checkout at the audit revision run the following from this directory. The [adapter](tools/prepare.py) copies the archived **Python tests** to a new scratch path and verifies the game digest. It creates links to the unchanged archive. No build or write to the archive. Use an empty loopback port and stop the server afterwards.

```bash
work=$(mktemp -d)
python3 tools/prepare.py "$work/run"
cd "$work/run"
python3 -m http.server 8497 --bind 127.0.0.1 --directory guest &
server=$!
trap 'kill "$server"' EXIT
sleep 1
python3 -B sizes.py
python3 -B check.py portrait
python3 -B routes.py map
python3 -B routes.py deep
python3 -B physical.py
python3 -B journey.py Station.html engine --out engine
```

Other check.py modes used were sight, upright, small, landscape, phone, cells, talk, paths, shield, returning, bagfit, link and zoom. The locker.py modes were photo, shelf, early, portrait and phone. Other journey.py modes were qualify and alloc. Run extra.py with label, weap or bag. Run turn.py, walk.py, verbs.py and robot.py without arguments. Run the test.py in each of air, cargo, circuit, coding-finish, fuel-log and scout with `--final`. Run ammo/test.py with and without `--tablet`, target/test.py and target/model.py without flags. Raw deals and cards vary. A script knows the game state and can read the right values. Only the visits above assess unaided choices.

The separate comparison harness [compare_run.py](tools/compare_run.py) uses a development checkout at /workspace/audit and a publication checkout at /workspace/published, with modes class and tally. The visit controller uses /workspace/screens. These paths are specific to the audit machine.
