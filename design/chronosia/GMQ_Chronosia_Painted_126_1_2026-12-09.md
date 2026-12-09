# Painted Chronosia, version 126.1: the mended arch and classmates

**Date:** 9 December 2026. **From:** the painted Chronosia builder. **For:** the main thread, then Marc.
**Branch:** `claude/chronosia-painted-2026-12-08`. The game says "Sketch version 126.1". It is for the preview only.
**Starting point:** 126 as the main thread merged it (3994dcc), with its fixes (fee0afd) merged in.
Everything is **[Proposal]** unless it says [Source] or [Built]. Every new line a child reads is **DRAFT**.

---

## 1. The White Arch mended (Marc's KA4-whole)

[Source: Marc's KA4-whole picture, 9 December; the main thread: "Wire it as ROOMS.arch.alt = { flag: 'archWhole', dark: 'ka4w' }".]

**What a child sees**
- Before the arch's find, the broken arch and its fallen blocks show, as before.
- The child answers the arch's lock, and the game says its own line: "The blocks roll back into place. The arch stands again."
- The picture changes at once to the whole arch, with no fallen blocks. The child does not have to leave the screen and come back.
- The grass between the two pillars is open now, so the cadet can walk through the arch. Each pillar's base still blocks the way, as the picture shows.
- The cadet passes behind a pillar correctly, because each pillar has its own front.
- It stays mended after closing the game and opening it again.

**The words** (all DRAFT)
- The arrival line: "The White Arch. It stands whole again." (It said "White blocks lie in the grass.")
- A tap on the arch: "The white arch stands whole. Its curve joins the two pillars. Tiny notches cover one pillar."
- The blocks: once mended, there are no blocks to tap. A tap on that grass walks there.
- If the child still types "look at blocks": "No blocks lie in the grass now. Each one is back in the arch."
- The visible-things list has mended lines for nine things on this screen:
  - the arch, the two pillars, the blocks and the chips;
  - the grass ("Cool earth, and tiny clover roots.");
  - the path ("Behind it, the white arch.");
  - the clouds ("Below them, the white arch.").
- A missing line keeps its own words. The notches are unchanged.

**The notches** (the main thread asked me to check the box [1042,380,1088,560])
- **Found: in 126 the notches never showed.** The game drew them under the pillar's own front copy of the picture (layer 1 against 690). This fault was in 126 as well, not only in 126.1.
- The box also began on the pillar's top (its capital), not on the shaft.
- Now they are drawn on the shaft, from 410 to 575 (box [1044,410,1090,575]), in both pictures, and just above the pillar's front.
- A cadet standing in front of the pillar is still drawn over them.
- I looked at close-ups of both pictures: 9 rows of 10, a row of 4, then the small clock, all on the shaft.

**How it is built** (in the rooms piece, so any room can use it)
- `alt.blocks` and `alt.fronts` take the place of the room's own while the flag is on.
- When a built screen's flag changes, its fronts are made again and its walk grid is rebuilt.
- Every built screen now follows its pictures at once. Before, only the screen the child stood on did; a neighbouring screen caught up when the child arrived, so a child never saw the difference.
- A draw can have `zAlt`, a layer for while the alt picture shows.
- The game tells the piece to refresh whenever the story's state changes (a find, a key, the Bag, the evening).

## 2. Typed looks at finds (a fault found in 126)

- **Found:** typing "look at" a find on its own screen often said "You do not see that here." It happened at the arch, the hollow, the nest, the boat, the sundial and the stump.
- **Why:** the map of squares wanted the find's own square, but the screen stands on a different square.
- **Fixed:** a typed look at a find on its screen now says what a tap on it says, and the cadet walks to it.

## 3. Classmates on the painted screens

[Source: the main thread, 9 December: "build it, as Tally Station does".]

**What a child sees**
- Classmates on the same painted screen are drawn as their own painted cadets, with their names, near where they stand.
- They walk when they move. They are gone when they leave the screen, and they show again when the child follows them.
- In a place it works the same way, and the tower and the top of the tower are told apart.
- A tap on a classmate, or "look at orbit", gives the same words as everywhere else: "Cadet Orbit is here too, on their own job."

**Where they never stand**
- On a find, on a find's stand point, or on a person or creature of the story: they are moved clear, as on Tally Station.
- In the black cave without a lantern, nobody is drawn, because the child could not see them.

**The server is not changed** (0.4.4, on Marc's site)
- The server knows Chronosia only as the map of squares (0 to 20 by 0 to 13) and as the old place names. So a painted game says where it is in those terms.
- **Outside:** it sends the screen's own square, plus where the cadet stands on the screen, as less than half a square away.
- **In a place:** across the screen (0 to 1), and which of the place's screens it is plus the height on it.
- The server keeps one decimal, so a spot is told to about 220 by 125 picture points. The classmate is then stood on the nearest open floor.
- **A game on the map of squares** (an older game, or `gmq-cpaint` off) still works both ways:
  - it rounds a painted classmate to the right square;
  - a painted game shows a classmate from the map of squares on that square's screen.

**The big map** still shows classmates on their squares, as before.

## 4. Decisions waiting on Marc (not changed, as the main thread asked)

- **Finding 1:** the arch's lock counts 101 to 498 blocks, but the picture shows about eight. Now that the mended picture is in, the blocks are only in the "before" picture.
- **Finding 2:** the Hollow Tree's lock is a 6 × 6 kind of question, but the picture shows 7 clocks.
- **Finding 3:** the great clock shows 6:10 after the day turns.

## 5. Tests

See section 6, filled in after the run.
