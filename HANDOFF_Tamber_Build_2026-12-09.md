# HANDOFF: build Tamber, part 1 (version 127, for the preview)

**Date:** 9 December 2026. **From:** the main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`). **Branch:** `claude/tamber-build-2026-12-09`, made from `claude/charming-darwin-bm6rjs`.
**Read first:** `CLAUDE.md` (every rule in it holds), then this file.

## 1. The job

Marc, 9 December: "Ok. Do option B." [Source]
- **Part 1 (this job): Tamber's main story,** playable on the preview so his students can test it: arriving on Tamber, the way down into the cave, and the cave escape with its four puzzles: **the water feed (TC03), the bridge (TC06), the shutter (TC07) and the lift (TC09).**
- **Part 2 (later, not now):** the two optional surface quests and the map panes (TC08). Leave their places walkable, and their things looked at, but their quests not yet startable. Say so in one plain line in the story if a child tries ("Not yet" in story words, never a locked screen).
- **Where Tamber is:** a moon in Galaxy Metrica, with Chronosia and Xylophora [Source: Marc, 9 December]. The cadet flies there like the other Metrica places. Add **"Go to Tamber"** to the Teacher menu (beside "Go to Chronosia"), so testers start there without finishing the station.
- **Who it is for:** Grade 4, his strongest students [Source: Marc, 8 December]. The numbers stay as the package has them.

## 2. What is ready (all in this branch)

| What | Where |
|---|---|
| Marc's package (story, puzzles, routes) | `design/tamber/Tamber_Handoff_2026-12-08/` (read; never change) |
| The review: what changes and why, **the layout of every screen** (paths, doors, things to tap), the example done together for each puzzle | `proposals/GMQ_Tamber_Review_v1_2026-12-08.md` |
| The prompt book: what each picture shows, its states, the cut-outs | `proposals/GMQ_Tamber_Prompts_v1_2026-12-08.md` |
| Every thing a child can look at, under, behind and in, and what can be carried | `design/tamber/tamber_visible_things.json` and `.md` |
| **All 45 of Marc's pictures,** checked and named by code (TS surface, TC cave, TP and TU cut-outs and changed copies; TS10x is the knoll open) | `proposals/pictures_tamber_2026-12-09/` (README) |
| The Tamber thread's notes (it is done; ask the main thread, not it) | `HANDOFF_Tamber_2026-12-08.md` |

**Decided:** the look is C (Marc's colours and light, the game's clean outlines); Ilvo is the size in Marc's picture, about three times a child; help comes **after a miss** (choice A): the first try is the child's own; after a miss, say what the answer did; after a second miss or "Show me", the example done together (the review's table: the drip spout, the model bridge with arms 4 and 6, the stepping game, the share balance); then back to the job. **Still open, not yours:** the ship upgrade's reward, the fog region, who made the four-fingered mark. Leave them open.

## 3. How to build it

- **Use the rooms engine the game already has.** `GMQRoomsMake` makes Tally Station and painted Chronosia; Tamber is a third copy. Read how painted Chronosia was done (126 to 126.2: `CPAINT`, `cpOn()`, `ROOMS.<id>.alt` for changed pictures, `spots`, `props`, the walk maps, `checks/chronosia_make_images.py` for the 1180 and 2360 sizes in webp and jpg). Reuse; don't copy-paste a second engine.
- **The picture shows the task.** Each puzzle fills the picture as a close-up the game draws over a plain painted backdrop: the channel and its pieces, the two arms on their tracks, the shutter's beat lights, the lift's bin, needle and stones. No number or word is painted; the game draws them.
- **Everything visible is really there:** every thing in the visible-things list answers look at, under, behind and in. Take, use and leave: the spare lantern, the channel pieces, the stones, a runner tag, and the rest the list marks as carried.
- **States:** the pictures change with what the child does (the review lists each change and whether it is a second picture or a cut-out). The cave is dim and warm, never black.
- **Words:** the package's story, in short sentences for a Grade 4 reader. New lines you write are marked DRAFT in a comment, for Marc. The maths is inside the story; never "now you are measuring". No locked screens of reading.
- **Per-student numbers:** if a puzzle's numbers vary by child, check every rule on thousands of seeds in a `checks/` script before calling it solvable.

## 4. How to work with the main thread

1. **First, a one-page plan** (`proposals/GMQ_Tamber_Build_Plan_2026-12-09.md`): the screens, the order you build them, what each puzzle draws, anything that needs Marc. Send it to the main thread with `send_message`, then **start building straight away**. Don't wait for an answer unless something truly needs Marc.
2. **Build in steps;** after each, commit and push to `claude/tamber-build-2026-12-09`, and send the main thread the commit id and two lines.
3. **When part 1 is done:** say "127 ready", with what you tested, what you did not, and any shortcut you took. The main thread reviews it, runs every test, and puts it on the preview. You never touch `docs/` and never the class link.

## 5. Before you say it is done

- Look at it as pictures at iPad sideways (1180 × 745), upright (820 × 1180) and a phone. Check every word against the picture.
- Play it as a child would: wrong answers, leaving and coming back, closing the game and opening it again, the help after a miss.
- Nothing gives an answer away (a label, a running total, a card face too early). No question can be read two ways (the shutter's "starts down at beat 6" was one; the review rewords it).
- New tests in `checks/` (`tamber_*_test.js`), and run the rooms and Chronosia tests too (`checks/RUN_ALL.md`), so the shared engine still works. Add your lines to `checks/RUN_ALL.md`.
- Merge `claude/charming-darwin-bm6rjs` into your branch before you say 127 is ready (other builders change the game file too).

## 6. Rules that always hold

- Every place, name and character is original or Marc's own. Tamber, the Oshari, Ilvo, Fessk and the Curl Child are Marc's.
- No real child's name anywhere: test cadets are Nova, Orbit, Lyra, Vega.
- Never open student data, `config.php`, or anything called "API information". Never write his server's address.
- Mark claims [Source], [Proposal] or [Conflict]. Recompute every number you use.
