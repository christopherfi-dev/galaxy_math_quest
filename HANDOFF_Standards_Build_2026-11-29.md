# Brief: the standards builder thread

**Date:** 29 November 2026. **From:** the main thread (conductor). **For:** a builder session that changes the game itself, on its own branch.
Everything is **[Proposal]** unless it says [Source].

---

## 0. The line that starts you

> You are the standards builder thread for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Standards_Build_2026-11-29.md, and do it. Work on your own session branch. Do not push the game to claude/trusting-edison-vl78nc; send the main thread your commit instead.

## 1. Why [Source]

- Marc, 29 November: "all Picks. You're in charge. Push." He accepted the 9 decisions in `proposals/GMQ_AERO_Map_v2_2026-11-29.md` section 8 (the standards thread's map). Read that map, sections 2, 5, 6 and 8, and the tracker `proposals/GMQ_Tracker_v1_2026-11-29.md`.
- Decision 1 (two labels) is done by the main thread in version 110. Decisions 6, 7 and 9 are the standards thread's (notes). **Yours are 4, 3, 5, 2 and 8, in this order.**

## 2. The jobs, in order (each its own commit, each sent to the main thread when done)

1. **Clocks to the minute (decision 4; the map's G3a; 3.MD.1).** The Clockwork Cougar's third clock on Chronosia, and the portal log's clocks, show any minute (for example 3:47), not only 5-minute marks. Change the number rule; the clock drawing already has a minute hand. The hint teaches the way in ("the long hand is just past the 9: count 45, then on by ones"). Check the rule on thousands of seeds (`checks/chronosia_*_check.py` show how). Look at the clock at full size on an iPad: can a child read a single minute mark? If not, say so before you build.
2. **The properties of multiplying (decision 3; G2a; 3.OA.5 and 3.MD.7c).** One more question on Xylophora's skin, which is already two rectangles, for example: "The cutters measured 8 × 5 and 8 × 2. Is that the same as 8 × 7?" With its picture, in the picture area. The numbers are the child's own (per seed), checked on thousands of seeds. Make sure it cannot be read two ways, and that the picture does not give the answer away.
3. **24-hour time named a stretch (decision 5).** Chronosia keeps its two 24-hour clocks and the Council timetable. Mark them as a stretch for the child (a few words, in the story's voice) and in the practice record. AERO Grade 3 does not ask for 24-hour time.
4. **Shapes, now (decision 2c, with decision 8; 3.G.1, part).** The skills bank (`LADDER`) has `shape_basic` and `shape_more`, built and tested, asked of no child. Wire them on Xylophora (until Geometrica is built) with `startSkill(rule, giver, where)`: who gives them, why (a story reason told before the maths), Xylophora's own lines. **The bank draws its picture in the desk (`picrow`): move it into the picture area, as Marc's rule says** ("The picture shows the task"). That change reaches every bank skill, so check the others still work. Note: these skills only name shapes (Grade 2, 2.G.1); they are a start, not the whole of 3.G.1.
5. **Shapes, properly (decision 2a; G1a; 3.G.1).** Design first, then build: on Xylophora, the colonists sort the pieces of skin for buildings: squares, rhombuses, rectangles, and four-sided shapes that are none of them (a square is both a rectangle and a rhombus). Write the design as `proposals/GMQ_Xylophora_Shapes_v1_2026-11-29.md` (story reason, what the child looks at, what they decide, a finished example about different shapes first, the numbers, how it is checked) and send it to the main thread **before building**. The main thread reviews it, and asks Marc only if it changes his story.
6. **Decision 8, later:** the bank on the planets strand by strand (clocks on Chronosia, money on Trade, pictographs on Stardust). Not now: write a short plan for it at the end, with the cost of each.

## 3. Rules

- **CLAUDE.md's two lists** ("Before you build" and "Before you say it is done") for every job. Look at it as pictures at iPad sideways (1180 × 745), iPad upright (820 × 1180) and a phone. Play it as a child: wrong answers, leaving and coming back, closing and opening the game.
- **The game file:** `prototypes/kis_station_sketch.html`. Only you change it while you work; the main thread will not edit it until you send your commit, unless it tells you first. Do not change `docs/`, the version label, the handoffs or the plan; the main thread does those when it puts your change on the class link.
- **Tests:** update the checks your change touches (search `checks/` for the function names); add new ones (`checks/standards_build_*` or next to the place's checks). Run every check for the places you touched, and say which ran and which did not. No `?.` and no `??` (older iPads).
- **Before you start and before every commit:** `git fetch origin claude/trusting-edison-vl78nc && git merge --no-edit FETCH_HEAD` on your branch. In `INFO_FROM_MARC.md` and `checks/RUN_ALL.md` add lines at the end only.
- **When a job is done:** push your session branch, then `send_message` to the main thread (`@parent`): the commit, what changed, the checks, pictures, and anything you are unsure of.
