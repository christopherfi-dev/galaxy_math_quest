# Handoff: the main thread (conductor), 3 December 2026

> **Replaced on 10 December by `HANDOFF_Main_Thread_2026-12-10.md`.** Open this one only to look up an old detail.

**For:** the next main thread.
**From:** the main thread of 1 to 2 December (session `session_0175gYCXEKhgQk3VUTHq5fc4`, branch `claude/nice-keller-lr30jo`).
**Why a new thread:** the old one grew too long to show (Marc, 3 December). This file replaces `HANDOFF_Main_Thread_2026-12-01.md`. Open that one only to look up an old detail (its §8 has the older lessons).

---

## 0. The line that starts you

> You are the new main thread (conductor) for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Main_Thread_2026-12-03.md, and do what it says, in order. Be ready to ask me the open questions in its section 4.

## 1. Your job, in short

- **Marc decides. The other threads build. You conduct.**
  - Brief the threads, review what they send, and carry decisions both ways.
  - Put tested work into the one game file, `prototypes/kis_station_sketch.html`.
  - Copy it to the preview (`docs/next/index.html`), and to the class link (`docs/index.html`) only on Marc's word. **The try-out link (`docs/try.html`) moves with the class link:** the same file without the `gmq-api` line (`grep -v '^<meta name="gmq-api"' docs/index.html > docs/try.html`), then `checks/try_link_test.js`.
- **Review means:** merge it, run its checks, look at it as pictures at three sizes, and play it as a child (wrong answers, leaving, reloading).
- **Never decide for Marc.** Lay out options with your pick, marked [Proposal].
- **Keep your own context small.** Search big files; don't read them whole. Run long tests in the background.

## 2a. Where things stand now (8 December). Read this before section 2.

| What | Version | Notes |
|---|---|---|
| **Class link** (`docs/index.html`) | **124.21**, with the `gmq-api` meta | 8 December (966ee2c) on Marc's "I changed the setting. Push it to the live class." The game file plus line 3 (the meta), a one-line diff. Before it: 124.7 from 3 December. |
| **Try-out link** (`docs/try.html`) | **124.21**, no meta | 8 December on Marc's "do C": for people outside a class, no log-in, saved on that iPad. The class version without the `gmq-api` line; it moves with the class link. |
| **Preview** (`docs/next/index.html`) | **126.3**, painted Chronosia with the mended arch; the iPad remembers the class code and name | 9 December: 126 plus Marc's KA4-whole, classmates on the painted screens (clear of story people), Marc's arch and hollow words. Reviewed by the main thread. No meta. Before it: 126 (6ec0c40, the same day). Pages branch `claude/trusting-edison-vl78nc`. |
| **Marc's server** | server **0.4.4**, game 124.21, cards v1.5 | Marc ran the steps for 124.21 from his Mac (7 December). Checked 8 December without printing the address: health ok, 0.4.4, card list 120, https, config, data writable; its `api/cards.json` = `docs/battle/cards.json` byte for byte; `/gmq-test/` says Sketch version 124.21. Backups on his server: `before-124-21`. Marc: "I changed the setting" (step 7 on the Desk; which one he did not say, and only a logged-in cadet can read it, so not checked). |
| **Work branch** (`claude/charming-darwin-bm6rjs`) | **124.21**, server 0.4.4, cards v1.5 | Zip at 09321b4, sha256 295f3c17...baeda24 (the one on Marc's server). Earlier, 124.20 with cards v1.4: | Everything for the one update: balance, four part levels (124.16), turn cards and new part lines (124.17), seeing each other in space and in places with the battle from space (124.18), the music (124.19), the crowd fix. Zip at 8b38d0d, sha256 c87f0531...e16c9. 72 of 74 checks pass (`server_zip_test` only at its class-link step). |

**8 December, later:** the try-out link `try.html` is live (Marc chose C; he keeps the Teacher menu on it). **Tamber:** Marc's package checked (viable, with changes to fit his rules) and given to a new Tamber thread (`session_0175gYCUamSeBadW9RcrESVG`) for the review and the prompt book first. **Asked Marc:** Tamber for Grade 4, or brought to Grade 3? When the review comes: check it against `CLAUDE.md`, recompute any new number, pass his decisions on (at most three).
**8 December, evening:**
- **The storytelling report is complete and sent to Marc** (`proposals/GMQ_Storytelling_Audit_v1_2026-12-08.md`). Section 6 holds the research on other games. Its four decisions are in 7d: maths words, who writes, where to start, touching things.
- **The Tamber thread delivered the prompt book** (96667d6 on `claude/tamber-2026-12-08`: 44 pictures, the visible-things list, the check; PASS here).
  - The main thread read it. The prop sheets are more detailed than the Tally Station book, and nothing asks Gemini to paint words or numbers.
  - Sent back four fixes:
    1. the 3-and-4 help pair (still in the review), and the example wording, which is pending Marc;
    2. 542 of the 1,180 look answers say "nothing" (one line is used 158 times): an `invites` field, rewrites, and wrong generic fills to fix; every line marked as a draft;
    3. the far lantern seen from TC02 stays dark after TC07b;
    4. Ilvo's size wording.
  - The thread's cfb6747 crossed with that message. It fixed (1): the help pairs are 4 and 10 → 20, 6 and 9 → 18, 6 and 10 → 30, and the example 4 and 6 → 12, all recomputed here; the examples work either way. It also marks every line as a draft, and its check now fails on digits, maths words and orders in child lines.
  - Still to do, and sent back: 495 "nothing" answers (reworded, not rethought), the far lantern's state, and Ilvo's size wording.
  - **fcb47fc fixed the rest, and it is merged into the work branch** (5f3e728).
    - Every look answer is now specific. No answer only says "nothing", and no line is used more than 5 times (844 answers, 777 of them different).
    - Shared things are listed once, under `everywhere`.
    - 20 `invites` (a verb, a hint and a find; about one per screen), ready for Marc's touching-things decision.
    - The far views change after TC07b, and the TP1 size wording is fixed.
    - tamber_promptbook_test PASS.
  - **Next:** Marc's D1 (the look; pick C), D2 (Ilvo's size; pick A) and D3 (all now, or sittings 1 and 2 first; pick B). Then he makes the pictures, and the main thread checks them.
- **Marc: "I agree" (8 December, evening):** touching things A (7d.4), and the warmth job rebuilt his way as the first story sample (7d.3 A).
  - New thread: the **story sample builder** (`session_0175gYCSr1fCL3NiWysGuWnP`, branch `claude/story-sample-2026-12-08`). Its brief is `HANDOFF_Story_Sample_2026-12-08.md`.
  - It builds **125 for the preview only**:
    - J4 told as a story (the Power Room close-up, the radio report, the hunt);
    - "Call Mission Control" and Nok's Talk choices;
    - touching things A on every Tally room (no generic look buttons; a hint before each find);
    - "Use the wrench on it?" on the KIS station;
    - Nok's first words matched to the power.
  - Every new child line was written by the main thread, in the brief's §4. The builder marks its own lines as drafts.
  - **When it reports:** merge it, run the tests, look at it at three sizes, play it as a child (the brief's §7), read every DRAFT line, check that no line or picture gives away the stuck room, check old saves mid-J4, then put it on the preview and tell Marc.
  - **Done (8 December, evening):** merged (c719e58, then the builder's fixes c63f81a and 5782c42 as 8a4b589). Sent back once: the KIS task things still said "Type: use X.", and a thermometer's line talked about the game. The main thread's full run found one real fault, fixed in 6d8affb: the desk's Call button worked under the box "Your game is open on another iPad". DRAFT lines checked; "tell her" became "call back with what you see". Results: `checks/RUN_ALL.md`. **125 is on the preview.** The builder holds until Marc has played it.
  - **Next:** Marc plays 125 (how to reach the warmth job: `INFO_FROM_MARC.md`, 8 December, late). His words decide what goes to the other jobs and to Tamber.
  - **Marc: "No" to "Use the wrench on it?" (8 December, late).** A clear secret is the child's puzzle: never name the item, offer "Try something from your Bag". A hidden one gets its own verb ("Move the poster"). Sent to the story sample builder as 125.1 (its handoff, section 9). Review: the table as built, no button naming an item on any clear secret, pictures at three sizes, the tests in section 9; then the preview.
  - **Painted Chronosia step 1 reviewed (9 December).** Marc: no ship on the Landing Field is fine; the boat gets no new picture, its tap says a time spell holds it ("When your Engine Core reaches Level 6, come back and see if you can break it"). **Idea for later (Marc's): ride the boat along the river to explore other parts of the world.** **The White Arch (9 December): a mended picture** (Marc: "Should we not have another picture where it's fixed?"); prompt `proposals/GMQ_Chronosia_Arch_Prompt_2026-12-09.md`, waiting on Marc's `KA4-whole.png`. The boat's knots find and the time spell work together (Marc: "even better").
  - **Asked Marc (8 December, late): one rule for buttons that name an item, both stations** (`INFO_FROM_MARC.md`, "the same question for Tally Station"). A: clear secrets only (KIS drawer, fuse box, robot; Tally Mop's battery, the plant bed); B: every item button; C: KIS lines only. Pick A. The Stardust builder holds until Marc answers, then builds the Tally part; the version number is the main thread's to give (not 125).
  - **The shared rooms file (8 December, late):** `docs/rooms/index.html` differs between branches. The painted rooms branch (merge base cd6c26d, 1 December; 350 commits behind) lacks the classmates code (124.18, 124.20) but has 55bab62 (the test page's robot and console offer "Try something from your Bag"). The work branch and the Chronosia branch have the classmates code and the covers (copied by 123.1, 12f7fcf). Told: the painted rooms thread merges the work branch before its next shared-code change; the Chronosia builder merges the rooms branch with `git merge`, never a wholesale copy, and checks `setMates` is still there. The game picks up 55bab62 at the next sync (126). **Done:** the painted rooms thread merged the work branch (66ba565, no conflicts; the classmates code is in its copy; the five room checks pass; `tally_rooms_sync.py` differs from the game only by 55bab62's tryBag, as expected).
  - **Done (9 December):** 126.1 and 126.2 reviewed, tested and on the preview (126.2). Marc chose Chronosia's people: A's story with C's tailed body (the concepts doc, "Decided"). Marc kept the family test sheet (`proposals/pictures_chronosians_test_2026-12-09/`). The 13 runs came back (`proposals/pictures_chronosians_2026-12-09/`); the painted Chronosia builder builds them as 129 (`HANDOFF_Chronosians_Build_2026-12-09.md`). Waiting on Marc: P1b, P2b, P5b (the end of the cast prompts doc); send them to the builder when they come. When they come back, check each sheet by code (clean cut-out, whole figures, the same person in every view, sizes), then brief the painted Chronosia builder (turning, talking pose, runners run home, children run out, the 5:04 sundial shadow, story lines as DRAFT).
  - **Done (9 December):** Marc: log in every new day. 126.3 (the iPad remembers the class code and name) on the preview; waits for the next class update. Waiting on Marc: `docs/teacher/stay-logged-in.html` on his server (30-day log-ins). When he says it is done, ask him whether the children stayed logged in the next day.
  - **Done (9 December):** 126 (painted Chronosia) merged (3994dcc), reviewed (fee0afd: no ship on the big map, the Watcher's lines, the workshop's gears) and on the preview. Asked of Marc: the arch's block count, the Hollow Tree's painted clocks, the great clock's 6:10. Next from the builder, 126.1: the mended arch (KA4-whole, here), classmates on the painted screens.
  - **Done (9 December):** every Tamber picture is here (45, the Tamber thread's check passes), and KA4-whole. Tamber is a moon in Galaxy Metrica (Marc).
  - **Done (8 December, late):** 125.1 merged (ce18559), reviewed and on the preview (fdb9260). The review found the word rows jumping when a thing offered a button (fixed, e7994b6), the old drone naming oil before any try (fixed), and the console's typed wrong item (it never launched; now the picker's words). Still pointing at an item, for Marc: see `INFO_FROM_MARC.md`, 8 December, 125.1.

**8 December: all live.** Marc updated his server to 124.21 (server 0.4.4, cards v1.5), did step 7 on the Desk, and said "I changed the setting. Push it to the live class." The class link is 124.21 (966ee2c, Pages branch fast-forwarded). **Next [Proposal]: server 0.4.5** in the next server update: the Desk log-in fix (a call with the `X-GMQ-Session` header does not use the cookie; tested locally), and the Desk clears its "not the teacher password" line after a good log-in. Until then: the Desk in a private window, or with the game's tabs closed (Marc confirmed the private window works).

**Marc answered (7 December): "+5. Yes. Push it."** **Done:** 124.21 (job 11) merged and checked (09321b4, 75 of 77; the two expected), the steps for 124.21 published. **Now waiting on Marc's server update and his words "The server is done. Move the class link to 124.21."** Then: `docs/index.html` = the game plus line 3 (the `gmq-api` meta) of the current `docs/index.html`, a one-line diff; push the Pages branch; check live; tell Marc. Earlier: job 11 (the battles-end builder): every upgrade card +4 HP and +5 AP, cards v1.5, label 124.21. When it comes: review, merge, every check, rebuild the zip, then the steps for 124.21 (Marc wants them today, as the page with a Copy button for each command), publish the preview (124.21), the test pages and the steps together, and tell Marc.

**Then:** write the final steps from the draft in `engines/gmq-world/steps_draft/` (`Server_Update_Steps_124.21.md` with {{COMMIT}}, {{SHA}}, {{CARDS}}, {{DATE}}; `python3 engines/gmq-world/steps_draft/make_steps.py . COMMIT SHA CARDS DATE` writes the md, txt and html into `docs/teacher`; not under `docs/`, so never published by itself); the COMMIT is the one holding the final zip. Check the page as pictures. After Marc's server word: `docs/index.html` = the game plus line 3 (the `gmq-api` meta) from the current `docs/index.html`, verified as a one-line diff; push; check live; tell Marc.

**Threads holding:** the seeing-each-other builder (`session_0175gYCUUFmv6pUqJdsVT7WW`, branch `claude/shared-traces-2026-12-06`, merged up to 497616d); the battles-end builder (`session_0175gYCTN8e5dUbQQ9yVfYKg`, branch `claude/battles-end-2026-12-05`, ready for cards v1.5).

## 2. Where things stand (3 December)

| What | Version | Notes |
|---|---|---|
| **Class link** (`docs/index.html`) | **124.7**, with the `gmq-api` meta | Pushed 3 December afternoon on Marc's "Push it" (e1b73b3). Marc did step 7 (`allow_origin`) that morning, so the class link logs children in to his server. |
| **Preview** (`docs/next/index.html`) | **124.8** | No meta. 124.7 plus the turn guard and the words strip from its newest sentence. 47 checks pass. Waits on Marc's word for the class. 125 (☰) shelved. |
| **Marc's server** (`/gmq-test/` on his site) | **124.4**, server 0.4.2 | Marc installed it from his Mac on 3 December (`S=gmq`), with step 7. The 124.7 zip was sent the same afternoon: steps 2 to 6 again (backups `-1203b`), not yet confirmed. |
| **Server zip** (`engines/gmq-world/GMQ_Server_Test_Folder.zip`) | **124.7**, server 0.4.2 | Commit `e1b73b3a9441aa86ea5cff50bb87cd50ab61a342`, sha256 `789290dfad6611936b8a80c2d766689f2f32a4cba80aeb7eed918654189c1625`, downloaded back from GitHub with the same fingerprint. Built from the game file (`build_test_folder.sh prototypes/kis_station_sketch.html`), never from `docs/index.html`, which carries his address. |

**What is new since 120.1:**
- **121:** taking and using things on Tally Station (take, use, give, drop, put; the Bag).
- **122, 122.1:** every Tally example done together: I do, we do, you do. The "we do" help never shows the answer.
- **123 to 123.2:** everything seen or named is really there. 302 things answer look at, under, behind, in and on, and take.
  - No auto-reveal: looking at a thing never does the looking under.
  - A tap shows the thing plus choice buttons (*Look under the bed*). Marc said keep them.
  - Six small things can be taken: the tray, two pairs of slippers, the mug, the plant, the tin.
- **124, 124.1:** Marc's vitamins and "give to Nok".
  - Empty vitamin bottles: CALCIUM (Marc's), VITAMIN D, and a VITAMIN C find under the bedside table. D and C are [Proposal].
  - Children can take them.
  - Nok answers anything given. Vitamins: "Oh thanks! I just finished these." She keeps the crew's lost things and always hands quest things back.

**The checks** (see `checks/RUN_ALL.md`, the last entries):
- **Tally set (16):** look, give, update, things, class_update, jobs, end, report_on_load, tally, wrong, guide, the walk, `tally_jobs_check.py`, `tally_rooms_sync.py`, `tally_vis_sync.py`, plus `tally_webp_test.js` and `parse_check.js`.
- **The wider set before a class push:** station_playthrough, practice_from_start, battle_way, battle_count_wired, battle_wired, cards_in_game, chronosia, lengthar, voltara_quest, xylophora, ship_picker, small_worlds, galactic_trade, start_and_reset, reading_card, one_screen, and `brindaro_rename_test.js docs/index.html prototypes/kis_station_sketch.html`.
  - All passed on 123.2.
  - `stardust_test.js` fails by design: it was retired in 113, because it plays the old ship that Tally Station replaced.
- **How:** run them in three lanes at once, in the background. Each writes a log and one line in a summary file. All of them take about 25 minutes.
- **Never run:** an iPad, or WebKit. Everything runs in Chromium.

## 3. How a version goes (the pipeline)

1. The builder sends a head on `claude/stardust-build-2026-11-30`.
2. You `git fetch` it and merge it into your branch.
   - Conflicts in the notes (`HANDOFF_2026-11-20.md`, `INFO_FROM_MARC.md`, `checks/RUN_ALL.md`): keep both sides, in time order.
   - Watch for a **duplicated version line** in `HANDOFF_2026-11-20.md` §1. Keep the builder's newest one.
   - After every merge, check `git status` before you say anything is done.
3. Run the checks. Play it as a child: type Marc's own words, tap at three sizes (1180×745, 820×1180, iPhone 13).
4. Faults go back to the builder as x.1. When it passes, copy it to `docs/next/index.html` and write the notes:
   - `HANDOFF_2026-11-20.md` §1;
   - `checks/RUN_ALL.md`;
   - the end of `INFO_FROM_MARC.md`;
   - §2 of this file.
5. Push both branches: `git push origin HEAD:claude/trusting-edison-vl78nc` (GitHub Pages serves `docs/` from it), then your own branch. Merge `origin/claude/trusting-edison-vl78nc` first; other threads push there too.
6. **Class link only on Marc's word** for that version. Run the wider set, copy to `docs/index.html` (with the `gmq-api` line), and the same file without that line to `docs/try.html`; run `checks/try_link_test.js`; push, then curl both live pages until they show the new "Sketch version".
7. **A new server zip** only when Marc asks: `sh engines/gmq-world/build_test_folder.sh` (it takes `docs/index.html` by default). Give him the commit and sha256. Update `proposals/GMQ_Class_Battles_Guide_2026-12-01.md` §1, and the steps in `docs/teacher/server-update.html`, `.txt` and `Server_Update_Steps_*.md`.

## 4. Questions waiting on Marc (ask in one short list, each with a pick; never during class)

**Marc, 3 December: "put them in priority so I'm not overwhelmed by 30 different choices."** Bring him the top two or three only. The rest wait until those are answered.

**Decided 8 December, late (Marc):**
- **Help after a miss (choice A).** The first try is the child's own; after a miss, say what the answer did; after a second miss or on "Show me", the example done together on smaller numbers; then back to the job. `CLAUDE.md` now says this. It changes questions 5 and 6 below: every job needs an example done together, but offered after a miss, not before. **Still open (asked 8 December, late):** when to move Tally Station's 13 examples (now first) to after a miss. The main thread's pick: the warmth job in 125.1, as part of the sample; the other 12 after Marc has played it.
- **Tamber stays Grade 4** ("for high achieving students or at that border between grade 3 and grade 4"). Tamber D1 to D3 are still open.

**Now (5 December), in priority order:**
- **N1. Live battles that never end** (Marc, 5 December): sent to the battles-end builder (`session_0175gYCTN8e5dUbQQ9yVfYKg`, branch `claude/battles-end-2026-12-05`), server 0.4.3. Review it, then a new zip and the Mac steps. See the end of `INFO_FROM_MARC.md`.
- **N2. Power Allocation (Marc: A, with tapping, 5 December):** sent to the Power Allocation builder (`session_0175gYCUCPYF1fY3tXBCDRoJ`, branch `claude/power-allocation-2026-12-05`, 124.10). Review it with the CLAUDE.md checklist (pictures at four sizes, the together example, no bin totals). **Reviewed (5 December):** the table recomputed (tens and ones exact, so the only choice is which big system gets ten 100s: 3 ways); no running totals in the bins; a wrong send names the systems without numbers; the gem example plays as done together. One slip fixed by the main thread (a tap before her next words moved bags). Merged with 124.11 as **124.13** (eee7ff1). Known limit: on a phone the blocks are too small to count (iPads are fine). 54 checks pass (two timing slips under load passed twice alone). **124.13 is on the preview.** **6 December, later: Marc chose one server update "when all is ready".** The 124.13 zip (213b611) and its steps are not used; the live steps page says WAIT. **Done 6 December:** 124.16 (the Pulsar Phaser 9/10 after the Spy finding) is on the preview, and the steps are live (zip at c322528, sha256 01489d56...832a, backups -1206). **Order: Marc updates the server first; the class link moves to 124.15 right after, on his words "The server is done. Move the class link to 124.16."** (A new game on the old server shows stale battles; the two card lists, v1.1 and v1.3, ask children to reload in a live battle until both have moved, so the two moves must be minutes apart.) The class link file = the game plus the gmq-api meta line copied from `docs/index.html` line 3, nothing else different. The battle balance (N4) will need a second update. **6 December, evening: Marc has NOT updated the server** ("do all this other stuff first"; no class on Monday). **One update with everything:** 124.16 + 124.17 (merged as fc71c76: turn cards, cards v1.4, new part lines, the My ship note) + seeing each other (124.18, server 0.4.4, the seeing-each-other builder). The 124.16 steps say WAIT (live). The class link goes from 124.7 straight to the combined version, on Marc's word after his server update; new zip and new steps then. Open with Marc: the 20 part cards; the upgrade AP (+3 or +5).
- **N1b. Mixed friendly battles (Marc, 5 December):** a finished ship against the Standard ship. Job 3 of the battles-end builder, same 0.4.3. Bring Marc its win-rate numbers.
- **N4. The battle balance (5 December): four questions to Marc** (end of `INFO_FROM_MARC.md`): half AP in fives with "a shield stops only its number"; drop the rarer shields (built in bc81aab, not merged); the practice side; attacks in turn order. After his answers: the battles-end builder builds on 8a77c80 (A to C), the main thread reviews, then ONE server update (game, `cards.json` and server together).
  - **Later on 5 December, Marc stepped back:** no "easily beat", don't ruin the battles; maybe only weaken the AP; should the Main Shield (100) go down? Answered (end of `INFO_FROM_MARC.md`): keep 100 [Proposal]; half AP alone leaves shields deciding battles, so the open choice is his 22 November rule or (c). Measure of Main Shield 100/70/50 sent to the battles-end builder. B, C and D are likely dropped; A (the scale) proposed to keep. **Decided by Marc (5 December, night):** Main Shield 100, rule (c), AP in fives, B/C/D dropped, the practice ship "a little lower" (25 [Proposal]). Job 5 (124.14) sent to the battles-end builder; review it, then one server update with the new card list. **6 December:** Marc agreed to every pick (practice ship 30; battle numbers at the station; Reborn 'start'; server update now with 124.13). Job 6 (turn cards, measure only) queued with the same builder.
- **N3. "Not ready" for a finished child's own ship: explained by Marc, 5 December.** The classmate was not finished, and friendly battles needed both ships. Fixed by N1b (the mixed friendly battle). No photo needed.
- **Next to bring him:** seeing each other (the shared world note §6), then his idea of battles out in space.

**Earlier, in priority order (3 December):**
- **P1 (answered 3 December: A).** The log-in moves onto the class link. The builder builds it in 124.2. When pushing it to the class link, add the `gmq-api` meta with his server's address to `docs/index.html` only. Give Marc the `allow_origin` line for his `config.php` in chat.
- **P2. The full picture with a ☰ button: CANCELLED by Marc, 3 December** ("The students don't like this at all. They say it looks like a huge block of text now. They're OK with the current way with the menu and buttons on the right side... Do not change to this new style."). Built as 125 on the builder's branch only; shelved. Keep today's layout: the picture, and the side panel with the typing box, Actions, Bag and More. Do not propose the full picture again unless Marc asks.
- **P3. Push 124.2 to the class, and a new server zip,** once it passes. This replaces questions 1 and 2 below.
- **P2b. ChatGPT's review (3 December):** yes to the sand clue with a check for false endings (the story thread), and a second required place for each of the five thin standards (the standards thread)? My pick: yes. See the end of `INFO_FROM_MARC.md`.
- **The builder's queue (3 December):**
  - 124.4: done. On the class link with the meta; the 0.4.2 zip (b9a945b); the Mac steps page with step 7 (`allow_origin`) sent to Marc, 3 December. **Waiting on Marc to run the steps.** Then: ask him to try two iPads (Battles Guide §6) and say what he sees.
  - 124.5: done (b6625e4; merged b7b237f). The false endings that apply Marc's own rules (`proposals/GMQ_False_Endings_v1_2026-12-03.md`, 2.1 to 2.4 and section 4).
  - **124.6, first: the sideways keyboard fault** (Marc's iPad, 3 December: the log-in box moves when the keyboard opens sideways; reproduced) and the layout stuck after a turn (not reproduced; waiting on his `?layout` photo). Then the Gumblefish line (it notices the FlavorBurst, then says "Bring me a FlavorBurst"), and `server_zip_test` step 8.5 (the bring-back note is not first). Sent 3 December.
  - 125 (☰): shelved on Marc's word, 3 December. 124.7 on the preview (46 checks pass); waiting on his "push 124.7". 124.8 sent: 124.7 plus the turn guard, the keyboard test sizes, and the words strip starting at the newest sentence (only if it changes nothing else).
  - For Marc later [Proposal, the builder's lines]: the "look under/behind" lines for the hidden spots (crate, poster, rock, tree), and Chronosia's "The cave in the hills is still dark." 
- **Next decisions to bring Marc (at most two at a time):**
  - (a) the small worlds [Conflict]: his 28 November "small worlds A" (no maths at the secret), against the dial locks still built (`GMQ_Thin_Standards_v1_2026-12-03.md` §9, item 5);
  - (b) 3.OA.5 in J9, packed by person or by month (item 1);
  - then the market after the glow stone (False Endings item 5), and the Brindaro basket floor and slab (items 2 and 3, with Brindaro's question 9).
- **P4. Sideways:** if 124.2 is still wrong on his iPad, one photo with `?layout` on the address.
- Then question 6 (examples done together), then 5, then the rest.

**New, 2 December:**
1. **Push 124.1 to the class?** (vitamins, give to Nok). My pick: yes.
2. **A new server zip with the latest game?** His server has 120.1. My pick: yes, after 124.1 is on the class link.
3. **"KIS station worked.. i think? where did things get done in advance?"** Not answered yet. Ask him:
   - was it on the server or the class link;
   - with which name;
   - which tasks showed as done.

   Likely cause, if it was the server: a cadet's **first log-in keeps the game that device already holds** for that site (his decision of 28 November; `netFirst` in the game, `first_from` in the server). A device that played the server page before (the 29 and 30 November tests) passed that game to the new cadet. The Desk shows it under the cadet's name: "brought the game from their iPad: N tasks, M cards". A child's own iPad that never opened the server page starts new.
4. **Pillows, blankets and playing cards:** new Gemini pictures so they can be taken? They need a room picture without them. My pick: later, with the next Gemini batch.
5. **J14 (the plants) and Ravi's recording have no example.** Options: (a) leave them; (b) a short example done together before each; (c) the Handbook chapter again, done together. My pick: (b). See `proposals/GMQ_Stardust_Build_122_v1_2026-12-02.md` §3.
6. **17 finished examples elsewhere are still only to look at.** They are on the KIS Station, Voltara, Chronosia, Xylophora and Brindaro, plus the planet judging. Make them done together, like Tally? My pick: yes, next. The list is in the same note's §4. CLAUDE.md's rule already asks for it.

**From 1 December (all in their notes, each with a pick):**
7. **The look of the worlds:** `proposals/GMQ_Look_And_Openings_Options_v1_2026-12-01.md` §9. It covers the approach scenes, painting every world, "show, don't tell" openings, the aliens, and the KIS Station painted.
8. **Galaxy Metrica and Zephyron:** `proposals/GMQ_Metrica_Measurement_Worlds_v1_2026-12-01.md` §7. Lengthar is kept and renamed Brindaro.
9. **Brindaro's story** (3 December: add ChatGPT's option to choice 1c, the plank cutter's measuring rod snapped in the storm, in place of "the numbers shaken off every ruler"): `proposals/GMQ_Lengthar_Story_v3_2026-12-01.md` §8, choices 1b to 8. These are names, the festival, the order, the boxes and the 10 screens. Choice 1 is done: renamed Brindaro on 1 December.
10. **Any sentence and the shared world:** `proposals/GMQ_Interaction_And_Shared_World_v1_2026-12-01.md` §6, choices 2 to 6. These cover the AI narrator on his server, classmates seen in the world, notes left behind, and moving the class to the server.
11. ~~**"Go" on painted Chronosia**~~ **Go given (8 December): the painted Chronosia builder.** Its book's two choices decided (8 December, late, Marc: "I agree"): the ford (decision 3), and the old map kept as the big map (decision 5). And the next prompt books. Which world is painted next (an order of work only; children choose any world).

**Older, still open (search `INFO_FROM_MARC.md` before asking):**
12. **J9's Chief line** ("one food group at a time…"): keep or drop. My pick: keep.
13. **Which part each later world upgrades.** Also, whether the 20 small worlds count as worlds.
14. **J3, the drifting days.** The food group names and a C10 food-pack sheet. An epic card for Stardust, and a 3.OA.5 card. The standards thread's × tens note (search "3.NBT.3").
15. **Gemini pictures still owed:** CW2-R and C9 at full size, and R08-lit. Also the older lists: `proposals/GMQ_Waiting_On_Marc_2026-11-29.md` part 2, and `MORNING_2026-11-27.md`.
16. **Housekeeping:** his server address is in three old notes (`engines/math-skills/README.md` and two design handoffs). Remove it? It was offered, not done.
17. **His Mac:** the server only takes keys, so the Mac's key must be added from his Windows PC (steps were given to him on 2 December in chat; not in the repository, because they hold his address). He can also keep updating from the PC.

## 5. The threads (message with `send_message` and the session id; read replies with `ReadNotifications`)

| Thread | Session id | State | Branch |
|---|---|---|---|
| **Battles-end builder** (new, 5 December) | `session_0175gYCTN8e5dUbQQ9yVfYKg` | Jobs 1 to 6 done (battles end, server 0.4.3; the mixed friendly; the battle balance, 124.14; turn cards measured). Jobs 7 and 8 done (124.17: the turn cards, cards v1.4; the new part lines and the My ship note), merged into the work branch as fc71c76 (6 December, evening). Waiting on Marc for its next jobs: the 20 part cards (align / rename / out of the gallery) and the upgrade AP (+3 or +5). | `claude/battles-end-2026-12-05` |
| **Seeing-each-other builder** (new, 6 December) | `session_0175gYCUUFmv6pUqJdsVT7WW` | Classmates see each other in space and in places, and battle in space (Marc, 6 December; notes cancelled). First a one-page plan, reviewed by the main thread, then the build (server 0.4.4). Brief: `HANDOFF_Seeing_Each_Other_2026-12-06.md`. Plan agreed; seeing in space built; the battle from space built (ffe9a80) and sent back (a busy window after a battle finished alone). Next: merge fc71c76, the fixes, then places (an estimate first). The one server update waits for this work. | `claude/shared-traces-2026-12-06` |
| **Power Allocation builder** (new, 5 December) | `session_0175gYCUCPYF1fY3tXBCDRoJ` | Power Allocation, option A with tapping (124.10). | `claude/power-allocation-2026-12-05` |
| **Log-in fixes builder** (new, 3 December) | `session_0175gYCVwg4dHT3VU4zSo3Hd` | Jobs 1 and 2 of `HANDOFF_Server_Login_Fixes_2026-12-03.md`: log in before the cadet choice, and the iPad held sideways. Sends back 124.2. Job 3 waits on Marc (P1). | `claude/server-login-fixes-2026-12-03` |
| **Design review** (new, 3 December) | `session_0175gYCVYHeTNKynLcKQq6YS` | Writes two notes, builds nothing: false endings (the Xylophora sand clue and others), and a second required place for the five thin standards. `HANDOFF_Design_Review_2026-12-03.md`. | `claude/design-review-2026-12-03` |
| **Stardust builder** | `session_0175gYCWnyxqqYBiFJF6o86W` | 121 to 124.1 done. **Building 128 (9 December):** Marc's item buttons A on both stations, and Tally's 13 examples after a miss ("A. And yes."). Earlier: questions 4 to 6 above. Its notes: `proposals/GMQ_Stardust_Build_12*_v1_2026-12-02.md`. | `claude/stardust-build-2026-11-30` |
| **Story sample builder** (new, 8 December) | `session_0175gYCSr1fCL3NiWysGuWnP` | Version 125 for the preview: the warmth job as a story, talking choices, touching things A (Marc, 8 December). Brief: `HANDOFF_Story_Sample_2026-12-08.md`. | `claude/story-sample-2026-12-08` |
| **Tamber builder** (new, 9 December) | `session_0175gYCVJXuob8EFJeUrhKFV` | Tamber part 1, version 127 for the preview (Marc: "Do option B"): arriving, the cave, the escape with four puzzles; "Go to Tamber" in the Teacher menu. Plan first, then builds without waiting. `HANDOFF_Tamber_Build_2026-12-09.md`. | `claude/tamber-build-2026-12-09` |
| **Tamber** (new, 8 December) | `session_0175gYCUamSeBadW9RcrESVG` | Marc's Tamber package (`design/tamber/Tamber_Handoff_2026-12-08/`, from a ChatGPT thread). First the pictures: a short review, then the Tamber prompt book in the Tally Station format, the visible-things list for 24 screens, and a check. Not building in the game yet. `HANDOFF_Tamber_2026-12-08.md`. | `claude/tamber-2026-12-08` |
| **Painted Chronosia builder** (new, 8 December) | `session_0175gYCWDcmU4w7kPv1dMHtc` | Marc: "Go" (8 December). All of Chronosia painted and walkable, then in the game in place of the map of squares, as 126 for the preview. Step 1: the test page and the visible-things list, no game change; reviewed before step 2. Brief: `HANDOFF_Chronosia_Painted_2026-12-08.md`. | `claude/chronosia-painted-2026-12-08` |
| **Painted rooms** | `session_0175gYCTfdc2Z8A8SnJuuurC` | Owns `docs/rooms/*`. Done: `docs/rooms/tally_visible_things.json` (302 things), the cut-outs for the six things and the vitamins, the grow-light, the bike chart and the height marks. | `claude/painted-rooms-2026-11-30` |
| **Stardust story** | `session_0175gYCU7EyaZyKSW793cgMS` | Writes only. Checks every new line for Tally Station (the finds, Nok's answers). Its rule: the birthday hunt stays a surprise, so Nok never says trail, quest, secret or birthday. | — |
| **Standards and tracker** | `session_0175gYCTrzUYZKtPjotMiHhF` | Tracker at 123.2. Tell it when 124.1 is live. | — |
| **Lengthar (Brindaro) story** | `session_0175gYCTJBGHNNFfBPFHW4YJ` | Done: `GMQ_Lengthar_Story_v3_2026-12-01.md`. Waits on Marc (question 9). | `claude/lengthar-story-2026-12-01` |
| **Server, class battles** | `session_0175gYCV8LzNsZuQ5cx3niFm` | Done: server 0.4.1, the class battles guide. The main thread built the 120.1 zip itself. | — |
| **Battle** (piece, cards) | `session_0175gYCT7x7QR3vk1iJ6wccg` | Owns `docs/battle/*`. Waits on Marc's card answers. | — |
| **Music** | `session_0175gYCWGdLDVHNDyPwb88Yh` | Piece done; wiring it into the game is still to do. | — |

The older threads are done; `list_sessions` shows them all. Marc says long threads cost too much: start a new thread with its own `HANDOFF_*.md` rather than reviving a long one.

## 6a. Lesson of 9 December (Marc)

- **Don't wait.** "We never stopped. There's no reason to stop new things because you can run multiple builders at a time... I'm waiting on you to tell me to make that decision." When work is ready, start a builder. When a decision is needed, ask Marc at once, short, with a pick.

## 6. Lessons from 1 to 2 December

- **Type Marc's exact words into the game before you answer him.** Wrap `window.say` and count the lines (the game keeps only 4). The probes in this thread found every fault Marc had seen, and more.
- **"We do" help must never show the last number or the last place.** The builder's check for this is in `tally_jobs_test.js`.
- **Tap boxes:** the smallest box under the finger wins. Room-wide things (lamps, pipes, floor grates) answer typed words only. A tap on the bed must offer the bed's own buttons, not the mattress's.
- **A placeholder can leak** ("Behind the thing"). Sweep every answer for leftover words.
- **The typed echo hides unknown words as "…"** (`echoSafe`). New nouns must join `knownWords()`.
- **Two version labels can arrive while a test run is going.** Let the run finish, then merge and run again; don't change the file under a running test.
- **Marc's server and Mac:** the server takes keys only (no passwords). Copying long lines out of a PDF breaks them; give him a .txt or the web page with Copy buttons (`docs/teacher/server-update.html`). His address may be given to him in chat, but never written into a new repository file or onto the class link.
- **Privacy (CLAUDE.md):** no real child's name in any test (Nova, Orbit, Lyra, Vega). Never open student files, `config.php` or "API information".
