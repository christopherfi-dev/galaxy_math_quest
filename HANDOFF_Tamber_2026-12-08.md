# HANDOFF: the Tamber thread (8 December 2026)

**From:** the main thread (session `session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`).
**Your branch:** `claude/tamber-2026-12-08`. Commit and push there only.
**Report to:** the main thread, with `send_message` (session id above), with your commit ids. Marc never talks to you directly. Questions for him go through the main thread, at most three at a time, each with options and costs, marked [Proposal].

## 0. Read first, in this order

1. `CLAUDE.md` (the standing rules). Every rule applies to you. Above all: "the picture shows the task", "the maths is inside the story", "everything the child can see, or read about, is really there", "help after a miss, then the example done together", and the two checklists.
2. This file.
3. The end of `INFO_FROM_MARC.md` (8 December): Marc's words about Tamber.
4. **The Tamber package** (Marc's, made with a ChatGPT/Codex thread): `design/tamber/Tamber_Handoff_2026-12-08/`. Read `START_HERE.md`, the five files in `design/`, `visuals/ART_INDEX.md`, the two JSON files in `data/`, and look at the five pictures in `visuals/`. Open the drafts in `sources/` only as you need them (the `.txt` copies are searchable). Its `CLAUDE_CODE_PROMPT.md` was written without knowing this repository: where it differs from this file or `CLAUDE.md`, this file and `CLAUDE.md` win.
5. **How Marc's pictures are made here (your model):**
   - `proposals/GMQ_Painted_Rooms_Style_v1_2026-11-28.md`: the rule (Gemini paints the room; the game draws everything that moves, changes, or holds a number or a word), the stage view, the magenta sheets.
   - `proposals/GMQ_Stardust_Prompts_v1_2026-11-28.md`: **the Tally Station prompt book.** Marc calls it "the Tally Station" work ("like we did before for the Tally station"). This is the format he knows: sittings, one grey box per picture to paste, what to attach, the check under each box, codes as file names, counting and minutes.
   - `proposals/GMQ_Chronosia_Prompts_v1_2026-11-29.md`: the outdoor rule (section 1), creatures and people (section 5), the story's rules kept inside the boxes.
   - `docs/rooms/tally_visible_things.md` and `.json`: every thing a child can make out in each station room, with what it answers. Tamber needs the same.
   - `proposals/GMQ_Picture_Size_v1_2026-11-26.md`: picture sizes.
6. `HANDOFF_2026-11-20.md` section 2b: who owns which files.

## 1. What Marc asked for

- **[Source: Marc, 8 December]:** "Analysis of what I was working with with a ChatGPT thread. We approached from a different angle. Philippine, the culture of the world first and the people and things like that. Read this. If it's viable, can you give it to another thread to start working on. I need to have a very detailed descriptions for the image props like we did before for the Folly station."
- Read as [the main thread]: "Folly station" is Tally Station (dictation). "Philippine" is likely dictation too; the package's own account says the world was designed culture first (`design/HOW_WE_DESIGNED_TAMBER.md`, step 6).
- **So your first job is the pictures:** a prompt book for Tamber, as detailed as the Tally Station one, with every room picture and every prop (cut-out) described closely enough that Gemini draws it right and the game can answer every look at it.

## 2. What the main thread checked (8 December)

- **Viable: yes.** The package is careful: 12 surface screens and 12 cave screens, routes that can be walked both ways, optional quests that never block the escape, a reason in the story for every puzzle.
- **Every puzzle number recomputed by hand:** water feed 2/4 + 3/4 = 5/4 m (only 2 + 3 quarters fits; 1 + 3 is short by one; all three are long by one); bridge 6 and 8 first meet at 24 (at 12: 0 and 4, the far arm halfway round its second turn; at 14: 2 and 6; 48 is a later meeting); help pairs 3 and 4 → 12, 6 and 9 → 18, 4 and 10 → 20; shutter 3 × 2 = 6 and 5 × 1 = 5 beats; lift 12 + 20 = 32 to ride down, 36 with a carried 4 and 40 with a carried 4 + 4 both return with the 4-unit insert, a lone 8 cannot be swapped for 4; map panes 3 × 4 + 3 × 4 fill 6 × 4, 6 × 2 + 3 × 4 have the same area and do not fit. All correct.
- `data/verify_handoff.py` passes (run with `python3 -I`, from outside its folder).
- No student data, keys or passwords in the package (searched the text and JSON; the PDFs have text copies).
- **Where Tamber could sit [Proposal]:** Chronosia is in Galaxy Metrica (measurement). Tamber's puzzles are mostly measurement (length in quarter metres, elapsed time, mass, area), plus multiples for the bridge. A moon near Chronosia in Galaxy Metrica fits. Marc decides.
- **Decided [Source: Marc, 9 December]:** "Tamber will be a moon in the Chronosia galaxy. The goal is to have multiple planets/moons in each galaxy eventually." So Tamber is a moon in Galaxy Metrica, with Chronosia and Xylophora. Recorded in `INFO_FROM_MARC.md` and `design/GMQ_World_Map_v1_2026-11-16.md`.

## 3. Where the package differs from Marc's rules (adapt these; say how in your review)

1. **Grade 4: decided, keep it.** [Source: Marc, 8 December, late: "Tamber can be for high achieving students or at that border between grade 3 and grade 4. It's fine. Because at least common multiple is also similar to Skip counting but it's just one extra step of recognizing where they are the same."] The numbers stay as the package has them.
2. **Help after a miss: decided.** [Source: Marc, 8 December, late, choice A: "for the help after a miss".] The package's way stands: the first try is the child's own; after a miss, say what the answer did; after a second miss, or on "Show me", the example done together, about a different quantity on smaller numbers (the bridge's teaching wall, with arms 4 and 6, not 3 and 4); then back to the job. Each puzzle still needs a place in the world for its example (for the bridge, the tipping bowl's small model) and what it needs in the pictures. `CLAUDE.md` now says this.
3. **The picture shows the task.** Each puzzle fills the picture area as a close-up drawn by the game (the channel and its rack, the two arms and their tracks, the shutter's beat lights, the lift's bin, needle and stones, the map frame). No number or word is ever painted. The prompt book asks Gemini for the room and the props; the game draws the readings.
4. **Everything visible is really there.** Every thing drawn in a picture, and every thing a description names, answers look at, look under, look behind and look in. Plan that list before the pictures: a `tamber_visible_things` list like the station's, kept in `design/tamber/`.
5. **Take, use and leave.** The child takes things: the spare lantern, the channel pieces, the stones, the insert, a runner tag. Each one needs a cut-out (and a "placed" look where it goes into the scene).
6. **States, not only dark and lit.** Tamber is always at dusk. Pictures change with what the child does: niches dim, then bright after Hum; the channel broken, then flowing; the bridge arms apart, then docked; the shutter down, then held open; the lift up or down; the silent dome, then singing; Fessk in the vents, on its nearby pile, in the alcove. Decide for each change: a second room picture that lines up exactly, or a cut-out the game places (the style guide's rule).
7. **Darkness.** "No room is black" (the station's rule). The cave must stay readable on an iPad: glowsap warmth, edges and things you can tap always visible.
8. **The look.** Marc's two Tamber pictures are painted, soft and realistic. The station and Chronosia are a hand-drawn cartoon with clean outlines. Lay out the choice for Marc (Tamber's own painted look, or the game's cartoon look, or a middle way), with what each costs, and make one sample box for each.
9. **Words that can be read two ways.** The shutter "starts down at beat 6": a child can argue a 6-beat route still slips under. Word it so only one reading is possible.
10. **Not yet decided, and not yours to decide:** the ship upgrade's reward, the fog region, who made the four-fingered mark. Leave them open, as the package does.

## 4. What to deliver, in order

1. **A short review,** `proposals/GMQ_Tamber_Review_v1_2026-12-08.md` (one to two pages, plain English): what fits as it is, what you change and why (section 3), the layout of every screen (where the paths, doors and things to tap sit, so the pictures match the interactions before any are made), and at most three decisions for Marc, each with options and costs. Send it to the main thread, and go straight on with the prompt book (don't wait for the answer).
2. **The Tamber prompt book,** `proposals/GMQ_Tamber_Prompts_v1_2026-12-XX.md`, plus a zip with the pictures to attach. In the Tally Station format:
   - Sittings of about 30 minutes; one grey box per picture, complete in itself; what to attach; the check under the box; a code that is the file name.
   - **Every room picture:** what is in it, where, how big against the cadet, what it is made of, its colours and wear; the paths out and where they lead; the bottom of the picture kept clear for the game's bar; blank surfaces where the game will draw.
   - **Every prop on magenta sheets:** each thing a child can take, use, place or change, described in detail (shape, size against the cadet, material, colour, marks, its "placed" look), plus Ilvo and Fessk in each of their states. Use Marc's two pictures as the style and character references they are.
   - **Counting:** how many pictures, how many minutes.
3. **The visible-things list** for all 24 screens (`design/tamber/tamber_visible_things.json` and `.md`): every thing, what it answers to look at, under, behind and in, whether it can be carried.
4. **A check** in `checks/` (Python, like `checks/rooms_gemini_batches_test.py`): codes unique; every box complete; every thing in the visible-things list appears in some box; no box asks Gemini to paint a word or a number. Add a line to `checks/RUN_ALL.md`.

**Not in this job:** building Tamber in the game. That comes after Marc's answers and his pictures, and the main thread will brief it. Don't change `prototypes/kis_station_sketch.html`, anything in `docs/`, or the package's own files in `design/tamber/Tamber_Handoff_2026-12-08/` (write your files beside it).

## 5. Rules that always hold

- Every place, name and character is original or Marc's own. Tamber, the Oshari, Ilvo, Fessk and the Curl Child are Marc's (from his package). Don't copy another game's look or names.
- No real child's name anywhere. Test or example cadets: Nova, Orbit, Lyra, Vega.
- Never open student data, `config.php`, or anything called "API information".
- Mark every claim [Source], [Proposal] or [Conflict]. Recompute any number before you use it.
- Look at your own work: if you make sample layouts or sketches, look at them as pictures at iPad sideways (1180 × 745), upright (820 × 1180) and a phone.
- When you finish each deliverable: commit, push to `claude/tamber-2026-12-08`, and send the main thread the commit id and a short summary (what is done, what is not, what you checked, any shortcut you took).
