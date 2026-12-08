# Handoff: painted Chronosia into the game (8 December 2026)

**For:** the painted Chronosia builder (a new thread). **From:** the main thread.
**Branch:** `claude/chronosia-painted-2026-12-08`, started from the work branch `claude/charming-darwin-bm6rjs`.
**Marc's word:** "Go" (8 December, late), after the main thread said: "None of it is in the class game yet... The rest is building work, and it starts when you say Go for painted Chronosia."

---

## 0. The job in one paragraph

The class plays Planet Chronosia today as an old map of squares. Marc made every painted picture for it in Gemini (29 and 30 November): 19 outdoor screens, 8 inside places, 6 evening copies, and 11 cut-out sheets (people, creatures, things). Eight outdoor screens already walk on the test page. **Your job is to make all of Chronosia a painted, walkable world, and to put it in the game in place of the map of squares, with its story, tasks, finds and clues working as they do now.** It goes on the preview first, as version 126. The class link changes only on Marc's word.

## 1. Read first, in this order

1. `CLAUDE.md`: every rule applies. Above all: the picture shows the task; the maths is inside the story; everything the child can see, or read about, is really there; help after a miss; and the two checklists.
2. `proposals/GMQ_Chronosia_Painted_Status_v1_2026-11-30.md`: where the painted world stands, and section 4, what a builder still needs (walk maps, covers, pieces, code to merge).
3. `proposals/GMQ_Chronosia_Painted_v1_2026-11-29.md`, sections 2 and 2a (every screen, what is in it, its ways out), 3 (light) and 9 to 14.
4. `proposals/GMQ_Chronosia_Painted_Living_Screens_v1_2026-11-30.md` (the life, the trees, the creatures' rules).
5. `proposals/GMQ_Chronosia_Story_v1_2026-11-23.md` (the story, its rules R1 to R15, and section 14, the story thread's answers).
6. The game's Chronosia section in `prototypes/kis_station_sketch.html`: `CMAP`, `CPL`, `CSC`, `landChrono`, `FINDS.chrono`, the case, the TimeTweak tree, the time wisps. Search; don't read the whole file.
7. How Tally Station's painted rooms went into the game (version 113): `checks/tally_rooms_sync.py` (the piece between `GMQ ROOMS: start` and `end`, and the `[HOST]` hook), `landTally`, `tShow`, `TALLY.api`. Painted Chronosia goes in the same way.
8. The end of `INFO_FROM_MARC.md`, from 8 December: Marc's newest rules on touching things and on help.

The pictures are in `proposals/pictures_chronosia_painted_2026-11-29/` and the cut pieces in `docs/rooms/img/`.

## 2. What is decided

- **The board** [Source: Marc ran the book's 42 boxes as written, 29 and 30 November]: 16 screens where the map is now, plus three new ones (the Rapids, Tick Lane, the Lookout); 7 places you step into, plus the view from the tower top.
- **Evening:** six Gemini evening copies; they use their daytime screen's walk map. The day is stuck at 5:04 until the seventh quake is held, then it turns (rule R14).
- **Every outdoor screen has its own trees, skyline and clouds** (Marc, 29 November: "I do not want every screen to look exactly the same... like it's breathing"). The KX8 trees and rocks, and the moving life, as on the test page.
- **Touching things** (Marc, 8 December, with his correction of the same night):
  - A tap looks. The words carry the hint (a corner sticks out, something rattles).
  - **A clear secret** (the child can see something is there and locked, stuck or out of reach): **never name the item.** The button is "Try something from your Bag"; then the carried things and "Never mind". A wrong thing answers; the right one works.
  - **Not clearly a secret, but the words invite a touch:** one button in the thing's own verb ("Lift the lid", "Move the stone").
  - At most two buttons. No generic "Look under" or "Look behind" buttons. Typed looks always answer, in the story.
- **Help after a miss** (Marc, 8 December). Don't change Chronosia's tasks or examples in this job (section 5). Do list each task's example and how it would work after a miss.
- **Tamber is a separate moon** near Chronosia; it is not part of this job.

## 3. Marc's two choices (decided 8 December, late: "I agree" to both picks)

1. **Decided: the ford.** [Source: Marc, 8 December, late: "I agree".] The main thread looked at KD4 and KC4: the stepping stones are on the left of both, about a third of the way across; the boat's post is far over on the right of KD4, in the water. Build the ford as a shelf of stones from KD4 to KC4. Check that the post can't be reached from either bank, and that its words ("far out in the deep water") match the picture: on KD4 the post stands nearer the far bank (KC4's side), and KC4 doesn't show it. Was: **The two short corners** (book, decision 3): a ford upstream of the dock, on a shelf of stones (the story thread's change), or leave C4 and D4 short. Look first: do KC4 and KD4 as painted show a crossing that is clearly away from the boat? Say what you see. Build the rest; leave the ford for last.
2. **Decided: keep the old map as the big map.** [Source: Marc, 8 December, late: "I agree".] A child opens it to see where they are and what they have found; the painted screens are what they walk. Was: **The old map of squares** (book, decision 5): keep it as the big map a child opens to see where they are, or drop it. The main thread's pick: keep it as the big map. Build so it can be dropped with one change.

## 4. The work, in two steps (send each back before the next)

### Step 1: the whole world on the test page (no change to the game)

- **Walk maps** for the 11 outdoor screens still without one (KA1, KA2, KA3, KA4, KB1, KB3, KB4, KC1, KC2, KC3, KN3) and the 7 inside places (KP1 to KP7). KP8 is a view, not a walk.
- **The ways out as the board has them.** Take away the test page's joins that are only for the test (KB2 to KC4, KN2 to KB2).
- **The covers** the game draws over a painted face (status note, section 4B), and every blank face the game fills: the eight clock faces, the great clock at 5:04, the boards, the signs.
- **The people and creatures at their story places** (KQ1 to KQ4, KX1 to KX4). Cut KQ1 and KQ2 with `rooms_sheet_cut.py` first. Mirror the Keeper's back view (his keys are on the wrong side). The creatures' rules hold: clear of every way out, their tap first, the cadet never in front of them.
- **The things to take, use or give** (KX5, KX6, KX7) where the story puts them.
- **The visible-things list for Chronosia:** `design/chronosia/chronosia_visible_things.json` and `.md`, in the shape of Tally Station's (`docs/rooms/tally_visible_things.json`) and Tamber's (`design/tamber/`). Every thing painted, and every thing a description names, answers look at, look under, look behind and look in. Write the answers in the voice of the storytelling report's ten rules (`proposals/GMQ_Storytelling_Audit_v1_2026-12-08.md`, section 6e). **Every answer is a draft** for the main thread to check. No answer only says "nothing". The same answer is never used more than five times.
- **Load size:** check what one screen and its pieces weigh on first load. Nothing has run on an iPad yet.
- **Send back:** every screen as a picture at iPad sideways (1180×745), upright (820×1180) and a phone; the walk maps drawn over them; the visible-things list; what you found and could not settle.

### Step 2: the game, version 126, for the preview

- **Chronosia uses the painted screens** in place of the map of squares. Landing, walking, the doors, the places you step into, the evening, the day turning.
- **Everything that works now still works, at its place on its screen:** every task, find, lock, clue, the case, the TimeTweak tree, the time wisps (drifting over the River Walk), the story's beats, the cards and rewards. Numbers and answer checks do not change.
- **The visible things answer in the game**, with the touching rules of section 2.
- **Saves:** the class plays Chronosia now (124.21). A child halfway through Chronosia carries on: tasks, finds, the bag and where they stand. Test real 124.21 saves (`docs/index.html`) at several stages, opened in 126, as the story sample builder did for Tally Station (`checks/story_sample_test.js`, its saves part).
- **The old map:** the big map, if Marc keeps it (section 3).

## 5. Don't change

- Chronosia's tasks, numbers, answer checks, examples and task lines. The lines will be rewritten later; who writes them is Marc's open choice (7d.2).
- Tally Station, the KIS station, the mission ship and the other worlds. **The story sample builder is building 125.1 on Tally and the KIS station at the same time.** Keep your changes to Chronosia's code and the rooms piece. Merge the work branch before each send-back, and say what conflicted.
- The rooms piece's Tally parts. After any change to the piece, run `python3 -I checks/tally_rooms_sync.py --write` and every Tally test.
- The battle rules. They are Marc's.

## 6. Who owns what now

- **You:** Chronosia's parts of `docs/rooms/*`, the Chronosia section of the game, `design/chronosia/`, and new `checks/` files for Chronosia.
- **The painted rooms thread** keeps Tally's parts of `docs/rooms/*` and the tools. The main thread tells it that Chronosia moves to you.
- **The main thread** merges, checks, puts versions on the preview, and asks Marc.

## 7. Before you say a step is done

- Every item in `CLAUDE.md`'s two checklists.
- Look at every screen yourself, as pictures, at the three sizes. Check every word against the picture.
- Play it as a child: walk every way out of every screen and back; tap everything; leave halfway through a task and come back; close the game and open it again.
- Does anything give the answer away (a creature standing on a find, a cover that shows a secret, a classmate on a hidden spot)?
- Tests:
  - every Chronosia test (`chronosia_test.js`, `chronosia_story_test.js`, `chronosia_links_test.js`, `case_test.js`, `finds_test.js`, `time_wisps_test.js`, the `chronosia_t*_check.py` number checks);
  - the rooms tests (`rooms_test.js`, `rooms_dress_test.js`, `rooms_alive_test.js`, `rooms_life_test.js`, `rooms_doors_book_test.js`) and `tally_rooms_sync.py`;
  - `moved_box_test.js`: any new button or tap must do nothing under the box "Your game is open on another iPad";
  - `station_playthrough_test.js`, `tally_test.js`, `one_screen_test.js`, `small_keyboard_test.js`, `parse_check.js`, `upgrade_numbers_check.py`.
  - Update the tests that read old lines or the old map; say why for each.
  - Add one new test for painted Chronosia, in the spirit of `story_sample_test.js`.
  - Say which ran, which did not, and any shortcut you took.
- The game says "Sketch version 126".

## 8. Rules that are absolute

- No real child's name anywhere. Test cadets: Nova, Orbit, Lyra, Vega.
- Never write Marc's server address, the class code or any password. Never open `config.php`.
- Every place, name and character is Marc's or original.
- Mark every claim **[Source]**, **[Proposal]** or **[Conflict]**. Lay out Marc's choices with what each costs; don't make them.

## 9. Send back (with `send_message` to the main thread)

- The commit, and what changed.
- Pictures (step 1: every screen; step 2: the play-through moments) at three sizes.
- Every new line, marked DRAFT.
- Decisions found, as options with costs.
- Tests run and not run; shortcuts.
