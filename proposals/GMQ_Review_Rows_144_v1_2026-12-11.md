# Version 144: the review's help, give-away and naming rows

11 December 2026. The help-after-a-miss builder, for the main thread.

**The review:** `proposals/GMQ_Review_Every_Line_2026-12-11.csv`, on branch `claude/review-words-2026-12-11`.

**My rows:** the 78 rows whose kind includes 4, 5 or 6:
- 4: help before the first try
- 5: gives the answer away, or reads two ways
- 6: names a thing not on screen, or a person not met

The main thread said there were 9 severity-1 rows. I count **8** in the file: the bridge, the probe, two Grumble lines, and four heater lines.

**Branch:** `claude/help-after-miss-2026-12-10`. My rules let me push only there.
- The work branch (cbae7ae) is merged in first (2e826d9).
- 144 is in its own commits after that merge: d93e61d to c45ad3f, and the notes commit.
- The branch also holds Pomberra's WIP (137), which waits. It sits only in commits before 2e826d9.
- **One 144 change touches Pomberra:** commit f672fd6 also blanks the Math column in Pomberra's report rows for an unfinished puzzle. If you take 144 without Pomberra, that one line of f672fd6 won't apply. Leave it out; the rest of the commit applies.

The label stays "Sketch version 142" (the highest merged). Every new line a child reads is **DRAFT**. The reviewer's rewrites were [Proposal]s: I checked each against the code before using it.

## Severity 1 (all 8 done)

1. **The Tally heater (four lines).** The fault was real: the only button said "Turn back", and for a too-cold room the code warmed it while the words said "hums down".
   - Two buttons now: "Turn it up 1 degree" and "Turn it down 1 degree". Which way is the child's own choice.
   - Every line says which way the heater turned and what the thermometer did: "You turn the heater up 3 degrees. Its hum changes, and the thermometer climbs to 21. That is safe: inside the numbers on its sign."
   - Turning the wrong way is its own miss: "Still too cold: outside its sign."
   - **Found while fixing:** after the fix, the thermometer was drawn at the edge of the safe range, not at the number the line says. Now it shows where the turn left it.
   - Mission Control no longer says "turn its dial back" or "stuck on full ... overheating" (the stuck room can be too cold). The guidance line too.
   - "Which way do I turn the dial?" now says "turn its heater down ... turn it up".
2. **Ossaline, "From Grumble, count one" (two lines).** Fire 1 is always a Grumble fire (`osAt`). Now: "Old Grumble fires first. Call that fire number 1. Which spout fires on fire number 23?" The other: "Old Grumble fired first, and that was fire number 1. The last fire was number 17. On which fire number does Grumble fire next?"
3. **Tamber, the turning bridge.** Whole sentences, in two parts. "Collar" is kept, since it is the thing's name in the looks, and explained ("a stone ring called a collar"). "Each tunk is one minute." "An arm comes home when it is back at its start mark."
4. **The probe (Project Second Home).** The "Maths word: compare" box is gone (decision B). The needs are whole sentences, and the ends are said: "The end numbers (0, 30, 18 and 3) all fit." That matches the code (`jFit` counts the ends, and no planet sits on one). Dorr's example and its card say the same (rows 9 and 44).

## Severity 2 and 3

**Kind 5: "nearly even", and the red line.**
- Tamber's crank: "It turns only when the two sides weigh exactly the same." The code needs exact. Changed in the game, in `design/tamber/tamber_visible_things.json` and in `checks/tamber_promptbook.py`. `tamber_vis_sync` reports "the same".
- Tally's power board: "No room can go below the red line, or its air stops. A room may sit right on the line." The code allows the line.
- The Voltara goal: "...at least 600 more than the unhappy people: 600 more is enough." The code is `mood >= 600`.

**Kind 4: "Maths word" boxes before the first try (decision B), only in my rows.**

| Where | What changed | The word goes in the word book |
|---|---|---|
| The cannons' lock | box gone | "odd" (new), when the lock opens |
| Emergency Power | box gone | "regroup" (new); Mission Control names it the first time a block is broken |
| The skills trainer | its box shows only after a slip, never with the first questions | — |
| Stardust's wall chart, and the glass tank | box gone | "bar graph" and "scale", when the chart is right |
| Xylophora's walls | the perimeter box and its finished wall are gone | "perimeter" (new); the Site Chief says it after the first wall |
| The small worlds' two rounding locks | box gone | "round" |

The sum and difference locks share that box line, but they are another builder's rows, so their box stays.

**Kind 4: finished examples before the first try, now help after a miss, done together.**
- **Galactic Trade, Tavi's paper.** The first trip is the child's own. "Show me" on the board opens Tavi's paper:
  - The game does red alone (52).
  - The child works blue and yellow (63); a miss says what the number did, a second miss gives a way.
  - The child picks the better plan.
  - Her paper shows only the lines done so far, and the best is marked only after the child chooses.
  - The block is copied back to `docs/trade/index.html`, so the two stay identical, as the handoff requires.
- **The star map.** The gem trader's sum left the task screen. After a miss, "Show me" opens it as an example done together (new `gemsum`): the game does the 25s, the child does the 5s, then finishes the total. If the child's own total is 121, a 1 is added to the trader's pile.
- **The Gumblefish.** No finished answer before the first hop. A second miss on one stone brings an example on a different number (640, or 340).
- **Stardust.** The old lamp chart's reading comes after a second wrong chart. The glass tank's reading comes after a second wrong pump. In each, the child finishes the reading.
- **The asteroid belt.** The quick way shows after a failed run (the easier try), or on "Show me a quick way".
- **Station Handbook** questions no longer say "read the key first". Nok no longer says "Read the page before you touch a chart". See [Conflict] 1.
- **The trainer's bank:** nine lines that gave a tip before the try, or read two ways ("a round number", "a times sum for the area").

**Kind 5: help that gave the answer away (Voltara).**
- The energy store, the plan table and the tower log: after a second miss, Lumi works a smaller, different example and stops before its end ("Here is a smaller pile: 34 rods..."). The child then goes back to their own numbers.
- The morning report gave its method on the first miss. Now the first miss says what the child's number did; Lumi's help comes with the second.
- The houses: no "30 houses. 1 each."
- **Chosen and why:** these are worked in words, not yet as interactive examples like the station's (the `hxTog` engine). Ten interactive examples were more than this pass allowed. [Proposal] Build them next, on the same numbers.

**Kind 6: names not met, things not there.**
- **Ilvo** says its name in its first words; the facts' model line is kept. The button reads "Talk to the dish creature" until then.
- **Fessk** says "We are Fessk" in short whole sentences, still "we", still in bursts.
- Brindaro says where the Long Hall is.
- "A mission called Operation Stardust waits inside."
- The glassmaker and the hint say where the trade beacon is. The hint remembers the tall tree, until the stone is dug.
- Orrindell's stone: "wait for the moon to set". Darkfall is moonset, and is not yet said.
- Ossaline: "The little ollops that sleep on warm rims have all gone." Its design files still have "No ollops": tell its writer.
- The lockers: "The names have worn off, so you cannot read them." Changed in the game, `docs/rooms/tally_visible_things.json` and `checks/visible_data/living.py`.
- Six test-page notes ("(Not in this test.)", "(A placeholder.)") are gone from the rooms engine.
- "You have no quarter credits yet."

**The Tamber lift and map frame.**
- The lift says its goal first. Where to learn your weight comes after the first miss.
- The frame gives a reason ("Something in the frame will only show when the whole frame is filled") and says "top-left corner". The code places a pane by its top-left square.

**The Mission report.** A puzzle started and not done shows no Math line (Tamber, Orrindell, Pomberra), so it can't say what to measure.

**Found while checking pictures, and fixed.** Inside a painted world's puzzle on a phone, the words box is hidden, so a "Go on" button could never be reached. `sayParts` now says every part at once when the box is hidden, and the puzzle's desk shows it all.

## Checked, no change

- **Row 67 (Xylophora, the Chief tests an offcut).** Her offcut is a separate demo piece (`xShapesN().demo`), not one of the child's. It is a short show-how of her tools, which the rule allows. Nothing in the child's sort is done for them.

## For Marc (story decisions, not built)

1. **[Conflict] The Station Handbook.** On 29 November Marc decided its worked page is always shown before a job. On 8 December he chose help after a miss (choice A). I removed only the tips before the try, and Nok's "read the page first". Should the Handbook page stay open before a job, or come after a miss?
2. **[Conflict] "See it first".** The market and Stardust code cite Marc's rule 3 and his 17 November words ("students see the idea before they do it"). His 8 December choice is later, so I followed it. Is that right?
3. **The Tally crew photo (rows 38, 70).** The words describe a crew photo in the Entry Hall frame, but the painting shows a plain cream board. Options:
   - (a) the game draws the photo over his painting;
   - (b) the words change ("somebody took it on the shuttle");
   - (c) he paints it.
4. **The card "Stellar Reactor" (row 42):** "As tough as the Neutron. As strong as the Quantum." It grew from his 2023 card name, and it names cards a child may not have.
5. **"Cards are not swapped. Only credits are turned in." (row 43):** turned in to whom, and for what?
6. **Curriculum codes (rows 60, 61):** "(AERO 3.G.1)" shows in the child's report for every world. Teacher only?

## Tests

**New tests:**
- `checks/review_144_test.js`: lines in parts inside Tamber's bridge, lift and frame, at three sizes (16 checks). PASS.
- `checks/review_144_pictures.js`: 18 changed screens at 1180×745, 820×1180 and 390×844, in `proposals/pictures_144_2026-12-11/`. All 54 pictures taken, with no page errors.

**Tests updated:** story_sample, tally_jobs, tally_help, tally_wrong, tally_guide, voltara_quest, belt, trade_market, ossaline, tamber, xylophora.

**The wider run** (4e09d7f; then everything that changed again, on d1cde62 after the work branch's 134.4 was merged):
- **PASS (24 tests):** story_sample (545 checks, the old-save ones included after the merge), tally_jobs, tally_guide, tally_help, tally_wrong, tamber, pomberra, help_after_miss, help_after_miss_planets, voltara_quest, voltara_line_check, belt, trade_market, galactic_trade, xylophora, xylophora_shapes, lengthar, station_online, station_playthrough, trainer_paths, log_more, one_screen, still_picture, review_144.
- **PASS (6 number and list checks):** trade_market_check (20,000 seeds), judge_planet_check, tamber_vis_sync, tamber_visible_check, pomberra_numbers, ossaline_numbers.
- **FAIL, the reopen fault only:** ossaline_test G; geometrica_test C and I.

**Known, not mine:**
- **The reopen fault (135.5):** ossaline_test G and tamber_test F130 and I. The reopened page comes back in mode "intro" with an empty boot record.
- **tamber_test F130 and I** failed the same way in the first run, and passed in the second.
- story_sample's 12 "old save" checks failed on cbae7ae too, with or without 144. They pass after merging 8f40784.

**Not run:** an iPad, WebKit, the rest of the full list.

## 144.1 (the play-as-a-child review, findings 3 and 8)

**Finding 3: the Asteroid Field and the Energy Grid.**
- Each miss line now follows the child's number ("5 is one row. There are 4 rows like it.").
- A quiet "Show me" is there from the start. After a second miss comes "Do one together":
  - an egg tray for the rocks;
  - a baker's trays for the grid;
  - each on small numbers of something else.
- No step's answer in the example is the child's own. Checked on all 8 grids and every rock field.
- Back from the example, the job goes on with fresh numbers, and the waves already won are kept.
- The grid's "Maths word: equal groups" box stays: it belongs to the Stardust builder's 143.

**Finding 8.** The river, Tavi's market and Stardust were done in 144. The trade beacon's old "See it first" (`tradeDemo`) has not been opened since version 100 (`tradeTry` opens the market), so I left it.

**Found while checking pictures, and fixed:** the grid example's hint gave its own answer ("Try 3 on each"). It now has no number.

**Tests:** help_after_miss (10 jobs) PASS; review_144 (19 checks) PASS; pictures 19 and 20 added.

## 144.2 (the every-thing-every-verb review, Planet Voltara: V1 to V12)

**The review:** `proposals/GMQ_Review_Every_Thing_Every_Verb_2026-12-11.md` and its CSV, on branch `claude/review-verbs-2026-12-11`. On Voltara: 6 B and 6 C, about 450 of its 1,556 commands. Tally's 318 things are the pattern.

**What a child can now do on Voltara:**
- **V1, the people the story names.** Lumi, by name or by colour ("talk pink"); the doctor on Home Street; the actor and the hotel guests on Market Street. Each answers "talk", and their words change once their place is lit. The elder's beard and thumb reach the elder.
- **V2, V11, singulars and plurals:** "look school", "look hotel", "look restaurant", "look park", "look shop" and plurals all match.
- **V3, things a screen draws or a line names:**
  - Each street place's own words now name things that answer: the windows, stilts, bell, screens, lamp, glow-swings, fridges, doors, shops in the mall, office towers, candles, hotel sign, ovens, scoreboard, stage, timetable, hover-bus, machines and smoke, solar panels, boxes, sorting belt and pumps.
  - Each screen's scenery answers too: the grass, flowers, hills and path; the river bank, and the fruit tree (it is back in the meadow); the plaza and the fountain's pump; the hall's windows, pillars and tower of light; the tunnel and your hand; the Hollow's shelves, jars and passage.
  - The meadow's far city now answers "windows".
  - Things that stay say why ("The hills stay where they are.").
- **V5, drop and put down.** "drop fruit" and "put down fruit" put the FlavorBurst down; the tree has plenty more. A quest thing (the crystal key, the glow stone) is kept: "You will need it."
- **V6, look under and behind out of doors.** No wall and no cobweb, and never "the your ship". This shared fix (E5) also mends the small worlds and Xylophora.
- **V7:** people are not looked under ("You do not need to look under the doctor. You could talk instead.").
- **V8:** "touch", "feel" and "poke" work.
- **V9:** the rolled rock still answers after the push.
- **V10:** "take zebra" has its own line, and a whole place cannot be taken or talked to, and says so.
- **V12:** "give fruit to butterfly": it sips a little juice.

**Not changed:** V4, the echo ("> TALK …"). `echoSafe` and `knownWords` belong to the 146 builder; it still shows in the pictures.

**[Proposal] lines:** every new line is DRAFT, written from the screen's own words (`SPOT_SAY`, `VSEE` and the look texts). These are mine:
- the doctor's, the actor's and the guests' words;
- "A little bird takes it away";
- the tunnel's under and behind lines.

**Tests:**
- New `checks/voltara_verbs_test.js`: every noun the review found missing, on its screen, with 9 doing words (675 commands), plus the 22 cases above. PASS (23 checks).
- New `checks/voltara_verbs_pictures.js`: four answers at three sizes, in `proposals/pictures_144_2_2026-12-11/`.
- The wider run: see the report to the main thread.

## 144.3 (lines too tall for the words box)

**What a child sees** (`checks/words_box_tall_pictures.js`, pictures in `proposals/pictures_144_3_2026-12-11/`):
- **On both iPad sizes** (1180×745 and 820×1180), the box shows about three lines.
  - A longer line runs past its bottom edge, and the end is out of view.
  - The box scrolls, and the "▼ more" cue (136) shows. The cue sits over the last visible words of the line.
  - Tapping the cue, or scrolling, reaches the end. Nothing is cut away, but a child who does not tap misses the end.
- **On the phone,** the box is taller (about 250 px), and the same line shows whole.

**Why the count was wrong.** The fit check (`words_box_fit_check.js`) compared a line's height with the box's height.
- The box also keeps its padding and the line above it, so a 4-line line (104 px) already runs past a 107 px box.
- With the old rule, the 175 lines counted on 10 December were Tally's (167, skipped here), Chronosia's (6) and Voltara's (2).
- With the old rule, the fresh lines gave **0**. The check now asks what the child sees: is the line's end below the box's visible bottom?

**The lines.** I recorded the lines from 18 play tests of every world but Tally and Chronosia (1,357 lines), and checked the 10 December lines too.
- **10 lines were too tall.** Each is now told in parts of whole sentences, with "Go on" between (`sayParts`).
- Nothing is clipped, and no words are changed except where a line breaks between two sentences.
- The lines:
  - the station's class-code wins ("That is all three..." in its own part);
  - Voltara's morning report (the people, then the tower);
  - the glassmaker's furnace, and her "the glass is ready";
  - Xylophora's skin, the Site Chief's "Space Architect", and the map at the end;
  - Tamber's low doorway, the curl lantern's print, and the grains in the alcove.
- Xylophora's and the mission ship's talk handlers, and Tamber's close-ups, now take a list of parts.

**Left, and why:**
- Chronosia's landing line (on hold).
- Tamber's lift line: it is told in two parts on an iPad. The recorder caught it joined, because on a phone, inside a puzzle, `sayParts` says every part at once (144).

**Found and fixed:** a two-line part and its "Go on" button showed the "▼ more" cue over the button, though nothing was hidden. Now the cue shows for a "Go on" button only when the button is really out of view.

**Tests:**
- Updated: `words_box_fit_check.js` (the rule), and `xylophora_test`, `lantern_chain_test` and `station_playthrough_test` (they read the parts waiting behind "Go on" too). All PASS.
- `review_144_test`: 21 checks, PASS.
- Also PASS: `log_more_test`, `story_sample_test` (545), `lengthar_test`, `help_after_miss_test`, `voltara_quest_test`, `station_online_test`, `false_endings_test`.
- `tamber_test`: the reopen fault only.
- With the new list, `words_box_fit_check.js` reports 2 lines, the two left above.


## 144.4 (load time: the cadet's WebP pictures, and the first screen)

Two of the load-time proposals, built on the main thread's word (11 December). Nothing a child reads is changed. [Proposal, technical]

**1. The cadet in the painted worlds uses its WebP pictures, standing first, walking after.**
- **Why the worlds loaded PNGs.** The rooms piece already picks WebP, using its own tiny decode test.
  - Chronosia, Tamber, Orrindell and Ossaline make their copy of the piece and build the stage in the same moment. The test had not answered yet, so the piece asked for the PNG cadet: 15 files, 1.9 MB.
  - Tally makes its copy when the page opens, so it already had WebP.
- **Where the fix is.** The piece is the painted rooms thread's test page, byte for byte (`checks/tally_rooms_sync.py`). I did not change it, or anything in `docs/rooms/`.
  - The game is the only place I changed. Right after each world builds its stage, in the same moment, `rmCadetPics()` swaps every cadet picture to its WebP. The browser has not fetched any of them yet, so it asks for no PNG.
  - It runs for all five painted worlds: Tally (also when the child picks another cadet), Chronosia, Tamber, Orrindell and Ossaline.
- **Standing first.** The cadet's standing pictures load first: front and back cut-outs, and drawn frame 2 for side-on. The walking frames are asked for once those have loaded, or at once if the child taps the picture.
- **Missing WebP files: none.** All 136 cadet WebP files are in `docs/rooms/img/`. If one ever fails to load, that sprite falls back to its PNG (tested with one answered "not found").
- **Soft edges** (`checks/cadet_webp_pictures.js`, then `checks/cadet_webp_compare.py`; pictures in `proposals/pictures_144_4_2026-12-11/`):
  - Each world is shown twice in the game, at iPad sideways (1180×745) and pixel ratio 2: once with the PNG cadet, once with the WebP, over the arrival painting. Reduce Motion is on, so the cadet stands still.
  - That is cadets 6 and 1, front and side-on: 20 pairs.
  - Each `*_png_webp.png` shows the PNG cadet, then the WebP cadet, then the difference made 8 times brighter.
  - **What I see:** no difference. No halo, no lighter or darker fringe, and no lost hair or antenna.
  - The difference is a fine speckle along the outlines (lossy compression). Mean 0.2 to 0.45 of 255; largest 12 to 26 of 255. No pixel differs by more than 24, except one pixel at 26 (Tamber, cadet 1, side-on).
  - Limit: on Chronosia's landing the story box covers the cadet's legs, so there only the head and shoulders were compared. The legs were compared in the other four worlds.

**2. The game's first screen uses only the WebP portraits.**
- The cadet picker no longer asks for its eight pictures until the WebP test has answered (a few thousandths of a second). Then it asks for WebP only, as the class link does.
- Before, a picker drawn first asked for the 8 PNG (1 MB) and then the 8 WebP as well.
- If the test never answers, the PNG show after 1.5 s.

**Found and fixed: `tally_rooms_sync.py` had failed since my 144.** In 144 (part 2) I took the tester's words out of six sentences inside the game's copy of the piece ("(Not in this test.)", "(A placeholder.)"), and I did not run the sync check.
- The copy is now the test page's piece again, byte for byte. The sync check passes.
- The game says its own sentence in their place as each line comes through Tally's `tSay` (`TTESTWORDS`), so the child still never sees the tester's words.

**Before and after** (`checks/load_time_measure.js`, iPad screen; ratio 1 and the details are in `proposals/GMQ_Load_Time_2026-12-11.md`):
- Tamber: the cadet stands on the painting at 2.4 s (was 14.1 s); the arrival painting comes at 8.4 s (was 13.9 s); 1,470 KB (was 2,948).
- Ossaline: the cadet at 2.1 s (was 13.1 s); 764 KB (was 2,242).
- Orrindell: the cadet at 1.2 s (was 12.0 s); 511 KB (was 1,989).
- Chronosia: 5,361 KB (was 6,815); the arrival painting 11.0 s (was 11.5 s). Its cadet still waits behind its PNG trees (on hold).
- Tally: no change in bytes (it already used WebP). **Its cadet waits about 40 s behind all 26 room paintings**: the room shows at 5.3 s with no cadet. Proposal 2 fixes this (it waits for 134.6).
- The first screen: 8 WebP, 256 KB (was 16 pictures, 1,274 KB).

**Found, not changed:** the same timing gap makes the hosted worlds' arrival painting load as JPG, and the robot and things as PNG. A WebP copy may be smaller. Not asked for; it needs its own soft-edge and colour check. [Proposal]

**Tests:**
- New: `cadet_webp_test.js`, 27 checks. It covers the picker, the five worlds (no cadet PNG; walking after standing; every picture loads), WebP off, and a missing WebP. PASS.
- `review_144_test.js` now also checks that Tally never says the six tester sentences: 22 checks, PASS.
- PASS: `tally_rooms_sync.py`, `rooms_alive_test`, `rooms_dress_test`, `tally_test`, `tally_look_test`, `tally_webp_test`, `tamber_test` (the reopen fault did not show this time), `ossaline_test`, `chronosia_painted_test` (279), `station_playthrough_test`, `try_link_test` and `parse_check`.
- Shortcuts:
  - `rooms_alive_test` and `rooms_dress_test` test `docs/rooms/`, which did not change.
  - The first run of `chronosia_painted_test` was cut off when my test runner hit its time limit. I ran it again alone: PASS.
- Not run: an iPad, WebKit.

**After the main thread's note on 144.3:** `galactic_trade_test` read `vGlass()`'s answer, which 144.3 split into parts (the main thread fixed it in c92f5a57). I searched every test for a check that reads the answer of one of the functions 144.3 changed: `vGlass`, `xChief`, `xKey`, `xPost`, `startScale`, `logStep`, `taskWon`, `tmCloseUp`, `tmGrainsHere`, `tmShutterOpen`, `xAct`, `sAct` and Tamber's lantern lines.
- I found two, both in `xylophora_test.js`, both reading `xChief()`. They read the skin stage, which still answers in one piece, so they passed. They now read every part anyway.
- No other test reads one of these answers directly. The rest go through `act` or the words box.
- On the merged head f83a508e: PASS for `galactic_trade_test`, `xylophora_test`, `cadet_webp_test`, `review_144_test` (22), `tally_webp_test`, `parse_check` and `tally_rooms_sync.py`.
