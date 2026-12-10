# Brief: help after a miss, everywhere (versions 131 and 132)

**For:** the help-after-a-miss builder (a new thread).
**From:** the main thread (conductor), session `session_0175gYCWnqmhimTPLRgn4xeh`, 10 December 2026.
**Your branch:** `claude/help-after-miss-2026-12-10`.
**The main thread's work branch:** `claude/laughing-meitner-hyofwx`.

**Start line:**
> You are the help-after-a-miss builder for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Help_After_Miss_Build_2026-12-10.md, and do what it says, in order.

---

## 1. What Marc asked

- **Marc, 10 December: "Yes."** [Source] The 17 finished examples outside Tally Station become **help after a miss, done together**, the way Tally Station's 13 became in version 128.
- **The rule** (CLAUDE.md, "Before you build"; Marc, 8 December, choice A; Marc, 2 December):
  - The first try is the child's own. No example comes before the job.
  - After a miss, say what the child's answer did.
  - After a second miss, or when the child asks ("Show me"), offer an example.
    - It is about a **different quantity**, on **smaller numbers**.
    - It is **done together**: the game shows the first step, does the next one with the child, and the child finishes it.
    - It is never a finished picture only to look at.
  - Then back to the job, where the child left it.
- **Why it matters:** today these 17 examples are finished pictures to look at. Most come before the child has tried. Marc wants the child's own try first, and help that the child does, not watches.

## 2. The list

From `proposals/GMQ_Stardust_Build_122_v1_2026-12-02.md` §4. **Recheck it.** Search the game for "finished example", "example" and "worked" (the game has 24 hits for "finished example"). Add anything the list missed. Say where you looked.

| Place | Task (function) | Today's example |
|---|---|---|
| KIS Station | Fuel plan (`startFuel`) | A hiker's sips of water, add and take away |
| KIS Station | The drones' lock (`startDrones`) | Odd and even by the last digit |
| KIS Station | Place value: calibration and allocation (`olAlloc`) | A trader swaps a 1000-gem bag for 100s, 10s, 1s |
| KIS Station | The species scanner (`startSpecies`) | A farmer's hens and goats, a bar graph |
| KIS Station | The star hop (`startHop`) | A rover's moves on a grid |
| KIS Station | Life support blocks (`empShow`) | A baker's trays of 10 rolls |
| KIS Station | The cargo scale (`startCargo`) | A trader packs bags of exactly 10 kg |
| Not checked where | Judging planets (`startJudge`) | Planet Dorr: temperature, day, water |
| Voltara | The glassmaker's scale (`startScale`) | A jar's scoops and lid in grams |
| Chronosia | The Clockmaker's third clock (`cCougSteps`) | A different hour and minute, in steps (already step by step) |
| Chronosia | The tide table (`startTide`) | The bridge gate's times |
| Chronosia | The gears (`startGear`) | A toy wheel with 4 teeth |
| Chronosia | The deep finds | Each being tells the idea with a finished example (the `story` field) |
| Xylophora | The giant's skin (`xSplit`) | The cutters' mat, 3 by 6, split |
| Xylophora | The paths (`startPaths`) | A gardener's grass and mud squares |
| Xylophora | The shapes (`xShIntro`) | Triangles sorted in two rings |
| Brindaro | The landing strip (`lExample`) | The measuring peg (shown a step at a time, but done by the game) |
| The 20 small worlds | none found | — |

## 3. The model to follow: Tally Station (version 128)

- **Read:** `proposals/GMQ_Stardust_Build_128_v1_2026-12-09.md`, "Job 2" (about 40 lines).
- **The code:** search the game for `HELP AFTER A MISS`, `TJHELP`, `tjOffered` and `TJOFFERLINE`. Reuse the same shape where it fits, so a child meets the same help everywhere:
  1. The job opens straight away, with a quiet "Show me".
  2. First miss: the job's own line says what the answer did. Fix any line that doesn't.
  3. Second miss: the line stays in view. Under it, the offer line and a "Do one together" button. It does not open by itself (Marc agreed, 10 December).
  4. The example: I do, we do, you do.
  5. Its last button goes back to the same job. The offer comes again after two more misses.
  6. An example left half-way opens where the child left it, even after the game is closed.
- **The test to copy:** `checks/tally_help_test.js`.
- **One difference from Tally:** Tally's examples were already done together (version 122); only their timing moved. **Here most examples are still finished pictures.** Each must be rebuilt as done together, as well as moved after a miss.
- **The picture shows the task.** While the child works an example, it fills the picture area. The desk holds only words, boxes and buttons.
- **The story stays.** The example is someone in the world showing the cadet (a trader, a baker, the Clockmaker), not a lesson. Never name the maths ("now we add").

## 4. The job's numbers after the example

- CLAUDE.md says: "back to the job, with fresh numbers where the job allows."
- Tally kept its numbers, because they are the station's facts (the thermometers, the visitors' book). Marc agreed on 10 December.
- **For each job here, decide and list it** in your report as a [Proposal]:
  - fresh numbers, when they come from the child's seed and are not a story fact;
  - the same numbers, when they are a story fact.
- **Any new or changed number rule:** check it in code on thousands of seeds (`reference/voltara_number_rule_check.py` is an example). The example's numbers are never the job's numbers.

## 5. Order: two parts

- **Part A, version 131: the KIS Station's seven, plus the planet judging.** Every child plays the station first, so it matters most.
  - Find where `startJudge` is reached, and say so.
  - Send "131 ready" when part A passes (section 8). Start part B without waiting for the review.
- **Part B, version 132: Voltara, Chronosia, Xylophora, Brindaro.**
- Merge `origin/claude/laughing-meitner-hyofwx` before you start, and again before each part. Other builders change the same game file: Tamber (version 130) and painted Chronosia (129.1). On the notes files, keep both sides of a conflict, in time order.

## 6. Lay out, don't decide (mark each [Proposal], with what it costs)

- **Chronosia's deep finds.** Each being tells an idea through a finished example inside its story. It may be story, not a job's help. If the pattern doesn't fit, say so and give options.
- **The Clockmaker's third clock** is already step by step. Say whether the child does the steps, or only watches them.
- **A job with no clear miss** (a sort, a free build): say how the help is reached.
- **A job that already has its own walk-through** (like Tally's J4 and Mission Control): keep it, and say so.
- **Brindaro's measuring peg** is shown a step at a time, but the game does every step. It must become the child's steps.

## 7. Don't touch

- The battle rules (Marc's; out of scope).
- Tamber (the Tamber builder owns it).
- Chronosia's people and painted rooms (`docs/rooms/*` and the `PEOPLE`, `CPMETA` code: the painted builders own them).
- The class link `docs/index.html` and `docs/try.html`, and the preview `docs/next/`. The main thread moves those.

## 8. Before you say a part is done (CLAUDE.md's list, in short)

- **Play it as a child:** a right first try (no help seen); one miss; two misses, then the example, then back; "Show me" before any miss; leaving half-way; closing the game and opening it again.
- **Nothing gives the answer away:** no label, running total or picture in the example that holds the job's answer.
- **No question reads two ways.**
- **Pictures:** each example's three steps at 1180×745, 820×1180 and a phone. Look at them. Check every word against the picture.
- **Tests:**
  - a new `checks/help_after_miss_test.js` (or one per place), checking what `tally_help_test.js` checks, for every job in the part;
  - update the tests that expected an example first: search `checks/` for each function name;
  - run the wider set in `checks/RUN_ALL.md`, in background lanes, with `NODE_PATH=/opt/node-tools/node_modules`. Chromium only.
  - Say which ran, which did not, and any shortcut you took.
- **Words:** mark every new line DRAFT.
- **Notes:**
  - "Sketch version 131" (then 132);
  - one line in `HANDOFF_2026-11-20.md` §1;
  - an entry in `checks/RUN_ALL.md`;
  - an entry at the end of `INFO_FROM_MARC.md`;
  - a build note, `proposals/GMQ_Help_After_Miss_Build_131_v1_2026-12-10.md` (then 132), in plain English, with a zip beside it.

## 9. Reporting

- Push your branch. Then `send_message` to the main thread (`session_0175gYCWnqmhimTPLRgn4xeh`): "131 ready", the head commit, the tests that ran and did not, shortcuts, and your [Proposal]s.
- If something is Marc's decision and blocks you, ask the main thread. Don't wait idle: go on with the next job meanwhile.

## 10. Privacy and safety (absolute, from CLAUDE.md)

- No real child's name in any test. Use Nova, Orbit, Lyra or Vega.
- Never open student files, Marc's real `config.php` or "API information".
- Never write his server address, the class code or a password into any file or output.

## 11. Keep your own context small

Search the game file; don't read it whole (it is very large). Run long tests in the background.
