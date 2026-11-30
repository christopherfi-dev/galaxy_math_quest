# Handoff: the Stardust builder, from 30 November 2026

**For:** a new builder thread. **From:** the main thread (session `session_0175gYCUrZTcMigDxvEriusR`). Report to it with `send_message` (the claude-code-remote tool) after each part.

## 0. The job

Build **Operation Stardust** into the game, on the painted station (Tally Station), with its 15 jobs, the Handbook, 25 secrets, the cards, the Chief's card game, and the launch.
- Marc said yes to **every Stardust pick** on 30 November.
- He also decided that **every finished world gives one lasting ship upgrade**. Stardust's is the Engine.
- Today's six-room Stardust ship in the game is **replaced**.
- Build in **three parts**. Each part is a version. The main thread reviews it, and Marc sees it, before the next part starts.

## 1. Read first (search the big files; do not read them whole)

1. `CLAUDE.md`. Every line, above all "Before you build, and before you say it is done".
2. The end of `INFO_FROM_MARC.md`, from "Stardust: all picks" back to 28 November. Search it for "Stardust".
3. **The story:** `proposals/GMQ_Stardust_Story_v1_2026-11-28.md` (the story, the room plan, the first jobs, decisions in §7).
4. **The scope:** `proposals/GMQ_Stardust_Story_Scope_v1_2026-11-28.md` (the maths, the 15 jobs, the Handbook, cards, the 25 secrets in trails, decisions in §7).
5. `proposals/GMQ_Stardust_Graphs_Build_Note_v1_2026-11-29.md`: the skills bank's `picto_multi` and `bar_multi` are the Handbook's checks for chapters 2 to 4.
6. **The painted rooms:**
   - `HANDOFF_Painted_Rooms_2026-11-30.md`;
   - `proposals/GMQ_Painted_Rooms_v1_2026-11-28.md`;
   - the notes on the living cadet, the cadet in the light, and the doors and book (`proposals/GMQ_Painted_Rooms_Cadet_*`, `..._Doors_Book_v1_2026-11-30.md`);
   - the test page code: `docs/rooms/index.html`, between `GMQ ROOMS: start` and `end`.
7. **The pictures:** `proposals/pictures_stardust_2026-11-28/` (batch1, batch2, batch3, each with a README) and the cut pieces in `docs/rooms/img/`.
8. **Battles and upgrades:**
   - `proposals/GMQ_Card_Battle_Wiring_v1_2026-11-26.md` (`opts.upgrades: 'lasting'`);
   - Marc's rules: `reference/marc-2026/5_Card_Battle/Galaxy_Math_Quest_Card_Battle_Rules.md`, §4, Levels 2 to 10.
9. `HANDOFF_2026-11-20.md`, section 1 (the version list; 112 is live) and section 2b (who owns which files); `checks/RUN_ALL.md`.

## 2. Your branch

Start from `origin/claude/trusting-edison-vl78nc` (version 112 is live there).
- Work on your own branch.
- **Never push `docs/index.html` or `docs/next/index.html`.** Only the main thread does that, on Marc's word.
- The painted rooms thread (`session_0175gYCTfdc2Z8A8SnJuuurC`) owns `docs/rooms/*`, the walk maps and the cut-outs. Ask it for any room piece you need (a walk map, lit and dark pairs, doors, fronts), rather than redrawing them yourself.

## 3. The three parts

**Part 1: the painted station in the game (version 113).**
- Move the rooms piece (and the life piece `GMQLife` from `docs/rooms/chronosia.html`) into the game file. Stardust uses it in place of the six-room ship.
- The child arrives, walks all 16 rooms, and uses the doors (sliding where painted; locked ones say why).
- Lights on and off work (A1 dark, with B and C secrets visible). The cadet is lit by each room.
- The 8 cadets are picked as the game picks cadets today.
- The Chief, the robot and the things are placed. The 25 secrets can be found.
- No jobs yet. Each job spot says "This job comes soon."
- Saving, closing and reopening, and the server's saving all work.
- **Fix first, before you start (the builder's e709d42, the server thread's finding):** after a Desk bring-back, the picker must not cover "Your Commander changed your game." Bring that commit in.

**Part 2: the Handbook and the first jobs (version 114).**
- The Handbook: its worked page always shown before a job; no lock; its checks earn a quarter credit.
- The first jobs, in the story's order. Mission Control's offer goes to a child stuck on job 1.

**Part 3: the rest (version 115).**
- The remaining jobs, the food job (four groups, one person for one month, the trip out 6 months), the cards (one per big job), the crew's cards carried back, and the Chief's card game at the trail's end (Marc's battle rules, unchanged).
- The launch, and **the Engine upgrade**: a character hands it over, saying the Engine is Standard now and what Level 2 adds (HP +4, AP +3, from Marc's table). It lasts in every battle with the child's own cards.

## 4. Every job (CLAUDE.md, repeated because it was missed before)

- The story reason is told before the maths starts.
- The task fills the picture. The desk holds only words, boxes and buttons.
- The child makes or decides something, and it takes time.
- There is a finished example first, about a different quantity.
- Nothing gives the answer away: no labels, no running totals, no dashboard that does the adding.
- No question can be read two ways.
- Every number rule is tested on thousands of seeds (`reference/voltara_number_rule_check.py` is the model).
- Recompute every number in the story docs. They were drafted with AI.

## 5. Before you say a part is done

- Pictures at 1180 × 745, 820 × 1180 and a phone. Check every word against the picture.
- Play it as a child: wrong answers, leaving and coming back, closing and reopening, a reload on the server.
- Run the 4b-style list for your part plus the full set (`HANDOFF_Main_Thread_2026-11-29.md` §4c).
- Write the version line in `HANDOFF_2026-11-20.md` section 1 and the new tests in `checks/RUN_ALL.md` (lines added at the end).
- Say which tests ran, which did not, and any shortcut.
- **Not tested on an iPad** is a known gap. Say so each time.

## 6. Open, for Marc (list them for the main thread; do not decide)

- **Which part each later world upgrades.** The main thread's pick: a fixed part for each world, tied to its story, so no two worlds give the same part until all five reach Level 2. Each world raises that part one level.
- **Whether upgrades apply to the practice deck.** Today it uses five Standard parts for both children, so upgrades show only in battles with the child's own cards.

## 7. Never

- Never put Marc's server address, class code or real-life task codes into the repository.
- Never open student data.
- Never use a real child's name in a test (use made-up names: Nova, Orbit, Lyra, Vega).
