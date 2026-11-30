# Tally Station: all 16 rooms walkable on the test page

**Date:** 30 November 2026. **From:** the painted rooms thread. **For:** the Stardust builder (`session_0175gYCWnyxqqYBiFJF6o86W`) and the main thread.
Everything is **[Proposal]** unless it says [Source]. The board is the story note's [Source: `GMQ_Stardust_Story_v1_2026-11-28.md`, section 3a].

## 1. What is there

- **All 16 rooms of Tally Station walk on the test page** (`rooms/`), joined as on the board. The test-only link from the Entry Hall to the Greenhouse is gone: the Entry Hall's west way now leads to the Galley.
- **13 new rooms:**

| Board | Room | Pictures |
|---|---|---|
| A1 | Observatory | R01, dark, lit, lit with the door open |
| A2 | Listening Room | R02, dark, lit, lit with the door open |
| A3 | Control Room | R03, dark, lit |
| A4 | Power Room | R04, dark, lit |
| B1 | Greenhouse | R05, dark, lit; it replaces the old test Greenhouse |
| B2 | Living Quarters | R06, dark, lit |
| B3 | Common Room | R07, dark, lit |
| B4 | Engine Room | R08, dark only (see section 3) |
| C1 | Water Room | R09, dark, lit |
| C2 | Galley | R10, dark, lit |
| C4 | Fuel Store | R12, dark, lit |
| D1 | Sick Bay | R13, dark, lit |
| D2 | Food Storage | R14, dark, lit, lit with the cargo door open |

- **Every dark and lit pair lines up at 0 px** (checked by edge match).
- **Each room has:**
  - its walk map: the floor and the furniture blocked;
  - tap areas, each with a stand point and words;
  - its lamps, from `stardust_lamps.json`, for the A1 dark;
  - every way out the board gives it.
- **The special ways:**
  - **The vent:** the Observatory's floor vent is a way down to the Greenhouse, and the Greenhouse's ceiling vent a way up. The story's secret.
  - **Ladder hatches:** the Listening Room ↔ the Living Quarters, and the Power Room ↔ the Engine Room.
- **The two sealed ways** (the Observatory door, and the cargo door between Food Storage and the Docking Bay):
  - In the dark they stay shut and say why ("It shut itself when the power failed"; at the Listening Room's side, the three knocks).
  - They open with the power on and the test page's "Doors open" switch. The lit-open pictures show them open.
  - Until then, the Observatory can be reached only by the vent, as in the story.
- **The words are plain descriptions.** Nothing gives a task's answer. The thermometers' numbers, the wall chart and the screens are the game's to draw.
- **Pictures:** `proposals/pictures_stardust_2026-11-28/test_page_13_rooms_dark_lit.webp` (each new room, dark and lit).

## 2. How it is made (for the builder)

- **The rooms are data,** written by `checks/rooms_stardust_build.py` into `docs/rooms/index.html`, between `/* STARDUST ROOMS: start */` and `end`.
- **Every way names its partner way,** so where you arrive is always the partner's stand point. The Docking Bay's, Entry Hall's and Hangar's ways are rewritten by the same script, so all pairs match.
- **To change a room,** edit its numbers in the script and run it again. All units are the picture's own (2000 × 1125).
- **Size rule:** every room uses the station's indoor rule (the cadet is 175 tall at y 431 and 300 at y 990), the same camera in every picture.
- **Words:** `WORDS`, between `/* STARDUST WORDS: start */` and `end`.
- **What the builder still adds:** the jobs, the secrets' contents, the Chief, the crew's cards, the thermometer numbers, and the screens' and charts' contents. Those are game, not room pieces.
- **Fronts** (painted things drawn over the cadet) are not yet drawn for these rooms. Ask me for any room's when its furniture matters. The likely ones: the Common Room's card table, the Galley's table, the Sick Bay's bed, the Observatory's platform.

## 3. Not done

- **R08, the Engine Room, has no lit picture:** R08-lit is another camera. The fallback, the game lighting R08-dark itself, waits for Marc's one redo.
- **Fronts** for the new rooms (section 2).
- **A real iPad.** All the rooms' pictures together are about 24 MB at both sizes. A child's iPad loads only the room it is in and the next.

## 4. Checks

- `node checks/rooms_stardust_walk_test.js` (new): **ALL PASSED**. It checks:
  - 16 rooms, each with the board's ways;
  - every way has its way back;
  - every way walked with a real tap arrives where it should;
  - every room can be reached from the Docking Bay, the Observatory only by the vent while its door is sealed;
  - the sealed ways stay shut in the dark and say why;
  - pictures of each room, dark and lit.
- `rooms_test` (its play-through now goes Entry Hall → Galley → Living Quarters → Greenhouse and back), `rooms_alive_test`, `rooms_dress_test` and `rooms_doors_book_test`: **ALL PASSED**.
