# Chronosia's main road: version 147

**Date:** 12 December 2026. **From:** the 147 builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-main-road-147-2026-12-12`. It goes to the preview link only. The class link stays at 135.
**Built from:** the build note, the main thread's build plan (section 4), pass 4 (every line), pass 3a sections 2 to 4, addendum 1 (it wins where they differ), and pass 3b D3 A.

**Labels:** [Source] Marc's material. [Decided] Marc's word. [Found] in the game before 147. [Proposal] mine, or the design thread's.

---

## 1. What changed

### 1.1 Each cadet's own clock board (D1 A, addendum 1)
- The board comes from the cadet's seed (`cBoard(C().seed)`), so a reload gives the same board.
- The rule:
  - three plain minute slips: hours 2 to 10, minutes 60 to 99 (true 3:00 to 11:39 in the morning). Never hour 1, so each is bigger than the 1:62 spare (the main thread, 12 December);
  - one minute slip on a starship hour: hours 13 to 22, minutes 60 to 99;
  - one hour slip: hours 25 to 29, minutes 0 to 59 (true 1:00 to 5:59);
  - three true clocks with marks: one AM, one PM, and one more of either. There is never a 12 AM clock.
- A board is drawn again if it has any of these:
  - a 0-hour reading;
  - a slipped clock that is true in the 0 or 12 hour;
  - a clock past both 59 and 23;
  - a reading or answer that matches a spare's (1:62, 2:02, 24:10, 0:10, 13:20, 1:20, 7:50, 6:40), with the mark ignored;
  - two clocks with the same reading or the same true time.
- How an entry is read (`cRead`):
  - minutes over 59 cannot be;
  - AM or PM needs an hour from 1 to 12, and is read as marked;
  - a plain hour from 1 to 12 is read in the half of the day of the clock's gear;
  - hours 0 and 13 to 23 are starship time;
  - an hour over 23 cannot be.
- Marc's eight (`CLK`) stay in the code as the model, with clock 8 as 2:90 [Decided].

### 1.2 The board
- **The picture.** The board fills the picture: eight windows, a valley plate and a gear under each clock, and the plate of hours once the cadet has found it. A tap on a clock in the picture picks it.
- **The desk.** It holds only a row of clock numbers, the hour and minute boxes, AM, PM and Neither, Set, Put it back, Pull the lever and Step back. AM and PM are greyed out unless the hour is 1 to 12.
- **A pull** (D6 A). Each true clock's gear turns once (green). The others stay still (grey). The line names the clocks that stay still: "You pull the lever. The gears behind clocks 2, 5 and 8 stay still. The others turn, and stop."
- **Once a gear turns,** a plain entry's window shows the mark of its half (addendum fact 2a).
- **Miss lines:**
  - a wrong mark on a slipped clock gets the Keeper's line, for the first such clock;
  - a true clock changed: "You changed clock 7, and now its gear stays still.";
  - a true clock given the wrong mark gets the Keeper's line on how it was read.
- **Help:**
  - "Show me" appears only after the first pull.
  - After the first miss, the Keeper's line on how the wheels work comes. If the case is solved, the Council's note or the whisper comes instead.
  - After the second miss, "Do one together" is offered.
  - The spare is chosen by the addendum's rule (`cSparePick`).
- **The five spares** (1:62, 24:10, 13:20, 7:50, 6:40) each have three steps: the Keeper does the first, the cadet and the Keeper do the next, and the cadet finishes. Each spare is in pass 4's words, with the spare wheels in the picture; 24:10, 13:20 and 7:50 also show the plate of hours.
  - The cadet holds the spare wheels during the spare. Afterwards, "The Keeper takes the spare wheels back."
- **The win:** "Every gear turns. High above, the great clock pulls at its rope, and the Keeper holds on. The stair door swings open."

### 1.3 The Quake Station
- **The log fills the picture,** each time with PM. Once the cadet has the slate, it shows beside the log.
- **The dials** each take an hour, minutes, and AM, PM or Neither.
  - A plain time is read in the afternoon (the log's half).
  - AM gives pass 4's line, "You set the Stabilizer for the morning, and the morning is long past. It stays still." It costs no charge, but it counts as a miss.
  - "That is not a time a clock can show." now comes only for minutes over 59 or hours over 23.
  - Starship hours such as 17:34 now work.
- **The four miss lines** are [Found], without "Too early" and the other tails. Off too late ends "with one last shake of its own." Each is followed by the crank back to 5:04, with "Keeper" written as a name.
- **The nudges** come one after each miss, never before a try. There are three now, from pass 4. If the case is solved, the Council's note comes first.
- **The slate** is offered after the second miss, or on "Show me" after the first try.
  - The skipping game has four steps. The fourth skip is 2:57 to 3:01, so the cadet's own step crosses the hour.
  - The Watcher takes the slate back when the quake is held.
- **Held:** pass 4's line (5:34 to 6:09, "the OFF dial switches it off"), then "The Watcher writes, closes the log, and falls asleep at the desk."
- **The Stabilizer** recharges on its own after a minute. A time wisp no longer recharges it.
- **The Watcher's talk:** the first meeting, then "I have written down six quakes…", then asleep at the desk after the quake.

### 1.4 The landing, the Keeper, the peach runner, the evening
- **The landing** is pass 4's line.
- **The Keeper:**
  - the first meeting and pass 2b's sample line, in turn;
  - the count stone line once, after the clocks, if the cadet has seen the stone;
  - in the look line, "Old" goes, and the typed words lose "old man".
- **The peach runner** has a "Talk to the runner" button, with the three lines in order.
- **The evening:**
  - Tower Square: the bell line the first time, then "The square is empty…";
  - Tick Lane: the bakery line;
  - the Hollow Tree: the small parent winds the clock, with the family's talk;
  - the baker's talk;
  - the quick boy's "Shadow tag!";
  - the tower top: lamps lit, and the crack.

### 1.5 The Council's week
- **Before the day turns,** talking to any member, or using the table, gives Sara's line, "A week begins with a day that turns…" (pass 2a D8 A).
- **Zara's first meeting** comes the first time she is talked to after the day turns.
- **Each member's limit** is in their own words (`CLIMIT`), after "My missions are on pages…" [Found].
- **A miss:**
  - the first wrong member speaks in their own voice (`CPMISS`);
  - a second miss on Sara's, Tim's or Alex's line adds where to look (`CPLOOK`);
  - on Zara's line, the case's note comes after the first miss, if the case is solved;
  - Alex's robot dog is offered after the second miss on Zara's line (three steps; the cadet finishes: yes, 30 minutes is too long).
- **The plan line** no longer ends "You think like a Timekeeper."
- **The reward is the Weapons System at Level 2,** not the Engine Core. [Decided: Marc, 12 December: "another ship part level two... We don't need to do a engine core again", then "Sure" to the Weapons System. Source: Marc's 2023 Chronosia page ends "an upgraded Weapons System to acquire!"]
  - Record card **U-WS** ("Laser Sight Enhancer"), with the reason "For planning the Council's week on Planet Chronosia: Sara gave you a Timekeepers' sight for your ship's weapons."
  - The hand-over [Proposal, the main thread's words]: Sara puts a small brass sight into your hands. "Timekeepers made this. It helps your ship's weapons fire at exactly the right moment. It is yours, cadet, for your ship."
  - The landing now says "The Council has a new part for your ship's weapons" [Proposal, the main thread's words].
  - The part lives in one constant (`CREWARD`: the card, the reason and the hand-over line), so changing it is one edit.
  - It is given once only (`c.reward`): playing the week again or reopening the game never gives a second U-WS.
  - The log keeps "Chronosia: The Council timetable".

### 1.6 Look entries and typed words
These are in `design/chronosia/chronosia_visible_things.json`, synced into the game's `CVIS`.
- **The board:** under it, "a brass plate of hours". Looking there draws the plate in the board's picture.
- **The plate of hours:** "plate of hours", "hours plate", "hour plate", "brass plate", "hours" and "hour". It answers at, under, behind and in.
- **The number wheels:** "wheel", "number wheel(s)", "minute wheel(s)" and "hour wheel(s)". "Wheels" alone still gives the gears.
- **The valley plates:** five more words ("valley plate", "brass valley plate(s)", "little brass plate(s)"). "Plate" alone still gives the valley plates.
- **The crank:** at, under, behind and in. The Stabilizer's look names it.
- **The spare wheels and the slate** answer at, under, behind, in and take while they are out (`cTypedExtra`). Afterwards, "spare" gives "The Keeper keeps the spare wheels now."
- **The Watcher** loses the typed word "man".

### 1.6b Found in the play as a child, and fixed
- The lines and the button say "pull the lever", but no lever was drawn. The board's picture now has a brass lever with a red knob, at its right edge. Typed, the lever answers look at, under, behind and in, and "pull lever" opens the board.
- "take plate", "turn crank" and the like said "You do not see that here." Now:
  - the valley plates and the plate of hours say they are fixed;
  - the number wheels say they are behind each clock's glass;
  - the crank says it will not move for the cadet, because the Watcher keeps one hand near it. [Proposal lines]

### 1.7 Removals
- the "Maths word" boxes: minute, mission and timetable;
- "A stretch": the board and the timetable;
- hints before a try: Hint now gives the story's next step only;
- "If you are stuck, ask me for a hint": the Keeper and the Watcher;
- "You earn a card" on the clocks, the quake and the week (the card itself is still given);
- the time wisps' link to the Stabilizer;
- `match`, `tortoise` and `cougar` in `CQHELP`. `caseHelp` no longer adds anything before a try.

### 1.8 Small fixes found on the way
- On the clock board, the number pad's "Check" now presses Set. Before, it pulled the lever while the cadet was typing a clock.
- The painted board's windows shrink their text to fit "12:52 PM".
- The version label now reads 147.

---

## 2. Old saves
- A finished step stays finished. Cards stay. Every log record keeps its name. `server_battle_count_check` gives 5,001 games compared, 0 differ.
- A board partway through (`c.cl` from Marc's eight) becomes the cadet's own board. Only what was typed is lost (`cBdMig`, `c.bv = 147`).
- A save with the clocks done shows the cadet's own true times in the painted windows.
- Tested by opening the preview's 146.3 file, playing to four stages, and opening each in 147 (`chronosia_main_road_test.js`, part G).

---

## 3. Tests
**Ran, and passed** (on this branch, after the last change to the game, unless marked):
- `checks/chronosia_board_rule_check.js` (new): PASS.
  - 10,000 seeds: the rule holds, and no minute slip has hour 1.
  - The model of the board: 17,280,000 entries tried (every hour 0 to 29, minute 0 to 99 and mark, on every clock of 400 boards). Exactly the right 7,341 passed.
  - Marc's eight with 2:90 give exactly the addendum's part 7 list.
  - The spare rule agrees with an independent version on 20,000 random states.
- `checks/chronosia_main_road_test.js` (new): 76 of 76. It plays the main road as a cadet:
  - wrong answers, a wrong mark, a true clock changed, a true clock with the wrong mark;
  - "Show me" and a spare done together, with a miss inside it;
  - typed looks, a reload, the AM miss, a refused time, the crank, the nudges and the slate;
  - the held quake, the evening, the week's miss lines and the robot dog;
  - the reward given once after a replay and a reopen, and the case's note only after a miss;
  - old 146.3 saves opened in 147 at four stages.
- `chronosia_test` (updated to the new board, lines and Weapons System): PASS.
- `chronosia_story_test` (updated to pass 4's lines): PASS.
- `chronosia_painted_test`: 279 checks passed. `chronosia_walk_test`: ALL PASSED. `chronosia_links_test`: PASS. `chronosia_painted_near_test`: PASS. `chronosia_climber_help_test`: PASS.
- `case_test`, `time_wisps_test`: PASS. These two, and the five painted, walk, links, near and climber tests above, ran before the switch to the Weapons System and the hours 2 to 10 change. Those changes touch only the board rule, the landing line and the week's reward. The tests that check those were run again after them.
- `every_verb_test`, `save_guard_test`, `parse_check`: PASS.
- `words_after_use_test` (updated: one Chronosia "Maths word" box is left, on the tortoise and cougar steps, which are not on the main road): PASS.
- `server_battle_count_check`: 5,001 games compared, 0 differ.
- `chronosia_vis_sync`: the game's CVIS is the visible-things list.

**Ran, and failed before 147 too:** `help_after_miss_test` fails two checks at the station ("after a reload, the misses are kept"; "Show me again opens where the child left it", the bags example). It fails the same way on the 146.4 base commit, run in a separate worktree. The runs were under CPU load, so it may be the reopen problem below.

**Flaky, not from 147:** `chronosia_painted_test` passed (279 checks) on the final 147 game, but failed twice before that at its J step (the White Arch, closed and reopened). Each time, the reopened page got no animation frames and stayed on its intro screen. The test's own comment names this as headless Chromium behaviour. The 146.4 base passed the same test once. A plain close-and-reopen script loads the save every time, in both versions.

**Seen under load:** a reopened page can boot from an empty store when other tests load the CPU (the 142.5 problem). The main road test reloads up to three times, as a child would. It is not new in 147, but a child on a busy iPad could meet it.

**Pictures:** 89 in `proposals/pictures_147/`, at 1180x745, 820x1180 and 390x844 (deviceScaleFactor 1), with the words on each in `WORDS.txt`. The script is `checks/chronosia_147_pictures.js`. All five spares are shown on the iPad; the 24:10 spare is shown at all three sizes.

**Not run:** the rest of the full suite in `checks/RUN_ALL.md` (the station, the other planets). Nobody has read the lines aloud to a child, and no child has played it.

---

## 4. Open, and things I think are wrong or could not build
- **The Engine Core clash (P1) is closed:** Marc chose the Weapons System, so Chronosia no longer gives U-EC.
- **The Long Spring** still says "For an engine core" and, when taken, "It fits an engine core. The Council has the last one." It is not on the main road, so it is not changed. Its words now point at a core the Council no longer gives. It needs a line when the cave is rebuilt.
- **Ultra cards and +3 battles** are not built (P2, as told).
- **"In the evening".** The Keeper's wrong-mark line says "in the afternoon" for 12 PM to 5:59 PM, and "in the evening" from 6 PM. Pass 4 has only "morning" and "afternoon", and "9:15 in the afternoon" is not good English. [Proposal] Check with Marc.
- **The peach runner's bell line.** It is said when the cadet first walks into Tower Square after the day turns, because the runners are not drawn after that. [Proposal]
- **Before the day turns, the whole Council waits.** Talking to Tim, Alex or Zara gives Sara's line too, and so does the table. Pass 4 gives only Sara's line. [Proposal]
- **The Watcher asleep:** "The Watcher is asleep at the desk, one hand on the closed log." This is my line [Proposal], because pass 4 has the Watcher fall asleep.
- **The map of squares** (painted off) gets the same tasks and lines. The typed words for the spare wheels and the slate work only on the painted screens.
- **Tim's "Who goes where" line** [Found]: "Has been studying the sun and wants to stop it from spinning away! Needs the help of aliens…" is not a whole sentence (Marc: "Broken English is not helpful"). It is outside pass 4, and not changed here.
- **The gears' look line** stays [Found]: "None of them turns." After a pull, some gears do turn, but only in the picture, and only once.
- **The log's notes box** keeps "Nobody marks them." [Found].
- **Not built, as told:** the portal case, the passage, the climb, the digger, the gear door, the nest, Cougar Rock, the other people's lines.
- **Not changed:** `design/chronosia/chronosia_visible_things.md` (the readable copy of the list) still shows the old lines. The JSON is the source.
