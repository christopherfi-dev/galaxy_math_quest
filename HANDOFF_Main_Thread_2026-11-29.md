# Handoff: the main thread (conductor), 29 November 2026

**For:** the next main thread. **From:** the main thread of 28 to 29 November (session `session_0175gYCW3uMgjRrZABUCXH7S`, branch `claude/ecstatic-pasteur-01xvb2`).
**Why a new thread:** this one grew too long and costly (Marc, 29 November).

---

## 0. The line that starts you

> You are the new main thread (conductor) for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Main_Thread_2026-11-29.md, and do what it says, in order.

## 1. Your job, in one paragraph

You conduct. Marc (Grade 3 teacher, KIS Bangkok) decides; the other threads build; you write their briefs, review what they send (open it, look at it as pictures at three sizes, run its checks), carry decisions both ways, and put tested work into the one game file and onto the class link. You build only shared parts: the game file `prototypes/kis_station_sketch.html` and its two copies, `docs/index.html` (the class link) and `docs/next/index.html` (the preview). You gather Marc's decisions into short lists, each with your pick. You never decide for him (CLAUDE.md). Keep your own context small: do not read big files whole; let threads do the deep work.

## 2. Read these, in this order (search the big ones; do not read them whole)

1. `CLAUDE.md`: the standing rules. Every line matters.
2. **This file.**
3. `proposals/GMQ_Waiting_On_Marc_2026-11-29.md`: everything waiting on Marc, with picks. **Part 1 (items 1 to 10) is now decided** (section 5 below). Part 2 (items 11 to 28) is not yet answered.
4. The end of `INFO_FROM_MARC.md` (from "**"Push all", dark rooms, and the battle's deck**" on): Marc's words of 29 November and what was done. Search the file before asking him anything.
5. `HANDOFF_2026-11-20.md` section 1 (every version; 106 to 111 at the top end) and section 2b (who owns which files).
6. `checks/RUN_ALL.md`: every test and how to run them (the newest lines at the end).
7. `proposals/GMQ_Master_Plan_v1_2026-11-23.md`, section 3a0: the order of work from 28 November (older; this file is newer).

## 3. Where things stand (29 November, about 10:30 UTC)

| What | State |
|---|---|
| **Class link and preview** | **Version 110** (both checked). https://christopherfi-dev.github.io/galaxy_math_quest/ and `/next/` |
| **Version 111** | **Built, fully tested, waiting for Marc's word to push** (see section 4). On branch `claude/ecstatic-pasteur-01xvb2`, commit 8261d65. If Marc said "push 111" to the old thread and it pushed, the class link says 111: check with `curl -s https://christopherfi-dev.github.io/galaxy_math_quest/ \| grep -o 't_ver">Sketch version [0-9]*'`. |
| **Version 112** | Not built yet. Its parts are ready on other branches (section 4). |
| **Marc's server** | The server **test folder** (server 0.3.4, game 110) is installed at his site's `/gmq-test/`. The Desk's server check: all green. He made a class "Test" and started step 8 (two pretend cadets). Also done: his Math Skills engine's student records were readable from the web; now blocked (nginx rule; backup in his server's `/root/lesson-backups/`); his logs show no outside request for them. Compression turned on. **His server address is NOT in this repository on purpose.** For PowerShell steps, ask Marc for his deploy note ("PowerShell_Deploy_Info"). |
| **Privacy note** | In the test class, Marc logged in once with a real child's first name. He was asked to clear that cadet on the Desk and use made-up names (Nova, Orbit) in the test folder. In the real class, first names are fine (decision 3 below). |

## 4. The version pipeline: exactly what to do next

### 4a. Version 111 (ready)

On `claude/ecstatic-pasteur-01xvb2`. What it holds (`HANDOFF_2026-11-20.md`, the "Version 111" line): clocks to the minute (the Cougar's third clock, with a worked example), the cutters' strips on Xylophora (3.OA.5), 24-hour time named a stretch, the shape names from the origami herder, the practice deck at the Launch Bay, and `<meta charset="utf-8">` as the game's first line. Full run: 80 of 81 play tests pass; the one failure (`server_zip_test.js`) is expected.

**To push it, only on Marc's word** ("push", "push 111"):
1. On your own session branch: `git fetch origin claude/ecstatic-pasteur-01xvb2 && git merge --no-edit FETCH_HEAD`, and the same for `claude/trusting-edison-vl78nc`.
2. `node checks/parse_check.js` and `node checks/class_update_test.js docs/index.html prototypes/kis_station_sketch.html` (both PASS).
3. `cp prototypes/kis_station_sketch.html docs/index.html` and the same to `docs/next/index.html`; commit; `git push origin HEAD:claude/trusting-edison-vl78nc`.
4. Check both links after a minute or two (the curl line above, on `/` and `/next/`).
5. Tell the server thread (rebuild the test folder zip at 111; it then gives you a commit and a sha256 for Marc), the standards thread (update the tracker to 111), and the builder (111 is live).

**Never push to the class link without Marc's explicit word.** The tool that runs commands refuses such pushes when his word is missing. Notes and threads' files may go to `claude/trusting-edison-vl78nc` any time.

### 4b. Version 112 (to build after 111 is live)

1. **Merge the builder's branch** `claude/standards-build-2026-11-29` (it holds: job 5, the shapes-sorting job on Xylophora, commits 3663444 and 8a58f3b; the bank fix 2ce2600; notes). **Review job 5 first:** its pictures `reports/standards_build_2026-11-29/job5_*.jpg` at three sizes, and `proposals/GMQ_Xylophora_Shapes_v1_2026-11-29.md` (design, reviewed and approved by the old main thread with four changes, all built).
2. **Copy the battle piece again** (lasting ship upgrades, Marc's decision 6; the battle thread's cc1f8eb). The piece is the block between `/* ===== GMQ BATTLE: start =====` and `/* ===== GMQ BATTLE: end ===== */` in `docs/battle/own.html`; replace the game's block byte for byte (a few lines of Python: read both files as bytes, swap the span between the two markers, check the game's block equals the page's). Then in the game's `batGo`, **drop `upgrades: 'card'`** from the own-cards `GMQBattleOwn.open` call.
3. **The card list:** `node checks/cards_sync_check.js --write` (brings the cards page in line with `docs/battle/cards.json`), then copy the cards page's block into the game (the `GMQ CARDS` markers and `GMQC_LIST`; `checks/cards_wired_test.js` checks the copy).
4. Version label: `t_ver">Sketch version 112`. Run: `parse_check`, `class_update_test` (111 to 112), `xylophora_shapes_test`, `xylophora_test`, `battle_wired_test`, `practice_deck_wired_test`, `cards_wired_test`, `cards_keep_test`, `battle_own_test`, `scenario_bank_check.py`, `standards_build_shapes_test`, `practice_evidence_test`. Write the version line in `HANDOFF_2026-11-20.md` section 1 and a line in `checks/RUN_ALL.md`. Push only on Marc's word.
### 4b-2. Server 0.4.0 (the server thread, commit 97f64ef): what it means for the game

The whole design: `proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md`. All 20 server checks pass.
- **Names:** in class, "Cadet Mia (Swift Comet)"; ship names from `api/shipnames.json` (3,586 names, checked); `ship_offer` gives three, `ship_pick` paints at once; nothing for Marc to approve. **Game side (the builder):** the picker ("Pick a name for your ship.", three big buttons, "Show me three more"), at the first log-in and from the menu; show the server's `say` and `offers` when a typed name is not on the list (today the game says "The paint will not stick"); without a server, carry the same list and rule; check the longest names fit one button.
- **Earning battles:** left = 3 + floor((jobs + finds) / 3) + quests + floor(belts / 2) - used (exact definitions in the note). **Game side:** copy `engines/gmq-world/server/battle-count.js` as it is (`gmqBattleCount(S, live_used)`; `checks/server_battle_count_check.js` proves it equals the server on 5,000 games), and mark each quest's end log entry `quest: true` (Voltara's mission, the Trade trip, a Chronosia quest, the Stardust launch ...).
- **Live battles:** the server side is built (`checks/server_live_test.js`). **Game side:** the battle room at the Launch Bay (the list of classmates, Invite, Yes / No thanks, battles left), the polls, and handing moves between the battle piece and the server (the battle thread builds the piece's live mode).
- **The battle piece's live mode is built too** (the battle thread, commit e8e1990): both iPads run one numbered list of moves; each child sees their own ship at the bottom; timeouts and an away child are handled; `checks/battle_live_engine_test.js` (3,000 mirrored battles) and `checks/battle_live_test.js` pass. **Wiring:** the battle thread's wiring note, section 15 (open the piece with `opts.live` when the room's answer shows a battle; post `live` every second with `GMQBattleOwn.liveState()` and hand the answer to `GMQBattleOwn.receive()`; `host.send` → `live_move`, `host.leave` → `live_leave`, `host.over` → `live_end`). This is the builder's job 7, against the real server. **Since then (commit 60d217c):** live battles play end to end through the real server 0.4.0 (`checks/battle_live_server_test.js`: the best example for the game's wiring). **Important:** the card list is now "catalogue v1.1, 2026-11-29"; a live battle starts only when the game's piece and the server's copy carry the same version. So copy the GMQ BATTLE block (and the card list) into the game in the same version the server thread rebuilds its test folder for, and tell it. Copy it from commit aa17012 or later (the move numbering between the piece and the server is settled there: both count from 0). Copy the GMQ BATTLE block again when you build 112 (it now holds live mode). One more line for Marc: in a live battle the classmate's ship is still called "the enemy" (their name is on the first screen); pick: show their ship name in the top bar later, once a real class has played.
- **New question for Marc [the server thread's Proposal]:** practice credits no longer buy battles (they still buy cards). Put it in his next list; my pick: yes, since battles are now earned by jobs, finds, quests and belts.
- **The test folder zip** now holds server 0.4.0 with game 110 (sha256 eb337a0d...). Marc's server has 0.3.4; upgrading is his choice (same steps; the data folder and config.php stay). Rebuild at 111 or 112 when one is on the class link.

5. Then tell the builder: **"112 is merged: go"**. Its queue (each a commit on its branch, each reviewed by you before it goes live): (1) the practice deck playable from the start; (2) the slower belt try at level 1; (6) "Logging you in…" (spec from the server thread, in its message); (3) the menu (see section 5, item 2); (4) the earning rule (section 4b-2); (5) the ship-name picker (section 4b-2); (7) the live battle room at the Launch Bay (section 4b-2), with the battle thread's live piece.

### 4b-3. The music piece (the music thread, "music version 2c"): ready to wire

Ten songs in Marc's mix; five "moments"; off at first. The piece is in `docs/music/index.html` between `/* GMQ MUSIC: start` and `/* GMQ MUSIC: end */`.
- **Wire it (a version of its own, or with 112):** `python3 checks/music_wire.py prototypes/kis_station_sketch.html`, then `node checks/music_wire_test.js prototypes/kis_station_sketch.html`. The script swaps the old block and keeps the game's names working (`MUS.on`, `musPick`, `musStart`, `musStop`, `musWake`); it writes nothing if a step does not fit.
- **The moments are not wired by the script:** `GMQMusic.moment('solved'|'card'|'launch'|'land'|'win')`; proposed spots in `proposals/GMQ_Music_v2_2026-11-28.md` section 4 (after the task chime, a card shown, launch, landing and docking, a battle won).
- Retire `checks/music_test.js` (it reads the old music) and list `checks/music_v2_test.js`, `music_wire_test.js` and `music_v2_render.js` in `checks/RUN_ALL.md`.
- Light mode if the oldest iPad stutters: `light: true` on the `GMQMusic.setup` line.
- **For Marc:** recordings to hear, old and new, in `docs/music/samples/` (for example `station_A.mp3`, `voltara_B.mp3`, `moments.mp3`). Still his: the four places he did not name (space: calm; start screens, Chronosia, Lengthar: more tune; the thread's picks), a try on the oldest class iPad, and whether it is loud enough (about 4 to 5 dB quieter than today). Nobody has heard it yet.

### 4c. How to run the full set of tests

About 40 minutes. List `checks/*_test.js`, split into two halves, run each half in the background, plus every `checks/*.py` and `checks/*_check.js`. Do not change the game file while it runs. The old thread's script did exactly this (it is not kept; rebuild it in a few lines).

## 5. Marc's decisions of 29 November (all recorded at the end of `INFO_FROM_MARC.md`)

1. **Live battles between classmates: GO,** with the practice deck first; 1 minute to choose; a child who leaves: the computer flies their ship; a live battle uses one from the same count. (The server thread and the battle thread are building it together.)
2. **The menu: a row of big icons along the bottom; the side menu goes, in the whole game.** The builder's design (`proposals/GMQ_Menu_Bar_Design_v1_2026-11-29.md`): the old main thread picked **rows** (the picture, a strip of words, then the bar; nothing covered), not an overlay, because an overlay hides parts of the station rooms. Shown to Marc as a picture; he may still overrule. Seven icons (Bag, Cards, Ship, Mission, Hint, Type, More), drawn, not emoji.
3. **Names:** in class, children see each other's first names ("Cadet [first name]"); each child picks a ship name from a generator (three at a time, a big list); outside the class, only ship names. (The server thread designs the list; the builder makes the picker.)
4. **The practice deck:** the battle thread's 20 cards (1 Spy, 1 Station Guard, 2 epic, 4 rare, 12 common), all parts Standard, the same for both ships, decks shuffled apart, **playable from the start** (before the 15 station tasks), from the same count of battles.
5. **Earning battles after the first 3:** the server thread's rule (3 tasks or finds, or a quest, or 2 belts). The server thread writes the exact rule; the builder builds the game side.
6. **Ship upgrades last** (Level 2 in every battle). Built in the battle piece; goes into the game in 112.
7. **Dark rooms:** A1 (a darker layer with a glow round lamps and the cadet), with B (secrets seen only in the light) and C (only in the dark). Now the standard in the painted rooms piece.
8. **Music:** the mix (calm where children think, more tune where they explore); soft "moments"; off at first. The music thread is making every tune; you wire its piece.
9. **Stardust's story:** no lock on the Handbook; a card for each big job plus a lasting ship upgrade; 15 jobs; the food job with a 6-month trip out. **"The seven rate" he has not explained.** **Item 20 (the fuel tank as the Engine) is NOT decided.**
10. **The belt:** a slower try (3 minutes) after 3 failed tries at level 1; belts only between galaxies.
- **Also decided:** his 9 standards decisions ("all picks", `proposals/GMQ_AERO_Map_v2_2026-11-29.md` section 8); push 106 to 110; "You're in charge" (the conductor acts on decided things without asking again, but still asks before pushing to the class link and before anything that is his call).

## 6. Waiting on Marc (put these to him in one short list when he is back)

1. **Push 111** (it is ready).
2. **The waiting list's part 2** (items 11 to 28 in `proposals/GMQ_Waiting_On_Marc_2026-11-29.md`): ship parts' numbers; doubles of epics; part names from a TV series; away-child challenges; Desk switches and password; Stardust's Engine upgrade (20); the paper step; the Hangar redo; "Weapons Coding"; what the children call him ("your Commander"); and the rest.
3. **The cards:** the battle thread's sample page, https://christopherfi-dev.github.io/galaxy_math_quest/battle/sample.html. He taps Keep / Change / Drop and "Copy my answers", and says which card he remembered (Galaxy Grater or Triple Drive). Decisions in `proposals/GMQ_Card_Set_Plan_v2_2026-11-29.md` section 9: the size (pick 250), which "new step" epics may be built, the starter's epic and rare from plain cards.
4. **Chronosia painted:** four decisions in `proposals/GMQ_Chronosia_Painted_v1_2026-11-29.md` (16 screens; evening by Gemini for five busy screens and a tint for the rest; the ford, now upstream of the dock; keep the old map as an overview). Picks agreed by the old main thread. **He is making CT1 to CT3 (three Gemini test pictures) now** (see section 7).
5. **The menu:** rows (the old thread's pick) or an overlay. Shown to him as a picture; no answer yet.
6. **"The seven rate"** (Stardust's secrets).
7. **Gemini pictures still to make:** Stardust's redo list (9 pictures, the prompt book `proposals/GMQ_Stardust_Prompts_v1_2026-11-28.md` section 6d) and the 23 still missing (CV1 to CV8, C3b, C5, C6, C7, D3x, R15x and the redos). He sends them through a Google Drive folder: "Galaxy Math Quest / Gemini images" (folder id `1poAip9KRedGQaZ4WNMvPzCoJrEEAWDk-`). Read it with the Google Drive tool, read only; shared files can be fetched with `curl -L "https://drive.google.com/uc?export=download&id=FILE_ID"`. Save one at a time at full size (2730 × 1536); Gemini's own batch download makes them smaller.

## 7. The three Chronosia test pictures (in hand when you start, maybe)

**Update, end of 29 November:** CT1 came in from two Gemini chats (both saved in `proposals/pictures_chronosia_painted_2026-11-29/`). Pick given to Marc: the **new** chat for all of Chronosia (attach the Docking Bay and `CT1_new_chat` before each picture); the old chat for Stardust's redos only. CT2 and CT3 came in too (`CT2_new_chat.webp`, `CT3_new_chat.webp`), and the painted rooms thread is writing the full Chronosia prompt book (step 4), then the test page (step 5). Marc may ask it directly for each sitting's prompts. **Done since:** CT2 and CT3 measured (the plan's section 12; the outdoor rule finished; both closed a way out, so sitting 1 starts with two redos); **the Chronosia prompt book is written: `proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md`, 42 pictures in 4 sittings.** Marc writes "next sitting" or "next box" to the painted rooms thread. One proposal for Marc before sitting 1: the Chronosians' look (friendly people of many shapes, some with one eye or three, coats with brass buttons and little clock shapes). Next: step 5, a walking test page with CT1 to CT3.

Marc said he would give CT1 to CT3 to Gemini and send them; the old thread meant to look at them and decide, then hand off. If they arrived after the handoff: find them in his Drive folder (section 6, item 7), check each against the outdoor rule (section 8 of `proposals/GMQ_Chronosia_Painted_v1_2026-11-29.md`: the sky's horizon about 30% down; the back of the walking ground between 40% and 48%; open ground in the middle; CT2's clock face blank; CT3's flat rock empty), save them as WebP in `proposals/pictures_chronosia_painted_2026-11-29/`, and send them to the painted rooms thread. It then writes the Chronosia prompt book (step 4) and a test page with the screens (step 5).

## 8. The threads (send each a message with `send_message` and its session id; read replies with `ReadNotifications`)

| Thread | Session id | Doing now | Waiting for |
|---|---|---|---|
| **Game builder** (was the standards builder) | `session_0175gYCTH1aZ2XJQTc41Ucd2` | Nothing new until you say "112 is merged: go". Its branch: `claude/standards-build-2026-11-29`. Brief: `HANDOFF_Standards_Build_2026-11-29.md` plus its queue (section 4b). | You |
| **Server** | `session_0175gYCUMqKYcDvLKKHNP5Nt` | Names (the list), the earning rule (exact), live battles (server side, with the battle thread). Rebuilds the test folder zip when a version goes live. | 111 live |
| **Battle** | `session_0175gYCT7x7QR3vk1iJ6wccg` | Live battles (its side), the bigger card set (plan and sample page). Owns `docs/battle/*` and `cards.json`. | Marc's card answers; decision on new-step epics |
| **Painted rooms** (stopped 29 Nov evening: too many tokens; a NEW thread takes over with `HANDOFF_Painted_Rooms_2026-11-30.md` when Marc sends the next Gemini pictures. Option (b), a fresh frame for each new outdoor screen, is ready but off: `FRESH_FRAME` in `checks/rooms_chronosia_promptbook.py`, waiting for Marc's a/b/c) | `session_0175gYCUzTiU5atraj6V9eUQ` | Chronosia painted (steps 1 to 3 done; step 4, the prompt book, after CT1 to CT3). Stardust's lamps are marked (`docs/rooms/stardust_lamps.json`; rerun `checks/rooms_lamps.py` when Marc's redos come). Owns `docs/rooms/*` and the prompt books. | CT1 to CT3; Marc's Chronosia decisions |
| **Music** | `session_0175gYCWGdLDVHNDyPwb88Yh` | Done: the piece in Marc's mix (section 4b-3). | You wire it; Marc listens |
| **Stardust story** | `session_0175gYCU7EyaZyKSW793cgMS` | Decisions folded in; dark-room secrets placed. Writes only. | "The seven rate"; Stardust's build |
| **Story** (Chronosia, Xylophora, Lengthar, the station) | `session_0175gYCUT9JJKtw959iEZM9g` | Answered the Chronosia additions (its story note, section 14). Writes only. | Marc's older story decisions (part 2) |
| **Standards and tracker** | `session_0175gYCTrzUYZKtPjotMiHhF` | Keeps `proposals/GMQ_Tracker_v1_2026-11-29.md` (and .csv) current. Tell it each new live version. | 111 live |
| **Cards** (the cards page) | `session_0175gYCTrFa9saARQDu3mbFm` | Idle. Owns `docs/cards/*`. | The bigger card set |
| **Battles builder** (new, 29 Nov evening) | `session_0175gYCUSYqQtQ93uFW2C4Qu` | Game 112 for class day 1: practice deck from the start, the live battle room, the ship-name picker, the earning rule. Brief: `HANDOFF_Battles_Build_2026-11-30.md`. Branch `claude/battles-build-2026-11-30`. | Its own work; status by 21:00 UTC |
| **Server, class day 1** (new, 29 Nov evening) | `session_0175gYCV8LzNsZuQ5cx3niFm` | Marc's morning steps (upgrade to 0.4.0, the Desk, the children, a two-iPad check) and the test folder zip. Brief: `HANDOFF_Server_Day1_2026-11-30.md`. | The builder's final commit |
| **Stardust builder** (new, 30 Nov) | `session_0175gYCWnyxqqYBiFJF6o86W` | Operation Stardust on the painted station, in three parts (versions 113 to 115). Brief: `HANDOFF_Stardust_Build_2026-11-30.md`. Branch `claude/stardust-build-2026-11-30`. | Its own work |
| **Friendly battles** (new, 30 Nov) | `session_0175gYCUL88S4r9pGeFDVUyH` | Live battles with each child's own ship, upgrades and cards; nothing won or lost (Marc, 30 Nov). Brief: `HANDOFF_Friendly_Battles_2026-12-01.md`. Branch `claude/friendly-battles-2026-12-01`. | Its own work |
| **Painted rooms (new)** (29 Nov late) | `session_0175gYCTfdc2Z8A8SnJuuurC` | Chronosia and Stardust pictures checked and cut; the living cadet, lighting, doors, books; helps the Stardust builder. Branch `claude/painted-rooms-2026-11-30`. | Marc's R08-lit redo |

The new main thread (29 November, from midday) is `session_0175gYCUrZTcMigDxvEriusR`. Marc said the older threads use too many tokens: start new ones with their own handoff file rather than reusing them. Older threads (done): the first main thread `session_0175gYCSv9wfW4ZYkYUa5JxN`, Algora (big world), trade, fly-in, visual design. `list_sessions` shows them all.

**Not yet started, and needed later:** a **Stardust builder** (Stardust's 15 jobs in the painted rooms; after Marc's Stardust pictures are in) and a **Chronosia builder** (stages 5 to 7, then the painted Chronosia). Each gets a brief like `HANDOFF_Standards_Build_2026-11-29.md`: its own branch, you merge and push.

## 9. How the work flows (lessons of 28 and 29 November)

- **Every thread pushes its own files to `claude/trusting-edison-vl78nc`, merging first.** The game file is only yours: a builder changes it on its own branch; you merge, test and push.
- **Shared files** (`INFO_FROM_MARC.md`, `checks/RUN_ALL.md`): lines are added at the end only. In a merge clash, keep both sides, theirs first.
- **Notes to the main branch while your session branch holds an unreleased game:** push them from a separate worktree made from `origin/claude/trusting-edison-vl78nc`, so the unreleased game is not pushed with them.
- **One version at a time to the class:** bundle small changes into one version, so children mid-quest meet one change, not three.
- **Before you say a version is ready:** look at it as pictures at 1180 × 745, 820 × 1180 and a phone; run the checks; say which ran and which did not.
- **Marc's PowerShell** (from his deploy note, and learned on 29 November): one command at a time; he pastes back what it prints. Use **single quotes** around the remote command (`ssh root@… '…'`). **Never put double quotes inside** (PowerShell 5.1 drops them: the remote shell then reads `|` as pipes). Write a single quote inside as two (`''`). `curl.exe`, not `curl`, on his own computer. Never touch or print his engine's `config.php` (keys). Never open student files; check exposure only by status numbers.
- **His server is nginx** (user `nginx`; no `.htaccess`): the server thread's install note now says so.
- **Questions you cannot answer from the notes:** put them in one short list, each with your pick. Search `INFO_FROM_MARC.md` first; many are already answered.
- **When Marc says "all picks"**, confirm which list he means (on 29 November it meant the latest list only).

## 10. Open faults and watch items

- **Not tested on an iPad's engine.** The class uses Chrome on iPads (Apple's WebKit). Every test here runs in Chromium. Ask Marc to try new screens on the oldest class iPad: the painted rooms, the music, the dark layer.
- **A practice battle already open stays open above "Your game is open on another iPad"** (only its count is lost). Fix it before battle wins earn anything (`checks/moved_box_test.js` says so).
- **The portal log's clocks** stay at 5-minute marks (too small); a tap-to-enlarge is in the builder's bank plan, "when no child is mid-case".
- **The number pad covers a hint on a phone** until it is moved (everywhere, not one task).
- **Every attack card shares one picture** (also defence and repair): with 250 cards, own pictures are a later job.
