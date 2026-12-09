# Painted Chronosia, step 2: the plan (the builder's working notes)

**Date:** 9 December 2026. **Go:** the main thread, 9 December ("Go for step 2, version 126, for the preview").
Marc's decisions of 9 December are at the end of `INFO_FROM_MARC.md` and in the main thread's message (no ship drawn; the boat held by a time spell, "Engine Core level six"; the White Arch still his).

## The idea

The game's Chronosia logic stays as it is: map squares (`C().x`, `C().y`), places (`C().at`), `FINDS.chrono`, `CSC`, `actChrono`. The painted screens are a **view over it**:
- each outdoor screen stands for a map square; each find on a screen is acted on from its own stand square (`fStand`), so `fNear` holds;
- each place you step into is a `CSC` place (`tower`, `quake`, `hall`, `grove`, `cave`, `shop`, `stair`); Cougar Rock (`ridge`) is the Cave Mouth's rock;
- a tap on a painted thing runs the game's own look, use, talk or take, with the touching rules (one tap looks; at most two buttons; a clear secret: "Try something from your Bag");
- typed words still work: directions follow the screen's ways out; "go to tower" takes the child to that screen; finds answer when they are on this screen.
Numbers, answer checks, tasks and task lines do not change.

## Steps (commit after each)

A. **The rooms piece runs twice in one page** (shared code; tell the painted rooms thread and the Stardust builder):
   `GMQRoomsMake(host)`; `GMQRooms = GMQRoomsMake()` as before; filter ids get the host's prefix; the stage is tagged with its world;
   rooms are built when first needed (`HOST.lazy`): the screen the child is in and the screens next to it.
B. **The game's Chronosia host** (`CPAINT`): the stage in `#tallyview` (the same box, the same scoped styles); state in `C().pr`;
   `HOST.spot`, `HOST.shut`, `HOST.arrive`, `HOST.propOn`, `HOST.drawOn`, `HOST.say`; the painted view replaces the map of squares
   and the side-view places; the old map opens as the **big map** (a button), with the mist.
C. **Taps and words:** the table of spot to action; the visible-things list as typed looks (and taps on things that are not spots).
D. **Saves:** a 124.21 or 125.1 save opens where the child was: `C().pr` made from `C().at`, `C().x`, `C().y`.
E. **Faces from decision 12:** papers on the round table, the note on the meter's post, the tin box's number lock, the spring's label, the portal's dial.
F. **Lines to the main thread as DRAFT:** leaving without a ship; the boat (time spell) before the find, the find's open line, after; ringPost; the Watcher and the baker with no he or she; "gears turn on every wall".
G. **Version 126**, tests (the brief's list, plus `checks/chronosia_painted_test.js` with saves), pictures at three sizes, the send-back.
