# Codex's last two Bag findings · 28 December 2026

[Codex's recheck](../2026-12-28-codex-bag-recheck/README.md) found three of the four Bag faults fixed and one partly fixed. Nothing was lost or doubled. Marc sent it with the advice to go on, with two corrections. Both are done. **Not published.**

Game commit `027c2bef`. [Three more fixes](../2026-12-28-three-fixes/README.md) came the same day, so Codex checks both together at `4a3acce4`, `Station.html` `fe0726a43e9f…`, `flight.html` `21ee52fd2b7b…` (not changed). Save layout 16.

## 1. String is always there

**Join with…** used to open on the Magnet's own page, so String could be on the other one. A child would think it wasn't there.

**Now every other thing in the Bag is on one screen,** as pictures with names. Nothing points to String. Finding it is still the child's own idea.

![Join with on a phone with 8, 14 and 22 things, and on an iPad with 22.](pictures/join.jpg)

The same screen opens for **Actions → Give** and **Actions → Use**. The open Bag itself still has pages, with each thing's words.

**Where pages can still come back:** a very small phone (320×568), or a phone held sideways, with about 20 things in the Bag.

## 2. The buttons stay still

On a phone the yellow bar pushed **Bag** down. Codex measured 29 pixels. It was up to 56 when the bar's words were long. Now the bar has a place kept for it, and **Cancel** sits beside the words.

![Before and now. The buttons no longer drop.](pictures/bar.jpg)

**The same slip in other places, also fixed:** My Ship and My Cards moved 14 pixels on a sideways iPad, and every button moved on a sideways phone.

On a sideways iPad, My Ship and My Cards still make room for the bar while the child is choosing. They come back to the same place.

## Players

Three AI players, one for each screen size, about 70 touches each, by touch and without seeing the code. They had jobs to do and weren't told what had changed. They played game commit `48eec6ca`.

**Both repairs held at all three sizes.** Every other thing was there after Join with. The yellow bar never moved the Bag button. All three counted the same Bag at the end as at the start, less Pip's card, plus the steel key they had pulled up.

They also found these. The first four are fixed in `027c2bef`. **No player has tried those fixes.**

| What they met | Now |
|---|---|
| All three: **Untie** says nothing, and the String is on another page | “You untie the string from the magnet. You have both.” Then Bag or Step back |
| Two: after tying, **Use** sits where Bag usually is, so a touch meant for Bag started Use | Bag comes first, as it does after any other pair |
| Phone: the **Page 2** button moves when it's touched. Upright iPad: a second page, with the first half empty | The page buttons stay still. An upright iPad shows 12 things, not 9 |
| Sideways iPad: the magnet on the toolbox said “The clips have no keyhole” | Only a key or a card gets that answer, there and at the ammo box. Anything else says “That didn’t work here.” |

![The page buttons on a phone, the new words for Untie, and 12 things on an upright iPad.](pictures/after-players.jpg)

**Noticed, not changed.** Marc decides these.

- A touch on Bag, My Ship or My Cards does nothing while a message is open. All three met this. Tally works the same way.
- Opening **Actions** moves the row of buttons, by up to 350 pixels on a sideways iPad. My Ship and My Cards have no Close button of their own.
- The magnet does nothing at the metal tool cupboard. “Metal should stick.”
- Pip says “You can keep the magnet”, and nobody had said it was his.
- “Magnet on string” and “the magnet and string” are one thing. So are Bag and Inventory.
- “No thanks. You keep it.” doesn't say who is talking.
- Hard words: Inventory, spanner, spokes, peer, generator.

## Checks

All 323 saved checks were run on the final version, `fe0726a43e9f…`. 322 passed. The other one, `d-join`, still expected Untie to go back to the Bag without a word. It passed once it expected the new words. KIS still walks, opens doors and takes taps the way Tally Station does (`tally-tests/same.py`).

The faults on this page were found by playing, not by a check, so passing them doesn't show that the game is good.

## Not checked

Real iPads and phones, Safari, and pupils.
