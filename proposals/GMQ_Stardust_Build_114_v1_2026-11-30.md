# Operation Stardust, part 2: version 114 (build note)

The Stardust builder, 30 November 2026. Branch `claude/stardust-build-2026-11-30`. For review only. It is not on the class link.

Version 114 is the split the main thread agreed for Marc: **the cadet picker at the start, the Handbook chapters 1 to 3, J2, J3, J4 and the power.** J5, J6 and chapter 4 come in 115a.

## 1. What a child does now

1. **A new game opens on the cadet picker** (all eight cadets, "Pick your cadet."), before the story. An older save with no cadet is asked once. "Change my cadet" stays in My ship. [Marc, 30 November, through the main thread]
2. **On Tally Station, Mission Control asks for the visitors' book first** (J2), then the warmth chart (J4). The shuttle's log (J3) can be done at any time. [Marc's answer: J2 first, then J4; J3 any time]
3. **The Station Handbook** is on the welcome crate, then in the Bag. Each chapter has a worked page first. It is about a different thing from the job:
   - Chapter 1, tally marks: days of sunshine on the solar panels.
   - Chapter 2, picture graphs with a key: seeds in the greenhouse, one picture for 5.
   - Chapter 3, bar graphs with a scale: the robot's sweeps, steps of 2.
   - After the worked page, a check is offered ("Want to try it?"). It is not forced. "Not now" goes on to the job.
   - A passed check gives a stamp on the Station Pass and ¼ credit. No card. [Proposal]
   - Chapter 1's check is the game's own (three right in a row; a wrong answer is explained in fives, then a new one). Chapters 2 and 3 use the skills bank (`picto_multi`, `bar_multi`) in Tally Station's words.
4. **J2, the visitors' book** (Control Room). The book fills the picture, one page per month. The child taps a month's row once per visit. Then a picture graph, one stamp for 2 visits. Then: "In which month did the visits stop?"
   - A wrong tally says how many months are off. A wrong graph says "Each stamp is 2 visits." A wrong month says whether ships still came, or whether none came the month before either.
   - Leaving and a reload keep the tally and the graph.
5. **J3, the shuttle's log** (Hangar). First the crew's bike chart, a finished example with two charts and a sticky note. Then the shuttle's two charts: fuel burned and how far it went, one bar per day. "On which day did something start pulling the shuttle?"
   - The fuel chart alone cannot answer: two days burned the most fuel. Only one of them went the least far.
   - Each wrong day says what kind of day it was: a long good run, a planet's pull helping, an ordinary day, or no fuel at all.
   - Right: a card.
6. **J4, the warmth chart** (Control Room wall, and the five rooms' thermometers).
   - First the station's own chart (reports sent each day, with a top line and a bottom line), then the Handbook's chapter 3.
   - The child reads each thermometer against its SAFE sign and writes it in their notes. The chart is set by tapping each bar's height.
   - A wrong chart says how many bars are off.
   - After 3 wrong tries, Mission Control offers to walk through one room. It is always a **fine** room, never the stuck one. Either answer goes back to the job. [Marc's answer]
   - Then the stuck heater's dial: "Turn back 1 degree", then "Leave the dial there". A dial in a fine room springs back. [Marc's answer] Too little or too much leaves it outside its sign, and it turns back.
   - The Power Room lever trips until the heater is fixed. Then the power comes back, with a card, and the sealed doors open.
7. **The Mission panel** lists the jobs asked so far with a ✓ when done, and the Station Pass stamps.

## 2. Numbers

- Each cadet has their own numbers from a seed.
- J2 and J3: `tNums` in the game; `checks/tally_jobs_check.py` makes the same numbers in Python and checks 20,000 seeds. Check number 442324411; the play test asks the game for the same number.
- J4 reuses the six-room ship's warmth rule, checked in `checks/stardust_quest_check.py`.

## 3. Changes to the story docs, for Marc

- **[Proposal: changes story §2a.5]** After the pulled day, the log shows **two drifting days** (no fuel burned, carried far), then it stops. So the pulled day is never the last bar, and "the last day" is not the answer by accident. [Marc's answer, through the main thread]
- The Handbook's worked pages use quantities the jobs do not use (sunshine, seeds, sweeps). [Proposal]
- The stamp and ¼ credit for a Handbook check. [Proposal]

## 4. What was checked

- `checks/tally_jobs_test.js` (new): plays the Handbook, J2, J3 and J4 as a child would, at iPad sideways, iPad upright and a phone: wrong answers of every kind, leaving and coming back, a reload in the middle, the offer, the dial, the lever. PASS.
- `checks/tally_jobs_check.py`: PASS. `checks/tally_rooms_sync.py`: the rooms piece is the painted rooms thread's, byte for byte.
- Also PASS: `tally_test.js`, `lucky_draw_test.js`, `moved_box_test.js`, `class_update_test.js`, `battle_way_test.js` (now picks a cadet if Skip asks for one), `practice_from_start_test.js`, `one_screen_test.js`.
- Looked at as pictures at the three sizes. Fixed from the pictures: the room's name hid behind a job; the J3 charts were small; on a phone the tally cut off June (the book and the tally now stay side by side); empty tally rows now say "tap to add a mark".
- Not done: an iPad, WebKit, the full run of every test.

## 4b. A fault found by playing, and fixed

- For some cadets the stuck room reads 34 degrees (the Greenhouse or the Engine Room, 6 over its top of 28). The warmth chart and the thermometer stopped at 32, so that child could not draw the bar or read the reading.
- Fixed: both now go to 36. The jobs test now checks 20,000 seeds: every reading is from 0 to 36, and even.
- It looked like a flaky test at first: each new cadet gets a random seed, so only some runs hit it.

## 5. Shortcuts and known limits

- `tally_test.js`'s main road still brings the power back with the Teacher's button. The real road (J2, J4, the dial, the lever) is played in `tally_jobs_test.js`.
- The test sets some answers straight into the save (the tally, the stamps, the notes) instead of tapping each one. The taps themselves are tested once (the chart's bars by real taps; one tally tap).
- Under a job, the narrow word strip below the picture still shows the last thing said in the room (for example J3's win words while the warmth chart is open). [Proposal: clear it while a job is open; small, not done yet]
- The painted rooms thread's 51cb4d7 is in (the piece synced byte for byte):
  - No painted crate exists yet, so the game draws the welcome crate by the station door, with the Handbook on its lid until it is taken. A painted crate and book would need one small Gemini sheet from Marc. [Proposal; not needed now]
  - Each SAFE sign is written on its blank face on the wall. Food Storage has no sign; its heater controls open the close-up, with the range in it.
  - Each face is drawn with the flat mapping nearest all four corners. The Engine Room's plate is twisted, so its corners can be up to 4 picture units off. Looked at: it sits on the plate.
  - The log screen in the Hangar says "SHUTTLE LOG"; the two charts open in the picture when it is tapped.
- Friendly battles (96f0043, 5f39ffd) are merged into 114, as the main thread asked.

## 6. The main thread's review of 3861334, and what changed

1. **J2's question could be read two ways** (April, the last month with visits, or May, the first with none). It now asks one thing: "What was the first month with no visits at all?" The Mission panel, the wrong-month words and the done words say the same. `tally_jobs_check.py` now checks that this has one answer on every seed: every month before the stop month had visits, and the stop month had none.
2. **J3's words:** the pulled day ties on fuel with one other day (the long run). That is on purpose: the fuel chart alone must not give the answer. So the words changed, not the numbers: "It burned 60 litres, as much as day N, yet it went the least far." `tally_jobs_check.py` checks that exactly one other day ties at 60, and that it is the long run.
3. **The credit line:** "1 whole credit buys a common card." Credits stopped buying battles on 29 November [Marc]. The old line was in `creditWin`, shared by every game that gives a quarter credit; `time_wisps_test.js` changed with it. Nothing in the code spends credits on battles.
4. **The picture graph:** every month's count is 2, 4, 6 or 8 (or 0), so whole stamps always fit. `tally_jobs_check.py` already checked this on 20,000 seeds.
5. **The word strip** under the picture hides while a job is open, and comes back when it closes. Tested.
6. **Friendly battles a749d42** is merged.
