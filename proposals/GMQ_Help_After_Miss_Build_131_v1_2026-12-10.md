# Version 131: help after a miss, on the KIS Station and in the planet judging

**From:** the help-after-a-miss builder. **Date:** 10 December 2026. **Branch:** `claude/help-after-miss-2026-12-10`.
**Brief:** `HANDOFF_Help_After_Miss_Build_2026-12-10.md`, part A.
**Source:** Marc, 10 December: "Yes." Marc, 8 December, choice A: "help after a miss". Marc, 2 December: "the worked example should be one that we are trying to do together." CLAUDE.md, "Before you build".

## 1. What changed, in short

- The eight jobs below now open straight away. No example comes first.
- Every job has a quiet **"Show me"** button beside Leave.
- After a miss, the job's own line says what the child's answer did.
- After a second miss, that line stays. Under it come the offer line, "Stuck? We can do a smaller one together first." (DRAFT, the same as Tally Station's), and a **"Do one together"** button. It never opens by itself.
- The example is **done together**: I do, we do, you do. It is about a different quantity. Its picture fills the picture area. The desk holds only words, boxes and buttons.
- The example's last button goes back to the same job, where the child left it. The offer comes again after two more misses.
- An example left half-way opens where the child left it, even after the game is closed.
- The misses are kept in the save, so leaving a job and coming back does not lose them.

This is the same shape as Tally Station's help (version 128), so a child meets the same help everywhere.

## 2. Where I looked for finished examples

- I searched the game for "finished example", "example" and "worked". There are 24 hits for "finished example".
- **Part A (this version):** the 8 jobs in the table below.
- **Part B (version 132, still to do):** Voltara's scale, Chronosia's tide table, gears, third clock and deep finds, Xylophora's skin, paths and shapes, and Brindaro's landing strip.
- **One the brief's list missed:** Brindaro's **measuring rod** ("The foreman folds a rope so its two ends meet", the line with `lRod` nearby). It is a finished example too. It goes in part B.
- **The 20 small worlds:** no finished example found (as the brief said).
- **Where `startJudge` is reached:** My ship → "Reports home". After the child sends a report home from a planet, a button "Judge new planets from the probe" appears there. It calls `startJudge`.

## 3. The eight jobs and their examples

| Job | Today's example (before 131) | Now: done together |
|---|---|---|
| Fuel plan (`startFuel`) | A hiker's water, a finished sum | Mission Control: a hiker's water. **I do:** the walk to the hut. **We do:** filling up at the hut. **You do:** the walk home. |
| Weapons coding (`startDrones`) | Three numbers, odd or even, finished | Mission Control's practice lock, five numbers. **I do:** the even one stays dark. **We do:** odd or even? **You do:** which of three is odd. |
| Power allocation (`olAlloc`) | The gem trader (already done together, but first) | The same gem trader, now after a miss. She puts in five 100-bags (I do); the child adds five more while she counts (we do); the child finishes with 10-bags (you do). |
| Alien species (`startSpecies`) | A farmer's hens and goats, finished | Mission Control: a farmer's graph. **I do:** the hens' bar. **We do:** tap where the goats' bar stops. **You do:** how many more hens than goats. |
| Coordinate plotting (`startHop`) | A rover's two days, finished | Mission Control's test rover on a 0 to 6 grid. **I do:** day 1. **We do:** tap where day 2 ends. **You do:** write where day 3 ends. |
| Emergency power (`empShow`) | A baker's trays, finished | Mission Control: a baker's rolls, trays of 10. **I do:** she opens a tray. **We do:** single rolls left. **You do:** all her rolls. Used for both the reading and the sending step. |
| Cargo load (`startCargo`) | A trader's 3 bags of 10 kg, finished | Mission Control: a trader at the dock. **I do:** 4, 2 and 3 is 9, too light. **We do:** which bag to swap in. **You do:** the third bag for a second buyer. |
| Judge a planet (`startJudge`) | Planet Dorr, finished | Mission Control's old probe card for Planet Dorr. **I do:** its temperature, ✗. **We do:** its day. **You do:** its water, then round its temperature to the nearest 10. |

Every new line is **DRAFT**, for the main thread to check.

## 4. The example's numbers are never the child's numbers

- The fuel plan's answers cover almost every number from 1 to 120. No fixed example could avoid them.
- So four examples now **choose their numbers for each child**: the first set that shares no number with that child's own job.
  - **The hike:** none of its 7 numbers is in the child's plan (the tank, the legs, the fuel moon, or any answer). The hike also starts below the child's tank.
  - **The practice lock:** none of its numbers is on the child's lock. The last digits stay 8, 3, 6, 5 and 4.
  - **The farmer:** the hens and goats are counts the child's aliens do not have. The difference is never the child's "how many more".
  - **Dorr:** none of its facts is a fact of the child's three planets. Its temperature never ends in 5 (so rounding reads one way). It rounds to 40 or 50, never to 20 or 30, the job's answers.
- The baker, the rover, the trader and the gem trader use fixed numbers. The baker's never meet the child's blocks (checked).
- All of this is checked on **20,000 cadets each** in `checks/help_after_miss_test.js`.
- The numbers are kept with the example, so an example left half-way keeps them.

## 5. Lines fixed so a miss says what the answer did

- **Fuel plan.** Before: "Check the rock gate: start from the amount before it, and take away the 30 units that leg uses." Now: "Check the rock gate. From 75 to 50, that leg would use 25 units. It uses 30." (and the same for filling up at the moon).
- **Alien species.** "Not the Zigs: the Zigs bar is not the tallest." And "Not 3. Find the … bar and the … bar. …"
- **Emergency power, reading.** "250 is more than the cells hold. Count again. …"
- **Judge a planet, rounding.** "Not 40. 26 is between 20 and 30. Which ten is it nearer?"
- The other lines already said it (the lock, the cargo, the route, the bins, the marks).

## 6. Two faults found and fixed on the way

- **Judge a planet.** A child who left during the rounding step came back to the planet buttons, and they did nothing. The child was stuck. Now the job opens at the rounding. (The help's "back to the job" would have hit this every time.)
- **Alien species.** The aliens were made new every time the job opened. A child who left after building the graph lost it. Now the aliens, the bars and the questions are kept in the save until the job is done.

## 7. [Proposal]s: Marc's to change

1. **The job's numbers after the example stay the same, on all eight jobs.** CLAUDE.md asks for fresh numbers "where the job allows". Here they are story facts:
   - the fuel plan: the distances to Voltara;
   - the lock: the cannons' lock screen;
   - the power table: the ship's 4,460 units;
   - the aliens: the creatures the scanner saw (now kept, see §6);
   - the star route: where Mission Control tracked the part;
   - the power cells: what is in the cells;
   - the cargo pile: the crates in the bay;
   - the probe's planets: what the probe sent.
   - **Option:** fresh numbers for the aliens and the route. Cost: the child's own bars, boxes and taps are lost when they come back.
2. **Mission Control tells most examples** ("Mission Control says: 'Plan it like a hike.'"). The gem trader is someone at the next bench. **Option:** a person on the station for each (a cook for the baker, a dock worker for the trader). Cost: new characters to draw and place.
3. **The power table's old "The gem trader again" button is gone.** "Show me" does the same job, the same way as every other task.
4. **The gem trader's "Leave" now says "Back to the power table"** and goes back to the job, not out of the task.
5. **Dorr's last step rounds its temperature, not its day.** The day would round to 20 or 30, the same as the job's answers. A different quantity, as the rule asks.
6. **The emergency power's reading step and sending step share the baker.** Its first step counts her rolls (reading); the next two give rolls away (sending). **Option:** a separate short example for reading.
7. **Judging: a new round of planets starts the misses again,** and Dorr's numbers are chosen again.

## 8. Checks

- **New `checks/help_after_miss_test.js`:** all 8 jobs (10 cases: emergency power and the judging each have two steps). Each job:
  - opens first, with a quiet "Show me", and no example or "finished example" text;
  - a first miss: the job's line; still only "Show me";
  - a second miss: the line stays, and under it the offer line and "Do one together";
  - the example: I do, we do, you do; a wrong answer in "we do" gets help;
  - the picture fills the picture area;
  - back to the same job, with the misses kept; the offer waits for two more misses.
  - Also: "Show me" before a second miss; half-way, then the game closed and opened: the example opens where the child left it; the species job keeps its aliens; a right first try sees no help; the numbers check on 20,000 cadets each.
  - **PASS.**
- **`station_online_test.js`** updated: the power table now opens first; the gem trader comes on "Show me"; her "Back to the power table" goes back to the job.
- **`story_sample_test.js`:** its old-save check took only labels 125 to 129. Now "125 or later". PASS.
- Also PASS: `tally_help_test.js`, `tally_end_test.js`, `coordinate_route_check.js`, `emergency_power_check.js`, `fuel_route_check.js`, `station_playthrough_test.js`, `one_screen_test.js`, `station_dock_test.js`, `still_picture_test.js`, `judge_planet_check.js`, `weapons_code_check.js`, `number_pad_test.js`. The list is also in `checks/RUN_ALL.md`, version 131.

## 9. Pictures

In `proposals/pictures_help_131_2026-12-10/`: each job, then every step of its example, at iPad sideways (1180), iPad upright (820) and a phone (390). Named `job_0job_W.png` (the job), `job_Nex_W.png` (the example's steps), `job_9end_W.png` (its end).

Seen. One fault seen and fixed: at iPad upright, the offer appeared below the desk's edge. It now scrolls into view.

Seen, not changed (as before 131): on a phone, the pictures are small, as every station task's picture is.

## 10. Not done, and shortcuts

- Not run: an iPad, WebKit, the full list in `checks/RUN_ALL.md` (only the station and help tests).
- The together steps use pick buttons where the job uses taps (the lock, the cargo). The child picks a number or a bag, not taps it in the picture. **Option:** taps in the picture. Cost: more code, and a small tap target on a phone.
- Part B (version 132) is next.
