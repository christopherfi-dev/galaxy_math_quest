# Brief: the standards and tracker thread

**Date:** 29 November 2026. **From:** the main thread (conductor). **For:** a thread that reads, matches and writes. It builds nothing in the game.
Everything is **[Proposal]** unless it says [Source].

---

## 0. The line that starts you

> You are the standards and tracker thread for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Standards_2026-11-29.md, and do it. You may push your own files to claude/trusting-edison-vl78nc, merging first.

## 1. Why [Source: Marc, 29 November]

> "We need another thread. Its only job is to go through the scope and sequence that I have somewhere… Or needs to find the AERO grade 3 standards. Start matching what we've done so far to the different standards. When you need to organize, you know like they do need to be a group together. Figure what we're doing the prerequisites what comes next because we did kind of plan this out before. I need an actual tracker of all the different quests and challenges and things I got that we're doing."

Also [Source]: "Use AERO" (19 November); "My goal is to extend the students and to push them to go into grade 4 and grade 5 if necessary" (19 November); "Anything in AERO we should probably be doing" (23 November).

## 2. What already exists (read these first)

- **The AERO map, `proposals/GMQ_AERO_Grade3_Map_v1_2026-11-19.md`.** All 25 Grade 3 standards (OA 9, NBT 3, NF 3, MD 8, G 2), taken from Marc's AERO PDF, matched to the game **as it was on 19 November (version 37)**. It is out of date: since then came Chronosia, Xylophora, Lengthar, the 20 small worlds, Algora (the big world), Galactic Trade, the asteroid belt (14 levels), the card battle, and the Stardust plan (15 jobs).
- **The AERO PDF itself is not in the repository** (kept out on purpose; `HANDOFF_2026-11-20.md` section 3). AERO uses the Common Core codes [Source: the map, section 1]. If you need a standard's exact words and the map does not have them, ask the main thread; it can ask Marc for the PDF.
- **Marc's 2023 strand plan, `reference/marc-2023-strands/`** (copied today): "tasks / strand order" and "Pre-Requisite - Order of Strands". This is what he means by "we did kind of plan this out before". Both read as AI-written drafts: check them against AERO.
- **His scope and sequence.** The main thread searched his Drive by name on 29 November: no Grade 3 maths scope and sequence. Found only a Grade 2 one (2020) and a "measurement scope and se…" document (September 2023). Ask the main thread to fetch one if you need it. **Do not ask Marc directly; send questions to the main thread.**
- **Older notes:** `proposals/GMQ_Last_Four_Standards_Options_v1_2026-11-19.md`, `proposals/GMQ_Roadmap_v1_2026-11-17.md`, `proposals/GMQ_Master_Plan_v1_2026-11-23.md`, `design/GMQ_World_Map_v1_2026-11-16.md` (section 4: the strand order against the site), `SOURCES_Index.md`.
- **What is in the game:** `HANDOFF_2026-11-20.md` section 1 (every version; the class has version 108), and the game file itself, `prototypes/kis_station_sketch.html` (search, do not read it all: `TASKS`, `BELT_LV`, each planet's quest code). Pages beside it: `docs/bigworld/` (Algora), `docs/trade/`, `docs/battle/`, `docs/rooms/`.
- **What is planned:** `proposals/GMQ_Stardust_Story_Scope_v1_2026-11-28.md` (15 jobs), the Chronosia story notes, `proposals/GMQ_Decisions_All_2026-11-28.md`.
- **Number rules already checked:** `checks/RUN_ALL.md`.

## 3. What to make

1. **The tracker: `proposals/GMQ_Tracker_v1_2026-11-29.md`, plus the same table as `proposals/GMQ_Tracker_v1_2026-11-29.csv`** (Marc can open it in Google Sheets, sort and filter). One row for every quest, task, challenge, mini-game and practice the children can meet: the 15 station tasks, every planet's tasks, the 20 small worlds, Algora's machines and quests, the belt levels, trade, the battle, the secrets that hold maths. Columns:
   - place; name; what the child does (one line); the maths;
   - AERO code(s), and Grade 2 or Grade 4/5 codes where it is below or above Grade 3;
   - status: **live** (on the class link, with the version), **built** (on a test page), **designed** (a note exists), **idea**;
   - numbers different for each child (yes or no); checked by a test (which);
   - what it needs first (prerequisite); what it earns (card, credit, part).
2. **The standards map, version 2: `proposals/GMQ_AERO_Map_v2_2026-11-29.md`.** For each of the 25 Grade 3 standards: where the game teaches it now, how much (once, a few times, repeated practice), how deep (DOK, from the map), and the gaps. Then the Grade 2 skills it leans on, and the Grade 4 and 5 standards it reaches. Recount every number in the old map; do not copy its counts.
3. **Groups and order: in the same note.** Which standards belong together (for example: × and ÷ meaning with arrays and area; fractions with number lines and measuring to the half inch or half centimetre; time with Chronosia). For each group: what comes before it, what comes after it, and where in the game it sits. Compare with Marc's 2023 strand plan and with the order a child meets places in the game today. Say where they disagree.
4. **What is missing, and where it could go.** Short, each marked **Proposal**: the standard, the place in the game that fits its story, and what it would cost. Decisions for Marc in a short list at the end, each with your pick.

## 4. Rules

- **Recompute; check every claim.** Many GMQ notes were drafted with AI; the strand plan too. Open the game or the test page to confirm a task is there and what it asks. Say what you could not check.
- **Mark every line:** [Source], [Proposal] or [Conflict].
- **Never open student data** (CLAUDE.md, "Privacy and safety"). In Marc's Drive, folders such as report cards, rubrics, assessments or anything with a child's name are off limits. You read only what is in the repository; ask the main thread for anything else.
- **Write for Marc:** plain English, short sentences, tables where they help. The tracker is for a teacher planning lessons, not for programmers.
- **Your files:** `proposals/GMQ_Tracker_*`, `proposals/GMQ_AERO_Map_v2_*` and later versions, `checks/standards_*` (if you write a check, for example one that every tracker row names a real task in the game), and lines added at the end of `INFO_FROM_MARC.md`. **Never edit the game file, `docs/`, the handoffs or the plan.**
- **Before every push:** `git fetch origin claude/trusting-edison-vl78nc && git merge --no-edit FETCH_HEAD`. In shared files, keep both sides, theirs first.
- **Questions and finished work:** `send_message` to the main thread (`@parent`), with the commit. It puts the decisions in front of Marc.

## 5. Order of work

1. The tracker first (Marc asked for it by name). Send it to the main thread when the station, Voltara and one more place are done, so Marc sees the shape early.
2. Then the rest of the tracker, then the standards map, then the groups and order, then the gaps.
