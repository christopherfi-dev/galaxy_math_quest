# Handoff: the main thread (conductor), 10 December 2026

**History since 29 December 2026. Don't follow the steps below.** [AGENTS.md](AGENTS.md) has the rules and [this page](checks/kis01/CONDUCTOR.md) says where things stand.

**For:** the next main thread.
**From:** the main thread of 3 to 9 December (session `session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`).
**Now held by:** the main thread from 10 December (session `session_0175gYCWnqmhimTPLRgn4xeh`, work branch `claude/laughing-meitner-hyofwx`). When a newer main thread takes over, it uses its own branch as the work branch and tells the builders.
**Why a new thread:** Marc, 10 December: "you've done very well, but you have compacted several times and you're very super long using up tokens."
**This file replaces** `HANDOFF_Main_Thread_2026-12-03.md`. Open that one only to look up an old detail. Its §4 holds the older open questions, and its §5 the older threads.

---

## 0. The line that starts you

> You are the new main thread (conductor) for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Main_Thread_2026-12-10.md, and do what it says, in order.

## 1. Your job, in short

- **Marc decides. The builder threads build. You conduct.**
  - Brief the builders, review what they send, and carry decisions both ways.
  - Merge tested work into the one game file, `prototypes/kis_station_sketch.html`.
  - Copy it to the preview (`docs/next/index.html`). The class link (`docs/index.html`) moves only on Marc's word for that version.
- **Don't wait** (Marc, 9 December: "We never stopped... you can run multiple builders at a time... I'm waiting on you to tell me to make that decision").
  - When work is ready, start a builder at once. Builders run side by side.
  - When a decision is needed, ask Marc at once: short, with your pick.
- **Keep answers to Marc short** (Marc, 9 December). Explain every name plainly (he asked "What is Ilvo?").
- **When Marc says "You have to do. What's best."** decide, mark it "[Proposal made decision]" in `INFO_FROM_MARC.md`, and tell him in one line.
- **Review means:**
  - merge it and run its checks plus the wider set;
  - look at it as pictures at 1180×745, 820×1180 and a phone;
  - play it as a child: wrong answers, leaving, reloading;
  - read every line marked DRAFT.
- **Keep your own context small.** Search big files; don't read them whole. Run long tests in the background. This thread grew long by reading whole files and builder reports.

## 2. Where things stand (10 December, early)

| What | Version | Notes |
|---|---|---|
| **Class link** (`docs/index.html`) | **124.21**, with the `gmq-api` meta | Since 8 December (966ee2c). Line 3 is the meta holding his server's address: never print it, never copy it into a note or a zip. |
| **Try-out link** (`docs/try.html`) | **124.21**, no meta | Moves with the class link: `grep -v '^<meta name="gmq-api"' docs/index.html > docs/try.html`, then `checks/try_link_test.js`. |

**Standing rule [Marc, 13 December: "always paste that when we update the server just in case i need it"]:** every time the class link moves, end the report to Marc with the links, pasted in full: the teacher's try-out link `https://christopherfi-dev.github.io/galaxy_math_quest/try.html` (no log-in; the Teacher menu's jump buttons), the class link `https://christopherfi-dev.github.io/galaxy_math_quest/` and the preview `https://christopherfi-dev.github.io/galaxy_math_quest/next/`. Never paste his server's address or the Desk's (it holds the address); say "your Desk, on your own site".
| **Preview** (`docs/next/index.html`) | **129** | 10 December (2e4a98a): 126.3 plus Tamber part 1 (127), item buttons from the Bag and Tally help after a miss (128, 128.1), Chronosia's people (129). Full run passes (`checks/RUN_ALL.md`). Pages branch `claude/trusting-edison-vl78nc`. |
| **Marc's server** | server **0.4.4**, game 124.21, cards v1.5 | Updated by Marc on 7 December from his Mac (`S=gmq`). |
| **Work branch** (`claude/laughing-meitner-hyofwx`, from 10 December; before it `claude/charming-darwin-bm6rjs`) | **129** | The same as the preview, plus the notes. |

**Publish the preview:** copy the game file to `docs/next/index.html`, commit, then `git push origin claude/laughing-meitner-hyofwx:claude/trusting-edison-vl78nc`. It's a fast-forward; merge `origin/claude/trusting-edison-vl78nc` first if another thread pushed there. Check live with curl until the page shows the new "Sketch version".

## 3. In flight now (do these first, in order)

### 3.00000 PAUSED, 11 December (Marc: "Pause the threads"; his wife needs the usage)

Every thread has stopped and pushed. Nothing is merged from these yet. On Marc's "go", review and merge in this order:

| Thread | Branch, head | Where it stopped |
|---|---|---|
| Chronosia builder | `claude/chronosia-painted-2026-12-08`, 6f136b6 | **Ready:** 129.5 (the 6 tall lines in parts) and 129.6 (the sundial stuck at 5:04 with a new "how many minutes" lock; lamps by day; two eyes; the lamp room line). Left: re-run chronosia_painted_test after the lock's last widening. Review the new sundial lock before merging: it is a new question Marc has not seen. |
| Tamber builder | `claude/tamber-build-2026-12-09`, 12956d9 | **Done:** 135.6, the save guard (7f8290d; save_guard_test 12/12). **Built, not verified:** 141.1, the coil tags (12956d9). Open: the 'storage' event reload (not built). |
| Story builder | 014390b | 134.4 nearly done (11 of 12 tests pass). Left: re-run voltara_quest_test and the 6 tests touched, notes, pictures, "ready". |
| Help builder | `claude/help-after-miss-2026-12-10`, bf7fa55 | 137 Pomberra WIP: built, 12 checks pass. Left: the hook's drawing (`proposals/pomberra_137_hook_edit_WIP.py`), notes, zip. |
| Stardust builder | `claude/stardust-build-2026-11-30`, 64067d0 | 139 Hethra WIP: slice 1 built, hethra_test passes. Open: chronosia_painted fails 3 of 3 on 139 (it may be the reopen fault). The tracker fix is 6fe0928. |
| Worlds writer | 597522f6 | Orrindell's facts page rewritten (10 line breaks for the builder). Ossaline's line fixes are in, but its test has 4 open FAILs (3 stale checks, 1 phone line). Ossaline's facts page not yet rewritten. |

**The class link is now 135** (11 December, Marc: "Yes"; live checked). The next class move: a newer build after a full run (140's re-runs were stopped to save Marc's usage). The overview he asked for: `proposals/GMQ_New_Worlds_Overview_2026-12-11.md`.

### 3.0000 GO again, 10–11 December (Marc: "Go. Begin all.")
- **Merged:** 135.3 (9722126) and Geometrica's design (62f1202). A full run on 9722126 is going (`scratchpad/full2`, task b3nwxguyk). Then the preview.
- **Jobs:**
  - Help builder: finish 0.4.5.
  - Story builder: Voltara facts page, then 134.2 (maths words B), then jobs as story; also the story editor.
  - Chronosia builder: 129.4 (the candle and snail), then its facts page.
  - Stardust builder: finish 133.
  - **Tamber builder:** 135.4 (Tamber in S.log), then **Orrindell slice 1** (placeholder backdrops; SVG task close-ups).
  - **Geometrica writer** (`session_0175gYCUamSeBadW9RcrESVG`): Orrindell's slice-1 prompt book, then Numerix's planet.
- **Done since:**
  - **Server 0.4.5 merged** (1349758). Marc's steps: `engines/gmq-world/steps_draft/Server_Update_Steps_0.4.5.md`. The first cadet log-in's cookie stays as it is (decided; rare).
  - Help builder next: 0.4.5.1 (the zip build strips the gmq-api line; the zip rebuilt), then the game-wide check for lines too tall for the words box.
  - **Orrindell's prompt book merged:** `design/geometrica/GMQ_Orrindell_Prompts_Slice1_2026-12-10.md`, 12 pictures, about 30 minutes in Gemini, for Marc when he is well. G1's miss lines are templated in the design; "right angle" is said at the first fit.
  - The writer is on Numerix now.
  - **0.4.5.1 merged** (70ad903): the zip build strips the gmq-api line and stops if one is left; the zip is rebuilt with 0.4.5. Help builder next: the game-wide survey of lines too tall for the words box, then **Pomberra slice 1** (to brief when the survey is in).
  - **Pomberra merged** (3a17068, `design/numerix_planet/`). Numerix's world for multiplying and dividing.
    - Decided: Pomberra is the world; its reward is a keepsake card; Ossavel is kept for later.
    - N1's "a full row" can be read two ways; sent back to the writer.
    - The writer's next jobs: Pomberra's prompt book, then a Databa data world from a new kind of seed, with the avoid list in both prompts.
    - Finding: fresh writers drift to the same ideas (a long night, glowing warmth, humming, knotted cords, the same names); one draft was sent back.
  - **The writer's designs, all merged:**
    - Orrindell slices 1 and 2, with the slice-1 prompt book;
    - Pomberra slices 1 and 2, with the slice-1 prompt book;
    - Hethra (Databa's second world): slices 1 and 2, with the slice-1 prompt book.
    - Every number check passes on 10,000 seeds.
    - Decided: Hethra's reward is a keepsake card; keep the 62/38 verdict split; the stick's unit is the world's own notch, in halves and quarters ([Proposal]).
    - The writer's next jobs: the three slice-2 prompt books, `design/PICTURES_TO_MAKE.md`, then Patternox's world.
  - **The words-box survey merged** (55aa16c; `proposals/GMQ_Words_Box_Survey_2026-12-10.md`).
    - 180 lines are taller than the 107 px box: Tally 167, Chronosia 6, Xylophora 3, KIS 2, Voltara 2.
    - Check: `node checks/words_box_fit_check.js` (51 s; --strict fails on any).
    - Routed: the help builder does **136** (an engine "more" cue, plus the KIS and Xylophora lines), then **137, Pomberra slice 1**; the story builder takes Tally and Voltara after 134.2; the Chronosia builder takes its 6 after 129.4.
  - **Ossaline (Patternox) chosen** (4783a09). Five geysers in a fixed order, one gone silent. The writer is doing its design, both slices and the prompt books.
  - **Version numbers given:** 136 the words-box cue; 137 Pomberra slice 1; Orrindell slice 1 will be 138 (Tamber builder, after 135.4); Hethra slice 1 will be 139 (Stardust builder, after 133).
  - **The container restarted** (10 December, evening). The run on 9722126 was lost at 53 of 128; it had two load timeouts (chronosia_painted, login_remember). A new full run is going on **5d2ed64** (`scratchpad/full3`).
  - Full run on 9722126: chronosia_painted_test crashed waiting 20 s for CPAINT.api after reopening the page (load). Re-run it alone after the run.
  - **Ossaline slice 2 and both Ossaline prompt books merged** (80a81c8). Checks PASS. `design/PICTURES_TO_MAKE.md`: 8 books, 97 pictures, about 3 h 55 min.
  - **The worlds writer's next jobs** (decided by the main thread):
    1. A sameness check across the five new worlds, `design/SAMENESS_CHECK_2026-12-10.md`. Already seen: Orrindell (Tib took the panel) and Ossaline (Pirro owns up to the salt block) both have a child culprit who owns up.
    2. Then it builds **Ossaline slice 1 as 140** itself (`checks/ossaline_test.js`).
  - **11 December, merged:**
    - 134.1 and 134.2 (b44b1b6): the word book; Voltara's "Maths word" boxes are gone. Voltara's story faults were decided (INFO, 11 December), to be built as 134.3 by the story builder.
    - The sameness check (4a7f9d3): renames Gisla Pundy, Hussa, Corvel Wey, Grit Stone, Hands Day; Ossaline is nobody's fault.
    - 133 (d660969): Tally on a phone. The label stays "Sketch version 135".
  - **Briefed:** the Stardust builder builds Hethra slice 1 as 139. The writer builds Ossaline as 140 from d660969. The Chronosia builder finds the chronosia_painted reopen timeout after 129.4.
  - **Merged later on 11 December:** 129.4 (c7931c1), 134.3 (863c411), 136 (a06eef0), 140 Ossaline slice 1 (db0d173). Label "Sketch version 140".
  - **The reopen fault (135.5, the Tamber builder):** late in long tests a reopened game sometimes starts fresh (mode intro): tamber_test F130 and I, chronosia_painted K, geometrica C. Older than 133. The preview waits for it.
  - **Version numbers:** 137 Pomberra s1 (help builder), 139 Hethra s1 (Stardust builder), 141 Orrindell s2 (Tamber builder, after 135.5), 142 Ossaline s2 (worlds writer), 129.5 Chronosia story fixes, 134.4 the Tally pass (story builder).
  - **Full run on 5d2ed64** (`scratchpad/full3`): flyin_test (a skip took 0.7 s under load; re-run alone) and login_wait_test (fixed: a typeof guard, fac1349; it passes alone).

### 3.000 PAUSED again, 10 December, night (Marc: someone else needs the shared usage; "until I come back and say go")
- Every thread was told to commit where it is, write "where I stopped", push and stop, with no reply. The full run on 866e2cf was stopped at its start.
- **Geometrica checkpoint 1 came during the pause** (dff40c0 on `claude/tamber-2026-12-08`, `design/geometrica/`):
  - two drafts: A, Vennaru (culture-first); B, Orrindell (place-first, a moonlit marsh);
  - the writer chose B;
  - the cases recomputed (`checks/geometrica_cases_check.py`).
  - Finding for Marc: the culture-first draft, with no sight of Tamber, came back with Tamber's own shapes (door cords, an elder keeper). So run both prompts every time, and check new drafts against the worlds already made.
  - Next on "go": its design files and slice 1.
  - **Then slice 1 was finished, before my "wait" reached it** (3e4302c, `design/geometrica/START_HERE.md`, with a zip):
    - The mystery: a Moonwell panel is gone. Young Tib took it to save his granny's step; no villain.
    - Puzzles G1 to G4, all Grade 3 (area by cells, shapes by sides and corners, perimeter as the binding cord, equal parts).
    - 12 screens. Slice 1: OR01–04, OR07, OR09 and G1, needing about 12 pictures.
    - `checks/geometrica_numbers_check.py` passes on 10,000 seeds.
    - Open: the end reward; the next Geometrica worlds; go-ahead for a slice-1 prompt book (pictures).
    - On "go": review it (read START_HERE and SLICE_1 against CLAUDE.md), then decide who builds it (the Tamber builder after 135.3, or a new builder).
- **Tamber 135.3 came during the pause** (4c5be37 on `claude/tamber-build-2026-12-09`; to merge on go):
  - The upgrade locker gives "The Lantern Keepers", a keepsake card (TM-KEEPERS, not in the battle list), once, after the hatch.
  - Changed shared code: the card module's plainSVG and infoOf, for keepsakes only.
  - A fresh play at three sizes fixed: the Tamber typing hint, the Go words, and a repeated line.
  - Found, not fixed: Tamber's puzzles write nothing to S.log, so the teacher's record misses them (to decide); the cadet is small on a phone outdoors; classmates are not seen on Tamber.
  - tamber_test 199 and the cards tests pass.
  - The Tamber builder is ready for the Numerix brief on go.
- **On "go":**
  1. Fetch each builder's branch and read its stop note; resend the jobs in §3.00, which still stand.
  2. Run `checks/conductor_full_run.sh` on the head, then publish the preview.
  3. Tell Marc the decisions (`INFO_FROM_MARC.md`, the last two entries).

### 3.00 RESUMED on 10 December, night (Marc: limits reset, "Making decisions that need to be made")
- The nine decisions the main thread made on his word are in `INFO_FROM_MARC.md` (the last entry). The most significant: maths words B (a word book; the boxes go); Geometrica's world, made culture-first with a mystery; one story editor.
- **Merged:** 129.3 and 135.1 + 135.2 (866e2cf, label "Sketch version 135"). A full run on 866e2cf is going (`scratchpad/full2`, four lanes).
- **Jobs given:**
  - Tamber builder: 135.3 (the locker's Tamber card; a fresh child's play of all Tamber), then Numerix's multiplying planet as writer and builder.
  - Prompt-book thread: Geometrica's writer (two drafts, choose one, design files, slice 1).
  - Help builder: finish server 0.4.5.
  - Story builder: Voltara facts page, then 134.2 (maths words B on Tally and Voltara), then more jobs as story; it is also the story editor.
  - Chronosia builder: 129.4 (the climber's candle and snail, B), then Chronosia's facts page.
  - Stardust builder: finish 133 (chronosia_painted failing on 133 only).

### 3.0 PAUSED on 10 December, late (Marc: "Find a stopping place... My token usage is at 98.5% for the week")
Start here when Marc resumes:
1. **Fetch each builder's branch** (the §5 rows) and read its "where I stopped" note. Each was told to stop at a clean place and push; none was asked to reply. Merge what is finished:
   - 135.1 (Tamber, `claude/tamber-build-2026-12-09`);
   - 129.3 (Chronosia);
   - 133 (Stardust);
   - 134.1 (story sample, if done).
   - **129.3 finished before the pause:** head 006839e on `claude/chronosia-painted-2026-12-08`; chronosia_painted_test 279/279; pictures `proposals/pictures_chronosians_129/v129_3_*`. Not merged yet: merge it, then look at its pictures.
   - **135.1 finished before the pause:** head e320ec2 on `claude/tamber-build-2026-12-09`. All six fixes are in: long lines in parts; a true miss line; 8 by 4 square cells (the [Proposal], with 6 by 4 kept in TMPN_PKG); a true-size outline; the help's child finishes it; the cadet beside Fessk. tamber_test 189 passes, and its new part M measures every line in the box. Not merged yet.
   - **135.2 also finished** (built before the stop message arrived): head a7f3734, on top of 135.1. The cradle's hollow frosts when it is turned 4 or more notches from the sun. The Humming Houses' chord sounds: three notes, then four once Fessk moves. tamber_test 192 passes. Merge a7f3734; it holds 135.1.
   Server 0.4.5 (help builder) was stopped before it was built, or partly built, as work in progress. Restart it only when Marc wants it.
2. **Then one full run on the work branch's head:** `git fetch --deepen=400 origin claude/laughing-meitner-hyofwx`, then `git worktree add --detach <dir> HEAD`, then `checks/conductor_full_run.sh <dir> <logs>` (about 45 minutes; four lanes). When it passes, publish the preview (§1).
   - The head at the pause: "Sketch version 135" (1bc3844 and the notes after it), holding 129.1, 129.2, 130, 130.1, 130.2, 131, 132, 134 and 135.
   - The preview still shows 129. 130 was never published: its run was stopped near the end, with no game fault (RUN_ALL).
3. **Bring Marc the questions** in §4 "To bring next": the panes 8 by 4, the locker, 132's six, the climber's candle and snail, and "Lumi". The first two were asked on 10 December, late; no answer yet.
4. **Next jobs after that:**
   - Tamber 135.2 (the cradle's frost; the chord as sound).
   - The Voltara facts-to-keep page (story sample builder).
   - Server 0.4.5.
   - Geometrica's two starting prompts, if Marc says yes.

### 3.1 Tell the builders your session id
**Done (10 December)** for the Tamber, Stardust and painted Chronosia builders, with the new work branch.
The three builders below send their reports to the old main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`). Send each one a short message right away: "The main thread is now session `<yours>`. Send your reports here." Use `send_message` with their session ids (§5).

### 3.2 Marc's three fixed pictures (P1b, P2b, P5b): came 10 December

- **Received** (Archive_22: `job 1.jpeg`, `job 2.jpeg`, `job 3.jpeg`). Checked by code, looked at, and saved as `proposals/pictures_chronosians_2026-12-09/P1b.webp`, `P2b.webp`, `P5b.webp` (a236496; README updated).
  - **P1b, good:** the Keeper in a bottle-green coat with brass buttons, a brass cap and a gold scarf; the nest and keys in all four views.
  - **P2b, good:** Sara in a deep-red robe with a cream shawl and mint scarf; Tim in blue bib overalls. Tim's neckerchief is coral-red in three views and orange in the talking view (left as it is).
  - **P5b, weak:** the newborn hardly changed and still reads as a human baby.
- **Sent to the painted Chronosia builder as 129.1:** re-cut P1, P2, P5 from the b-sheets; check every line about the Keeper's, Sara's and Tim's clothes; pictures; tests. **When "129.1 ready" comes:** merge, run the Chronosia and rooms tests (the full run if the shared code changed), look at the tower, the Council Hall, Sara and Tim at three sizes, put it on the preview, tell Marc.
- **Asked Marc:** the baby. A, keep P5b (in the game the baby is a few pixels tall; pick); B, one more Gemini run, job 4 at the end of `proposals/GMQ_Gemini_Lead_Doc_2026-12-09.md` (attach his `job 3.jpeg`, save as `P5c.png`). If B: check it like the others, save it as `P5b.webp` in place of the first, and ask the builder to re-cut P5 only.
- **Lessons for pictures:** see section 6.

### 3.3 Version 127: Tamber, part 1 (Tamber builder)
- **What:** Tamber is a moon in Galaxy Metrica, for Grade 4 or strong Grade 3. Part 1 covers arriving, the cave, and the escape with four puzzles: the water feed (TC03), the bridge (TC06), the shutter (TC07) and the lift (TC09). "Go to Tamber" is in the Teacher menu.
- **Brief:** `HANDOFF_Tamber_Build_2026-12-09.md`.
- **Report:** `design/tamber/GMQ_Tamber_Build_127_2026-12-09.md`.
- **Head:** 3470957.
  - tamber_test 122/122, tamber_number_check 60, tamber_visible_check 1059.
  - "Teacher shortcut" removed from the first story box.
  - **"127 ready" came (10 December, early):** 32d3cd1, on top of 128 (take 32d3cd1, never e6da248: that one has conflict markers). Merged into the work branch with 128 and 128.1 (see 3.6). The main thread played tamber_test with pictures (122/122) and looked at them at iPad size: fine.
- **When it comes:** review it (§1), merge it, run everything, then put it on the preview.
- **Told Marc (10 December, with 128.1 on the preview); record his answer:**
  - [Proposal] the shutter can be solved by guessing. Ask "How many beats will this way take?" before it runs. Pick: yes.
  - The lift's stones are small on a phone (iPads are fine).
  - Not drawn yet: the water flowing, the four-fingered print.

### 3.4 Version 128: item buttons A and Tally's examples after a miss (Stardust builder)
- **Marc, 9 December: "A. And yes."**
  - **Become "Try something from your Bag":** the buttons that name the thing a secret needs. On the KIS station: the drawer, the fuse box and the repair robot. On Tally Station: Mop's battery and the empty plant bed.
  - **Stay as they are:** Ravi's recorder, the cards at the seats, the two notes, the first-aid kit and the gifts.
  - **All 13 Tally examples come after a miss:**
    - the first try is the child's own;
    - after a miss, say what the answer did;
    - after a second miss, or "Show me", the example is done together, on smaller numbers.
- **"128 ready" came (10 December, early):** head 6c8d4cf. Build note: `proposals/GMQ_Stardust_Build_128_v1_2026-12-09.md`. Pictures: `proposals/pictures_stardust_128_2026-12-09/`.
- **Merged into the work branch** (f40755c; the notes conflict kept both sides). The game says "Sketch version 128".
- **Full test run on 128.1 (with 127): all pass** (`checks/RUN_ALL.md`, "128.1 on the preview"). **On the preview** (6411c36).
- **Pictures and DRAFT lines looked at:** fine.
- **Sent back as 128.1:** J3 (the shuttle's log) asks "On which day did something start pulling the shuttle?", but a wrong day's line says "a planet's pull helped it along", so the question reads two ways. Reword it, and add a check that no wrong day's line says "pull".
- **128.1 came and is merged** (3c4e167; the work branch 53bba99). **Told Marc (10 December)**, with these four [Proposal]s (pick: all as built). Record his answer:
  1. The offer after the second miss is a button, not a screen that opens by itself.
  2. The job's numbers stay after the example.
  3. J4 keeps Mission Control's walk-through after 3 misses, as well as the new offer after 2.
  4. J9's "back to packing" counts as a miss.
- **Known, not fixed:** on a phone, J3's charts are small, and the number pad can cover "Step back" (it can be moved).

### 3.5 Version 129: Chronosia's people (painted Chronosia builder)

**Done (10 December):** "129 ready" came (abb5501, on top of 128). Merged clean (56bcb2a), the full run passes, pictures looked at, **on the preview** (2e4a98a). Report: `design/chronosia/GMQ_Chronosians_Build_129_2026-12-09.md`. Pictures: `proposals/pictures_chronosians_129/`. **Asked Marc:** the heights (below). **Still to come:** the re-cut with P1b, P2b, P5b (3.2), then a small version (129.1) on the preview.
- **What:** Marc's Chronosians, quick folk and slow folk with weighted tails, replace the old stand-in people (kq1 to kq4).
- **Brief:** `HANDOFF_Chronosians_Build_2026-12-09.md`.
- **Steps done:**
  - d83a0fe: the cut-outs;
  - 050d3e4: turning, talking, swaying, the runners running home, the children running out once;
  - 5f54453: Tick Lane is L1/L2, and the sundial's shadow is stuck until the great clock runs;
  - 91ca8ee: the people's lines, rewritten as DRAFT;
  - c69ca64: pictures at three sizes.
- **Watch:** 5f54453 changed the shared typed-look code: a thing named in full on this screen wins, and small words are ignored on both sides. **Run the whole suite, not only Chronosia's.**
- **Bring Marc [Proposal]:** sizes. A quick grown-up is about two-thirds as tall as a slow one (the `PEOPLE` table in the rooms piece). The runners go from 100 to 165 cm, and the cadet is 130 cm.
- Read every DRAFT line in its words.

### 3.6 Merging three versions into one file

**Done for 127 and 128 (10 December, early):** both merged, under one label, **"Sketch version 128.1"** (it holds Tamber 127). `tamber_test.js` now accepts 127 or later. 129 came on top of 128 and is merged too (10 December).
127, 128 and 129 all change `prototypes/kis_station_sketch.html`.
- Merge whichever is ready first, then tell the other two builders to merge the work branch before their next change.
- Keep one "Sketch version" label: the newest version merged.
- Write one line per version in `HANDOFF_2026-11-20.md` §1, and an entry in `checks/RUN_ALL.md`.
- The notes conflict on almost every merge. Keep both sides, in time order.

### 3.6b Keep the builders working (Marc, 10 December: "were they finish, you are letting them just sit idle?")
- When a builder sends "ready": review it, then give it its next job in the same reply. Never leave one holding without saying why.
- A builder holds only when its next job waits on Marc. Then bring that decision to Marc at once, with a pick.
- Asked Marc on 10 December, to free three holding builders: (1) painted Chronosia: draw the things the words name (and decision 10, the tin box); (2) Tamber part 2 now; (3) the story sample: has he played 125?

### 3.6d The next full run
- The full run on 130 + 129.1 is going (worktree). When it passes: the preview gets 130 (with 129.1). Then one full run on 131 with whatever else has come (130.1, 129.2, 133, 134), then the preview again.
- **The run on 130 + 129.1 (285f9e9), three failures, none in the game:**
  - `story_sample_test.js`: its label check took only 125 to 129. It was fixed in 131 (96bbe80).
  - `tune_note_test.js` part 3: this session's clone was shallow, so `git show 966ee2c^` failed and the test fell back to the class link (124.21). After `git fetch --deepen=400 origin claude/laughing-meitner-hyofwx` it passes.
  - `tally_guide_test.js`: stopped by the lane's 20-minute limit, as before. It needs about 50 minutes alone.
- **135 (Tamber part 2) merged (0ebf308, label "Sketch version 135").** tamber_test 181/181, visible, numbers and parse all pass. Six fixes were sent as 135.1:
  - three lines too tall for the 107 px text box;
  - the panes' false miss line;
  - cells that are not square (a [Proposal] of 8 by 4 for Marc);
  - the tray is not to scale;
  - the help's "you do" step ends in a failure;
  - the cadet hides Fessk at TS08.

### 3.6c Marc's yes of 10 December ("I agree to your suggestions"), and what went where
- Painted Chronosia: 129.2 (the cadet hidden behind Tim; a person's words shown in a room they are not in), then 129.3 (draw what the words name: decisions 10, 12, 14).
- Tamber: 130.1 (draw the signs, the four-fingered print, the running water; the lift's stones and the Beats box on a phone), then part 2 as 135 (Ilvo, Fessk, the map panes; the child learns who the Oshari were).
- Tamber prompt-book thread: `design/tamber/TAMBER_Facts_To_Keep.md`, and a check of the built Tamber lines against it.
- Story sample builder: 134, two more jobs told as a story; it names the two first.
- Full run on 130 with 129.1: started 10 December in a worktree (`scratchpad/wt_full`, runner `scratchpad/full_run.sh`); then the preview.
- Geometrica from Marc's class worksheets: an idea, not decided. Waiting for the worksheets (the attachment did not come).

### 3.7 Waiting on Marc, no work needed now
- **Stay logged in for 30 days:**
  - Marc runs `docs/teacher/stay-logged-in.html` on his server (it sets `session_hours` to 720).
  - When he says it's done, ask whether the children stayed logged in the next day.
  - Checks: `checks/server_session_hours_check.js` and `checks/login_remember_test.js`.
- **126.3 and later reach the class only on Marc's word.**
  - 126.3's remembered class code and name needs no server change.
  - Before the class link moves, check whether 127 to 129 need anything on his server. None was planned to.
- **Marc's tools website:** `docs/teacher/Update_A_Page_On_Your_Website.md` (steps to replace one HTML page from his MacBook through `gmq`). Tested in bash with a pretend server; his Mac's shell (zsh) was not tried. If he reports a problem, start there.
- **Marc plays 125 and 125.1** (the warmth job told as a story). His words decide how the other jobs are rewritten. How to reach it: `INFO_FROM_MARC.md`, 8 December, late.

## 4. Questions waiting on Marc (bring at most two or three at a time, each with a pick)

**Newest (11 December): `MORNING_2026-12-11.md`.** It lists what the main thread decided on Marc's word, most significant first, and the six things waiting on him, each with a pick. Give him that file when he comes back.

**Answered on 10 December: Marc agreed with all four picks** (`INFO_FROM_MARC.md`, the last entry). The baby and the heights stay; 128 stays as built; Tamber's shutter went to the Tamber builder as **version 130**.

**Asked on 10 December (the four, now answered):**
1. Chronosians' heights (129): a quick grown-up is about two-thirds of a slow one. Pick: keep.
2. Tamber's shutter (127): ask "How many beats will this way take?" before it runs. Pick: yes.
3. 128's four [Proposal]s (the offer after a second miss is a button; the job's numbers stay; J4 keeps Mission Control's walk-through after 3 misses; J9's "back to packing" counts as a miss). Pick: all as built.
4. The baby (P5b): A, keep it; B, one more run (job 4). Pick: A.

When he answers, record it at the end of `INFO_FROM_MARC.md` and pass it to the builder: Tamber's shutter to the Tamber builder (a new small version); 128's to the Stardust builder only if he changes one; the heights to the painted Chronosia builder only if he changes them.

**Answered on 10 December: "Yes to both":** server 0.4.5 goes into the next server update (not built yet: the repository's server is 0.4.4); the 17 examples went to a new builder (below).

**Then:**
- **The 17 finished examples elsewhere:** decided (yes, 10 December); building as 131 and 132 (§5, the help-after-a-miss builder).
- **Painted Chronosia, decisions 10 and 14** (`design/chronosia/GMQ_Chronosia_Painted_Step1_2026-12-08.md`, lines 168 to 175): the tin box's drift, and story things neither painted nor drawn. Decision 3 (the ford) was decided on 8 December.
- **The storytelling report, 7d.1 and 7d.2** (`proposals/GMQ_Storytelling_Audit_v1_2026-12-08.md`): the maths words, and who writes.
- **Still teaching typing:** "Type: launch." (the KIS station's last line) and Xylophora's "Type: build home.". Left until Marc has played 125.
- **Nok's "Give her the first-aid kit"** is left as it is (kindness, not a puzzle) unless Marc says otherwise.
- **The older list:** `HANDOFF_Main_Thread_2026-12-03.md` §4. Search `INFO_FROM_MARC.md` before asking any of it; much is answered.

## 5. The threads (message with `send_message`; read replies with `ReadNotifications`)

| Thread | Session id | State | Branch |
|---|---|---|---|
| **Tamber builder** | `session_0175gYCVJXuob8EFJeUrhKFV` | 135 merged (0ebf308). **Doing 135.1** (the six fixes in §3.6d), then 135.2 (the cradle's frost, the chord as sound). The upgrade locker and the fog are Marc's | `claude/tamber-build-2026-12-09` |
| **Help-after-a-miss builder** | `session_0175gYCUbUcP4DzpcZhkkj9g` | 131 merged (ab64032). **132 merged (7db8712)**: the 9 planet jobs, and the rover's 24 routes. Both help tests pass on the merged file. Pictures looked at: hop, scale, gear, rod, hall and shapes at 1180, tide at 390. **Building server 0.4.5** (the token call sends no cookie; the Desk clears its wrong-password line), with Marc's steps. 132's six [Proposal]s and the climber's candle and snail (A/B/C, pick B) go to Marc | `claude/help-after-miss-2026-12-10` |
| **Stardust builder** | `session_0175gYCWnyxqqYBiFJF6o86W` | 128 and 128.1 merged (53bba99); **building 133** (Tally on a phone: J3's charts, the number pad covering "Step back"; 10 December) | `claude/stardust-build-2026-11-30` |
| **Painted Chronosia builder** | `session_0175gYCWDcmU4w7kPv1dMHtc` | 129.1 and 129.2 merged (129.2: 295b6c8; the cadet never hidden behind a person, checked by code at every stand point; the wrong-room words were only the picture script). **Building 129.3** (the valley plates, the year wheel, the Keeper's rope, the pond's glint and leaf, the tin box's words; the rest were already drawn) | `claude/chronosia-painted-2026-12-08` |
| **Tamber** (prompt book) | `session_0175gYCUamSeBadW9RcrESVG` | Done (0d342df, merged): `design/tamber/TAMBER_Facts_To_Keep.md` and `design/tamber/TAMBER_Lines_Review_2026-12-10.md` (no fact broken; "Oshari" 0 times in the game's own lines; 22 rewrites, sent to the Tamber builder for 130.1 or 135). Its visible-things list now matches the real pictures: the game's TMVIS needs a sync (the Tamber builder, 130.1). | `claude/tamber-2026-12-08` |
| **Story sample builder** | `session_0175gYCSr1fCL3NiWysGuWnP` | 125 and 125.1 done; **building 134**: Tally J5, the power board (J6's ask split off), and Voltara's first job (the Council's energy count and the street boards). Its report starts Voltara's facts list. | `claude/story-sample-2026-12-08` |
| **Painted rooms** | `session_0175gYCTfdc2Z8A8SnJuuurC` | Owns `docs/rooms/*` | `claude/painted-rooms-2026-11-30` |
| **Battles-end builder** | `session_0175gYCTN8e5dUbQQ9yVfYKg` | Holds: the 20 part cards wait on Marc | `claude/battles-end-2026-12-05` |
| **Seeing-each-other builder** | `session_0175gYCUUFmv6pUqJdsVT7WW` | Done (124.18 to 124.20); holds | `claude/shared-traces-2026-12-06` |

The older threads are in `HANDOFF_Main_Thread_2026-12-03.md` §5, and `list_sessions` shows them all. Start a new thread with its own `HANDOFF_*.md` rather than reviving a long one.

## 6. Pictures from Gemini (how it goes)

- Marc makes every picture in Gemini from prompts the threads write. He sends them as a zip, named by Gemini.
- **Check every picture by code, then by eye:**
  - **people sheets:** 2720×1530, magenta about (254, 1, 252); each figure whole, separate, not at an edge;
  - **scenes:** the edges line up with the old picture (KN2 → L1 scored 0.86, no shift).
- **Save:** webp q92 in `proposals/pictures_*/`, with a README that maps his file names to codes.
- **What went wrong, and the rule it gives:**
  - Gemini copies the clothes of any people sheet attached as a guide. Give each character clothes in words that differ from everyone on the attached sheets.
  - Gemini asks questions when a word can be read two ways (robe open or closed; "overall"). Lock shapes, lengths and counts in the prompt.
  - Marc picks files from his Downloads, where names look alike. Send pictures with names that say what is on them.
  - One fresh Gemini chat per job, with only that job's picture. An old chat keeps its earlier pictures.

## 7. Standing lessons

- **Don't wait; short answers** (9 December). See §1.
- **Type Marc's exact words into the game before you answer him.** Wrap `window.say` and count the lines.
- **Help after a miss** (Marc, 8 December, choice A): the first try is the child's own. Never a finished example only to look at.
- **A clear secret is the child's puzzle** (Marc, 8 December): never a button naming the item; a hidden thing gets its own verb ("Move the poster").
- **Everything seen or named is really there,** and answers look at, under, behind and in. Looking at a thing never does the looking under.
- **Tests:** `checks/RUN_ALL.md` lists every check and its last results.
  - Run with `NODE_PATH=/opt/node-tools/node_modules`, in three lanes in the background (about 25 minutes for the wider set).
  - Never run: an iPad, or WebKit (Chromium only).
  - `stardust_test.js` fails by design (retired in 113).
- **Privacy and safety (absolute):**
  - No real child's name in any test (use Nova, Orbit, Lyra, Vega).
  - Never open student files, his real `config.php` or "API information".
  - Never write his server address, the class code or a password into a file or output.
  - Never edit his server or Drive. Marc runs the server steps himself.
- **A fresh session's clone is shallow.** Before a full run, `git fetch --deepen=400 origin <work branch>`. Without it, `tune_note_test.js` part 3 cannot read the old class game from git and fails.
- **Measure long lines.** The text box under the picture is 107 px at both iPad sizes and scrolls without a sign. Record every line a play test shows, then measure it in the box (scratch method in RUN_ALL, 135).
- **Commit footers name this session.** One commit (57cd0ca) wrongly names the Stardust session; it is left as it is (no history rewrite).
