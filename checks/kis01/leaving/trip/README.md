# The trip: KIS Station to Galaxy Metrica

The first galaxy trip, as a private copy for Marc to play. It is **not** in the children's game. He named this job on 31 December 2026 and said yes to these three lines:

1. **What changes:** the space map, one wormhole, and Metrica with its four safe planets lit and a few dark ones. The picture fills the screen while you fly.
2. **What stays the same:** KIS, the worlds themselves, cards, battles and the children's link.
3. **Where it stops:** new words shown first, then a private copy to play. No other galaxy until he has tried it.

His eight rules for this thread are in [the page above](../README.md) on the main development branch. Read them before the next job.

## What a child sees

KIS is in the middle with five galaxies round it. Tap any of them and fly: no sums on the way. Metrica's wormhole pulls the ship in and measuring tapes wind along its walls. Then the ship scans the galaxy. Chronosia, Brindaro, Xylophora and Tamber light up, because people can breathe and walk there. Four other planets stay dark. Tap one and it says why nobody can land. The first wormhole takes about five seconds. After that it is shorter and has a Skip button.

Patternox's wormhole stays broken. The asteroid belt is still there, for those who want it.

## Words that are new

All of them are in `KTW` at the top of `trip.js`, apart from the belt's first line, which is in `trip.py`. The belt used to say "An asteroid belt rings every galaxy, all the way round. The only way in is through it." That is no longer true, so it now says "You don’t have to go in. Pilots fly through the belt to win cards and credits." Marc has still to agree to the words.

## How to make it

    python3 -B trip.py BUILD             the children's own version, with the trip put in
    python3 -B private.py BUILD OUT      Marc's private page, with its own saves

`trip.py` starts from the children's version (`fc542726`), not from this branch's paused work, so nothing else comes along. KIS is left exactly as it is. `bake.js` makes the pictures in `art/`. The galaxies and KIS are cut from the Gemini paintings of 30 December. The four dark planets are drawn by code, the same way as the planets a child can land on.

The save gets one new mark, `S.worm`: this child has been through that wormhole.

## What was checked

On a computer pretending to be an iPad (both ways up) and a phone (both ways up), 1 January 2027: the trip out, all four dark planets, landing on all four worlds and leaving again, flying home and docking, Skip, the Menu and cards, closing the game in the wormhole and on Tamber, the belt, and the other four galaxies. Cards, KIS and the ship stayed the same. Not checked: a real iPad, and children.

## Written down, not fixed

- KIS's flight desk still says "Fly to Galaxy Numerix, then land on Voltara. Space rocks are in the way!" Neither is a must any more. KIS belongs to the Conductor.
- Voltara's close view and the belt still show the old drawn rocket, not the child's painted ship.
- Geometrica has no planet to land on yet.
