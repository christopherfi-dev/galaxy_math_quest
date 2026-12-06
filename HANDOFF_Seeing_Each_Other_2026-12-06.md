# HANDOFF: the seeing-each-other builder (6 December 2026)

**From:** the main thread (session `session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`).
**You:** session `session_0175gYCUUFmv6pUqJdsVT7WW`. **Your branch:** `claude/shared-traces-2026-12-06` (the name is from the first, cancelled job; keep it).
**Report to:** the main thread, with `send_message` (session id above), with your commit ids. Marc never talks to you directly; questions for him go through the main thread.

**This file replaced `HANDOFF_Shared_Traces_2026-12-06.md` the same day.** The main thread misread Marc. He does **not** want notes or traces left for classmates. He **does** want classmates to see each other, and to battle in space.

## 0. Read first, in this order

1. `CLAUDE.md` (the standing rules). Every rule applies to you, above all: "the picture shows the task", the checklists "before you build" and "before you say it is done", privacy and safety.
2. This file.
3. The end of `INFO_FROM_MARC.md` (5 and 6 December): Marc's newest words, and how the main thread misread them.
4. `proposals/GMQ_Interaction_And_Shared_World_v1_2026-12-01.md` §5 (the first plan: what is possible on his server, and its limits). Its step 2 (notes) is **cancelled**. Its step 3 (seeing each other) is now the job, and bigger than it said.
5. `HANDOFF_2026-11-20.md` sections 1, 2 and 2b: how a version is made, and who owns which files.
6. The code you will build on, only as you need it:
   - Space: `drawSpace` and `flyTo` in `prototypes/kis_station_sketch.html` (the space map, flying between planets and galaxies).
   - Each child's own ship: `shipPicker`, `shipPickDraw`, `shipTake` (the ship a child chose), and `PVER` and `batShip` (its fitted parts).
   - The live battle room: `liveRoom`, `liveOpen`, `livePoll` in the game, and `engines/gmq-world/server/api/gmq-world-live.php` on the server (actions `room`, `invite`, `invite_answer`, `invite_cancel`, `live`, `live_move`, `live_leave`, `live_end`; version 0.4.3). Today the battle room shows the classmates who are in the Launch Bay as tiles, and a tap invites one. It polls the server about every second.
   - The Commander's Desk: `engines/gmq-world/server/teacher.html`.

## 1. What Marc asked for

- **[Source: Marc, 5 December]:** "When or how would the students be able to see each other walking around, like in the space station or different places?" And: "I think maybe that [battling with their finished ships] should be happening outside in the universe with the galaxies."
- **[Source: Marc, 6 December]:** "When I update the server, will the Student be able to see each other on there and see their ships in the universe and things like that?"
- **[Source: Marc, 6 December]:** a list of names and a wave is "a nice add on but not actually seeing each other on a server".
- **[Source: Marc, 6 December]:** "Yes to having them see each other. And being able to battle that way in space. And no to the leaving notes."

**So the job:**
- **In space:** a child sees their classmates' own ships in the universe, where those classmates are now, moving as they fly.
- **In places** (the station, planets, worlds): a child sees the classmates who are in the same place now, as themselves, in the picture.
- **Battles in space:** a child who meets a classmate's ship in space can ask for a battle there. The battle is today's live battle (the same engine, the same rules: practice, friendly, or the mixed friendly). Only how it starts is new.
- **Not in this job:** notes, traces, left things (Marc said no), any chat or typed message.

## 2. Already decided

- **[Source: Marc, 1 December, accepted plan]** No free chat. Nothing a child types ever reaches another child.
- **[Source: Marc, 6 December, "yes to the others"]** Marc switches seeing each other on and off for a class at the Desk.
- **[Source: Marc]** The battle rules are his and out of scope. Don't change what happens inside a battle.
- **[Source: Marc, 6 December]** It does not hold up the server update for 124.16. It goes into a later update, with its own server version (0.4.4 [Proposal]) and steps for Marc.
- A child sees only their own class. The class link talks to Marc's server since 124.7. The preview (`docs/next/`) has no server: there it must quietly be off, with no error and no empty boxes.

## 3. Your first deliverable: a one-page plan (before you build)

Write `proposals/GMQ_Seeing_Each_Other_Plan_v1_2026-12-06.md`, plain English, short sentences. Commit and push it, send it to the main thread, and wait for the answer before you build. It must hold:

- **What a child sees and does, step by step**, as a Grade 3 child on an iPad. In space: what a classmate's ship looks like (their own chosen ship, its name, the cadet's name?), how it moves, how near they must be to tap it. In a place: how a classmate appears in the picture, and where. The picture shows the world; the desk holds only words, boxes and buttons.
- **A battle in space:** how it is asked for (tap a classmate's ship → "Battle Cadet Nova?"), how the classmate answers, what happens to what each child was doing (a child in the middle of a quest task, or reading), how they return to the same spot after the battle, and how this sits beside the Launch Bay battle room [Proposal: keep both].
- **Keeping children on their tasks:** a child working on a task is not pulled away. For example: invites wait until the task is done, or a child can set "busy". Marc's Desk switch.
- **What a child must never see:** another child's answers, numbers or progress on a quest; anything that gives away a secret.
- **The server:** what each iPad sends (where it is: a place id, or a spot in space) and how often; what it gets back; how long until a classmate who closed the game disappears; why a page cannot claim to be another cadet or put words on the screen (the server takes names from its own records). The load: 16 iPads asking about every second or two.
- **What it costs to build**, roughly, and in what order. [Proposal] Space and the battle in space first (that is what Marc named most), places second.
- **At most three decisions for Marc**, each with options and costs, marked [Proposal]. Everything else you decide and mark [Proposal].
- **What could go wrong**, and what to check that could prove the plan wrong.

## 4. When the plan is agreed: build

- **Game:** `prototypes/kis_station_sketch.html` (the one game file). The main thread gives you the version label at that point (124.16 is the Pulsar Phaser fix; 124.17 is the turn cards, on the battles-end branch). Don't touch `docs/index.html` (the class link) or `docs/next/` (the preview); the main thread publishes.
- **The battle engine** (`prototypes/card_battle.html` and its copies) belongs to the battles-end builder (`session_0175gYCTN8e5dUbQQ9yVfYKg`). You start a battle through the existing live-battle calls. If you need a change inside the engine, ask the main thread first.
- **Server:** `engines/gmq-world/server/` (0.4.4 [Proposal]). Follow the style of `api/gmq-world-live.php`. Rebuild the zip with `sh engines/gmq-world/build_test_folder.sh prototypes/kis_station_sketch.html` (always from the game file). The zip must never hold `config.php` or Marc's server address.
- **Checks:** a new test with three pretend iPads (like `checks/live_room_test.js`, which starts a local PHP server). Two cadets in one class see each other in space and in the same place; a third in another class sees neither. A battle is asked for in space, answered, played to the end, and both return to where they were. A child on a task is not pulled away. A closed game disappears. The Desk switch works. The preview with no server shows nothing and gives no error. A page trying to claim another cadet's name is refused. Old saves still open. Add it to `checks/RUN_ALL.md`. Run the checks that touch what you changed, and say which ran and which did not.
- **Pictures:** look at every new screen yourself at 1180×745, 820×1180 and 390×844. Check every word against the picture.
- **Notes:** one line in `HANDOFF_2026-11-20.md` section 1, and an entry at the end of `INFO_FROM_MARC.md`. The main thread writes Marc's server steps.

## 5. Privacy and safety (absolute; from `CLAUDE.md` and the main thread)

- Never open, copy or quote student data. Never open `config.php` or anything named "API information".
- Test cadets are named Nova, Orbit, Lyra and Vega. Never a real child's name.
- Never write Marc's server address in any file. Only `docs/index.html` line 3 holds it; don't copy it.
- Never write the class code or the real-life task codes.
- Never edit Marc's Google Drive or his live server. Work only in this repository.
- No free text from a child ever reaches another child.
