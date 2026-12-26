# KIS rooms · the five repairs · 26 December 2026

[Codex's audit](../2026-12-26-codex-audit/README.md) · [KIS history](../README.md) · [Brief for the recheck](../../CODEX_CHECK.md)

**All five findings are repaired and waiting for Codex to recheck.** Marc, 26 December: “Ready means these faults are fixed.” “Make the fixed. Then we send it to codex to check.” The numbers below are the audit's numbers. The code is one file, [auditfix.py](../../revision/auditfix.py). The touch test for all five is [audit.py](../../revision/play-tests/play/audit.py).

## 1. Firefly's sum is true

**Arrival Dock.** Try 20 at Shield power. The sum now says **65 + 20 = 85**, and the goal, 95, stays in the picture. The next number the child types brings back = 95. Reloading or asking for help keeps the sum true.

![Before, 65 + 20 = 95. Now, 65 + 20 = 85 with the goal still 95.](sum.jpg)

## 2. Actions and Bag agree

**Everywhere.** The Bag row under Actions now reads the same list as the Bag button. Up to five things show. With six or more, four show and a button gives the count of the rest, as Tally's does. Tap a thing to open it. It says “Your bag is empty.” only when it is.

![Before, the row said the bag was empty. Now it lists the paper bird and the photo.](bag.jpg)

## 3. The menu folds after a choice

**Everywhere.** Choose Sit and the menu folds, as in Tally. The chair is in view and “sit · Tap a person or object ×” stays ready. Opening the menu again keeps the word waiting, so a child can still choose a thing from the list.

![Before, the menu covered the chair. Now it folds and the chair shows.](menu.jpg)

## 4. Boots stay on the floor

**Arrival Dock, Shield Bay, Crawl Tunnel and Old Store.** Codex found this in Shield Bay. The same old floor outline was in three more rooms, so all four were redrawn along the painted edge. In Shield Bay the cadet now stops on the floor below the crew pictures. In the Dock the cadet can still walk behind and between the crates and the ship.

![Shield Bay, Crawl Tunnel and Old Store, before and now.](walls.jpg)

**Older saves.** Anyone saved on a wall, or anything dropped there, steps onto the floor nearby. A close grid of standing spots from the last build and an older one (about 4,800 in the Dock and 9,000 in each other room) was tried. All land on the floor, and none are cut off. This is save layout 15.

## 5. Pip notices his card

**Engine Bay.** Use the key card on the red cupboard. Pip turns and says the line he already had: “You found my key card before I even asked! Can I have it back? I need to open the tool cupboard.” The child gives it to him. The cupboard does not open by itself and the card stays safe until then.

![Before, the card went back in the bag. Now Pip asks for it.](pip.jpg)

**One line changed, with Marc's agreement (“it's fine”).** When a thing doesn't work somewhere:

| Before | Now |
|---|---|
| You put it back in your bag. | That doesn’t work here. You keep it in your bag. |

## Checks

| What | Result |
|---|---|
| The whole saved set, 210 checks | All passed on the first run, on `8221a4a1efa8…` |
| New in that set: each of the five by touch, at 1180×745, 820×1180 and 390×760 | 27 runs, all passed |
| New in that set: saves from the last build and an older one, in the four repaired rooms | 8 runs, all passed |
| Every door, both ways, at all three sizes | Passed |
| [same.py](../../revision/tally-tests/same.py), the room code against the Tally demo | Passed. No new differences |
| The published page | The live file is `6adb11695c99…`, the same file the checks used. Each of the five also passed by touch on the live page, at one size each |

The game commit is `ccb604cb`. `Station.html` is `8221a4a1efa8…` and `flight.html` has not changed.

**Found and fixed while testing.** The first Dock floor left a pocket beside the crates where a tap did nothing. The outline now goes round the crates. The first version of the older-save steps missed 7 to 49 spots in the Dock. Now none are missed.

**Published 26 December:** [play it](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/rooms/?v=70144916). Only `docs/kis-dev/rooms/index.html` changed on the site.

## Not checked

- A real iPad, live play between classmates, and class logins.
- Pupils. Nobody in the class has tried this build.

## Noticed, not changed

- When the cadet talks to the little robot in Shield Bay, they stand close beside it and face the wall. They faced the wall before this work too.
- Codex thought the Dining Hall booth looks small beside Lou. That is Marc's call.
- The shared starter, [mechanics/shell.js](../../../../mechanics/shell.js), still keeps the menu open after a choice. A new room built from it would need repair 3.

**Marc also decided:** students can start over when the new KIS replaces the old one, because “The activities are all new.” Nothing in the class game has changed.
