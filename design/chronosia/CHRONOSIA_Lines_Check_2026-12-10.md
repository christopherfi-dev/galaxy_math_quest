# Chronosia's lines checked against its facts page

**From:** the painted Chronosia builder, 10 December 2026 (after version 129.4). **Asked by:** the main thread.
**The page:** `design/chronosia/CHRONOSIA_Facts_To_Keep.md`.
**Decided and built (129.6):** the main thread chose on 10 December, on Marc's delegation: breaks 1 (A), 2 and 3 are fixed; question 4 changed one line; questions 5 to 7 stay. See the facts page, "Decided on the lines check".

## How it was checked

- **Gathered:** every string in the game's Chronosia code (lines 7779 to 8679, the finds, the help examples), the painted rooms' words, the painted Chronosia code, and every line that names Chronosia elsewhere: about 2,000 strings. Also all 3,039 lines of the visible-things list (look at, under, behind, in).
- **Read:** four readers, each with one part and the facts page, looked for any line that contradicts the page.
- **Then checked by me:** every reported break, in the code, and in the game where its timing mattered.
- **Not read:** Tamber's words, which sit beside Chronosia's in the file, and the battle page.

## Breaks

1. **The Quake Hill sundial's shadow moves before the day turns.** [Sure]
   - The find (line 8437): "An old sundial. It has no shadow, though the sun is out." Then: "Tell me how long my shadow slept." Then: "The shadow swings back. It points across the river."
   - The painted words (`qhSundial`) and the trail hint (line 8109, "Its shadow starts a trail") tell the same story.
   - **It breaks:** "The day cannot turn while the great clock is stopped. Evening, sunset and the moving shadow come only after the seventh quake is held." It also disagrees with Tick Lane's sundial, whose shadow is frozen at 5:04 (Marc's decision of 9 December). One valley, one sun: one sundial has no shadow; the other has a stuck one.
   - Nothing stops the find before the quake. It opens the boat and tin box chain, so the cougar chain depends on it.
   - **Options:**
     - **A.** Its shadow is there, stuck, like Tick Lane's. The lock asks the time it shows, or how long since 12:49. Its shadow swings only after the day turns. Cost: the boat chain waits for the seventh quake.
     - **B.** Keep the find, but it never moves a shadow. "The shadow swings back" becomes words cut round its edge that point across the river. Cost: new lines; the shadow mystery is lost.
     - **C.** Leave it. Cost: the moving shadow, the one sign that the day is stuck, is no longer true.
   - **Pick:** A. It keeps one rule for every shadow in the valley.

2. **Tower Square's lamps glow by day, in the words only.** [Sure: seen in the game]
   - Before the seventh quake, "look at lamps" in Tower Square says: "Two lamps glow on the tower's corners. Warm light spills on the cobbles." "look in lamps": "A small flame flickers behind each glass."
   - The day picture has no lamps. They are painted only in the evening picture.
   - **It breaks:** fact 6 (lit lamps are an evening sign), and CLAUDE.md's "everything the child reads about is really there".
   - **Fix (small):** give the lamps a "when: evening" alt, and by day answer "You do not see that here." (or the words "No lamps are lit." if Marc wants a hint). Mine to do on his word.

3. **Tim with one eye and Alex with three, in the old Council picture.** [Sure, but shown only with the painted rooms switched off]
   - `CWHO` gives Tim `eyes: 1` and Alex `eyes: 3`; the old canvas Council Hall draws them so (line 8310).
   - The painted rooms are on unless a teacher switches them off (`gmq-cpaint`). Then the old picture shows.
   - **It breaks:** fact 1 ("No feelers, no extra eyes"). The Chronosians are one species, as Marc's family sheet draws them.
   - **Fix (small):** two eyes for all four. Or retire the old canvas scenes for Chronosia.

## Questions (not sure they break)

4. **The lamp room's flame.** Behind the stone door, "A small flame burns inside the glass, steady and gold", and "a faint smell of oil". The page says fire is no use in the black cave, because of the wet air. The lamp room is up a stair, behind its own door: it may be dry. **Marc's call:** is the lamp room part of the cave? If yes, its lamp should be a glow stone, not a flame.
5. **Zara "measures a hole in time"** (her secret, line 8586). "Measure" is a maths word, but it is her own work, not the child's. Probably fine.
6. **"Like a sunset that never ends"** (the Meter Wood's sky). A picture word, not a real sunset. Probably fine.
7. **The toddler's "grey-green skin"** (Tick Lane, evening only). The page says stone-coloured. Grey-green may be a stone colour. Check against the picture.

## Not breaks (the page was corrected instead)

- **The Lookout** shows one far valley, with tiny roofs and fields. The story note allows it (§14, item 4). The page said "from the tower top only"; it now says both.
- **Zara is tall and thin;** the Watcher's tail droops. Both are in Marc's own drawing prompts. The page now says so.
- **The workshop's skylights.** The page put the workshop "inside" the black cave; the story puts it beyond the passage. The page now says so.

## Clean

- Every quake time and the 5:04 stop. No line says today's date. Year 267 on the year wheel; Year 184 on Sara's wall.
- Evening lines show only after the seventh quake (checked in the code: `done.quakes`, `cDayTurns()`, the `evening` alt).
- "Can always meet. Agreeing when to meet is the hard part." No "could not meet".
- Eight missions, by day; night trips are the trouble. The Council's roles, wishes and limits (Zara: 45 minutes).
- The Engine Core is the reward.
- No "he" or "she" for the Keeper, the Watcher or the Clockmaker.
- Bodies: tails, bare feet, no hair; moss only on slow folk.
- The black cave: no fire works there; the glow stone alone does not light it.

## Builder notes, for whoever redraws the art

- Notes in the visible-things list still describe old sheets: "a one-eyed father in green" (the family) and "Sheet: one eye" (the peach runner), and "KQ2 draws three (a third on the forehead)". The child never reads them. The new Chronosian pictures (129) replaced those sheets; the notes are out of date.
