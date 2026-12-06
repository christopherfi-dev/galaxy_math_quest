# HANDOFF: the shared traces builder (6 December 2026)

**From:** the main thread (session `session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`).
**Your branch:** `claude/shared-traces-2026-12-06`, started from `claude/charming-darwin-bm6rjs`.
**Report to:** the main thread, with `send_message` (session id above), with your commit ids. Marc never talks to you directly; questions for him go through the main thread.

## 0. Read first, in this order

1. `CLAUDE.md` (the standing rules). Every rule applies to you, above all: "the picture shows the task", the checklists "before you build" and "before you say it is done", privacy and safety.
2. This file.
3. `proposals/GMQ_Interaction_And_Shared_World_v1_2026-12-01.md`, sections 5 and 6 (the plan Marc chose from).
4. The end of `INFO_FROM_MARC.md` (6 December): Marc's newest words.
5. `HANDOFF_2026-11-20.md` sections 1, 2 and 2b: how a version is made, and who owns which files.
6. Only when you need them: the Stardust build notes (`proposals/GMQ_Stardust_Build_122_v1_2026-12-02.md` to `..._124_...`), which describe the Bag, "put" and "drop" (each child's own traces, version 121), and the server in `engines/gmq-world/server/` (version 0.4.3; `api/gmq-world-live.php` is the live battle room, a working example of the game asking the server every second).

## 1. What Marc asked for

**[Source: Marc, 1 December]:** a shared world. Classmates on the same world at the same time, each on their own tasks, leaving traces ("Cadet Michael left this leaf here"), never touching quests or secrets, "persistence across the server".

**[Source: Marc, 6 December]:** "I say skip this one [seeing classmates in the same place, with their names, and a wave]. And do step 2." And yes to: notes chosen from a list of phrases at first (no typing, no free chat).

**So your job is step 2, shared traces, and nothing else:**
- What a cadet leaves in a place shows to classmates who come to that place later. For example: "Cadet Nova left a Xylotree leaf here." Or a note from the phrase list: "Cadet Orbit left a note: Look under the bench!"
- **Not** in this job (Marc skipped it): seeing classmates who are in the same place now, names moving about, waves, ships on the space map, any chat.

## 2. What is already decided

- **[Source: Marc]** Notes come from a list of phrases. No typed text, no free chat.
- **[Source: Marc]** Traces never touch the quests or the secrets. A trace can never give away an answer, a code, a hiding place that is part of a quest, or the end of a story.
- **[Source: the 1 December plan, which Marc accepted]** Marc can clear any trace from the Commander's Desk (`engines/gmq-world/server/teacher.html`), and switch traces off for a class. A place keeps only the newest few traces; the oldest fade away.
- **[Source: Marc, 6 December]** It does not hold up the server update for 124.16. It goes into a later update, with its own server version (0.4.4 [Proposal]) and its own steps for Marc.
- Traces are per class. A cadet sees only their own class's traces.
- The class link talks to Marc's server since 124.7 (the `gmq-api` meta line in `docs/index.html`). The preview (`docs/next/`) has no server: there, traces must quietly be off, with no error and no empty boxes.

## 3. Your first deliverable: a one-page plan (before you build)

Write `proposals/GMQ_Shared_Traces_Plan_v1_2026-12-06.md`, plain English, short sentences. Send it to the main thread and wait for its answer before you build. It must hold:

- **What a child does, step by step**, as a Grade 3 child on an iPad would: how they leave a trace (a word chip, a typed "leave note", "drop"?), how they choose a phrase, what a classmate sees on arriving, in the picture and on the desk. The picture shows the place; the desk holds only words, boxes and buttons.
- **The story reason.** Why would a cadet leave a note? (For example, the station's crew asks cadets to leave word for the next crew.) Is the child told it, in the story, before they need it?
- **The phrase list** [Proposal]: about 12 short, kind phrases at a Grade 3 reading level that help or cheer a classmate without giving anything away. Check each one against "never touches quests or secrets".
- **Things left in a place:** today a dropped thing stays in the child's own game. What does a classmate see, and can they take it? This is likely Marc's decision. Lay out the options with what each one costs (for example: they see it but it stays the owner's; or they can take it as a gift; quest things can never be left). Mark your pick [Proposal].
- **Where traces can be left**, and where not (quest spots, secrets, the battle room?).
- **How many traces a place keeps**, and for how long.
- **The Desk:** what Marc sees and can do (see every trace with its cadet and place; clear one; clear all; switch traces off for the class).
- **The server:** the endpoint(s), what is stored, and why a page can never post free text (the server accepts only a phrase number and a thing id it knows, and takes the cadet's name from its own records, never from the page). Limits per cadet per minute.
- **At most three decisions for Marc**, each with options and costs, marked [Proposal]. Everything else you decide and mark [Proposal].

## 4. When the plan is agreed: build

- **Game:** `prototypes/kis_station_sketch.html` (the one game file). Use the version label the main thread gives you (working label: 124.18; the turn cards are 124.17 on another branch, and the main thread relabels at merge if the order changes). Do not touch `docs/index.html` (the class link) or `docs/next/` (the preview); the main thread publishes.
- **Server:** `engines/gmq-world/server/` (0.4.4 [Proposal]). Follow the style of `api/gmq-world-live.php`. Rebuild the zip with `sh engines/gmq-world/build_test_folder.sh prototypes/kis_station_sketch.html` (always from the game file). The zip must never hold `config.php` or Marc's server address.
- **Checks:** a new test with two or three pretend iPads (like `checks/live_room_test.js` and `checks/server_wiring_test.js`, which start a local PHP server): cadet A leaves a thing and a note; cadet B, in the same class, sees them on arrival; cadet C in another class does not; the Desk clears one and switches traces off; the preview with no server shows nothing and no error; leaving, closing the game and opening it again; a page trying to post free text or another cadet's name is refused. Add it to `checks/RUN_ALL.md`. Run the checks that touch what you changed, and say which ran and which did not.
- **Pictures:** look at every new screen yourself at 1180×745, 820×1180 and 390×844. Check every word against the picture.
- **Notes:** one line in `HANDOFF_2026-11-20.md` section 1; an entry at the end of `INFO_FROM_MARC.md`; and the steps for Marc's server update only if the main thread asks (it usually writes them).

## 5. Privacy and safety (absolute; from `CLAUDE.md` and the main thread)

- Never open, copy or quote student data. Never open `config.php` or anything named "API information".
- Test cadets are named Nova, Orbit, Lyra and Vega. Never a real child's name.
- Never write Marc's server address in any file. Only `docs/index.html` line 3 holds it; do not copy it.
- Never write the class code or the real-life task codes.
- Never edit Marc's Google Drive or his live server. Work only in this repository.
- No free text from a child ever reaches another child.

## 6. What to watch for (where this could go wrong)

- A phrase or a left thing that gives a classmate an answer or a secret.
- A trace shown before the child can look around, or a locked screen of reading.
- The desk filling with notes so the place's own words get lost.
- Two iPads writing at once (the server must not lose or double a trace).
- An old save, or a game opened with no server, breaking.
