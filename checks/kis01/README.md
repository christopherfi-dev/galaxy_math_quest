# KIS Station 01 • Grade 3 opening repairs

Private playtest candidate based on `codex/tally-integration-07` at `b7d54328`. The playable source is [the preview](../../docs/next/index.html) and its [prototype](../../prototypes/kis_station_sketch.html) is identical. Use the [matching PHP candidate](../../engines/gmq-world/server/README.md) for signed-in tests. The class page and standalone Tally demo remain separate.

## What counts as a useful first try?

Let the child choose a repair. Before demonstrating a control, ask “What are you trying to do?” Record what they saw, what they tried, what help they used and what they changed. A child who can explain a solution but cannot enter it has found an interaction problem. Keep their observation separate from a saved completion or teacher confirmation. For a second example, change just one thing and ask for a prediction. Counting, drawing and grouping are valid strategies.

The [role guide](../tally07/roles/README.md) and [register](../tally07/REVIEW_LOG.md) govern the trial. Use the owner's current decisions and latest Chat total record when older examples disagree. Each assignment below has a separate question and a repeatable check. These are working constraints, still open to review.

- **Quest and Conversation** follow what the cadet knows after the full opening, Skip, Later and return. Earth needs evidence about possible homes. A storm damages the ship. Each part restores more of Voltara's broken call. Later, the signal at Tally motivates an investigation. A mysterious current pulls the shuttle off course. Keep the cause and any connection unknown.
- **Play** checks what the child can see, choose, decline and recover. From My ship, follow a chosen repair, leave it, return through the same door and resume. Try leaving a tool and returning for it. All 18 KIS secrets are optional.
- **Maths** identifies the decision in each row below. A hint may clarify the situation without doing the remaining work. Ask the child to explain a changed example before inferring a skill.
- **Systems** checks acceptance, attempts and help after Leave, reload and a second tap. Separately check that only the owner gets pending saves and only permitted information appears across class screens. Use fictional accounts.
- **Independent Audit** repeats a route on the exact packaged version, including a short introduction, a missed check and an interruption. Compare the observed words, touch targets and saved result with what the child expected. Record contrary evidence under KIS-01 through KIS-03. The author cannot certify classroom readiness.

## Fifteen repairs

| Repair | What the child decides | What to change or ask on the second try |
| --- | --- | --- |
| Asteroid Field | Count an array for each incoming wave. | Change the row length. How did the child keep track of groups? Leave a wave and return at the panel. |
| Energy Grid | Find the total, share it again after a failure, then compare one section before and after. | Use three groups of four, then three of six. Ask which groups the old picture shows. A signed negative entry must stay negative. |
| Shield Calibration | Use every token and give five sections equal shares. | Move one token to another section. What stayed the same? Try Put and Take with an empty pile. |
| Alien Artifacts | Count the four kinds and set each dial. | Change one count. Watch where the keypad puts the next digit. |
| Alien Species | Draw one square per alien, compare the largest group with another and find the difference. | Swap two counts. What can the scan tell us? Check that the pad submits the difference. |
| Star Map | Paint all stars with at least three of each kind. Add the radiation of the ringed stars. | Check the counts. Repaint one star on the route and one off it. Which change matters? |
| Weapons Coding | Light every odd number and leave every even one dark. | Try the hidden pattern on its own. Which numbers still matter? |
| Ammo Count | Decide which racks need a spare to complete their pairs. | Change a rack from five to six. Ask what became of the unpaired shot. Watch whether feedback lets a child guess by colour. |
| Target Practice | Tap one of nine circles for each throw. Add the actual hits and choose when to stop so two cannons share an even total from 32 through 40. | Try an odd total in range and both endpoints. Change one hit. Ask if the next throw is worth the risk. Direct hits are standard. The optional bouncy ball can land next door. |
| Fuel Calculation | Start both routes with the same fuel, record each balance and choose a route that lands with at least 10 units. | Vary a cost until the safe route changes. Check the child sees the scroll instruction and the single refill. The plan is recorded in the log. The flight sequence is shared. |
| Coordinate Plotting | Find each day's position, across then up. Tracing is optional. | Give a correct final tap with an incorrect earlier entry. Can the child locate and change the day? |
| Cargo Load | Pack seven items totalling 30 tons with both vital supplies. | Compare a correct sum with a missing supply against a correctly weighed overload. Accept every legal selection. |
| Circuit Connection | Match each digit to its place in two rounds. | Swap tens and ones. What does the connection count tell us? Can the child remove a wire? |
| Power Allocation | Make the four amounts using 4,460 units with only two thousand blocks. | Ask which system could take ten hundreds instead. Try another valid distribution. |
| Emergency Power | Read the blocks and send an exact amount twice. | Break a different block or return one. Ask which blocks are left for the second request. |

The teacher switch offers physical versions of Shield Calibration, Star Map, Target Practice and Power Allocation, plus Voltara's last activity. For the wall game, hang nine numbered circles, mark a safe throwing line and record the actual hits. Let the child decide when to stop. Record throwing accuracy separately from the addition and sharing decision.

## Repeat the checks

Run from the repository root with Node, Python 3, Playwright for both languages and Chromium. The PHP test uses an in-memory PHP 8.3 runtime and needs local loopback access. Use a disposable directory for fixtures. These commands never need a school login.

```sh
export CHROMIUM=/usr/bin/chromium
game=docs/next/index.html
cmp "$game" prototypes/kis_station_sketch.html
node checks/parse_check.js "$game"
for check in story play target credit; do
    python3 "checks/kis01/$check.py" "$game" || exit 1
done
node checks/kis01/activities.cjs "$game"
node checks/station_online_test.js
node checks/kis01/classes.cjs "$game"

npm ci --prefix checks/tally07/php-test --ignore-scripts
node checks/kis01/server.mjs
folder=$(mktemp -d)
cp engines/gmq-world/server/api/gmq-world-*.php engines/gmq-world/server/api/shipnames.json docs/battle/cards.json "$folder/"
GMQ_PHP_BRIDGE="$PWD/checks/tally07/php-test/test.mjs" GMQ_API="$folder" node checks/kis01/classes.cjs "$game"
```

The activity probe measures first views at three sizes and exercises the dials, graph and racks. Set `KIS_SCREENS` to an empty directory for local screenshots. Target has a separate four-size test. These probes use synthetic states, some direct placement and generated answers. Some runs suppress overlays. A layout measurement alone cannot establish whether pupils noticed a requirement.

## Before inviting another class

Use a separate origin and a private PHP test installation. Check two synthetic classes, the same alias, two iPads, a connection loss before sign-out, a second login and a later return by the original owner. Keep the original browser data. Pending work can remain on that device and a conflict with a newer server save needs manual review. Guest progress is visible on the same device. New classes start with sharing off. Review existing class settings and test ship-only labels, live play and score visibility during a match. Older tests that assume an open room require explicit opt-in in the test fixture. One Commander account administers every class on that installation.

Repeat with normal rewards and Safari's keyboard. Observe the first unprompted action, any scrolling, the reason to travel, a changed maths example and what the child wants to discover next. Keep open the wider story decisions, including how the eventual home choice uses the collected evidence. No pupil or school installation was part of the automated checks.
