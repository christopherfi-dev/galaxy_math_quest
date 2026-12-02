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

---

## 5. The builder's names and spots (30 November, later)

**Room ids and spot ids are now the Stardust builder's** (its message of 30 November): `observatory`, `listening`, `control`, `power`, `greenhouse`, `living`, `common`, `engine`, `water`, `galley`, `entry`, `fuel`, `sickbay`, `food`, `hangar`, `docking`.

**Ways out:**
- `to` + the room, for example `toControl`.
- The special ways:
  - `vent`: the Observatory ↔ the Greenhouse; a crawl.
  - `hatch`: the Listening Room ↔ the Living Quarters; a ladder.
  - `ladder`: the Power Room ↔ the Engine Room.
  - `service`: the Water Room ↔ the Sick Bay; a narrow door.
  - `glass`: the Common Room ↔ the Engine Room.
  - `cargo` (sealed): Food Storage ↔ the Docking Bay.
  - `toObservatory` and `toListening` (sealed).
  - `spacedoors`: the Hangar.
- **Only one door is a sliding door with `doors:` (box and seam): the Docking Bay's `toEntry`.**
  - Every other door with a door leaf in the pictures (the back doors of the Common Room, Water Room, Galley, Fuel Store, Sick Bay and Food Storage, and the sealed doors) can be given a seam the same way. Ask for any.
  - The arches are open, and the ladders, hatches and vent have no door.

**Every spot on the builder's list is in, with a box and a stand point.** Some things on the list are **not painted**, so their spot is a place on a wall or the floor where the game puts a cut-out or draws something:
- the power room's `spareBox`;
- the greenhouse's `can`;
- the living room's `switch`;
- the common room's `bikeChart`;
- the galley's `foodChart` (the empty frame) and `wallPanel`;
- food storage's `clipboard`;
- the engine room's `tallyWall` and `speakingPipe` (the speaking pipe is the vertical pipe beside the engine).

**Where the cut-outs stand: `places` in each room** (img, x and y of the base, h in the cadet's units, where 300 is the cadet):

| Room | Spot | Cut-out |
|---|---|---|
| observatory | chief | `c4b_front` (she stands by her blankets with her stick; C4b has no sitting view) |
| observatory | peas | `c3_peas` |
| observatory | diary | `c3b_notebook` |
| control | adaNote | `c6_sticky` |
| power | spareBox | `c3_spare_parts` |
| greenhouse | bed1, bed2, bed3, emptyBed | `c5_*`: the dry plants, and the sprout in the empty bed |
| greenhouse | can | `c3_watering_can` |
| living | chiefLocker | `c3_padlock` |
| living | underBunk | the test page's `tin` (the snack tin) |
| galley | cup | `c3_mug` |
| galley | tinShelf | `c3b_cocoa` |
| fuel | drumGap | `robot` (Mop) |
| sickbay | cupboard | `c3b_firstaid` |
| sickbay | nook | `c3b_stick` |
| food | clipboard | `c3_clipboard` |
| food | behindCrates | `c3_seed_packet` |
| entry | leftFrame | `c7_crew_photo` (on a plain backdrop in the frame) |

**No cut-out yet:**
- Ada's, Teo's and Ravi's cards. The test page's `card` is a key card.
- The two halves of the star map. C3b's `map` is one folded map.
- The diary's pages.
- Batch 1's C3 sheet is now cut too (`c3_*`: watering can, seed packet, peas, mug, padlock, clipboard, spare parts, blanket).

**B and C layers:**
- **Entry Hall:** `tracks` (B), wheel tracks to the east doorway. They replace the boot prints.
- **Engine Room:** `tally` (B), chalk tally marks on the wall. The count is a placeholder: the story's.
- **Living Quarters:** `stars` (C), glow stars on the ceiling, with `glowHoles`.
- **Hangar:** arrows and handprint (C), as before. They point at the new `wheelBlock`.
- The Voltara page is the builder's (a page in the book).

**R08 lit:** made by the game's own lighting from R08-dark (`r08_lit_*`): brighter, cooler, the lamps glowing. It is drawn once, as a picture, so it costs nothing on an iPad. If Marc's redo comes and lines up, it replaces this.

**Cadets 1 to 8, four views each** ([name, width / height]): see the builder's message. Cadet 2's front and back are 5% shorter than its side views, as drawn; the game scales each view to the cadet's height.

## 6. Additions for the builder (30 November, evening)

The names stay as in 9a743e7. The builder merged them into the game, so **nothing is renamed again**. Everything here is an addition or a fixed box.

**The HOST hook.** The builder's patch (the `PATCH` string in its `checks/tally_rooms_sync.py`) is now pasted into the test page as it is. The piece is byte-for-byte the game's copy. Without `window.GMQ_ROOMS_HOST` the test page runs as before.

**Dark patches** [the builder's ask; Proposal for the look]. A `darkPatches` list on a room: soft darkness that stays when the lights are on. There are three, one for each dark gap:

| Room | Patch (= the spot it lies on) | Where |
|---|---|---|
| Listening Room | `underDesk` | the knee space under the radio desk |
| Fuel Store | `drumGap` | behind the drum rack's railing |
| Sick Bay | `underBed` | under the bed |

- Each patch has a depth (`z`). A thing or cadet standing further forward is drawn over it.
- The game can hide one patch (a torch): each is drawn as `.darkPatch[data-patch=<id>]`.
- **Walk close to see in** [Source: Scope 5b, "the cadet must still walk close to see in"]: each patch has a `near` distance. It fades as the cadet comes within it, down to 0.15 darkness at 0.6 of it, and comes back as the cadet leaves. The values are 320 under the desk, 300 for the drums and 300 under the bed. Each is fully dark from the room's way in and nearly clear at the spot's stand point (checked in `rooms_stardust_walk_test.js`).

**The open switch for each room.** A room's `open` picture now swaps in with the state flag named in `openWith`. The default is `doorsOpen`. The Hangar has `openWith: 'launched'`, so its space doors stay shut until `S.launched` is set at launch. The test page has a "Space doors (launch)" switch.

**Boxes fixed after measuring again** (same ids):
- Living Quarters `switch`: [60,610,160,720]. The light switch is the panel low on the left wall. My first box was a shelf.
- Listening Room `underDesk`: [930,490,1080,560]. It is under the desk now, not the floor in front of it.
- Fuel Store `drumGap`: [1460,690,1620,830], and Mop's place moves to (1540, 805). At (1620, 830) Mop stood on the big pipe's foot, in front of the pipe.

**Cut-out places, checked on the pictures:**
- The Chief at (1460, 705) stands on the blankets. Fine.
- The first-aid kit at (690, 320) sits on the cupboard's bottom shelf. It is the right size for a real kit, but small on screen. **Proposal:** use h 80 if children miss it.
- The Sick Bay's `nook` is a small nook in the left wall. It is not under the bed; that spot is `underBed`. The stick in the nook was only a place I suggested, and the story keeps the stick in Nok's locker. So the nook's place is gone. Ravi's notebook now lies under the bed (`underBed`, at 505, 765), inside the dark patch. The nook stays an empty nook.

## 7. Part 2's room pieces (30 November, late; the builder's asks for version 114)

**Blank faces the game writes on: `faces` on a room,** each as 4 corners (top-left, top-right, bottom-right, bottom-left, the same order as the book's pages). They are measured on the lit pictures and checked by drawing them back on.

| Room | Face | For |
|---|---|---|
| hangar | `logscreen` | J3: the shuttle's log, two small charts on the screen |
| living, engine, greenhouse, control | `thermoSign` | J4: the safe range, beside each thermometer |

- **Food Storage has no sign.** Its thermometer has a small control box beside it, with a tiny screen and three knobs. That box is the new spot `heaterDial`. Its screen is too small to read on an iPad, so the safe range goes in the close-up there.
- **No other thermometer room has a painted dial or knob.** The game draws the heater dial in those close-ups.
- **The five `thermo` boxes** now fit the thermometers exactly.

**The welcome crate (Docking Bay)** [Proposal]:
- There is no cut-out that fits: C3's box of spare parts is open and full of parts.
- So `places.welcomeCrate` has `img: null`, and the game draws the crate, about 100 wide and 75 tall, standing against the back wall right of the station door.
- It is a block, so the cadet walks round it, and it does not touch the door's way. The spot `welcomeCrate` stands the cadet in front of it.
- `places.handbook` is C3b's plain-covered notebook on its lid, as a stand-in; the game writes the title.
- If Marc wants a painted crate and Handbook, one small Gemini sheet would do: a closed wooden supply crate, and a closed thick book with a plain cover.

## 8. Part 3's room pieces for version 116 (1 December)

| Room | New | What |
|---|---|---|
| food | spot `sortShelf` + face `sortShelf` | J7: the back-right shelves, upper two shelves (the open crate hides the lowest); the game draws the bins there |
| food | spot `stores` + place `stores` (`img: null`, 165 wide, 70 tall) + a block | J7: the heap of sealed packs, on the open floor at the front left. No cut-out: the game draws it. It is clear of every way out |
| sickbay | spot `medShelf` | J7's finished example: the inside of the medicine cupboard (tapped before `cupboard`, which keeps the doors). The first-aid kit stands on its bottom shelf, so a tap on the kit is `medShelf`. There is no blank board in the Sick Bay: the Chief's clipboard sort goes in the close-up |
| galley | face `foodChart`; its box now fits the frame | J8: inside the empty frame (room for two small charts side by side) |
| galley | spot + face `drinksChart` | J8's finished example: the bare wall above the fridge, the only clear wall left |
| water, greenhouse | nothing new | J14 uses `can`, `tap` and `bed1` to `bed3`, which exist |

Checked by drawing every face and box back on the lit pictures.

## 9. Part 3's room pieces for version 117 (1 December)

- **Food Storage (J9):** `faces.crate1Front` and `faces.crate2Front`, the two open crates' front panels, where the game writes which months each holds.
- **Hangar (J12):** the three painted gauges were already covered by the game's own dials (`dials`, `dialR`). The piece now has `setDial(room, i, quarters)`, so the game can move a needle (4 = FULL) without rebuilding the room.
- **Fuel Store (J12):**
  - `faces.pumpPanel` is the pump's dial panel.
  - `marks.pumpDials` gives the three small dials on it as [x, y, r]. Each has a painted needle, so the game covers them, as in the Hangar.
  - The dials are small: about 20 units across, so about 12 pixels on an iPad sideways. The close-up carries the reading.

Checked by drawing them back on the lit pictures.

## 10. Walking on furniture: the audit (1 December)

Marc's class, playing 117: "We are also walking on things that are in the middle of the room, like this table and other things as well." I drew every room's walk map over its picture and looked at every piece of furniture. Pictures: `pictures_painted_rooms_furniture_2026-12-01/`.

**What was wrong, and the fix:**

| Room | Fault | Fix |
|---|---|---|
| Galley | the cadet could stand behind the table and was drawn over the back chair; the front chair's feet were outside the block; the mug's stand point was on that chair | a front for the table and chairs; the block reaches the front chair's feet; the stand point moved beside the table |
| Common Room | the stools' feet were outside the block; a cadet between the sofa and the table was drawn over the table | the block reaches the stools; a front for the table and stools |
| Listening Room | **the desk was not blocked at all** (the block lay on the empty floor in front of it) | the desk and its chair are blocked |
| Docking Bay | the stacked crates at the back were not blocked; a cadet at the lectern, behind the ship, was drawn over the ship | the crates are blocked (their stand point moved); a front for the ship |
| Sick Bay | a cadet could walk between the bed and the wall; the step and the tray table's feet were outside the block | blocked from the wall to their feet |
| Control Room, Observatory | a cadet could walk behind the console or the telescope's platform (and the nest) | blocked back to the wall: there is nothing to do behind them |
| Hangar | the strip behind the console and screen post was open; the two wheel chocks were not blocked | the console is blocked to the wall, the chocks are blocked, and the log screen's stand point moved off a chock |

- **Fronts now carry the lit picture too.** Before, a front showed the dark room's picture even with the lights on.
- **Every room lists its furniture's footprints** (`furniture`). The Stardust walk check walks the whole floor on a 10-unit grid and fails if the cadet's feet could stand inside one, or if a stand point is inside one: 16 rooms, 48 pieces.
- **Chronosia screens:** the burrow, the pool, the rocks, the fountain, the portal's step and the lectern are blocked; the benches and the big rocks have fronts; houses and trees stand outside the walkable ground. Nothing to fix. One thing to decide: the Ring of Stones' low ring can be walked over. It is ankle-high, so I left it; block it if the story needs the inside closed.

## 11. Taking painted things (1 December; the builder's version 121)

Marc: "you want to take everything." Most loose things are cut-outs, which the game hides when taken. Two are painted into their rooms, so the pictures needed copies without them.

- **The spare suit (Entry Hall):**
  - `entry_dark_nosuit` and `entry_lit_nosuit` are the room's pictures with the hook empty.
  - `suit` is the suit as a cut-out, for the Bag. `places.suit` gives its box in the picture.
- **The mug on the Galley table:** `r10_dark_nomug` and `r10_lit_nomug`, and `mug_painted` as a cut-out. The `cup` place (C3's mug) sits on the same spot.
- **The switch:** a room's `alt: { flag, dark, lit }`.
  - When the game sets the flag (`suitTaken`, `cupTaken`), the room shows the other pictures.
  - The fronts follow too, so the table's front never brings the mug back.
  - `applyLight()` makes the swap. The walk check sets each flag, sees every picture swap, and sees them come back when it is cleared.
- **How the pictures were made:** `checks/rooms_take_out.py` fills each row of the hole by blending the picture just left and right of it. That suits things in front of plain walls and table tops whose lines run straight across. I checked both by eye, dark and lit; neither leaves a ghost.
- **Other painted things a child might want to take** (each is one more job of the same kind, if the builder wants it):
  - the slippers (Living Quarters)
  - the pill bottles and tray (Sick Bay)
  - the tins on the high shelf (Galley)
  - the playing cards and the potted plant (Common Room)
  - the green box (Control Room)

## 12. Small painted things a child can take (2 December; the builder's 123)

The main thread chose these six. Later the same day Marc decided the pill bottles: they are empty vitamin containers a child may take, so they are the seventh. Their patch is filled along the lines behind them: the bed's post down, its rail at a slant, the table's rim across. The pillows, blankets and playing cards need a Gemini redo of their rooms.

| Room | Cover id | Flag the game sets | Cut-out (for the Bag) | Cut-out box |
|---|---|---|---|---|
| sickbay | `tray` | `trayTaken` | `tray` | [281,681,342,721] |
| sickbay | `pills` | `vitaminsTaken` | `vitamins` (both bottles, one piece) | [228,656,292,714] |
| living | `slippersLeft` | `slippersLeftTaken` | `slippers_left` | [625,491,690,533] |
| living | `slippersRight` | `slippersRightTaken` | `slippers_right` | [1301,489,1364,533] |
| common | `mug` | `commonMugTaken` | `common_mug` | [786,393,819,425] |
| common | `plant` | `plantTaken` | `plant` | [814,360,848,414] |
| galley | `counterTin` | `counterTinTaken` | `counter_tin` | [524,297,560,345] |

- **Covers, not whole pictures.** A room's `covers` lays a small patch of the room without the thing (dark and lit, fading with the lights) once its flag is set. So several things in one room can be taken in any order. The mug and the plant share a table; each patch is made with the other one already gone, and kept off the other while it is still there. All three combinations were checked by eye.
- **How the patches were made:** `checks/rooms_take_patches.py`.
  - Some holes are filled from the picture beside them, row by row, so the lines that ran behind the thing stay sharp: the wall seam and door frame behind the plant, and the baseboard behind the tin.
  - The others are smoothed in from all sides, with any outline the thing hid drawn again: the tray table's rim, and the side table's edge behind the mug.
- **The cut-outs keep only what differs from the room behind**, so the floor between the slippers and the wall between the plant's leaves drop out. A little of the slippers' shadow stays.
- **Not perfect:** the tray's patch is a soft grey on the tray table; it reads as the table at game size, but not up close.
- **Checks:** `rooms_stardust_walk_test` checks that each patch shows only once its flag is set and hides again when it is cleared.
