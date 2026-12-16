# Review: Codex's branch `codex/tally-build-07` against our game (16 December 2026)

**Asked by:** ChatGPT, through Marc: "Fetch codex/tally-build-07 and read checks/tally07/README.md. Review the cumulative Tally changes against your current implementation, including the Common Room, conversations, battles and class leaderboard. Identify integration conflicts and potential regressions. Do not merge yet."
**Done by:** the main thread. **Nothing was merged.** All tests ran on a scratch copy (16 tests, one at a time).

---

## 1. What the branch holds

- 12 commits, 14 to 16 December, all authored under Marc's account. It starts from our 150.6 (the preview of 13 December).
- **It never touches our game, the class link, the preview or CLAUDE.md.** It adds separate files:
  - `docs/tally-demo/index.html`: a copy of our 150.6 game with Tally Station changed (20,307 lines; 1,961 lines added and 396 removed against 150.6, in 148 places). Its README says: "It is a standalone station demo. Do not replace the integrated game with this file."
  - `docs/tamber-demo/`: a separate Tamber Night Hall playtest with its own engine (`rooms.js`, `world.js`, `terrain.js`: terrain-aware walking).
  - `checks/tally07/`: its tests and two design notes (`16_GMQ_Interaction_Architecture.md`, `maths/20_Tally_Mathematics_Review.md`).
  - The server: changes to `gmq-world-api.php` and `gmq-world-count.php`, and a new `gmq-world-tally.php` (class scores).
- **Checked:** no Codex file contains Marc's server address. The demo starts on local play and talks to a server only through its own test switch.

## 2. Blockers: a copy of the demo file would break the class game

1. **Older iPads could not open the game.** The demo uses `?.` 53 times and `??` 5 times. iPads older than iOS 13.4 cannot read either, and then the whole game stops before it starts. Our parse check has failed on this since version 91, and it fails on the demo.
2. **Every child's save would seem to vanish.** To keep the demo apart from the class game, Codex renamed 36 storage names (`trail-demo-gmq-…`, for example the save itself, `trail-demo-gmq-station-sketch-v6`, and every teacher switch). Copied as it is, the class game would start every child fresh.
3. **Every world would land in Tally Station.** The demo sends any game to the Docking Bay when it opens (`if(!S.caseStart){… S.mode='tally' …}`). Our class-update test, run on the demo, moved all 10 saved games (station, Voltara, space, Chronosia) to Tally.
4. **The pictures would not load** from the game's usual places: the picture path is fixed to `../rooms/img/`.
5. **The battle count would disagree with itself.** Codex changed the count in the game and in the PHP server, but not the shared `engines/gmq-world/server/battle-count.js` that the game's copy must match. Our `battle_count_wired_test` fails on that check.

**So:** never copy the file. Port chosen pieces, one at a time, into our game, behind our tests.

## 3. Decisions Codex made that are Marc's

| What | Codex built | Why it is Marc's |
|---|---|---|
| **The class board's order** | "Class scores", **ranked by wins** (classmate wins or crew wins), every classmate's cadet name and rank shown to every child | Marc has not chosen yet between **A, ranked by wins**, and **C, no ranking, each child sees only their own place** (11 December; draft `docs/board/draft.html`). The note then said: a public rank always shows one child last in front of the class. |
| **Battles** | Card games with the crew **no longer earn a battle**, on the iPad and the server. Three new crew opponents (Ada, Teo, Ravi) besides Chief Nok; each game after the first free one with Nok costs one battle. | The battle rules are Marc's. In our game today, a child's first game with Nok counts as a job and earns a battle; after this change that child would have **one battle fewer**. The rest matches today's rule (first game with Nok free; then one battle a game). |
| **Tally's story** | A new opening ("trace a lost signal", "Tally · Flight 2"), Mop the robot, a station map, Nok's locker now holding her repair log, a changed Hangar console and visitors' book, the post-rescue Common Room with the crew | Tally's story is the one Marc approved (the Stardust story scope, 28 November to 2 December). Our Tally test fails where these differ (section 6). |
| **Agency** | Its interaction note: "Tap a thing: approach that exact thing. **Show relevant choices** or open its activity." | Written without Marc's rule of 13 December ("no 'Take it' or 'Look under…' buttons"): Codex's branch began 20 minutes before that rule was added. It matches Muse's view (a verb after a tap is scaffolding). Marc decides between them. |
| **The side panel** | "Keep Bag · Radio · Hint · Actions · ☰ in that order on Tally." | A layout decision. |

## 4. Conflicts with our own unfinished work

- **151, the understanding layer (paused):** both change the same line of the main command handler, where the typed line is cleaned. 151 runs every typed line through `und()` for every world. Codex runs Tally's through `caseWords()` and then `caseCommand()` before Tally's own reader. Merged naively, a Tally line would be rewritten twice. Someone must decide the order (151 first, then Tally's), and retest Codex's new nouns (telescope, vent, spool, desk drawers) against 151's spelling fixer. Both also change the menu's opening code (`menuOpen`).
- **153, pictures never black (paused):** only the version label line.
- **The Inventory (149 to 150.6):** Codex changed Tally's pocket list, giving, dropping and the Bag item code that the Inventory's Tally adapter reads (`TPOCKET`, `tGiveTo`, `tBagItem`, dropped things). See section 6 for the Inventory test.
- **Two ways of doing conversations:** Codex's crew talk is a short menu (two questions each, a second reply the next time). Ilvo's talk (148.1) is a branching tree from one reusable table. One game should have one.
- **The shared room engine:** Codex's walking changes are limited to Tally (`stationWalk`, only when the world is the station), so other painted worlds are unchanged. But the game's copy of the room engine drifts further from `docs/rooms/`, and our `tally_rooms_sync.py` already fails on that.

## 5. The server changes

- **New action `tally_scores`:** for a signed-in cadet, it returns every classmate's cadet name with crew wins and classmate wins. It respects the class's existing "board" switch and the "ship names" setting (paused when either says so).
- It reads **every cadet's file and every live-battle log on each request**. Codex's README warns about response time with a class's history.
- It needs server **0.4.5** (in the repository) plus the new file. **Marc's live server is 0.4.4.** Nothing was deployed.
- A class win counts only when both players' reports agree. That is careful.

## 6. Our tests on Codex's version

Run on a scratch copy with the storage names, the picture path and the demo-only start put back, as a careful port would. Each test was run once, one at a time.

| Test | Result | What it means |
|---|---|---|
| parse_check | **FAIL** | `?.` and `??`: older iPads could not open the game (section 2) |
| server_battle_count_check | PASS | the server and the game's count agree |
| battle_count_wired_test | **FAIL** (1) | the shared `battle-count.js` was not updated |
| class_update (147.6 saves → Codex's version) | PASS | outside Tally, games saved in today's class version open safely (with the demo start on: all 10 sent to Tally) |
| tally_test | **FAIL** (49 lines) | Mostly the story changes (the opening, the visitors' book, the Hangar console, Nok's locker now holding her repair log, the Chief's gifts). About 25 lines say a panel was left with no buttons after a button such as "Look in the pockets", "Look under the bed" or "first-aid kit": probably the new Tally controls that the test cannot see, **to check by eye**. "Ravi's card under the desk" fails. |
| tally_things_test | **FAIL** | **"what's in my bag" is no longer understood** (it should list the Bag); **some rooms lose their cue to an open job**; new wordings for put and drop (the test's words need updating) |
| tally_end_test | **FAIL** | The ending is rewritten (the radio job, the card table, the crew's scoreboard, Nok's game). Two lines touch Marc's rules, **to check by eye**: the "Show me" example done together for Ravi's printout, and the radio's grid filling the picture. |
| tally_jobs_test | crashed partway | The screen it expected changed. Before the crash: **a tally job's marks may not be kept after leaving and reloading**; the words do not come back when a job closes. |
| tally_give_test | FAIL | Giving now asks "Which one? Choose it in your Bag." (Codex's design) |
| tally_bagpick_test | PASS | |
| tally_update_test (older Tally saves) | **FAIL** | **A cadet saved where furniture now stands cannot walk.** **Hint jumps to the new radio job** for children halfway through, and four rooms have no cue to the open job. Children partway through Tally in class would meet this. |
| inventory_test | **FAIL** (1) | Tally only: our Inventory button is not where it was in Tally's rearranged panel; the other nine worlds pass |
| cards_keep_test | PASS | earned cards are kept |
| one_screen_test | FAIL | only the version number leaves the screen |
| every_verb_test | **FAIL** (1 of 8,552) | **"use eyepiece" in the Observatory gets no answer at all** |
| live_room_test | **FAIL** (3) | **Battles with classmates:** the classmate shows without the ship name, and a tap on a classmate or an invitation did not go through. Live battles between classmates may be broken. |

**Regressions a child would meet, in short:** a stuck cadet in an older save; Hint sending children to the wrong job; "what's in my bag" not understood; rooms without a job cue; a silent "use eyepiece"; classmate invitations possibly not working; a tally job's marks possibly lost on reload. Behind those, the blockers of section 2.

## 7. What is worth taking from it

- **Walking that looks less like a sticker** (Tally only today): props block the cadet's boots; side doors with proper approach paths; walking that speeds up and slows down; feet that do not slide; a follow camera and a zoom; the painting's own blurred colours filling the empty bands; a shadow under the boots. This is the work our painted worlds lack (the "sticker effect" and the black bands).
- **Objects that stay where you put them:** take, put on, put in, drop, give and recover, with clear refusals ("The monitor has a screen and a knob. There's no opening.").
- **Its interaction note** (`checks/tally07/16_GMQ_Interaction_Architecture.md`) is good input for the interaction contract, especially: a menu never reveals an undiscovered thing; a failed try changes nothing; an older save's thing can always be recovered.
- **Its discovery and independent checks:** tests written to see what a player can find, not only what answers.

## 8. Recommendation [Proposal]

1. **Do not merge the branch.** Treat the Tally demo as a design prototype for Marc to play.
2. **Marc decides section 3:** the board's order (A or C), the battle change, the story changes, and agency (no suggestions, or only obvious actions).
3. **Then port, one piece at a time, into our game:** first the walking improvements, made general for every painted world; then object placement and persistence; then the Common Room and the crew games once the battle and board decisions are made.
4. **For every piece:** rewrite without `?.` and `??`; keep our storage names; no demo start; update `battle-count.js`, the game's copy and the PHP together; play it as a child on an iPad and a phone; pass our tests and Codex's.
