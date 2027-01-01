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

Most of them are in `KTW` at the top of `trip.js`. The belt's words are in `trip.py`. Marc has agreed to the belt's first line. He hasn't said yet about the other new words.

On 1 January he typed: "I agreed to this 'One example is the asteroid belt, which now says "You don't have to go in. Pilots fly through the belt to win cards and credits."' Update Anything that contradicts it". So these changed too, because they said the belt is in the way, or only practice:

| Where | Old | New |
|---|---|---|
| Belt, first words | An asteroid belt rings every galaxy, all the way round. The only way in is through it. | You don’t have to go in. Pilots fly through the belt to win cards and credits. |
| Belt, heading | A practice run | Fly through the rocks? |
| Belt, label on the picture | Practice run | (gone) |
| Flying to the belt (two places) | You steer into the asteroid belt, for practice. | You fly to the asteroid belt. |
| Turning back | You leave the practice run. | You turn back. |
| Typing something at the belt | An asteroid belt is in the way. Tap Go!, or Turn back. | You are at the asteroid belt. Tap Go!, or Turn back. |
| Looking at the belt | To fly in for practice, type: practice. | To fly in, type: practice. |
| Grown-ups' page | Fly to Galaxy Numerix and land on Voltara. | Choose any galaxy to fly to. |
| Grown-ups' page, the belt | On, every flight to a galaxy passes through 10 quick questions in 2 minutes, at the level the cadet is ready for (to Galaxy Numerix, adding within 20 at most). The way home to the station is always clear. Off, on this iPad only: flights skip the belt. | On, it is a place on the space map: 10 quick questions in 2 minutes, at the level the cadet is ready for. Nobody has to fly through it. Off, on this iPad only: it isn’t on the map. |

KIS has its own new words for this, written by the Conductor: `checks/kis01/revision/freeflight.py` on `codex/tally-build-07`. Marc's private copy has them.

## How to make it

    python3 -B build.py --next freeflight --out NEW      in checks/kis01/revision at b9c786d7: KIS with its new words
    python3 -B trip.py BUILD --station NEW/Station.html  the children's own version, with the trip put in
    python3 -B private.py BUILD OUT      Marc's private page, with its own saves

`trip.py` starts from the children's version (`fc542726`), not from this branch's paused work, so nothing else comes along. KIS is used exactly as it is given. Without `--station` it is the children's KIS. `bake.js` makes the pictures in `art/`. The galaxies and KIS are cut from the Gemini paintings of 30 December. The four dark planets are drawn by code, the same way as the planets a child can land on.

The save gets one new mark, `S.worm`: this child has been through that wormhole.

## What was checked

On a computer pretending to be an iPad (both ways up) and a phone (both ways up), 1 January 2027: the trip out, all four dark planets, landing on all four worlds and leaving again, flying home and docking, Skip, the Menu and cards, closing the game in the wormhole and on Tamber, the belt, and the other four galaxies. Cards, KIS and the ship stayed the same. Not checked: a real iPad, and children.

After the belt's words changed: one look at the belt (open it, turn back) and one at the flight desk in KIS.

## Written down, not fixed

- At Voltara, the Actions list still calls the belt "belt practice".
- Voltara's close view and the belt still show the old drawn rocket, not the child's painted ship.
- Geometrica has no planet to land on yet.
