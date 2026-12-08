# Handoff: the main thread (conductor), 1 December 2026

> **Replaced on 3 December by `HANDOFF_Main_Thread_2026-12-03.md`.** Read that one. Open this file only to look up an old detail.

**For:** the next main thread.
**From:** the main thread of 29 November to 1 December (session `session_0175gYCUrZTcMigDxvEriusR`, branch `claude/gifted-einstein-a6x6ib`).
**Why a new thread:** this one grew too long (Marc, 1 December). This file replaces `HANDOFF_Main_Thread_2026-11-29.md`. Open that one only to look up an old detail.

---

## 0. The line that starts you

> You are the new main thread (conductor) for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Main_Thread_2026-12-01.md, and do what it says, in order.

## 1. Your job

- **You conduct.**
  - Marc (Grade 3 teacher, KIS Bangkok) decides. The other threads build.
  - You write their briefs. You review what they send: open it, look at it as pictures at three sizes, and run its checks.
  - You carry decisions both ways.
  - You put tested work into the one game file and onto the class link.
- **The game file is yours.** It is `prototypes/kis_station_sketch.html`, with two copies:
  - `docs/index.html` is the class link;
  - `docs/next/index.html` is the preview.
- **You may build small fixes yourself,** as on 1 December (114.1, 114.2, 117.1). Bigger work goes to a builder thread.
- **Never decide for Marc** (CLAUDE.md). Keep your own context small: search big files; do not read them whole.

## 2. Read these, in this order

1. `CLAUDE.md`.
2. **This file.**
3. The end of `INFO_FROM_MARC.md`, from "**Marc playing 114 in class (2026-12-01)**" on. These are his newest words and what was done.
4. `HANDOFF_2026-11-20.md` section 1. Read only the lines for versions 112 to 117.1.
5. `checks/RUN_ALL.md`. Read only the last lines, for versions 113 to 117.1.
6. Only when you need them:
   - `HANDOFF_Stardust_Build_2026-11-30.md` (the builder's brief);
   - `proposals/GMQ_Class_Battles_Guide_2026-12-01.md` (Marc's guide for class battles on his server).

## 3. Where things stand (1 December, about 04:30 UTC)

| What | State |
|---|---|
| **Class link and preview** | **Class link: version 123.2** (2 December, on Marc's "Push to the class the latest update"). **Preview (`/next/`): version 124.1** (Marc's decisions of 2 December: the tap buttons kept; empty vitamin bottles, Calcium, Vitamin D and a Vitamin C find, takeable; give anything to Nok, quest things handed back), waiting on Marc's "push". Pushed by the main thread `session_0175gYCXEKhgQk3VUTHq5fc4`, branch `claude/nice-keller-lr30jo`. Marc's server (`/gmq-test/`) has 120.1 (installed by Marc, 2 December); a new server zip waits on his word. |
| **The class** | Marc's class of **16 children plays the class link live, in class, as a beta** ("They know it's beta. That's how I get feedback."). He sends photos of faults from class. Treat each one fast. |
| **Pages branch** | GitHub Pages serves `claude/trusting-edison-vl78nc`. Every thread pushes notes there (merge first). Only you push `docs/index.html` and `docs/next/index.html`. |
| **Marc's server** | The test folder at his site's `/gmq-test/`. **From 2 December the zip has game 120.1** (server 0.4.1; commit `fcee521`, sha256 `8e6a4025…`; the class battles guide updated). Marc upgrades it himself with the guide; he did not yet confirm. Children battle each other there. **His server's address is written in `engines/math-skills/README.md` and in the two design handoffs (`design/`).** Marc did not have it to hand on 2 December and asked for it; give it to him from there when he asks (never put it in a new file or on the class link). |
| **Versions 118 to 120** | 118 live (with J9's labels and `tUnstick`), 118.1 live (J9's health list), 119 and 120 on the preview. The Stardust builder has stopped and waits for the next piece. See `INFO_FROM_MARC.md` for what is open for Marc. |

### What 117.1 is

Version 117.1 is a hotfix I made on 1 December, in class time. It changes J9, the food packing, only. Marc's words: "We've had to pack like 10 times because there's no actual guidance."
- The trip now names **every** short group, in the month it really runs short.
- It names the groups that were left over.
- **Repack** keeps the tally.
- From the second failed trip on, the Chief gives a way to work, never a number: "one food group at a time: how many cartons do five of us eat in one month? Then in three months?" This is **[Proposal]**. Marc has not answered yet.

`tally_jobs_test`, `tally_test`, `class_update_test`, `tally_jobs_check.py` and `parse_check` pass on 117.1. (`tally_test.js` takes over 5 minutes, so run it in the background.)

## 4. The version pipeline: what to do next

### 4a. Version 118: the guidance pass, then push it (Marc already said yes)

**Who:** the Stardust builder (`session_0175gYCWnyxqqYBiFJF6o86W`), on branch `claude/stardust-build-2026-11-30`. Its last word (about 04:16 UTC):
- the work so far is pushed as `4661fc0`, **work in progress, not for review**;
- next it merges our 117.1 J9 block **as it stands**;
- then it syncs the painted rooms' `2ec2a93` (the furniture walk fix), reruns the tests, looks at the pictures, and sends you "the head".

**What 118 must hold.** This is Marc's class feedback of 1 December. It is all in `INFO_FROM_MARC.md`.
- **The world shows the way** (Marc: "I don't want children relying on hints... It must be more clear about where to go. Or several things to do." and "They always need a clue about which room to go to next.")
  - The job-giver says where the job is.
  - Open jobs blink on the thing itself.
  - Each room lights **one doorway** toward the nearest open job, with a soft glow (steady under Reduce Motion).
  - Mission lines name the room and show progress.
  - Finished things point onward.
  - **Hint gives no route.**
  - There is at most one in-story check-in (after 5 minutes).
  - There is one secret count on Tally Station.
  - "look" names the things and the ways out.
  - Unbuilt spots get a story line plus a clue to the open job's room.
  - Where the built road ends, the Chief says so in the story.
- **The words**
  - The graph questions are rewritten for each theme. The old one read: "How many more the red box than the blue box are there?"
  - The question sits in its own box.
  - Each bar is drawn in its own colour (a "grey" bar was drawn pink).
  - No "This job comes soon".
  - The visitors' book page is laid out right, with the faded-pages hint.
  - HERE shows child words only, never ids like "thermo" or "crate1" (tested).
- **The things**
  - "take" on anything untakeable gives a story reason (the cocoa cup).
  - The Chief is shown without her walking stick until it is given. The stick-free C4 is cut (the Observatory uses her seated pose); the builder was told to switch it in 118.
- **The furniture:** no walking through tables and other furniture. **Done by the painted rooms thread** (commits 2ec2a93, 44df650, 5a5e9b0: 48 footprints, fronts over the cadet, stand points off furniture; `rooms_stardust_walk_test` checks every floor point). The builder was told to sync all three. Pictures: `proposals/pictures_painted_rooms_furniture_2026-12-01/`. Chronosia needed nothing; one story question: the Ring of Stones' ankle-high ring can be stepped over (left as it is).
- **A lost-child test:** a child who follows only the world's cues (no Hint) reaches every built job.

**When the builder sends the head:**
1. Merge its branch into your session branch. Check that the painted rooms' furniture commit is in it, and that J9 still matches 117.1. Diff the trip block against `bac407e`.
2. Run these:
   - `node checks/parse_check.js prototypes/kis_station_sketch.html`
   - `node checks/class_update_test.js docs/index.html prototypes/kis_station_sketch.html` (the class's 117.1 → 118; saves kept)
   - `tally_jobs_test.js`, `tally_test.js`, `tally_webp_test.js`, the lost-child test
   - `python3 checks/tally_jobs_check.py` (check numbers 442324411, 481399180, 225931652)
   - the rooms tests (`rooms_*_test.js`)
3. Look at the guidance screens yourself, as pictures at 1180 × 745, 820 × 1180 and 390 × 844. Look at a lit doorway, a blinking thing, the Mission lines, "look", HERE, a graph question, the book page and a "take" refusal.
4. If it all passes, **push it to the class.** Marc said: **"Push it. I'll play live with kids. And refreshes my page"** (1 December). To push:
   - copy the game file to `docs/index.html` and `docs/next/index.html`;
   - commit, merge `origin/claude/trusting-edison-vl78nc`, and push to it;
   - wait until the live link shows 118 (the curl line above);
   - tell Marc to refresh.
5. Write the version line in `HANDOFF_2026-11-20.md` section 1, a line in `checks/RUN_ALL.md`, and an entry at the end of `INFO_FROM_MARC.md`.

### 4b. After 118

- **119:** the Greenhouse jobs (the Stardust builder's plan for part 3, approved).
- **120:** the trail ends, the Chief's card game, the launch and **the Engine upgrade** (Stardust's lasting upgrade; Marc's decision).
- **The server zip at 118:** when Marc wants his server's game updated, ask the server thread (`session_0175gYCV8LzNsZuQ5cx3niFm`) to rebuild `engines/gmq-world/GMQ_Server_Test_Folder.zip` with 118. It gives a commit and a sha256, and a short update to the class battles guide.

### 4c. Pushing to the class link: the rule

- **Push only on Marc's explicit word.** "Push it", "push 117" and "push fix" each count for the version they name.
- **A hotfix during class** (like 114.1, 114.2 and 117.1) went out because Marc was playing live and had said "Push it". Do it the same way:
  - change only what is broken;
  - run `class_update_test` and the tests for that part;
  - send the builder the change, so the next version keeps it;
  - tell Marc exactly what changed.
- Bundle small changes, so children meet one change at a time.

## 5. Marc's decisions since 29 November (all in `INFO_FROM_MARC.md`)

- **Stardust: every pick** in the story and scope docs (§7 of each) was accepted, on 30 November.
- **Ship upgrades:** each finished world gives one lasting upgrade to one fixed part, tied to its story. Stardust gives the Engine. There is no Lucky Draw for upgrades. Upgrades last in battles with the child's own ship.
- **The cadet picker comes at the very start of the game.** All 8 cadets show as pictures.
- **Friendly battles:** after the 15 station tasks, children battle each other "for fun" with their own ship, upgrades and cards. Nothing is won or lost. The practice deck stays Standard for both.
- **Decision 10:** the ship fitted at the station (Lucky Draw included) is the battle ship.
- **No automatic speech.** "Read to me" speaks only when tapped. Marc: "The voice is annoying."
- **No relying on hints.** The world must show where to go (section 4a).
- **Secrets:** no reward for each secret. Marc: "I don't think we should give it award or reward for each secret."
- **The KIS station's ship-part announcement** shows on the main screen, in front of the child.
- **Chronosia:** a fresh frame for each new outdoor screen (option b).
- **The class plays the latest version, as a beta.** He pushes and gives feedback from class.

## 6. Waiting on Marc (ask in one short list, each with your pick, when he has time; never during class)

1. **117.1's Chief line** ("one food group at a time...") from the second failed trip: keep it or drop it. My pick: keep it.
2. **Which part each later world upgrades.** The mapping is still a proposal (search `INFO_FROM_MARC.md` for "fixed part"); list it for him with a pick, tied to each world's story. Also: whether the 20 small worlds count as worlds.
3. **J3, the drifting days** (Stardust). This is still open.
4. **The food group names** and a **C10 food-pack sheet** from Gemini (now the packs are drawn as text).
5. **An epic card for Stardust,** and **a 3.OA.5 card.**
6. **The KIS station painted** like Tally Station: yes, or later.
7. **Gemini pictures still owed:** CW2-R and C9 at full size. R08-lit failed twice; Marc started a fresh Gemini chat. The prompt books are in `proposals/GMQ_Gemini_Batches_*` and `proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md`. His Drive folder is "Galaxy Math Quest / Gemini images". Open it read only with the Google Drive tool. Save each picture one at a time, at full size, as .webp.
8. **The older lists** (part 2 of `proposals/GMQ_Waiting_On_Marc_2026-11-29.md`, items 11 to 28, and `MORNING_2026-11-27.md`). Most are still unanswered. Search `INFO_FROM_MARC.md` before asking about any of them.

## 7. The threads (message them with `send_message` and the session id; read replies with `ReadNotifications`)

| Thread | Session id | Doing now | Waiting for |
|---|---|---|---|
| **Stardust builder** | `session_0175gYCWnyxqqYBiFJF6o86W` | 121 to 123.2 done and on the preview (taking everything; examples done together; everything seen or named is really there). Waiting for the next piece. Earlier plan for 123: everything seen or named is really there (look at, under, behind, in, on; no auto-reveal; `checks/tally_look_test.js`), from Marc's words of 2 December, briefed by the main thread. Branch `claude/stardust-build-2026-11-30`. Brief: `HANDOFF_Stardust_Build_2026-11-30.md`. | Its own work. It sends you the head. |
| **Painted rooms** | `session_0175gYCTfdc2Z8A8SnJuuurC` | Owns `docs/rooms/*`, the walk maps, the cut-outs and the prompt books. Done 1 December: the furniture audit (2ec2a93, 44df650, 5a5e9b0) and the stick-free C4. Now (2 December): `docs/rooms/tally_visible_things.json`, every visible thing in the 16 Tally rooms, with boxes, plus the nouns the room words name that the pictures lack. It sends the head to the main thread and the builder. Still: the book panel layout, if the builder asks. Branch `claude/painted-rooms-2026-11-30`. | Marc's Gemini pictures |
| **Server, class battles** | `session_0175gYCV8LzNsZuQ5cx3niFm` | Done: server 0.4.1, the zip with game 114, the class battles guide. | You: "rebuild the zip with 118" |
| **Friendly battles** | `session_0175gYCUL88S4r9pGeFDVUyH` | Done: friendly battles with own ship, upgrades and cards (in 114 and later). Brief: `HANDOFF_Friendly_Battles_2026-12-01.md`. | — |
| **Battles builder** | `session_0175gYCUSYqQtQ93uFW2C4Qu` | Done: game 112 (the practice deck from the start, the live battle room, ship names, earning battles). | — |
| **Stardust story** | `session_0175gYCU7EyaZyKSW793cgMS` | Writes only. It knows the story, the jobs and the secrets. | Marc's open Stardust questions |
| **Battle** (piece, cards.json) | `session_0175gYCT7x7QR3vk1iJ6wccg` | Owns `docs/battle/*`. | Marc's card answers |
| **Standards and tracker** | `session_0175gYCTrzUYZKtPjotMiHhF` | Keeps `proposals/GMQ_Tracker_v1_2026-11-29.md` current. **Tell it that 117.1 is live, and 118 when it is.** | You |
| **Lengthar story** (new, 1 December) | `session_0175gYCTJBGHNNFfBPFHW4YJ` | Rewrites Lengthar so the maths sits inside the story (Marc: "keep Lengthar... the math is embedded within the story"), plus a new opening for Xylophora. Writes only. Brief: `HANDOFF_Lengthar_Story_2026-12-01.md`. Branch `claude/lengthar-story-2026-12-01`. | Its own work; it sends you the note |
| **Music** | `session_0175gYCWGdLDVHNDyPwb88Yh` | Its piece is done. Wiring it is still to do (see `HANDOFF_Main_Thread_2026-11-29.md` §4b-3). | A quiet moment between versions |

Marc said the older threads use too many tokens. **Start a new thread with its own `HANDOFF_*.md`** rather than reviving a long one. Then add it to this table, or to your own handoff. Older threads (story, cards, game builder, the first main threads) are done. `list_sessions` shows them all.

## 8. How the work flows (the lessons, most recent first)

- **Marc plays in class and sends photos.** For each one:
  - search the notes;
  - find the real cause in the code, not only the symptom;
  - fix it (a hotfix if the class is stuck, or into the next version);
  - write it at the end of `INFO_FROM_MARC.md`.
- **Find the faults yourself.** The class found several that a child-play test should have found:
  - the menu froze after a button;
  - speech started by itself;
  - children did not know where to go;
  - J9 was whack-a-mole.

  Before a push, **play the new part as a lost child and as a wrong-answer child.** Repeat a failure three times and see whether the game teaches anything new each time.
- **A merge that stops on a conflict stops your script.** After every merge, check `git status` before you say anything is done. Conflicts in `INFO_FROM_MARC.md` and `checks/RUN_ALL.md`: keep both sides, theirs first.
- **Saving pictures:** check each file name against the picture before you save. Twice, a picture was saved under another code's name. Keep `*_first.webp` copies when replacing.
- **The preview is one folder down.** Pictures there load from `../rooms/img/` (`TALLY_IMG` in the game). Any new picture path must work on `/`, `/next/` and `/prototypes/`.
- **Marc's PowerShell:**
  - one command at a time;
  - single quotes around the remote command, and no double quotes inside;
  - `curl.exe` on his own computer;
  - never touch or print `config.php`;
  - never open student files.
- **No real child's name in any test** (use Nova, Orbit, Lyra, Vega). No server address, class code or real task code in the repository.
- **Long tests** (`tally_test.js`, `tally_jobs_test.js`, `class_update_test.js`) take minutes. Run them in the background and wait for them with an until-loop, not sleeps.

## 9. Open faults and watch items

- **Not tested on an iPad's engine (WebKit).** Every test here runs in Chromium. The class uses iPads. Ask Marc to report anything that looks different on them.
- **J9's numbers are [Proposal]:** the health list rates (1 or 2 cartons), five people, three months a crate, and the crate holding the needs plus 10.
- **The phone layout of J9's trip** cuts off the tally table below the lines. The iPad sizes are fine.
- **The station's ship-part screen, the music wiring and the menu bar** are planned and not built.
- **Check in 118:** the Chief has no stick until it is given, and no cadet's feet stand in furniture (section 4a).
