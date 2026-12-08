# Operation Stardust, part 3c: version 119 (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For the main thread's review. It sits on top of 118 (the guidance pass). It was first built as 118 (6cd6c85, c9ccc78), taken off while the guidance pass came first, and put back here.

Version 119 adds the Greenhouse jobs, which the full story needs but launch does not [Source: Scope §2b, decision 3]: **Handbook chapter 5, J10 (the grow-light) and J11 (the seedlings)**. Both are small jobs, so neither gives a card (Scope §2c). Each adds a log line and a ✓.

## 1. What a child does now

When the food is packed (J9), the Chief adds: "One more thing, for fresh food on the way home: the seedlings in the Greenhouse. Their grow-light needs its timer set, and only the tall ones will survive the trip. Measure them for me."

**Handbook chapter 5, reading a line graph** [Source: Scope §3: the Galley oven's heat, hour by hour; read only, a stretch beyond Grade 3, decision 2]:
- The worked page: the line climbs when the oven is switched on, stays flat at the top (180 degrees) while the bread bakes, and falls when it is switched off. "From 10 to 1 is 3 hours: the oven baked for 3 hours."
- Its check is new, as the Scope says: "For how many hours was the oven at its highest?", on a new graph each time, three right in a row. A wrong answer shows where the line is flat at the top and how long that is, then gives a new graph. A pass gives a stamp and ¼ credit, as for chapters 1 to 4.

**J10, the grow-light** (Greenhouse) [Source: Scope J10]:
- The grow-light's line graph over a whole good day fills the picture: midnight, 6 am, noon, 6 pm, midnight, with a tick for every hour.
- The light switches on at a morning hour and off at an evening hour. The line goes straight up and straight down: a timer switches at once. My first drawing joined the hourly readings, which made a slope across a whole hour; a child could not have told whether the light came on at 5 or at 6. Fixed before anything was built on it.
- "For how many hours a day was the light on? Set the Stardust's seed tray to that." This is elapsed time across noon (3.MD.1).
- Too few: "The next morning, the seedlings are pale. Chief Nok: 'Too little light.'" [Source: Scope]
- Too many: "Plants need their dark too." [Proposal]
- Right: the timer is set, and the seedlings are a deep green by the next visit.

**J11, the seedlings** (Greenhouse) [Source: Scope J11; decision 9: halves of a centimetre]:
- The finished example first: last season's bean pods, a line plot pinned on the Greenhouse wall. Worked: "How many pods were at least 6 and a half centimetres long? At least means 6 and a half, or longer... That is 4 pods."
- Then eight seedlings, A to H. The picture shows the chosen seedling standing at the zero of a ruler marked in halves, beside the child's line plot (4 to 10 cm, in halves).
- The child measures a seedling, then taps its height on the line plot. An X goes there, with the seedling's letter, and the next seedling comes up. A letter can be tapped again to measure again.
- "My line plot is done": if any X is off, it says how many, nothing more.
- Then the question: "How many are at least T centimetres?"
  - Counting only the taller ones: "Look at the words again: at least T. A seedling exactly T centimetres tall counts too."
  - Too many: "a short one would go aboard, and wilt on the shelf". Too few: "a good one would be left behind". [Source: Scope]
- Right: the tall ones go into the Stardust's seed tray.

## 2. Numbers

- J10 and J11 have their own seed stream (`tNums4`), so no earlier number moved.
- J10: on at 5, 6, 7 or 8 am; off at 5, 6, 7, 8 or 9 pm. So 9 to 16 hours, always across noon.
- J11: 8 heights from 4 to 9½ cm, in halves. T is 6, 6½ or 7.
  - The answer is 3 to 6.
  - At least one seedling is exactly T, so "at least" and "more than" always give different answers: the words matter.
  - At least two heights repeat, so the line plot stacks.
- `checks/tally_jobs_check.py` checks both on 20,000 seeds (check number 4: 69771696), and the play test asks the game for the same number.

## 2b. Fitted to 118's guidance

- **Open jobs:** when the food is packed, the grow-light's timer and the seedlings are open jobs in the Greenhouse. They blink there, the doorways light the way, and Hint, look and the Mission list name them with their room.
- **The Mission list:** two new lines, each saying where ("The bed under the grow-light, in the Greenhouse"; "The seedling tray, in the Greenhouse"). The Station Pass has five stars now (chapter 5).
- **Child words:** the two beds are "grow-light" and "seedlings" in the HERE list.
- **The end of the built road** moves: the Chief now says "Come back tomorrow: Ravi's radio is still beeping, and the Stardust needs to get ready to fly." (J13, J15 and the launch come in 120.)
- **A wrong-answer child** gets three levels at each new failure point:
  - J10's timer: 2nd, "Find the time the light came on, and the time it went off. Count the hours between them."; 3rd, "It came on at 7 am. Count the hours from there to noon. Then count from noon to when it went off, and add."
  - J11's line plot: 2nd, follow the dashed line across to the ruler; 3rd, which seedling to measure again.
  - J11's "at least": 2nd, "find 6 and a half. Count the X's there and to its right."; 3rd, finger on it, column by column.
- **No longer "still to come":** the grow-light and the seedlings are off the list of spots still to come.

## 3. What was checked

- `checks/tally_jobs_test.js` now also plays 119 at three sizes:
  - **Chapter 5:** its worked page, and a wrong answer to its check.
  - **J10:**
    - every label at least 12 px;
    - the line straight up and straight down;
    - too few, too many and right.
  - **J11:**
    - the pods example first;
    - every label at least 12 px;
    - real taps on the letters and the line plot, with one X half a centimetre off;
    - a reload keeps the plot;
    - "more than" in place of "at least", too many, and right.
  - The Mission panel (twelve ✓).
  - PASS.
- Looked at as pictures at three sizes. J11's line plot and ruler were small on the iPad; they are larger now.
- **On a phone** the picture is only about 200 px tall. J10's day and J11's ruler and plot keep readable labels, and the picture scrolls.
- Not done: an iPad, WebKit, the full set.

## 4. Things to look at

- **The seed tray and the timer are drawn in the close-ups only.** The Greenhouse's beds (bed1, bed2) are the tap spots. The painted rooms thread can give a seed tray and a timer face later.
- **J10's "too many" words are mine** [Proposal]; the Scope gives only the too-little result.
- **Chapter 5's check is new** [Proposal], as the Scope says.

## 5. Tests on 119 (on top of 118)

All run one after another on the final code:
- PASS: `tally_guide_test.js` (three sizes; now 21 stages, with the grow-light and the seedlings as open jobs in the Greenhouse, and the new end of the road), `tally_wrong_test.js` (18 failure points, with J10 and J11), `tally_jobs_test.js` (three sizes, with chapter 5, J10, J11), `tally_test.js`, `tally_update_test.js` (the class copy, 118, from `claude/trusting-edison-vl78nc`, then 119: seven Tally saves kept), `tally_jobs_check.py`, `rooms_stardust_walk_test.js`, `tally_rooms_sync.py`.
- The lost-child test found one fault, fixed: "take grow-light" did not match (the hyphen). Typed names with hyphens match now.
- From the pictures: J11's second help said to put the seedling at 0 on the ruler; it already stands at 0, with a dashed line. It now says to follow the dashed line.
- Not run: the full set, an iPad, WebKit.
- Seen, not changed: on a phone, the number pad floats over J10's "Set the timer" button (the pad can be moved; it does this on every number job on a phone).

Pictures: `proposals/pictures_stardust_119_2026-12-01/` (the Greenhouse with both jobs ringed, the lit doorway from the Water Room, J10 and J11 at three sizes).
