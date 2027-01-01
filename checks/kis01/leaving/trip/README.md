# The trips: KIS Station to every galaxy

A private copy for Marc to play. It is **not** in the children's game.

**Metrica came first.** Marc named that job on 31 December 2026 and said yes to the plan: a new space map, one wormhole, and Metrica with its four safe planets lit and a few dark ones.

**Then every galaxy.** After playing it, on 1 January 2027, he wrote: “Numerix took me straight to voltara ?” and “But the galaxy should have like a number of planets, but only one of them is lit  up with the name on it”. He read the plan for Numerix and answered: “Go. Do that for every galaxy.” The worlds themselves, KIS, cards, battles and the children's link stay as they are.

**Then Zephyron.** It was lit at first. Asked if it should stay lit, he wrote: “No. I don't think it should be lit. Maybe have an exclamation warning symbol. It says like "possible planet. We are currently running tests" or something”.

**Then Orrindell.** Codex played `53d4cfb6`, typed “land on Zephyron” and landed on Orrindell, an unfinished test world made by AI. Marc: “Orindell shouldn't be a place we can visit right now.” In this copy every way in is shut: typed words, the Actions list, the teacher's button and the teacher's typed shortcut. A game saved on Orrindell opens in space, in the same galaxy, with everything kept. It is one block in `trip.py`. Take the block out to open Orrindell again.

His eight rules for this thread are in [the page above](../README.md) on the main development branch. Read them before the next job.

## What a child sees

KIS is in the middle with five galaxies round it. Tap any of them and fly: no sums on the way. The galaxy's wormhole pulls the ship in. Then the ship scans the galaxy. What is safe lights up and shows its name. Four other planets stay dark. Tap one and it says why nobody can land. The first time through a wormhole takes about five seconds. After that it is shorter and has a Skip button. The way home goes through the same wormhole.

| Galaxy | On the walls of its wormhole | Lit, with its name |
|---|---|---|
| Metrica | measuring tapes | Chronosia, Brindaro, Xylophora and Tamber, as Marc played it |
| Numerix | 1 to 100, ten numbers in every ring. On the way home they go down | Voltara. The trade beacon floats near it |
| Databa | bar graphs. The tally marks under each bar say the same number | Tally Station. No planet there is safe |
| Geometrica | cut glass. Every ring of shapes has one side more, from 3 to 10 | nothing. Zephyron stays dark and carries a yellow warning sign: “Possible planet. We are currently running tests.” |
| Patternox | none: its wormhole is broken and stays shut | nothing yet |

Zephyron's picture follows Marc's 2023 page: fields of singing grass, and a drink that changes from mango to blueberry. Classmates' ships are inside the galaxies too, so a child can still ask for a battle there. Voltara's city lights show from space only after the child has turned some on. The asteroid belt is still on the map, for those who want it.

## Words that are new

Most of them are in `KTW` at the top of `trip.js`. The belt's words are in `trip.py`. Marc has agreed to the belt's first line, and said yes to what Numerix says on arrival and what Zephyron says when tapped. He has seen the rest and hasn't said yet.

| Where | Old | New |
|---|---|---|
| Arriving at Numerix | Galaxy Numerix. One planet shines here: Voltara. A trade beacon floats beside it. Tap the planet to land. Or tap the beacon to trade. | Galaxy Numerix. Your ship scans every planet. Only Voltara lights up. It has air you can breathe and ground you can walk on. Tap it to land. With the beacon open, the end is: Tap it to land, or tap the trade beacon to trade. |
| Arriving at Databa | Galaxy Databa. A maze bursting with cosmic facts! Tally Station floats here, dark and quiet. A mission called Operation Stardust waits inside. Tap the galaxy again to dock. Or type: dock. | Galaxy Databa. Your ship scans every planet, and not one of them is safe. But Tally Station floats here, dark and quiet. A mission called Operation Stardust waits inside. Tap the station to dock. |
| Arriving at Geometrica | Galaxy Geometrica. A universe of wild shapes! One planet waits here: Zephyron. It is not built yet. | Galaxy Geometrica. Your ship scans every planet, and none of them light up. But one is a possible planet: Zephyron. You can't land yet. |
| On Zephyron | (nothing) | Possible planet. We are currently running tests. |
| Tapping Zephyron | (nothing) | Your radio picks up a strange sound from Zephyron. Is that singing? Your scanner finds huge fields of grass, waving in the wind. We are currently running tests, so you can't land yet. |
| Hint at Numerix | Tap the planet to land on Voltara. With the beacon open: Tap the trade beacon to trade. Or tap the planet to land on Voltara. | Tap Voltara to land. With the beacon open: Tap the trade beacon to trade. Or tap Voltara to land. |
| Hint at Databa | Tap the galaxy again to dock. Or tap another galaxy to fly there. | Tap Tally Station to dock. |
| Hint at Geometrica | Tap a galaxy to fly there. | You can't land here yet. |
| After every hint inside a galaxy | (nothing) | To see all the galaxies, tap Space map. |

The dark planets say one of four things, the same in every galaxy: no air, melted ground, all cloud, or frozen air.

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

`trip.py` starts from the children's version (`fc542726`), not from this branch's paused work, so nothing else comes along. KIS is used exactly as it is given. Without `--station` it is the children's KIS. What is in each galaxy is one table, `KTG`, and each wormhole is one row of `KTHOLE` with its picture in `KTWALL`. `bake.js` makes the pictures in `art/`. The galaxies and KIS are cut from the Gemini paintings of 30 December. The planets are drawn by code. Voltara, Tally Station and the beacon come from `../art`.

The save gets one new mark, `S.worm`: which wormholes this child has been through.

## What was checked

On a computer pretending to be an iPad and a phone, 1 January 2027. Not checked: a real iPad, and children.

**Metrica:** the trip out, all four dark planets, landing on all four worlds and leaving again, flying home and docking, Skip, the Menu and cards, closing the game in the wormhole and on Tamber, and the belt. After the belt's words changed: one look at the belt and one at the flight desk in KIS.

**Numerix, Databa and Geometrica:** how each looks at six screen sizes. Flying to each and home, landing on Voltara and leaving, docking at Tally Station and leaving, the trade beacon silent and open, a small trade world, a dark planet, Zephyron, classmates' ships (pretend ones: no class server), reduced motion, and closing the game in the wormhole. A game saved in the first private copy opens in this one: inside Numerix, inside Metrica and on Voltara. Cards, KIS, the Bag and the ship stayed the same. After Zephyron got its sign: how it looks and what a tap says at five screen sizes, and one look at Numerix. After Orrindell was shut: eight typed tries in Geometrica, two in each other galaxy and at KIS, the Actions list, the teacher's buttons, and a game saved on Orrindell in the first private copy. After the new words: Zephyron's on an upright iPad and three phone sizes, and Numerix's with the beacon silent and open.

## Next, waiting for Marc's yes: Tally Station beside KIS

Nothing here is built. Marc, 1 January: “tally station should be a direct link when we leave KIS station”, with a message from there, a distress signal or “help or something”, and it should appear as “a Tiny thing in the galaxy where the KIS station is”.

- **Changes:** Tally Station leaves Galaxy Databa and sits beside KIS, tiny, with a flashing red light. A child who leaves KIS gets its distress signal. One tap flies straight there, with no wormhole. The light stops when the child gets Tally's power back on.
- **Stays the same:** everything inside Tally Station, the wormholes, the other galaxies and the children's game. A child can still choose a galaxy first.
- **Stop** when Marc can fly from KIS to Tally Station and back in his private copy.
- **The cost:** Galaxy Databa has only dark planets for now. Marc's 2023 page put Operation Stardust in Galaxy Databa. The end of Tally's story still points there (the pull, and the crew's journey home), so those words can stay.

| When | Now | New |
|---|---|---|
| Leaving KIS, until the child has been to Tally Station | You are in space. Earth needs a new home, and your ship can search for one. Tap a galaxy to fly there. | Your radio picks up a distress signal. A computer voice says, "Help! This is Tally Station. Help!" You call back, but nobody answers. Tap Tally Station to fly there. Or tap a galaxy to search for Earth's new home. |
| Arriving in Galaxy Databa | Galaxy Databa. Your ship scans every planet, and not one of them is safe. But Tally Station floats here, dark and quiet. A mission called Operation Stardust waits inside. Tap the station to dock. | Galaxy Databa. Your ship scans every planet, and not one of them is safe. You can't land here yet. |
| The hint in Galaxy Databa | Tap Tally Station to dock. | You can't land here yet. |
| Leaving Tally Station | You undock from Tally Station. Galaxy Databa glows around you. | You undock from Tally Station. The KIS Station is close by. |
| The hint beside KIS | Tap the KIS Station to dock. Or tap a galaxy to fly there. | Tap the KIS Station or Tally Station to dock. Or tap a galaxy to fly there. |
| Typing “dock” in a galaxy | Tally Station is in Galaxy Databa. Fly there first. To go into the KIS Station, fly there and dock. | Tally Station is close to the KIS Station. Fly to the KIS Station first. Then dock. |

A computer voice calls, because Tally's own story says the station went quiet two days ago and nobody answers. On the smallest phones the new message covers the two lower galaxies, so that needs care.

## Written down, not fixed

- When Zephyron is built, its sign goes and it lights up like the others: take `sign` and `dark` off its row in `KTG`, and give it a name, a colour and a landing.
- **The children's game still has the way in to Orrindell.** In Geometrica, typing “land” or “land on Zephyron” goes there, and so does the Actions list. The Conductor changes that game, after Marc's yes.
- Ossaline, another unfinished world, still opens when someone types “teacher ossaline”.
- An idea, shown to Marc and not built: a second tap on Zephyron could find the Levitiger, the floating cat on his 2023 page.
- From Codex's review, for later: the dark planets are the same four kinds in every galaxy. Each galaxy could have its own strange reasons.
- After a child has mended Tally Station's power, the words in space still say it is dark and quiet.
- In the children's game, Voltara's city lights show from space even while the city is dark.
- At Voltara, the Actions list still calls the belt “belt practice”.
- The belt still shows the old drawn rocket, not the child's painted ship. The film of landing on Voltara shows the old trade beacon.
