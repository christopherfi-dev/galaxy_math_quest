# Operation Stardust, part 2b: version 115a (build note)

The Stardust builder, 30 November 2026. Branch `claude/stardust-build-2026-11-30`. For review only. It is not on any link.

Version 115a adds **Handbook chapter 4, J5 (the power board) and J6 (the star count)**, as the main thread asked after its review of 114.

## 1. What a child does now

Once the power is back, Mission Control asks for two more jobs: "In the Power Room, the power board: the Stardust's launch needs power to spare. And in the Listening Room, the dish is awake again: count what it hears, and send us a report." Either can go first. Both are small jobs, so neither gives a card (Scope §2c). Each adds a log line and a ✓ on the Mission panel.

**Handbook chapter 4: how many more, in two steps.** [Source: Scope §3] Its worked page is about water used in four rooms, on a bar graph with a scale of 5. It works one "how many more" (45 take away 20 is 25), then a two-step one: if two rooms both came down to 15, how much is saved (30 and 5 make 35)? A dashed line on the chart shows "down to 15". The check is the skills bank's `bar_multi`, as the Scope says. **Note:** `bar_multi` asks "how many more" half the time and "altogether" the other half.

**J5, the power board** (Power Room) [Proposal; the main thread's plan]:
- First, chapter 4's worked page.
- The board fills the picture: a bar graph of the power each of five rooms uses (scale of 10, up to 100), with a dashed line, "lowest safe: 30".
- Mission Control: "The Stardust's launch needs N units of power to spare. Two dials on the board are free. Which two rooms use the most? Turn them down. No room can go under the safe line."
- The child taps where a bar should end. A bar cannot go under the line, and a third room cannot change ("Only two dials are free"). A dashed outline shows where each turned-down bar used to end. There is no running total.
- Not enough (the wrong pair, or not low enough): the board flickers and trips. "Too much power is being used. The launch needs N units to spare." It never says which room [Source: Story A4]. The flicker is the board's own picture, not the room's lights [Source: Scope §5b].
- Enough: "The board holds! How many units of power did you free up?" The answer comes from the child's own bars: how much each room came down, then add the two. A wrong number says how to find it, with no number in it.

**J6, the star count** (Listening Room) [Proposal; the main thread's plan]:
- First, chapter 2's worked page again (Scope §3: chapter 2 comes before J2, J6 and J15).
- The dish fills the picture: four lamps, red, blue, green and yellow. The tally sheet is beside it, with a coloured dot and the name in dark ink on each row.
- "Play the recording": one signal about every 2 seconds, 16 to 28 in all. The lamp lights, the colour's name shows, and it beeps at its own pitch. The child taps that colour's row. "Pause" stops it. "Play it again from the start" clears the tally.
- The tally can only be sent once the recording has finished. If it is wrong, Mission Control says: "Our own rough count says there were more (or fewer) of the green." That names a colour, never a number [Source: Scope J6]. The next play is slower (a signal every 3 seconds).
- Then a picture graph, one dot = 2 signals. One dot per signal is refused: "Each dot is 2 signals."
- Right: "Your report is here, and it matches! Tally Station is back on the air."

Leaving and a reload keep the dials, the place in the recording, the tally and the graph.

## 1b. The main thread's notes on the plan (30 November), done

- **Colour-blind children:** each signal has a shape and a place, not only a colour: the red circle, the blue square, the green triangle, the yellow star. Each lamp stays in its own place and draws its shape. Each tally row and graph row starts with the shape. The words name both ("the blue square!", "more of the green triangle").
- **The flicker:** only the board's own picture flickers, never a room's lights. [Conflict: Scope J5 says "the lights dim"; Scope §5b says the board never dims a room's lights. §5b wins, as the main thread agreed.]
- **Tempo:** before it plays, the child can choose "Speed: slower (one every 3 seconds)". Pause stays. A wrong tally also makes the next play slower.
- A fault found in the pictures while doing this: a tally tap replaced the row's shape with a second "tap to add a mark". The marks now have their own box. Fixed and tested.

## 2. Numbers

- J5 and J6 use their own seed stream (`tNums2`), so J2 and J3's numbers (check number 442324411) did not move.
- J5: five different multiples of 10 from 40 to 100. The launch needs 10 more than the biggest room and the third room could free together, each down to 30. So only the two biggest rooms are enough, and one room alone is never enough. Most often (whenever the second and third rooms are 10 apart) the two must go right down to the line.
  - My first rule was wrong: "the two biggest, less 10". When the second and third rooms were 10 apart, the biggest and the third were also enough. The 20,000-seed check found it before anything was built on it.
- J6: four counts, each 2, 4, 6, 8 or 10, 16 to 28 in all, played in a shuffled order.
- `checks/tally_jobs_check.py` checks both on 20,000 seeds and prints check number 2 (481399180). The play test asks the game for the same number.
- **J3's drifting days** are now one constant: `TJ3_DRIFT` in the game and `DRIFT` in the Python check. Marc's word changes one number in each. [Proposal: changes story §2a.5; waits on Marc]

## 3. Faults found while building, and fixed

- J5: the safe line was drawn on top of the bars' tap areas. A tap right on the line, where a child aims, did nothing. The drawn lines now ignore taps. The play test found it with real taps.
- J6: on the cream sheet, yellow and red names were hard to read. Each row now has a coloured dot with the name in dark ink.
- J5: the "lowest safe" label sat on the last bar. It is now beside the title.

## 4. What was checked

- `checks/tally_jobs_test.js` now also plays chapter 4, J5 and J6 at iPad sideways, iPad upright and a phone:
  - real taps on the bars: under the line, a third room, the wrong pair, the right pair
  - a wrong number
  - the recording playing, a tap while it plays, Pause
  - a wrong tally, "Play it again", a wrong graph
  - leaving and a reload in the middle of each job
  - both check numbers
  - It passed 3 runs in a row.
- Looked at as pictures at the three sizes.
- Not done: an iPad, WebKit, the full set of every test.

## 5. Shortcuts

- The test does not sit through a whole recording. It checks the first signals and Pause, then puts the recording at its end and writes the tally into the save.
- Chapter 4's check (`bar_multi`) is not played by the test; it is the skills bank's, and its own tests cover it.
- On a phone, chapter 4's worked chart is small, like the other worked pages there.

## 6. The main thread's review of 3762d97, and what changed

1. J5's key ("lowest safe") sat over a bar when a room used 100. It is now under the chart, beside the room names, never over a bar.
2. J6's picture graph on a phone: at the current head no row runs off the edge at any of the three sizes, even with 6 dots in a row (more than any right answer). The dots are now a little bigger. The test now checks this at all three sizes.
3. The game's label is a plain number, "Sketch version 115". The split is named "115a" only in the notes.
