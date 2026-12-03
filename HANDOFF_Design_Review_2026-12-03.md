# Handoff: false endings, and the five thin standards, 3 December 2026

**For:** a new design thread. It writes proposals and builds nothing in the game.
**From:** the main thread (conductor), session `session_0175gYCWiETTR8dvt8EJ3WSL`.
**Your branch:** `claude/design-review-2026-12-03`. Start it from `origin/claude/charming-darwin-bm6rjs`.

## 0. The line that starts you

> You are the design review thread for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Design_Review_2026-12-03.md, and write the two notes it asks for.

## 1. Why

Marc pasted a review of the game by ChatGPT. The main thread checked it against the game and the notes; see the end of `INFO_FROM_MARC.md` ("ChatGPT's review of the game").
On 3 December Marc said yes to two of its proposals ("I agree with your yes").

## 2. Job 1: false endings (note: `proposals/GMQ_False_Endings_v1_2026-12-03.md`)

**What a false ending is:** a reward or a closing line that tells a child "you found it here", when more is still there for them to find. A child who leaves then is making a sensible guess, not giving up.

**The known one [Source: the game, `xDig`; Marc, 23 November: "I dug in the sand... I didn't collect soft sand. I got a flat leaf"]:**
- On Xylophora, the first dig in the right place gives the leaf print, a card and the chime.
- The soft sand the glassmaker needs comes only on a second dig, with no hint.
- ChatGPT's line, on the first dig [Proposal]: "Fine pale sand trickles from the hollow underneath." It is a clue, not an instruction. The child thinks: the glassmaker wanted sand.

**Do:**
- Check the line against the glassmaker's own words ("New glass needs soft sand." "The softest sand lies where round cacti stand in a ring.").
- Look across the whole game for the same pattern. Search where a reward happens (`card(`, `chime(`, a "You earn" line, a secret found), and ask whether more is still there at that spot or on that trail.
  - Cover: the KIS Station, Voltara, Chronosia, Xylophora, Galactic Trade and the 20 small worlds, Brindaro, and Tally Station.
  - Also look for the opposite: dead ends with no clue at all. On Marc's first class day (19 November), "open crate" didn't work, and the children gave up.
- For each one found, give:
  - the place;
  - what the child sees now (the exact line from the game);
  - why a child would stop there;
  - one proposed clue line, in the world's voice. It must never tell the child what to do, and never name the maths.
- Rank them: the ones on a quest's main trail first.
- **Tally Station rule:** the birthday hunt stays a surprise. Nok never says trail, quest, secret or birthday.
- **Not in your job:** changing the game file. The builder adds the lines once Marc has seen the note.

## 3. Job 2: the five thin standards (note: `proposals/GMQ_Thin_Standards_v1_2026-12-03.md`)

**The facts [Source: `proposals/GMQ_Tracker_v1_2026-11-29.md`, item 2]:**
- Five standards are met in one task only: 3.OA.5, 3.MD.5, 3.MD.6, 3.G.2, and 3.G.1 in full.
- 3.OA.5's one task (XY-10, the cutters' strips on Xylophora) is optional, so a child can finish without meeting it.
- The small worlds' locks are all rounding and adding or subtracting tens (SW-1 to SW-4).

**Do:**
- For each of the five standards, propose a second, required place to meet it, in a world that is already built or already planned. Use `design/GMQ_World_Map_v1_2026-11-16.md` and the open proposals.
- Each proposal needs:
  - the story reason first, told before any maths;
  - what the child looks at, which fills the picture;
  - what the child makes or decides;
  - an example done together first (I do, we do, you do).
- Check the maths of every number rule you propose. Write which ones need testing on thousands of seeds.
- Also propose new kinds of small-world locks, so exploring more worlds is not only more rounding and tens. Say which standards each one would add.
- One idea from ChatGPT to weigh, not to copy:
  - Xylophora's strips (the existing task);
  - a small repair moon where the child covers a damaged floor with pieces, and sees the gaps and overlaps;
  - later, a Grade 4 return visit (area and perimeter).
- **Also, one line:** bring the tracker's "at version 123.2" up to 124.3. The class link has been 124.3 since 3 December, and versions 124 to 124.3 changed no maths. Check that it is still true: no new skill labels or AERO tags since 123.2.

## 4. How to send it back

- Two .md notes in plain English, with short sentences. Mark each claim **[Source]**, **[Proposal]** or **[Conflict]**. End each note with a short list of decisions for Marc, each with your pick. At most 5 per note.
- Push to `claude/design-review-2026-12-03`. Then tell the main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`) with `send_message`: the head commit, and the top 3 of each note.
- Privacy: never open student files, `config.php` or "API information". No real child's name.
