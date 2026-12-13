# Chronosia's people in the game: version 129

**Date:** 9 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. The game says "Sketch version 129". It is for the preview only.
**The brief:** `HANDOFF_Chronosians_Build_2026-12-09.md`.
**Labels:** [Source] is Marc's or the brief's. Everything else is **[Proposal]**. Every new or changed line a child reads is **DRAFT**.

---

## 1. The pictures

- **`checks/chronosians_cut.py`** cuts Marc's sheets P1 to P11 by grid cell, so a part drawn apart stays with its view (Alex's robot dog, the family's quick parent).
- **The edge.** The edge is unmixed from the magenta. The sheets were saved compressed, so magenta also bled into the dark outlines. In a thin band along the edge, the spill is taken out and the edge pulled in by one pixel. No edge pixel is magenta now.
- **One scale a person.** Their tallest view is 600 px, so the body keeps its size when it turns or runs.
- **What it writes:**
  - `docs/rooms/img/cp_<who>_<view>` as webp and png (138 pictures). Side, running and talking views are mirrored for facing left.
  - `chronosians.json`: for each view, its shape, its height and where the feet are.
  - The same table in the rooms piece (`CPMETA`).
- **The runners' badges.** The cutter finds a cream face inside a gold ring and fills it plain. All 8 front views are blank, and so are most side and running views. A few running badges (blue, coral) keep a faint mark at full size. In the game they are about 6 px.
- **Marc's redrawn sheets.** Put P1b, P2b or P5b in `proposals/pictures_chronosians_2026-12-09/`. Then run `python3 -I checks/chronosians_cut.py P1 P2 P5` and `python3 -I checks/tally_rooms_sync.py --write`.
- **Pictures for checking:** `proposals/pictures_chronosians_129/` holds the contact sheet, the runners' badges, every person's screen at three sizes (day and evening), Tick Lane and the sundial.

## 2. The people in the game

- **Replaced.** Every old person (`kq1` to `kq4`) is replaced, with the same ids, so the story code is unchanged.
- **Sizes [Proposal].** They are all in one table, `PEOPLE`.
  - A quick grown-up is about two-thirds of a slow one (the Watcher and the Keeper, Tim and Sara, the baker and the climber: 0.65 to 0.66).
  - The runners go from 100 to 165 cm against the cadet's 130.
- **They turn to face the cadet.** They use the side view (mirrored for left), the front view, or the back view when the cadet is behind them. A turn holds for 0.35 s, so it never flickers.
- **They talk.** A person takes the talking pose while their words show, at most 6.5 s a line. The pose ends when the cadet walks away. A tap also starts it.
- **They move a little.** A slow sway and breath, quicker for quick folk. It is off with "reduce motion".
- **The runners run home** when the day turns while the cadet is on the square, using their two running steps, off the side they wait on. They all start together, so the quick ones are far ahead.
- **The children run out** of their doors the first time the cadet sees Tick Lane in the evening. They do it only once, and the save remembers it.
- **Moved [Proposal].** Marc's pictures are wider, so several people moved to stay 120 units clear of every way out (the rooms test's rule):
  - the eight runners: the broad, slow ones wait on the left of the square, the slim, quick ones on the right;
  - the Keeper; the family and the baker;
  - one dress piece (the flowers);
  - a few stand points, and the Chart Room's walk-in point.

## 3. Tick Lane: L1 and L2

- **The pictures.** L1 and L2 replace KN2 and KN2-evening, with no shift.
- **The door clocks.** Five of the six drawn clocks sat on their painted rims. The bakery's sat 18 units right, and is moved. I checked each one in a close-up.
- **The sundial** [Source: Marc, B's frozen shadow].
  - The game draws its own plate over L1's (the faint painted shadow is covered), with the gnomon and the shadow.
  - The shadow is stuck until the great clock runs. Then it moves on slowly from the clock's time.
  - No line reads the time.
- **New things, measured on L1.** Each answers look at, under, behind and in (DRAFT):
  - the five small doors (each beside its big door, with its own steps);
  - three split benches with the tail gap, and the hollow behind the right one;
  - the long stone bench with its seat hollows;
  - two stone cups for tails;
  - the barrel;
  - the washing's tail slits.
- **Walk blocks and fronts** are added for the benches, the stone bench, the sundial and a cup.
- **Found:** most of the lane's old lines described KN2, not L1 (teal, green and blue doors; faces at the windows; a striped awning; a bakery door). They are rewritten against L1. In the evening (L2) the windows glow.

## 4. The words (all DRAFT)

**The people, against the pictures:**
- **The Keeper:** slow, tall and broad, mossy shoulders, keys.
- **The Watcher:** quick and small, very tired, with a log book. The pencil is in the scarf, not behind an ear.
- **Sara:** slow and tall, spectacles, the map.
- **Tim:** quick and small, goggles, star charts.
- **Alex:** a tool vest, no pack.
- **Zara:** a white coat and a lilac scarf, not a purple robe.
- **The climber:** slow and strong, with rope and a stick. She *stands* at the mountain's foot; the climber's blanket is gone (it is not in the picture).
- **The baker:** quick, flour-dusted.
- **The family:** a tall, slow parent holding the baby, and a small, quick parent.
- **The eight runners** and **the four children.**
- **Feet.** Only the climber wears boots. Everyone else is barefoot, with a tail.

**The story** [Source: Marc's change: "they could meet, but arranging to meet was hard"]:
- **The Keeper's second line** keeps its tested words and adds: "...and gives one time back to everyone. Quick folk and slow folk can always meet. Agreeing when to meet is the hard part. Without the great clock, nobody can."
- **The runner in peach:** "We all start together when the great clock strikes. Not before!"
- **The bakery:** "Nobody knows when it opens now." In the evening: "The bakery is open at last. Everyone in the lane came for bread at the same time."
- **The baker:** "I opened when the great clock struck, and everyone came at once."
- **The Watcher:** "She taps her log." is now "The Watcher taps the log." (no "she").

**Found and fixed, in typed looks:**
- "look at sundial" in Tick Lane said "You do not see that here." (the Quake Hill sundial find took the word). Now a thing named in full on this screen wins.
- "look behind bench by the door" answered for a door. Small words ("the", "by") are now ignored on both sides.

**The game's own reading check** caught one line of mine with 11 words in a sentence (the climber). It is shorter now.

## 5. Tests

**New and changed**
- `chronosia_painted_test.js` section K (16 checks):
  - no old person picture is left;
  - the sizes;
  - people turn both ways, and talk, then stand again;
  - the runners run home, quick ones first, until all are gone;
  - the children run out once, and not again after a reload.
- Sections E and K now wait while the runners run home. They follow the runners' new sides.
- `chronosia_painted_near_test.js`: its test spots are on open ground (the runners and Marc's wider people now stand where they were).
- `chronosians_cut.py` and `chronosia_make_images.py` (L1, L2) are new.
- `chronosia_visible_check.py` checks the mended and evening lines too.

**Run on 129 merged with 128** (8df7670 and after), four lanes side by side. All pass but two:
- the Chronosia tests: `chronosia_painted_near_test`, `chronosia_test`, `chronosia_story_test`, `case_test`, `finds_test`, `standards_build_clock_test`, `chronosia_walk_test`, `chronosia_links_test`, `lantern_chain_test`, `time_wisps_test` and `false_endings_test`;
- the rooms tests: `rooms_test`, `rooms_alive_test`, `rooms_life_test`, `rooms_doors_book_test` and `rooms_stardust_walk_test`;
- 128's Tally tests: `tally_bagpick_test`, `tally_end_test`, `tally_things_test` and `tally_wrong_test`, plus `tally_test` and `tally_look_test` (the typed-look change touches only Chronosia);
- the near tests: `near_tile_test` and `near_places_test`;
- the play and layout tests: `story_sample_test` (376 checks), `moved_box_test`, `one_screen_test`, `still_picture_test`, `small_keyboard_test` and `tap_words_test`;
- the sync and number checks: both syncs, `chronosia_visible_check` and `parse_check`. `setMates` is still 2.

**The two that did not pass**
- `chronosia_painted_test`: 3 checks failed, all from the runners changing sides and running home. The checks are updated. Run again alone, the reopen step timed out; that was the test's own wait (it returned the game's rooms object, not a plain yes). It is fixed, and now **251 of 251 checks pass**.
- `rooms_dress_test`: "the pieces add little to a frame" failed under the four lanes' load. Alone, it passes (16.7 ms a frame, pieces on or off).

**Found by looking at the pictures, and fixed:** moving the Keeper clear of the stair door had put the Keeper in front of the eight clocks' board, hiding part of one clock. The Keeper now stands forward, with the head below the board. `rooms_dress_test` and `chronosia_walk_test` pass after the move.

**Not run**
- `class_update_test` (the main thread's step).
- The battle, server, live, Voltara, Xylophora and Tally-jobs tests (this work doesn't touch them).
- `tally_guide_test` (50 minutes).
- A real iPad; WebKit.

**Shortcuts**
- **The children's run-in** plays only on the first evening visit, and only where the cadet can see it. Seeing the runners run home needs the child on the square when the day turns. Elsewhere, they are simply gone.
- **Talking pose direction:** the talking view gestures toward the cadet's side, with one picture for each side. Some talking pictures gesture with both hands (Zara), so they look the same both ways.

---

## Where I stopped (10 December, the painted Chronosia builder)

The main thread stopped the work for the week (Marc's tokens). Branch: `claude/chronosia-painted-2026-12-08`.

**Done and sent to the main thread:**
- 129, 129.1 and 129.2 ("ready" sent for each).
- 129.2 merged the work branch `claude/laughing-meitner-hyofwx` (285f9e9).

**129.3 (Marc's decisions 10, 12, 14): done; "ready" sent.**
- **Drawn, each with its own tap and lines:** the valley plates, the Keeper's rope, the year wheel (267), the pond's glint and the leaf. A tap on a plate also gives the board's "Set the clocks" button.
- **Already there:** the dial, the note, the number lock, the papers and the label (drawn earlier); the gears (worded); the log book (painted).
- **The tin box:** "A tin box tumbles out. It washes up by the bank." (DRAFT).
- **Passing on the 129.3 game:** finds_test, case_test, chronosia_story_test, chronosia_walk_test, chronosia_visible_check and both syncs. Section L alone passed (28 checks).
- **Earlier in the 129.3 run:** chronosia_painted_near_test, the rooms tests, chronosia_links, lantern_chain, time_wisps, false_endings and tally_test passed.
- **Finished after this note:** the full `chronosia_painted_test.js` passed, 279 of 279 checks, with the new reopen loop. "129.3 ready" is sent to the main thread. A HANDOFF section 1 line for 129.3 is written.
- **Pictures:** `proposals/pictures_chronosians_129/v129_3_*` at three sizes.

**The game's label:** "Sketch version 130", from the merge. The main thread sets the final label.

---

## 129.4: the old climber's candle and snail, help after a miss (10 December)

**Source:** Marc, 10 December, night: the main thread decided "B" on Marc's word (`INFO_FROM_MARC.md`, the last entry, item 6). The layout: `proposals/GMQ_Help_After_Miss_Build_132_v1_2026-12-10.md` §8. The engine: version 132's (`hxTog`, `HXJOB`, `HXEX`).

**What changed**
- **Her first words stay.** "This mountain ages backward. Climb, and it grows younger. A younger mountain is a smaller mountain." She smiles. "Talk to me again when you are ready to climb." (The last sentence is new, DRAFT.) The candle and snail are gone from her first words.
- **A miss** on her sheet is a plan that does not fit the trail chosen ("Tell her" with all three boxes filled). Taking a slower trail with the right numbers is not a miss: the child climbs and finds a bare top, as before.
- **What a miss says** (it said only a count before, "2 of your 3 numbers do not fit"). All DRAFT:
  - wrong minutes: "After 30 minutes, you are 30 m up. The top is 42 m. You have not met yet." Or: "… you would be 50 m up. The top is only 36 m. You went past it."
  - minutes not in tens: "You climb in steps of 10 minutes. 25 minutes is not a step."; 0: "At 0 minutes, you have not started yet."; too long: "After 200 minutes, the top would be gone. That is too long."
  - right minutes, wrong height: "Your minutes fit. But after 40 minutes, the top is not 36 m."
  - right minutes and height, wrong years: "Your minutes and height fit. But after 40 minutes, it is not 12 years younger."
- **Help after a miss:** a quiet "Show me" sits beside Leave from the start (as in every 131 and 132 job). After two misses, the offer line and "Do one together".
- **Her gran's candle and snail, done together** (`HXEX.candle`, DRAFT): a candle T cm tall burns down b cm each hour; a snail climbs a stick beside it, r cm each hour. The picture: the candle, the snail and a table (Hour, Snail cm, Candle cm).
  - I do: the first hour (both numbers).
  - We do: the second hour. The game gives the snail; the child works out the candle.
  - You do: "After how many hours do they meet?" A wrong answer says what it did: "After 3 hours, the snail is 9 cm up. The candle is 16 cm. Not met yet."
  - Back to the mountain, where the child left it.
- **Her nudges stay** (the "Hint" button: four nudges, only when asked), as the offcuts kept the Chief's in 132.
- **The child's plan is kept** (`c.fd`): the trail and the three boxes stay through the example, leaving, and closing the game. The climb clears them. (Before, leaving the sheet lost them.)
- **The engine, two small additions** (shared with the help builder):
  - a typed answer in an example can say what it did (`said`, as a tap already could);
  - an example's miss line is scrolled into view (on a phone it fell below the desk's edge).

**The example's numbers are never the child's own**
- **The child's own numbers:** every number the child reads or answers: the top, the three trails' climbs, the log book's two numbers, the notice's years and the nine answers (three trails × minutes, height, years).
- **The rule:** none of the candle's height, the two hourly numbers, the hours to meet, or the meeting height is one of them. Checked on 20,000 cadets (`help_after_miss_planets_test.js`). Always smaller than the child's mountain.
- **Kindest first** (shares on 20,000 cadets): her gran's own 20, 2, 3 when free (1%); then both hourly numbers 2 or more and unlike, at most 6 hours, at most 40 cm (53%); then at most 8 hours and 48 cm (41%); then up to 12 hours and 60 cm (5%).
- **The child's count of 10-minute steps** (never written: the child writes minutes) is avoided too: the example's hours are never one of the three counts, on all 20,000 cadets. The code puts this second, after the rule above, so a cadet who had no such example would still get one; none did.
- **The miss lines** never show the trail's right height or minutes (checked on 2.5 million lines; `chronosia_climber_help_test.js` checks 20,000 cadets). A height can equal a right number of years or minutes by chance (60 m and 60 minutes): a different unit, so not a giveaway.

**For Marc [Proposal]**
1. The sheet keeps four buttons: Tell her, Hint (her nudges), Show me and Leave. **Option:** drop Hint now that help after a miss exists. Cost: her own voice in the nudges is lost.
2. Her new sentence, "Talk to me again when you are ready to climb.", tells the child how to start. **Option:** open the sheet straight after her first words. Cost: the plan opens before the child has looked for the hut and the notice.

**Checks**
- New `checks/chronosia_climber_help_test.js`: her first words; the miss lines on 20,000 cadets; the plan kept across the example and a reload, cleared by the climb. **PASS.**
- `help_after_miss_planets_test.js`: the climber added as the tenth job (opens first, two misses, the example, back); the candle's numbers on 20,000 cadets. **PASS.**
- `finds_test.js` updated: no finished example in her first words; the two new miss lines. **PASS.**
- The wider run: see "Where I stopped" below.

**Pictures:** `proposals/pictures_chronosians_129/v129_4_*`: the miss, the offer, every step of the example (with a miss in "we do" and in "you do"), the end, back to the sheet. At 1180, 820 and 390.

**Not done, and shortcuts**
- On a phone the example's picture is small (its table text is about 9 px), like the other examples in this engine. The desk's words carry the same numbers.
- Not run: an iPad, WebKit, the whole list in `checks/RUN_ALL.md`.

---

## Where I stopped (10 December, later: paused by the main thread)

Branch `claude/chronosia-painted-2026-12-08`. The main thread paused all work (Marc needs the shared usage). The 129.4 work is in `4f908c0`. This note is in the commit after it.

**Done (both jobs of the main thread's brief):**
- **129.4, the climber's candle and snail** (§129.4 above). Passing: `chronosia_climber_help_test`, `help_after_miss_planets_test` (with the climber and the step-count rule), `help_after_miss_test`, `finds_test`, `parse_check`.
- **Chronosia's facts page:** `design/chronosia/CHRONOSIA_Facts_To_Keep.md`, with ten facts never to break.
- **Every Chronosia line checked against it:** `design/chronosia/CHRONOSIA_Lines_Check_2026-12-10.md`. 3 breaks (the Quake Hill sundial's shadow moves before the day turns; Tower Square's lamps glow by day in words only; Tim with one eye and Alex with three in the old canvas Council picture), and 4 questions. Nothing fixed yet.

**Not done:**
- **Stopped part-way, by the pause:** `chronosia_painted_test` (279 checks). Not run on 129.4: `chronosia_story_test`, `chronosia_test`, `chronosia_walk_test`, `case_test`, `lantern_chain_test`, `xylophora_shapes_test`, `lengthar_test`. Run these first when work resumes. 129.4 touches the climber's sheet and the help engine's typed answers and scroll; nothing else.
- **"Ready" not yet sent** to the main thread for 129.4 or the facts page, because the run above did not finish.
- **The three breaks' fixes** wait on the main thread (options and picks are in the lines check).

---

## 129.5: Chronosia's long lines fit the words box (10 December)

**Asked by:** the main thread, from the help builder's survey (`proposals/GMQ_Words_Box_Survey_2026-12-10.md`, "Chronosia (6)": six lines 130 px tall in a 107 px box, at 1180 × 745 and 820 × 1180).

**What changed (no word changed; the same lines, told in parts):**
- **`cSayParts(parts, label)`:** a line told in parts, with a button between. On the painted screens the button is under the words (`cpSay`). On the old map, a small desk with the same button.
- **The Watcher's first words** (before the seventh quake): three parts, the button "The Watcher goes on".
- **The Stabilizer, a wrong try:** two parts: what happened ("…Too early."), then "Go on", then the crank winds back and the charges left.
- **The Stabilizer, held:** two parts: the quake held ("…35 long minutes."), then "Go on", then the chain broken and the day turning. On the last job, a third part: the Timekeeper Cadet.
- **Typing on** while a "Go on" waits (where the command bar shows) leaves the rest unsaid, like walking away. Other button offers keep their old behaviour.

**Checked:**
- `words_box_fit_check.js`, fed all 13 new parts (every result of a try, every charge line, the Watcher's three, the held quake, the last job): **0 too tall** at 1180 × 745 and 820 × 1180.
- `chronosia_test`, `chronosia_story_test`: their helpers now press "Go on" and read the parts joined. **PASS.**
- Pictures: `proposals/pictures_chronosians_129/v129_5_*` (the Watcher, a wrong try), at 1180, 820 and 390.

**Found, not changed (older than 129.5):** on a phone, while a painted screen's button offer shows, the words box is hidden (the desk takes its place). The reading box shows the words first, and it is on by default; with it off, a phone child sees only the button. This is true of every painted button offer (seen with a test offer on the landing). Worth a look by the main thread.

---

## 129.6: the lines check, decided and built (10 December)

**Source:** the main thread's decisions on my lines check (10 December, on Marc's delegation). Numbered 129.6 because 129.5 was already the words-box fix. Recorded on the facts page, "Decided on the lines check".

1. **The Quake Hill sundial (A).**
   - Its shadow is there and stuck at 5:04, like Tick Lane's. The game draws it on the painted dial (`kind: 'sundial', bare: true`: only the shadow; the painted plate and pointer stay). It moves after the day turns. The old shadow drawn only after the find is gone.
   - The find: "An old sundial. Its shadow lies still, stuck at 5:04." The ask: "Someone has chalked on the dial. Old words are cut round its edge. 'How long did my shadow walk?'" The lock (new kind `stuck`): "A child's chalk mark on the dial says 3:40. Now the shadow is stuck at 5:04. How many minutes did the shadow walk?" (start 2:30 to 4:58, to the minute: 149 questions; answers 6 to 154; one reading only). The open: "Under the chalk, old words glow: 'Follow my shadow.' It points across the river. A boat waits on the far bank." All DRAFT.
   - **The chain, checked:** the seventh quake needs only the eight clocks (the Watcher: "Make the eight clocks true first"). The sundial needs nothing; the boat needs the sundial; the tin box the boat; the guard key goes to the cougar. Nothing there waits for the quake, and the quake waits for none of it. No loop; the play order is unchanged.
   - Its look lines (the list, and the painted words) say the same, with evening lines.
2. **Tower Square's lamps** answer only in the evening; by day, "You do not see that here." The list's `only` ("day", "evening") was never read by the game; now it is (`chronosia_vis_sync.py` carries it; `cpVisThing` skips a thing that is not there now). So by day the evening-only children, baker and loaf are not there, and in the evening the runners (gone home) are not. The tower's two "later" things are unchanged.
3. **CWHO:** Tim and Alex have two eyes, as the painted Council draws them (they had 1 and 3).
4. **The lamp room:** one line, its lamp's "in": "A small flame burns inside the glass. Up here, the air is dry." Kept, as no fact is broken: Zara's "measure a hole in time" (her own work), "like a sunset that never ends" (a likeness), the toddler's grey-green skin (it is the picture's, and a stone colour). The facts page now says "two eyes" and "greys, grey-greens and tans".
5. **The two [Conflict]s** stay on the page for Marc.

**A correction (the painted test's flaky reopen).** I told the main thread it was headless animation frames. That was wrong. The note the test now prints fired on c7931c1 with `mode: intro`: the reopened game had started fresh. It is shared boot and save code, given to the Tamber builder (135.5). The test's comment says so. When 135.5 lands, run `chronosia_painted_test` a few times.

**Pictures:** the sundial, day and evening, close up: `proposals/pictures_chronosians_129/v129_6_sundial_day_evening.png`.
