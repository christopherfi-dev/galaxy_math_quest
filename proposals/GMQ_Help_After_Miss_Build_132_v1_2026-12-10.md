# Version 132: help after a miss, on the planets

**From:** the help-after-a-miss builder. **Date:** 10 December 2026. **Branch:** `claude/help-after-miss-2026-12-10`.
**Brief:** `HANDOFF_Help_After_Miss_Build_2026-12-10.md`, part B. **Before it:** version 131 (the station and the judging), `proposals/GMQ_Help_After_Miss_Build_131_v1_2026-12-10.md`.
**Source:** Marc, 10 December: "Yes." Marc, 8 December, choice A. Marc, 2 December. CLAUDE.md, "Before you build".

## 1. What changed, in short

The same help as on the station (version 131) now runs on Voltara, Chronosia, Xylophora and Brindaro:

- The job opens straight away, with a quiet **"Show me"**.
- After a miss, the job's line says what the child's answer did.
- After a second miss, the offer line and **"Do one together"** appear under that line.
- The example is done together: I do, we do, you do. Its picture fills the picture area.
- Its last button goes back to the same job, where the child left it.

Every new line is **DRAFT**.

## 2. The jobs and their examples

| Place | Job | Before 132 | Now: done together, after a miss |
|---|---|---|---|
| Voltara | The glassmaker's scale (`startScale`) | A jar's scoops and lid, finished | **The glassmaker** weighs sand for a small jar: I do, 2 scoops; we do, add the lid; you do, how many 10 g weights go with one 50 g. |
| Chronosia | The tide table (`startTide`) | The bridge gate, finished | **The Clockmaker's smaller table** on the wall, the bridge gate: I do, start at 9:10; we do, start at 9:25, across when?; you do, the latest start. |
| Chronosia | The gear door (`startGear`) | A toy wheel, finished | **The toy on the wall:** I do, one turn; we do, two turns; you do, how many turns to slide the bar across. |
| Chronosia | The third clock (`cCougSteps`) | A finished note, read before the third winding | **The Clockmaker's little clock** on the cougar's side: I do, fives up to the number; we do, count on the little marks; you do, the whole time. |
| Xylophora | The cutters' strips (`xSplit`) | The cutters' mat, finished | **The cutters' practice mat**, cut in two: I do, the first strip; we do, the second; you do, the whole mat. |
| Xylophora | The stone paths (`startPaths`) | A gardener's path, finished | **A gardener's path** of 3 squares: I do, the first grass square; we do, the second; you do, the mud square and the total. |
| Xylophora | The offcuts (`xShIntro`, `xShBoard`) | Triangles sorted in two rings, a finished screen before sorting | **Yesterday's triangles**, sorted with a cutter, one at a time: I do, the one with both; we do, square corner only; you do, neither; you do, two equal sides only. |
| Brindaro | The Long Hall (`lHall`), helped by the peg (`lExample`) | The peg, measured by the game a step at a time, before anything | **The Measuronian's peg**, measured with the child's ruler: I do, the 0 at the end; we do, read the other end; you do, how long. |
| Brindaro | The measuring rod (`lRod`) | The foreman's rope, a finished picture before the rod | **The foreman's rope:** I do, fold it; we do, where is the fold; you do, each half; you do, each quarter. |

**Found by searching** "finished example", "example" and "worked" in the game: the brief's list, plus Brindaro's **rope** (the rod's example), which the list missed. The 20 small worlds have none.

## 3. The example's numbers are never the child's numbers

- **The jar:** its scoop, lid, jar and total are never the child's pane, lens, panes, or their sums. All 28 lantern numbers have a jar (checked on 20,000 seeds).
- **The toy wheel:** its teeth, notches and turns are never the door's. (The old example, 4 teeth and 12 notches, was exactly one child's door.)
- **The bridge gate:** its times are at 9 o'clock. The child's table runs from about 1:00 to 6:00, so no gate time is ever on the child's table or a right answer there.
- **The little clock:** its hour and its five-minute block are never the cougar's (this rule was already in `cCougEx`).
- **The mat:** its square counts are never the skin's answers, and it is never the skin's own rectangle. It is smaller. Its sides are unlike the skin's where the numbers allow; with sides of 2 to 5 on both, one side is sometimes the same.
- **The peg:** its length was already never one of the child's lengths (`lNums`).
- **The gardener's path** (11 stones) is far shorter than any child's path.
- All checked in `checks/help_after_miss_planets_test.js`.

## 4. Lines fixed so a miss says what the answer did

- **The paths:** "40 stones is more than your paths need. Count again. …"
- **The rod:** "Your mark cuts the rod into two parts that are not the same length: the part from 0 is shorter. …" and "Your mark is nearer to 0 than ¼. …"
- The others already said it (the scale's glass, the tide's water, the gear's bolt, the clock's hint, the strips, the offcuts, the Long Hall's reading).

## 5. Faults found and fixed on the way

- **The rod forgot its marks.** Leaving the rod, or closing the game, started it again from the first mark. Now the marks are kept (`c.rodAt`) until the rod is done.
- **The toy wheel's bar** slid out of the picture on long bars (found in the pictures). It now always stays in view.

## 6. The station's rover (asked by the main thread, 10 December)

- The rover's route crossed itself: Day 1's line ran beside Day 2's point. A child could read the order wrong.
- Now: 24 routes (6, and their mirror images), chosen per child so no point is on the child's own route.
- No leg runs over or beside another, and no two legs fold back on each other. Checked by the test (every point at least 0.8 squares from every other leg; at least 40° between legs).
- Each leg is an arrow with its day's number in a ring, on the side away from the other legs. The labels sit where no leg runs.

## 7. [Proposal]s: Marc's to change

1. **Brindaro's strip keeps the story, not the example.** The Measuronian still asks to borrow the cadet's ruler (the reason for every job there). The peg moved to the Long Hall, the job it teaches, as help after a miss. **Option:** keep a short peg at the strip, measured by the child (no help first). Cost: the strip is a job, not a request.
2. **The Chief's two screens before the offcuts stay.** They show her set square and string on one offcut. CLAUDE.md allows "a new tool gets a short show-how in the story, without the answer". Only the triangles moved. **Option:** move the Chief's screens too, after a miss. Cost: the child meets the tools with no show-how.
3. **The offcuts keep the Chief's own nudges** after two wrong checks, and now also get "Do one together". Like Tally's J4 (Marc agreed: all as built).
4. **The third clock's note is gone.** The child read it before the third winding, and only watched. Now the Clockmaker's little clock is done together, after a miss. A saved place on the old note opens on the third winding.
5. **The job's numbers stay the same after the example,** as on the station: the lantern, the tide table, the door, the cougar's clock, the skin, the ground, the offcuts, the hall's things and the rod are story facts.
6. **The together steps pick from buttons** for the offcuts and the peg (the child picks the ring, or the length). **Option:** drag in the picture. Cost: more code; a small target on a phone.

## 8. Laid out, not built (the brief §6)

**Chronosia's deep find: the old climber.** Her story tells a finished example (her gran's candle and snail) before the child's try, the first time the child talks to her. The find already has its own help: nudges when the child asks, never a number of the answer. Options:

- **A. Keep it as her story.** It is a memory she tells, not a job's help, and the climb is a long problem that takes paper. Cost: a finished example comes first, against the rule.
- **B. Her first words stay; the candle and snail move to help after a miss,** done together (I do the first hour; we do the second; you do when they meet). Cost: a new together example, and a miss must be defined for a long problem (a wrong plan in the log book).
- **C. Her first words stay; the candle and snail become her first nudge,** given only when asked. Cost: smallest; but it is still finished, not done together.
- **Pick:** B, because it is the rule Marc chose. It is not built: waiting on Marc.

## 9. Checks

- **New `checks/help_after_miss_planets_test.js`:** the 9 jobs. Each: opens first with a quiet "Show me"; a first miss keeps it; a second miss brings the offer under the job's line; I do, we do, you do (a wrong answer in "we do" gets help); the picture fills the picture area; back to the same job, misses kept; two more misses, the offer again. Also: the rod's marks across a reload; the third clock's old saved place; no screen says "finished example"; the numbers on 20,000 cadets. **PASS.**
- **`checks/help_after_miss_test.js`** (131) now also checks the rover's routes. **PASS.**
- **`checks/lengthar_test.js`** updated: the strip asks for the ruler (one button, no example); the rod opens with the foreman's words; the half mark's line.
- **Also updated:** `lantern_chain_test.js`, `xylophora_shapes_test.js`, `standards_build_split_test.js` (they expected the old examples first).
- **A fault my change made, found by `xylophora_shapes_test.js` and fixed:** on a phone, the quiet "Show me" pushed the offcuts' buttons onto a second line, and the board shrank (its ring labels fell under 11 px). "Show me" is now compact on narrow screens, and a row of buttons stays on one line. No button spills off the desk at 390, 375 or 820 wide, on any of the 17 jobs.
- **Final run, all 28 PASS** (listed in `checks/RUN_ALL.md`, version 132).

## 10. Pictures

`proposals/pictures_help_132_2026-12-10/`: each job, then every step of its example, at 1180, 820 and 390. Named as in 131. Also `hop_*`: the rover, redrawn. Seen at all three sizes.

## 11. Not done, and shortcuts

- The old climber (§8): waiting on Marc.
- Not run: an iPad, WebKit, the whole list in `checks/RUN_ALL.md`.
- The planet tests open each job directly, not by walking there.
