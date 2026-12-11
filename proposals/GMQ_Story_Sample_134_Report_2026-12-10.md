# Version 134: two more jobs told as a story (report)

**From:** the story sample builder. **For:** the main thread, then Marc.
**Branch:** `claude/story-sample-2026-12-08`, merged with `claude/laughing-meitner-hyofwx`.
**The note for Marc** (how to reach each job): `GMQ_Story_Sample_134_Note_for_Marc_2026-12-10.md`.

Every new line is marked in the game with `DRAFT` (story sample builder, 134). The numbers, answers and rules of both jobs are unchanged.

---

## 0. Voltara: the facts my lines rely on (now `design/voltara/VOLTARA_Facts_To_Keep.md`)

| Fact | Where it comes from |
|---|---|
| The city across the river is dark: not one window is lit. | [Source] Marc's 2023 pages ("energy crisis"); the game's scenes (Home Street, Market Street, Factory Row). |
| The Energy Council looks after the city's energy, and asked the cadet to help. | [Source] VOLTARA-T1: "We have been asked to join Voltara's Energy Council!" |
| The Council is three councillors behind a long desk: one green, one pink, one blue. | The game's Hall picture (checked by eye, 10 December). |
| One of them, the pink one, is **Lumi**, and speaks for the three. | **[Proposal]** (DRAFT). No councillor has a name in Marc's pages, the game or the notes. "Lumi" is used nowhere else in the game. |
| Why the city is dark: the storm hit the power tower, and it gets weaker every night; they cannot light everything, and must share what is left. | [Built] the station's story and Voltara's message (`VMSG`): "the storm hit our power tower… it gets weaker every night…". The words are mine (DRAFT). 134.1: my first line ("We used more energy than we made") broke this; fixed. |
| The tower in the Power Plaza holds the city's energy, as sparks, rods and big crystals. Nobody has counted it since the lights went out. | [Source] the energy in place value blocks (VOLTARA-T1, "energy units"); the game's tower and its store. "Nobody has counted it" is mine (DRAFT). |
| The crystal key opens the tower. The Council holds it, and gives it to the cadet. | The game (version 104 and before); the quest guide v3, step 3. |
| Each street has a board at its west end, listing every place and what it needs. | The game; [Source] the City List doc. |
| What the numbers are for: to plan fairly, so no home is left cold and dark by a guess. | Mine (DRAFT), from Marc's aim: "so that everyone gets what they need". |
| Not told yet, on purpose: the Number Nomads, who take energy in the night. | Later in the quest (the hum, the hatch). |

## 1. Tally Station: the power board (J5)

- **The ask (at the lever, 1.8 s after the power is back), two bubbles:**
  - "Now for the big one, Cadet. The Stardust's engines need one huge push of power to start. The station has to spare it, all at once."
  - "The power board in the Power Room can do it. Go and see. Call me if you get stuck."
- **The dish (J6)** is no longer in the same speech. It is asked on its own:
  - when J5 is done;
  - or when the child finds the dish with the power on.

  Its line: "Cadet, listen! The big dish in the Listening Room is awake. It's catching signals from the stars again. Count what it hears and send us a report, and we'll know the station can talk to us. Will you?"
- **The board:** "The Stardust needs N units to spare. Only two dials on the board still turn. Which two rooms can give the most? Keep every room above the red line, or its air stops."
  - The key under the chart: "= the red line: 30, the least a room can have".
  - A dial taken under the line: "The dial stops at the red line, 30. Any lower, and that room's air would stop."
  - A third dial: "Only two dials still turn. Put one room back first..."
- **A wrong pair:** the board trips, as before.
  - The second and third misses: Mission Control helps, naming no operation. "Which rooms have the tallest bars? How far down can each one safely go?" then "Try the two tallest bars...".
- **The number:** "The board hums, and holds. ... the Stardust's computer wants one number before she starts: how many units did you set free?"
  - **First miss:** the computer says what the answer did: "N units? My meters show more than that."
  - **Second miss:** "Look at the dashed boxes..."
  - **Third miss:** room by room, "How far did it come down? ... And both together?"
  - **Removed:** the old miss line named the operations ("take away", "add").
- **Right:** "From the Hangar comes a cough... then a deep, steady roar. The Stardust's engines are awake." Then: "N units! That's the push she needed. Well done, Cadet."
- **Call Mission Control** while J5 is open: "What is the big push for?", "Why do only two dials turn?", "What is the red line?". While J6 is open: "What does the dish hear?".
- **Saves:** `J.asked56` still means "J5 asked"; `J.asked6` is new. A save from before 134 that was asked both at once counts J6 as asked.
- **Facts checked:**
  - Each child's five rooms use five different amounts, so "the two that can give the most" has one answer.
  - The Stardust is in the Hangar (its spot is the Hangar's).
  - The red line is drawn in red (#ff8a7a).

## 2. Voltara: the first job

- **The councillors before meeting:** "Three councillors behind a long desk: one green, one pink, one blue. They look tired, and kind. The pink one keeps glancing at the door."
- **Meeting, three bubbles:**
  - "The pink councillor jumps up. "You came! I'm Lumi. Our whole city has gone dark, and we can't agree what to light first.""
  - ""Before we choose, I need two numbers. How much energy is left in our tower? And how much does each street need?""
  - "Lumi presses something cool into your hand: a crystal key. "This opens the tower. It's in the plaza, just outside.""
- **Then her choices:** "Why is the city dark?", "What is in the tower?" (later "Where are the boards?"), "Why do you need the numbers?", "Goodbye.". Talking again gives one line for the stage, then the choices.
- **The count:**
  - **First miss** in each step says what the answer did:
    - "You fill 14 rods. Some sparks are still left over."
    - "9 big crystals would need 90 rods. There are only 85."
    - "The tower hums, low and deep: "1,500? I hold more than that.""
  - **Second miss:** Lumi helps ("Let's look together. ...").
  - **Removed:** the last help said "Add them"; it now asks "How much is that, all together?".
  - **Done:** "You write it down: 1,650. Across the plaza, Lumi waves from the hall door. ..." No line says "You earn a card".
- **The streets:**
  - **First miss:** "The board buzzes: "760? This street needs less than that.""
  - **Second miss:** "Lumi: "Start with the hundreds on the board. Then the tens.""
  - **Third miss:** the old detailed help, in Lumi's voice.
  - **The last street:** "That's every street! Lumi will want these numbers, back at the Council Hall."
- **Kept:** the "Maths word" boxes (Marc's decision, still open in the storytelling report, 7d.1); the "See it first" show-how of sparks and rods (a new tool's show-how, without the answer); every number.
- **Not rewritten:** the later steps (the plan table and after). There the Council still speaks as "The Council says: ...".
  - [Proposal] Give those lines Lumi's voice too, in a later pass.

## 2b. Checked against the pictures

The store and the street boards show boxes of numbers, not a floor, a meter or lines of writing. So a miss there is a sound (the tower hums, the board buzzes), never a thing the child cannot see. The store's picture cuts "big crystals" to "g crystals" at iPad sideways; that is the store's own picture, not this change.

## 3. Talking on Voltara: one choice made

Lumi's choices open in the task panel, like Nok's on Tally Station. While they show, the typing box is hidden. A tap on the picture, a typed word, or "Goodbye." puts them away.

I kept Tally's pattern rather than the KIS station's button row: a row of four buttons and "Goodbye." would wrap, and the word rows would jump (the main thread's warning).

`voltara_quest_test.js` now says "Goodbye." after meeting the Council, as a child would.

## 4. Every DRAFT line

All the lines quoted in sections 1 and 2, the call answers below, and the note for Marc.

**J5's call answers:**
- "To start the Stardust's engines. Once they turn, she makes her own power."
- "The others jammed while the station was dark. Two still work. Choose them well."
- "The least power a room can have and still keep its air fresh and warm. Never go under it."

**J6's call answer:**
- "Signals from the stars, in four colours. Count them all as they come, then send us the report."

**Lumi's answers:**
- "The storm hit our power tower. Now it gets weaker every night, and we can't light everything. We must share what's left." (134.1: it said "We used more energy than we made", which broke the station's story)
- "Our energy: sparks, rods and big crystals. Nobody has counted it since the lights went out."
- "At the west end of each street: Home Street, Market Street and Factory Row. Each board lists every place on its street, and what it needs."
- "So we can plan fairly. If we guess, some homes stay cold and dark."
- "Come back soon. We'll keep the table ready."

**Other new lines:**
- "Type your number first." (an empty box on a street board)
- "One more street to go." / "N more streets to go."

## 5. Tests

See the message to the main thread, and `checks/RUN_ALL.md`.

---

## Where I stopped (10 December, 134.1; the main thread asked to stop: Marc's tokens for the week)

**Head:** the commit that adds this section, on `claude/story-sample-2026-12-08`. It builds on `2d5d8e1`.

**Done and pushed:**
- **134.1, fix 1:** the energy store's labels are now two short lines each, under their own box ("big crystals" over "100 each"). Checked by eye at 1180×745, 820×1180 and 390×844.
- **134.1, fix 2:** at the Council, the cadet stands beside the desk (x 0.91), so "ENERGY COUNCIL" and all three councillors show. Checked by eye at the three sizes.
- **Pictures:** `proposals/pictures_story_sample_134/store_*.png` and `lumi_*.png`.
- **Checks:** both were added to `story_sample_test.js`.
- **A fault in my own 134 line, fixed:** Lumi's "Why is the city dark?" said "We used more energy than we made". That broke the game's own story (the station's story and Voltara's message: the storm hit the power tower). It now says: "The storm hit our power tower. Now it gets weaker every night, and we can't light everything. We must share what's left."
- **Started before the stop:** a first draft of Voltara's facts page, `design/voltara/VOLTARA_Facts_To_Keep.md`. It has the never-break list, the facts with their sources, and five conflicts found in the game.

**Not done:**
- **Tests after these changes:** not run to the end. I stopped the runs when asked. The last full pass was 134 (`62fcb64`, all green). Run `story_sample_test.js`, `voltara_quest_test.js`, `finds_test.js` and `parse_check.js` before merging.
- **The facts page's line check:** checking every Voltara line in the game against the page was started (a helper agent), then stopped. No result. Still to do: that check, and the list of lines that break a fact.
- **The facts page itself:** a first draft, not reviewed.

## Where I stopped, second time (10 December, night; the main thread asked to pause)

**Head:** the commit that adds this section. It is merged with `claude/laughing-meitner-hyofwx` (`bd66de9`; the game says "Sketch version 135").

**Since the first stop:**
- Marc's decisions (`INFO_FROM_MARC.md`, 10 December, night) were received: "Lumi" stays; this thread is the story editor; maths words B.
- **Step 1, tests after 134.1:** the story test, `voltara_quest_test`, `finds_test` and `parse_check` were started, then stopped at the pause, unfinished.
- **Step 1, the Voltara line check:** started again (a helper agent), then stopped at the pause. No result.
- **134.2, maths words B:** planned only; no code yet.
  - **Voltara's boxes to remove:** 6 of them. They are in `startStones` and `nextStone` ("round"), the count ("place value"), the survey ("total"), `shortStep` ("estimate"), and `startHouses` ("array").
  - **Voltara's 7th box, "gram":** in `startScale` (the glassmaker's scale), which the help builder (132) owns. Left for them.
  - **Tally Station:** it has no "Maths word" boxes.
  - **Who says each word, at the moment it is used:**
    - the Gumblefish: "round";
    - Lumi: "place value" and "estimate";
    - the street board: "total";
    - the elder: "array";
    - Mission Control: "tally" (J2), "bar graph" (J3), "scale" (J4), "difference" (J5);
    - Nok: "difference" (J8).
  - **The word book:** a "Word book" button in the More row, beside "My cards". It shows each word, the child's own moment, and a tiny picture, and it saves in `S.words`.
  - **Other worlds' boxes, for later:** the KIS station's tasks (lines ~2393–3146), the asteroid belt ("round", ~5007 and ~5039), the small worlds' shared box (~6979), Chronosia (~7881–7977), Xylophora (~8791–9052), Brindaro (~9391–9459), and the station's real-life and other tasks (~15551–15648).

**To resume:**
1. Run the four tests.
2. Run the line check against `design/voltara/VOLTARA_Facts_To_Keep.md`.
3. Then 134.2, as planned above.

---

## 134.2: maths words B on Tally Station and Voltara (10 December, night)

**Decided** (the main thread, on Marc's word, 10 December): a character says the word at the moment the child has just used it. A word book the child can open collects every word met. The "Maths word" boxes go.

**Who says each word, and when** (every line is a DRAFT):

| World | Word | Who, and when | The line |
|---|---|---|---|
| Voltara | round | the Gumblefish, when the river is crossed | "Four hops, four nearest hundreds! You rounded every one." |
| Voltara | place value | Lumi, when the tower is counted | "1,650? Ten sparks to a rod, ten rods to a crystal: you counted it by place value! ..." |
| Voltara | total | the street board, when a street is added up | "Home Street needs 750. The board chimes: "TOTAL: 750."" |
| Voltara | estimate | Lumi, when the shortage is found | "Your 600 was a good estimate: quick, and close enough to plan with. ..." |
| Voltara | array | the Nomad elder, when the houses are counted | "Rows and rows, the same in each: our builders call that an array. ..." |
| Tally | tally marks | Mission Control, at J2's win | "... Your tally marks made it easy to see." |
| Tally | bar graph, scale | Mission Control, when J4's chart is right | "Your bar graph is right: every bar sits on its number on the scale." |
| Tally | key | Mission Control, at J6's win | "... One dot for every two signals: your key made the picture graph easy to read. ..." |
| Tally | difference | Nok, at J8's win | "... Down by N packs: that's the difference between the start and the end. ..." |

**Not on Tally's J3:** it belongs to the Stardust builder (133).

**The word book:**
- **Where:** "Word book" in the More row, beside "My cards". It gets a dot when a new word arrives.
- **What it shows:** for each word, a tiny picture, the word, and the child's own moment ("You found the difference, at the food charts."), in the order met. When it is empty, it says so in one line.
- **Saving:** `S.words` saves with the game.
- **The code:** `WORDBOOK`, `learnWord`, `drawWordBook`.

**Removed on Voltara:** the six boxes (round ×2, place value, total, estimate, array). Removing them took out the "You earn a card" lines in those wins too.

**Kept on Voltara:** "gram", at the glassmaker's scale. It is in `startScale`, which the help builder (132) owns.

**Tally Station** has no boxes.

**Other worlds' boxes, for later** (game line, function, word):
- **KIS station tasks:** 2414 `startFuel` difference; 2468 `startCore` count; 2495 `startDrones` odd and even; 2521 `nextBoard` place value; 2993 `startSpecies` bar graph; 3044 `startHop` coordinates; 3070 `nextGrid` equal groups; 3081 `startRacks` even; 3123 `empShow` regroup; 3167 `startCargo` sum.
- **The skills bank:** 2066 `askSkill`, from each skill's own word.
- **Galactic Trade:** 5028 `tradeDemo` round; 5060 `tradeScan` round. (In Marc's site, Trade is part of the Voltara quest. It could go next.)
- **The small worlds:** 7001 `wLockShow`, each lock's word.
- **Voltara:** 7634 `startScale` gram (the help builder's).
- **Chronosia:** 7903 `startClocks` minute; 7912 `startMatch` mission; 7918 `startDay` timetable; 7999 `cqShow`, each quest's word.
- **Xylophora:** 8786 `xPost` area; 8813 `xBoard` perimeter; 8845 `XEX` perimeter; 8911 `xShare` equal parts; 8949 `startPaths` total; 9074 `xShBoard` quadrilateral; 9094 `xShNames` rectangle, rhombus, square.
- **Brindaro:** 9413 `lExample` centimetre; 9431 `lRod` metre; 9481 `lPlot` line plot.
- **The old mission ship (station online tasks):** 15585 and 15587 `sChart` bar graph; 15601 `sLocker` table; 15612 `sFuelLog` scale; 15618 `sTank` and 15620 `sGlass` fraction; 15682 `startJudge` compare; 15728 `sWater` litre.

## 134.3: Voltara's later steps in Lumi's voice, and the line-check decisions (10 December, night)

All new lines are DRAFT. The decisions are the main thread's, on Marc's delegation; they are recorded on `design/voltara/VOLTARA_Facts_To_Keep.md`.

**Lumi's voice.** Lumi speaks for the Council in every step: the plan table, the goals, the twist ("Will you listen for a hum, at the east end of Factory Row?"), the Nomads' choice, the shine, both endings and the real-life step's end. The Council calls the child "Cadet". "Your teacher is the Commander" stays: it is Marc's own ("your Commander (your teacher)", BOSS page) [Source]. **[Conflict]** the same 2023 site also calls the children "Space Commanders" (and "Galactic Commanders" in Stardust), so Marc's own words use "Commander" both ways.

**The plan table.** Lumi only asks ("Which hundred is each street closest to?", "So about how much do all three streets need?"). The table writes the sum beside its box ("800 + 900 + 600 ="). Help after a miss: the first miss says what the answer did ("700? I think it's more than that."); the second shows the step ("Let's look together. 750 is halfway...").

**Lines in parts.** The morning report, the first-night twist, the shine and the elder's line come in parts (`vWin` and the morning split on a blank line), so each fits the 107 px words box. Measured: every Voltara line the tests showed fits at 1180×745 and 820×1180.

**The eleven decisions, as built:** the trade supplies mend the tower and light nothing (the scene, the banner, and both pictures: the tower glows, every window stays dark); the landing line reads the far city's own words; the Hollow's tiny door no longer leads to the meadow; "So we ask you to choose, Cadet... Whatever you choose, we will live with it."; two storms (the elder: "A storm stranded us here long ago, long before this new one. Ever since, we have taken a little power, quietly."); the message ("some of our energy is going missing", "The Council will wait for you in the Council Hall."); the unused glow stone price gone; no "You earn a card" on Voltara (the EPIC pop-up shows the card and "Epic card": picture `v134_3_epic_card_*.png`).

**What could prove this wrong.** The card pop-up's "Why you got it" says only "For your work." for Voltara's win cards (`vWin` gives no reason): small, not changed. The meadow's tiny door still has "tiny voices" inside: with the Hollow east of the city, the door now reads as the Nomads' long, low passage; a child may still ask how it reaches the meadow. The trade page `docs/trade/index.html` is the trade thread's: its copy of the GMQ TRADE block was changed to stay the same as the game's.

**Pictures:** `pictures_story_sample_134/v134_3_plan_sum_*`, `v134_3_landing_lit_*`, `v134_3_epic_card_*` (sideways, upright, phone).

**Tests:** see `checks/RUN_ALL.md`, 134.3. `station_playthrough_test.js` fails at "fuel: a wrong refuel" here and on the main thread's 26faf3e: not from this change.

## 134.4: the Tally pass, and Voltara's win cards (10 and 11 December)

All new lines are DRAFT.

**Voltara's win cards** say why: "For crossing the Sparkling River, on Voltara.", "For counting the energy in Voltara's tower.", "For finding each street's total, on Voltara.", "For your estimate: how short Voltara's city is.", "For finding that Voltara's energy goes missing in the night.", "For counting the Nomads' houses, row by row.", "For Voltara's first energy plan.", "For your choice about the Number Nomads." (the shine already had its own).

**Lines in parts, with "Go on"** (the 136 `sayParts`; `outParts` for a typed command, so the child's own words stay above the first part):
- the room's look on Tally Station: what you see; then the ways out, anything left here and the open jobs;
- Mission Control's first ask: the visitors' book; the tally and picture graph question; the shuttle's log (same words);
- J2's win, then A1, then A2. **A fault found:** the words box shows only the newest line. With the reading cards on, the cards pass the lines one by one; with the cards off (a teacher switch), the child saw only A2. J2's own line, and its word "tally", were never seen. The same was true of J4 (the conductor's note) and of my 134.3 Voltara parts; all now use `sayParts`;
- J4: "Your bar graph is right..." then A10, word for word;
- J6's report, Nok's sorting line, and the launch console's "Not ready" with the open jobs.

**Measured** with `words_box_fit_check.js` on the lines the Tally and Voltara tests showed: every game line fits 107 px at 1180×745 and 820×1180. Still listed: `log_more_test`'s made-up long lines (on purpose), and the old saves' lines from game 124.21.

**What could prove this wrong:** a child with the cards on now taps "Read" and then "Go on" for each part: more taps. In the sideways iPad picture of the look, the typed "> look" sits half under the top of the words box.

**Pictures:** `pictures_story_sample_134/t134_4_look_part1_*`, `t134_4_look_part2_*`, `t134_4_j2_win_*`.
