# CLAUDE.md — Galaxy Math Quest world (standing rules)

**KIS · Start here on `codex/tally-build-07`.** [Current Conductor handoff](checks/kis01/CONDUCTOR.md) · [Reading order](checks/kis01/NEW_THREAD.md#read-first). The private game is in `checks/kis01/revision/`. The older main-thread and published builds below are historical references for this assignment.

**Start with [the student game and what must carry over](README.md#keep-what-students-already-use).** Follow [AGENTS.md](AGENTS.md) and the current assignment. Compare the same action in the class client and the trial before recommending changes. The older thread references below describe their own revisions.

For any new painted world or change to shared controls, read [Tally’s shared mechanics](WORLD_MECHANICS.md) before coding. Verify mechanics with the two-room example before starting world or character production. Start from [the room data](mechanics/example.json) and reuse the shared station engine and dock. Run the mechanics tests and check the same actions visually against Tally. Keep existing stakes, saves and story decisions intact. Record missing evidence, including any iPad or pupil checks still needed.

These rules apply to every Claude Code session in this folder.

**Earlier thread directions** [Marc, 28 November: "It doesn't help if we are pushing these documents and then these new threads don't know how to see them or find them"]:
- **The main thread:** start with `HANDOFF_Main_Thread_2026-12-10.md` (it replaces the one of 3 December and the earlier ones). Its section 3 is the work in flight; its section 4 lists the questions waiting on Marc.
- **Any other thread:** start with your own `HANDOFF_*.md` (the start line Marc gave you names it).
- **Everyone:** `HANDOFF_2026-11-20.md`, section 1, lists every version of the game and what it changed. The end of `INFO_FROM_MARC.md` holds Marc's newest words and decisions.

**Before you answer about a fault, or ask Marc anything, search the notes for it.** It may already be fixed or decided. Search `INFO_FROM_MARC.md` and `HANDOFF_2026-11-20.md` for its words (for example `grep -n -i "voltara" INFO_FROM_MARC.md | tail`). Say what you found, with the version or the date.

**When you change or decide something, write it where the next thread will look:** one line in `HANDOFF_2026-11-20.md` section 1 for a new version, and an entry at the end of `INFO_FROM_MARC.md` for Marc's words and decisions.

Open other files only when the task needs them. (`TASK_Quest_Review.md` was the first job, the review of the old tasks. It is done.)

## Who and what

- **Marc** teaches Grade 3 at KIS International School in Bangkok. His students use their own iPads.
- **Galaxy Math Quest (GMQ)** is the space math adventure he built and ran in 2023–24.
  - Students repair their ship on the KIS Station (15 tasks, three for each of five ship parts).
  - Then they take quests on planets in five galaxies.
  - Finished tasks earn collectible cards.
- **Earlier project description.** For the current class game use [docs/index.html](docs/index.html). The earlier brief was to rebuild GMQ as a persistent, typed text world (a MUD). An AI runs the world inside a constraint file, and a small PHP server keeps the facts. The first design is in `design/`. **The game is built as one file** (`prototypes/kis_station_sketch.html`), and Marc's class of 14 plays it on GitHub Pages: the station, Planet Voltara, Galactic Trade, 20 small worlds, Planet Chronosia, Planet Xylophora and Operation Stardust. A first server exists in `engines/gmq-world/server/`. It has never run on Marc's site, and the AI has never answered a child.

## How Marc works

- **The constraint architecture is the foundation.**
  - The AI keeps its full intelligence inside a defined reality.
  - Code holds memory and hard facts: numbers, answer checks and rewards.
  - Never redesign code-first, and never shrink the AI's role to scripted output.
- **The picture shows the task.** While a child works on something (a map, a mat, a wall, a number line, a clock, a chart), it fills the picture area. The side panel holds only words, boxes and buttons. [Marc, 2026-11-21: "Every mini-game quest must be that way. Whatever you're doing takes up the full screen."]
- **Learning and the child's experience come before speed of building.** Marc: "If you're trying to do things that are the fastest... you're not even concerned about the pedagogy or the user experience?" When a quicker build and a better one differ, build the better one, or say plainly which you chose and why.
- **Don't make his decisions.** Lay out options with what each one costs, and mark them **Proposal**. The open decisions are listed in `design/GMQ_World_Handoff_2026-11-16_v8.md` §3, `design/GMQ_World_Map_v1_2026-11-16.md` §7 and `design/GMQ_Place_Template_v1_2026-11-16.md` §7.
- **Reason from his goals.** Don't copy features from other games or apps because they're common. Every borrowed feature needs a reason that applies to Grade 3 students on iPads.
- **The battle rules are his,** and they are out of scope here. Don't redesign them.
- **Bring independent insight.** Say what to check that could prove a claim wrong, not only what supports it.
- **Deliverables:** .md files in plain English, with short sentences, plus a zip of what you deliver. When a list helps, use one.

## Before you build, and before you say it is done

[Marc, 2026-11-21: "Focusing on speed over quality and depth breaks everything, cuz I need to find these issues later and then we spend more time fixing."]
Every item below was missed at least once. Find the faults yourself; Marc should not have to.

**Before you build**
- What is the story reason for this task, and is the child told it before the maths starts?
- Is the maths inside the story, never the story itself? The child does it because they want to finish the quest, not because they are told "now you are measuring". No opening or task tells the child what maths the place is about ("this planet measures"). (Lengthar was renamed Brindaro on 1 December: Marc wanted a fresh alien name, starting with a letter no other planet uses.) No locked screens of reading before the child can look around. [Marc, 2026-12-01: "the math is embedded within the story and it's there for a reason... the Student should be doing these things because they want to complete the quests... the math is natural... a natural thing that they just do."]
- Can the child take, use and leave the things they see? [Marc, 2026-12-01: "you want to take everything."]
- Is everything the child can see, or read about, really there? Every thing drawn in the picture, and every thing a description names (a pillow, the pills on the bedside table, the plates), answers "look at", "look under", "look behind" and "look in" in the story. Looking at a thing never does the looking under for the child: that is their own choice, and their own find. [Marc, 2026-12-02: "Anything that mentions in a description... it must be something that we can look at... I can see them... the world that I'm looking at... not actually there."]
- What does the child look at? It fills the picture. The desk holds only words, boxes and buttons.
- What does the child make or decide? Does it take time, as Marc's offline tasks did?
- Is the goal plain from the story, and is the first try the child's own? **Help comes after a miss**, not before: after a miss, say what the child's answer did; after a second miss, or when the child asks ("Show me"), an example about a different quantity, on smaller numbers, **done together** (the game shows the first step, does the next one with the child, and the child finishes it); then back to the job, with fresh numbers where the job allows. A new tool or picture gets a short show-how in the story, without the answer. Never a finished picture only to look at. [Marc, 2026-12-08: "help after a miss" (choice A). Marc, 2026-12-02: "the worked example should be one that we are trying to do together... we did the first one or the second one and then we need to complete it."]
- Is anything copied from one of Marc's samples, instead of inspired by it?
- Is any part of this Marc's decision? Then lay out options before building.

**Before you say it is done**
- Look at it yourself, as pictures, at iPad sideways (1180×745), iPad upright (820×1180) and a phone. Check every word against the picture.
- Play it as a child would: wrong answers, leaving and coming back, closing the game and opening it again.
- Does anything give the answer away? A label, a running total, a dashboard that does the adding, a card face that shows too early.
- Can any question be read two ways? (For example: "between 18 and 24", or an angle of 92°.)
- Check every number rule on thousands of seeds.
- Update the tests. Say which ran, which did not, and any shortcut you took.

## Facts and checking

- **Recompute every number.** Many GMQ docs were drafted with AI (mostly ChatGPT), and their answer keys contain errors. Known errors are in handoff §8 and world map §6.
- **Test every per-student number rule** in code on thousands of random seeds before calling it solvable. `reference/voltara_number_rule_check.py` is an example.
- **Mark where each claim comes from:**
  - **[Source]:** found in Marc's material
  - **[Proposal]:** your suggestion
  - **[Conflict]:** his sources disagree
- **Different versions of the same task:** list them all. Don't pick one silently.
- **Say what you couldn't read:** images you couldn't interpret, broken files, pages you couldn't reach.

## Privacy and safety (absolute)

- **Never open, copy or quote student data.** If `drive/` contains any of these, don't open them; list them in your report so Marc can remove them:
  - "Users Info"
  - "Galaxy Math Quest - Users"
  - anything in "Math Assessment Test"
  - any file with student names, passwords or results
- **Never copy API keys or passwords** into any output. "API information" may contain keys. Don't open it.
- **Never edit Marc's Google Drive or his live server.** Work only in this folder.
- **Every place, name and character must be original or Marc's own.** GMQ is his work.

## Key files

| File | What it is |
|---|---|
| `HANDOFF_2026-11-20.md` | Section 1: every version and what it changed. Section 2: how a change is made. Section 2b: who owns which files |
| `proposals/GMQ_Master_Plan_v1_2026-11-23.md` | **Read second.** The whole plan: what is built, who is doing what, the order of work, every decision waiting on Marc |
| `HANDOFF_2026-11-17.md` | The long record of every version, with function names. Search it; do not read it all. |
| `proposals/GMQ_Roadmap_v1_2026-11-17.md` | The whole game outlined: twelve parts, what is built, what is next |
| `docs/index.html` | Class client. Verify its revision before comparing a feature. |
| `prototypes/kis_station_sketch.html` | Historical sketch reference. |
| `checks/RUN_ALL.md` | Every test and number check, and how to run them |
| `design/GMQ_World_Handoff_2026-11-16_v8.md` | Master design record: decisions, open questions, known errors |
| `design/GMQ_World_Map_v1_2026-11-16.md` | Every place, how places connect, what unlocks what |
| `design/GMQ_Place_Template_v1_2026-11-16.md` | The fixed format every place is written in, with a worked Voltara example |
| `design/MUD_World_Handoff_2026-11-15.md` | The general persistent-world design GMQ builds on |
| Marc's Novus engine (v3.4) | The starting point for the world's laws (reading levels, MUD exploration, dead ends). **Not in the repo:** Marc keeps it, with his other constraint architectures (removed from the public repo on 13 December). Ask him for it if a task needs it. |
| `SOURCES_Index.md` | Where every GMQ source file is, and what is missing |
| `INFO_FROM_MARC.md` | Every message from Marc, with what was done; **newest at the end**. Search it before asking him anything. |
| `HANDOFF_Main_Thread_2026-12-10.md` | **The main thread starts here.** Where things stand, the version pipeline, every question waiting on Marc, the threads with their session ids |
| `MORNING_2026-11-27.md` | The decisions waiting on Marc as of 27 November (later ones: the end of `INFO_FROM_MARC.md`) |
| `drive/` | Marc's Google Drive download of the GMQ folder |
