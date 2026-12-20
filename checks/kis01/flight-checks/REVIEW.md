# KIS 07 • The rest of the station

[Practice pictures](README.md) · [Teacher sheet](observation.pdf) · [15-job design](../STATION_DESIGN.md) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/)

**Historical KIS 07 comparison.** The [current activity review](../ACTIVITY_REVIEW.md) supersedes the earlier recommendation to keep exactly three jobs per part. Preserve earlier credit until a new rule is agreed. Protect a child's unfinished work before extending the maths. Make the cannon share a pilot decision. Give every pilot a chance to see a group of three. Offer a fuel example if their own route missed the skill. Keep a scaled chart as an extension. None of these needs another compulsory job.

## Leaving for help

**Later connected walk at 7420c9e** · The [five lights](../arrival/FIVE_LIGHTS.md), [two boards](../power/CIRCUIT.md) and [five racks](../weapons/README.md) now retain the tested unfinished states in one offline guest. The original observations below still apply to the pinned KIS 07 guest.

One unfinished moment from each of 15 jobs, tested twice in the [pinned guest](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/kis-demo/index.html). The first run uses Leave and reopens the equipment. The second reloads the page without pressing Leave, allowing 700 ms for a save. **12 of 15 snapshots matched on each run.** The same three failed both ways. Sample values below come from one run. Random numbers can vary.

| Job | What a child would lose | Repair rehearsed in memory |
|---|---|---|
| Circuit Connection | After solving board one and selecting a wire on board two (835), Leave returned to board one (629). Reload in another run kept 298 but lost the completed round and selection. A familiar number can conceal lost progress. | Restore the round, number, order, selected wires, connected count and pressed state. Compute correct wires again from the digits. |
| Shield Calibration | With 35 tokens, one placed, 6 entered and Add 1 active, the total survived. The entry and placed token vanished and My group was selected. Even an unfinished or incorrect idea belongs to the child. | Keep the prediction, mode and five groups, checking that the token supply still matches. Retain the child's Start over action. |
| Ammo Count | The first spare vanished. Leave changed the five counts from 3, 5, 6, 4, 3 to 8, 3, 6, 3, 7. On reload the counts happened to match and the spare was still gone. | Keep the original rack counts and reversible spare choices together. |

The [local trial](rehearsal.py) restored **15 of 15** samples on each route. All three repaired jobs were then completed through their original controls. The three drafts cleared and completion survived another reload in both runs. It changes an in-memory copy of one verified guest file. No edits to the served game. Its narrow purpose is testing a possible repair. Before integration, test actual help, hints, attempt history, reads, conflicting saves, two pupils, classroom slips and rewards in the editable build. Do not infer that every input in the other 12 jobs survives.

## What each job can show

The middle column describes an observation to make with a pupil. The last column reports the original guest's sampled screen state, including on-screen versions of the four classroom choices marked †. A match gives no evidence about learning.

| Job | What to watch, and where success can mislead | Return and reload |
|---|---|---|
| Asteroid Field | Does the pilot see equal rows or count singles? Two early widths drawn from 2, 5 and 10 cannot cover all three. Later widths can include 3 by chance. Try one unfamiliar array. | First success and next formation held. |
| Energy Grid | Where do the cells go after damage? Check for the same total and a different amount per working section. Separate finding a total from sharing it. | First accepted answer and group values held. |
| Shield Calibration † | Ask the child to show five equal groups and account for every token. Compare the prediction with their model. | **Lost work.** |
| Engine Plugs | Mark and count each socket once by kind. Cover the marks and ask how the child knew where to stop. Counting one by one tells little about skip counting. | Socket counts, one mark and typed 3 held. |
| Heat Scan | Ask for the difference after the child names the greatest need. The original chart uses one drop per square. Changing the key checks whether the child reads units. | Readings and one edited bar held. |
| Star Map † | Trace which painted stars the ship actually meets. A kind can appear on the map and never on the path. Ask about its contribution to cooling. | First painted star held. |
| Weapons Coding | Selecting the 12 cells of the V alone failed. Four more odd numbers remained. Ask which digit matters when choosing one outside the V. | Puzzle and attempted V held. |
| Ammo Count | Pair counters, predict where a spare is needed and undo one. Can the child explain why adding one to an even rack spoils it? | **Lost work.** |
| Target Practice † | An even stopping score from 32 to 40 lets the game report a share. Invite the pilot to predict each share before revealing it. Accept all valid throws. | First hit of 7 and bounce state held. |
| Fuel Calculation | Check what is left before and after a refill. A one-digit remainder may skip two-digit addition. Keep route comparison and landing decisions. | Route choice, route data and stage held. |
| Coordinate Plotting | Ask the child to show yesterday’s position and predict the next move before drawing. A final point can hide reversed directions. | First coordinate entry, day data and trail mark held. |
| Cargo Load | A remembered 30 can hide guesswork. Predict a change from the [27-ton case](../navigation/README.md). Keep all 11 valid loads. | Both required cargo selections held. |
| Circuit Connection | Distinct nonzero digits leave a gap. Try [406 and 808](../power/README.md) and see which values the child connects. | **Lost work.** |
| Power Allocation † | Have partners explain an exchange while preserving the four amounts and the total of 4,460. Record each child’s contribution. | One block in the first bin held. |
| Emergency Power | Check value against block count. Can the pilot predict what stays the same after an exchange? | Accepted reserve reading, send step, one hundred moved and amounts held. |

† Preserve teacher-authorised physical work. No pupil, partner or teacher-code trial took place. The [school comparison](../FOUNDATIONS.md) uses a historical Grade 2 scope as a starting point. This is a sample of foundations for entering Grade 3.

## Between jobs

- **Arrival and locker.** A wrong code of zero left the locker shut. The current wording links sign, crates and locker too directly. Let the locker ask “What is the secret code?” Leave a separate paper by the stacks. Let a child make the connection in either order. Keep a clue available through requested help.
- **Old store.** Poster first and crate first both preserved the discovery flags. Leaving the badge, reloading and returning to take it worked. The source still describes a gap in a wall. Match the floor opening with “Steps go down under the floor.” Check the crate feet against the painted floor in motion.
- **Robot and ship.** Keep the same robot scale. A wrench can tighten a loose arm. Let the child press Start to wake the robot. Try “small door under the wing” and “You added a new part.” These are staging and language proposals.
- **Navigation, Power and Launch.** The direction finder withheld Power until cargo was marked done and offered Launch from the start. A route in code cannot establish where the cadet’s feet cross the wall. Repeat the real Navigation–Launch crossing beside Tally. Keep the [movement and visual work](../mechanics/README.md) open.
- **Parts and departure.** Across all 32,768 synthetic subsets of 15 jobs, each system earned a part exactly when its own three jobs were done. With all parts earned, 31 incomplete installation sets blocked launch. With all five added, looking still left the pilot in the station. Using the console launched with the asteroid warning and no optional chart. This checks eligibility and explicit departure. Part selection, draw and reveal need their own playthrough.
- **Proposed rooms.** Leave the Mess free for conversation and the Survey Room for comparing discoveries. Neither needs a compulsory maths gate. Watch whether a pilot voluntarily comes back with a question.

## Repeat the checks

Use Python 3.10+, Playwright and Chromium in this folder. The two guest scripts read the pinned Git object. If the clone lacks it, pass the exact guest HTML path as an argument. Both verify its blob hash. All browser requests are intercepted locally.

```sh
python3 -B revisit.py
python3 -B revisit.py --trial
python3 -B boundaries.py
python3 -B check.py
```

[Revisit](revisit.py) expects exactly the three known losses on the original. [Boundaries](boundaries.py) sets rooms and progress directly, then calls the guest's handlers. Both start with a guest cadet, skip the introduction and suppress reading and external resources. They do not exercise walking, class accounts or real networking.

[Practice checks](check.py) independently calculate allowed answers for 404 combinations of task, stage and selection across four flights, trying entries 0 through 999 for each. All 14 valid throw choices across the four scores are accepted with the correct share. Touch journeys include revisions, Hint, switching equipment, reload and new flights in Chromium at 390 × 760, 768 × 1024, 820 × 1180, 1024 × 768 and 1180 × 745. No physical iPad, keyboard or pupil observation yet.
