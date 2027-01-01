# The trips: KIS Station to every galaxy

A private copy for Marc to play. It is **not** in the children's game.

**Metrica came first.** Marc named that job on 31 December 2026 and said yes to the plan: a new space map, one wormhole, and Metrica with its four safe planets lit and a few dark ones.

**Then every galaxy.** After playing it, on 1 January 2027, he wrote: “Numerix took me straight to voltara ?” and “But the galaxy should have like a number of planets, but only one of them is lit  up with the name on it”. He read the plan for Numerix and answered: “Go. Do that for every galaxy.” The worlds themselves, KIS, cards, battles and the children's link stay as they are.

**Then Zephyron.** It was lit at first. Asked if it should stay lit, he wrote: “No. I don't think it should be lit. Maybe have an exclamation warning symbol. It says like "possible planet. We are currently running tests" or something”.

**Then Orrindell.** Codex played `53d4cfb6`, typed “land on Zephyron” and landed on Orrindell, an unfinished test world made by AI. Marc: “Orindell shouldn't be a place we can visit right now.” The Conductor shut every way in, in the children's game too: `flight.py` on `codex/tally-build-07`. A game saved on Orrindell opens in space, in the same galaxy, with everything kept.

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

Most of them are in `KTW` at the top of `trip.js`. The belt's words are in `trip.py`. Marc has agreed to the belt's first line, and said yes to what Numerix says on arrival, what Zephyron says when tapped, and the ship menu's four (message, flying straight, Coordinates, no messages). He has seen the rest and hasn't said yet.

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
| The first time in space, and under Messages | (nothing) | Your radio picks up a distress signal. A computer voice says, "Help! This is Tally Station, in Galaxy Databa. Help!" You call back, but nobody answers. (Fly to Tally Station · Not now) |
| Flying straight to a place | (nothing) | You are taking the wormhole to Galaxy Databa. Then your ship will follow the coordinates to Tally Station. |
| Opening Coordinates | (nothing) | Your ship knows the way to these places. |
| Opening Messages when there are none | (nothing) | No new messages. |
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

    python3 -B build.py --next freeflight --out NEW      in checks/kis01/revision at d381a0a8: KIS with its new words
    python3 -B trip.py BUILD --station NEW/Station.html  the children's own version, with the trip put in
    python3 -B private.py BUILD OUT      Marc's private page, with its own saves
    node window.js BUILD                 only when a galaxy changes: what the ship's window shows. Then trip.py again

`trip.py` starts from the children's version (`CHILDREN`, now `d381a0a8`), not from this branch's paused work, so nothing else comes along. When the children get a newer game, change that one line. If the game changed in a place the trip joins, the builder stops there and shows it. The new Tally Station's 47 pictures travel as files and load when a child gets there. KIS is used as it is given, and only the ship's rooms change while the ship is in space. Without `--station` it is the children's KIS. What is in each galaxy is one table, `KTG`, and each wormhole is one row of `KTHOLE` with its picture in `KTWALL`. `bake.js` makes the pictures in `art/`. The galaxies and KIS are cut from the Gemini paintings of 30 December. The planets are drawn by code. Voltara, Tally Station and the beacon come from `../art`.

`things.js` asks KIS for the name, the one line and the picture of everything a child can carry, and writes `things.json` for the ship's Bag. Run it again when KIS gets new things: `node things.js NEW/Station.html`.

The save gets four new marks. `S.worm`: which wormholes this child has been through. `S.sos`: the distress signal has come in. `S.been`: the planets this child has landed on. `S.kisAboard`: the child is inside the ship in space. The ship's Bag only reads what KIS saved. It never writes there.

## What was checked

On a computer pretending to be an iPad and a phone, 1 January 2027. Not checked: a real iPad, and children.

**Metrica:** the trip out, all four dark planets, landing on all four worlds and leaving again, flying home and docking, Skip, the Menu and cards, closing the game in the wormhole and on Tamber, and the belt. After the belt's words changed: one look at the belt and one at the flight desk in KIS.

**Numerix, Databa and Geometrica:** how each looks at six screen sizes. Flying to each and home, landing on Voltara and leaving, docking at Tally Station and leaving, the trade beacon silent and open, a small trade world, a dark planet, Zephyron, classmates' ships (pretend ones: no class server), reduced motion, and closing the game in the wormhole. A game saved in the first private copy opens in this one: inside Numerix, inside Metrica and on Voltara. Cards, KIS, the Bag and the ship stayed the same. After Zephyron got its sign: how it looks and what a tap says at five screen sizes, and one look at Numerix. After Orrindell was shut: eight typed tries in Geometrica, two in each other galaxy and at KIS, the Actions list, the teacher's buttons, and a game saved on Orrindell in the first private copy. After the new words: Zephyron's on an upright iPad and three phone sizes, and Numerix's with the beacon silent and open.

**The ship's menu:** lifting off from inside KIS and getting the message. From the message to Tally Station and out again, then Coordinates to Voltara and home to KIS, on an iPad. Every button at five screen sizes. Also: “Not now”, tapping the sky while something is open, closing the game and coming back, Coordinates during a scan and from another galaxy, a planet joining the list after landing, a typed word, and the belt. A game saved in the earlier private copy opens in this one. “Start this again” on the private page used to bring the old game back when the page was opened twice in one tab. It starts again now. No errors came up. On the map, no name sits under the words or the buttons at any of the five sizes. On the smallest phone, Zephyron's name still touches a dark planet and the ship. Classmates' ships drift, so their names can cross a galaxy's name for a moment.

**Inside the ship:** the three checks Codex asked for, on an iPad both ways up and a phone.

1. *Going in and flying on.* From beside KIS and from all four galaxies. All three rooms, the shut door, both windows, the light, the Bag, Hint and every button at the pilot's seat. Fly comes back to the same place.
2. *Everything stays.* A spoon and a ball put on the shelf at KIS, then lift-off: not in the Bag in space, still on the shelf. Colours and the shelf changed in space, then another galaxy, then home to the cockpit at KIS: all as left. A spoon taken off the shelf is back in the Bag. By way of Tally Station: what the child took there, cards, secrets and coins were the same before and after.
3. *Closing and opening again.* Inside the ship, in the kitchen, and after flying on.

Also a child who never met Tess: going inside gives no key and starts nothing, and the cockpit at the Dock is still locked. And an iPad slowed down four times: a turning light shows while the ship opens.

**On the children's newest game:** one look at the end, on an iPad both ways up and a phone. From Launch Bay into space, the distress signal, the new Tally Station, out again by the ship, first time inside the ship, the pilot's seat, Fly, and home to Jo. Two games saved in the earlier private copy: one left at the old Tally Station, one closed inside the ship. Cards, rooms, people, the Bag and the ship stayed the same. All 47 new pictures load. On a full iPad both save lines show, nothing is lost, and the next try works.

## One game again

Codex, 1 January 2027: this copy was built on the older game, and the children had the new full-screen Tally Station. 54 of the 62 places where the trip joins the game still fitted. The other 8 did what the Conductor had already done, so they are gone. Marc's plan:

1. **Done:** this copy stands on the children's newest game, `d381a0a8`. “Yes”. While it was being built, the class log-in went on their link (`2d4fd2a9`). The trip builds on that version too, without a clash. The log-in is left out of the private copy, which must never reach the class server.
2. The Conductor puts the trip into the main build as a switch, off for the children. From then on there is one game, and a clash shows at once.
3. The Conductor tries the class log-in with it: ship, shelf and cards must come back on another iPad. From the code, the whole save travels: `S.worm`, `S.sos`, `S.been`, `S.kisAboard` and `myShip.space` too.
4. After Marc's yes it goes on for the children.

## The ship's menu

Marc asked for it on 1 January:

- “We could have [Tally] station be in databa. And that's a direct button they can click?” The menu in the ship “needs to be the simalar menu as when they're on KIS station”. “So they get messages and they could choose to go there then”.
- “Or do they need. Separate ship menu. should everything just be a direct travel with a button?”
- “Or they could choose to go to directly to a certain galaxy and explore”, or go straight to a known place because “I've sent their coordinates”, and “it'll tell you you are taking the worm hole to databa to go follow the coordinate points to tally station”.

He saw the plan, a drawing and the words, and answered: “Yes please. Continue”. An earlier idea from the same day, a tiny Tally Station beside KIS, gave way to this one.

**What a child sees:** KIS's dark bar, in the same place, with the ship's own buttons. It replaces the Menu button and the class game's white panel.

| Button | What it does |
|---|---|
| Bag | Shows what the child is carrying, with KIS's own pictures. In space they can only look. Before, it said “Empty” even with a full bag |
| My ship · My cards | The same as before, in KIS's colours. My ship also has Go inside |
| Messages | Tally Station's distress signal. It comes in by itself the first time a child is in space. “Not now” leaves it here with a red 1, until the child has docked at Tally Station |
| Coordinates | KIS Station, Voltara, Tally Station, and every planet the child has landed on. One tap takes the right wormhole and goes straight there |
| Hint | The same hint as before |
| ☰ | Typing, Actions, the word book, sound, music and the mission report |

To explore, a child still taps a galaxy. A button goes only to a place that somebody sent or the child has landed on, so exploring still matters. A computer voice calls, because Tally's own story says the station went quiet two days ago and nobody answers.

To make room for the bar, Metrica and Geometrica moved up a little on the map.

## Inside the ship while flying

Marc, 1 January: children should be able to walk around their own ship and look at things. He saw the plan and the words, and answered “Yes”. With it he passed on Codex's conditions:

- Tess's key and the locked cockpit at KIS stay as they are. Nobody gets the key for free, and Tess's story isn't finished for them.
- The pilot's seat stays interactive. Sitting down gives a choice to fly on. No extra controls yet.
- Everything a child changes stays exactly as they left it, wherever they travel.
- A spoon on the ship's shelf must not come back in the Bag in space. Codex found that fault.

**What a child sees:** tap your ship, or My ship, and then Go inside. It is the same ship as at KIS: cockpit, kitchen and bedroom, with their own paint, seats and shelves. The big window shows the galaxy they are in, or KIS if they are beside it. The way out is shut, because there is only space out there. In another galaxy the kitchen's round window shows stars. At the pilot's seat every button works, and Fly goes back to flying, at the same place. A game closed inside the ship opens inside the ship. Nobody needs Tess's key for this, because they are already flying. At KIS the cockpit is as locked as it was.

**What stays at KIS:** Tess, her surprises and her story don't move on while the ship is in space. Jo, Sam and Lou aren't aboard. Call Control and the station's map aren't in the ship's bar.

**The Bag.** In space it showed things that stand on the ship's shelf. That was this thread's own mistake: it looked for the shelf in the wrong place in the save. Now both Bags show the same things, also the ones from planets. Inside the ship a child can only look at those.

Marc has agreed to these words:

| Where | Old | New |
|---|---|---|
| Buttons | (nothing) | Go inside · Fly |
| The way out, in space | (it leads to the Dock) | There’s only space out there. The door stays shut. |
| The round window, in another galaxy | Earth! Everybody you know is on there. They all look very small. | Stars! Earth is too far away to see. |
| Drawing on that window | Haaaah. You draw a face in the mist. Now Earth is smiling. | Haaaah. You draw a face in the mist. Now the stars are smiling. |
| The pink light | Click! Pink! Jo looks over and raises one eyebrow. | Click! Pink! Everything looks like bubble gum. |

These came while building. Codex approved them. The plan for the newest game said these three stay as they are, and Marc answered “Yes”:

| Where | Old | New |
|---|---|---|
| Tapping the ship | (nothing) | Your ship, the Speedy Moon. (Go inside · Not now) |
| Above the buttons, and under Hint | The next job at KIS | Your ship, the Speedy Moon. Sit in the pilot’s seat to fly again. |
| The first time in the pilot's seat | You can see the whole Dock from up here. Jo hasn’t noticed you yet. | You can see Galaxy Metrica from up here. (or KIS Station) |

Codex didn't want eight-year-olds clearing an iPad's storage, and wrote a better line. Marc saw old and new, and answered “Yes”:

| Where | Old | New |
|---|---|---|
| A full iPad: going inside | There is no room to save. Make some space, then tap your ship again. | Your game couldn’t save. Ask a grown-up for help, then try again. |
| A full iPad: flying on | There is no room to save. Make some space before you fly. | The same line |

KIS says something like the old line in two more places: lifting off (“There is no room to save. Make some space before you fly.”) and docking (“There is no room to save. Make some space, then tap the station again.”). Those are the Conductor's.

At the pilot's seat, Jo and Sam answer through the window at KIS. In space the same lines stop before they come in.

**How it works.** The ship's rooms are in KIS's page, so Go inside opens that page. `aboard.js` and `aboard.css` are the part that wakes up there. `trip.py` puts them in, with each place where they join. They sleep until the save has `S.kisAboard`: where the ship is, and where the child stood at KIS before lift-off. Flying on takes it out again. `myShip.space` counts the turns of the seat's buttons in space, so KIS goes on where it was. `window.js` takes the five window pictures from the real flight: `node window.js BUILD`.

KIS used to check every walking route of the station each time it opened. That was most of the wait, and the Conductor took it out for everyone: `quickopen.py`. Stepping in takes about 2 seconds on a fast computer and 6 on one slowed down four times. Nobody has timed a real iPad.

## Next, waiting for Marc's yes: put things up anywhere

Nothing of it is built. Marc, 1 January: “Would be pretty cool if they could collect things from from their bag and stick them around their ship or pick up things from different planets and put them somewhere in their ship?”

Touch a thing in the Bag, then the place: a wall, the furniture or the floor. Tap it to take it back. This works for things from KIS and from the planets. On 27 December Marc decided that the Bag has no Put and no Drop. The child's own ship would be the one exception, so he has to say so. Codex suggests one special action, Display in my ship, only inside the ship, and a clear difference between treasures and things a child still needs for a problem.

Two shelves already hold four things from the KIS Bag. Things from planets that already have a painting: glow stone (Voltara), warm stone, Long Spring and the note in a bottle (Chronosia), the mended lantern, and the badge, walking stick, cocoa and star map (Tally Station). Some are needed later: the glow stone for the lantern and the warm stone for the tortoise. So a thing that is put up must be easy to take back, and a hint must not ask for it without saying it is in the ship. The leaf-print stone (Xylophora) and the FlavorBurst (Voltara) have no painting.

## Later: Scan

Nothing of it is built. Marc: “Or should it be like a scan and then choose to see like there's like a [comet] coming or asteroids and they choose to go there or avoid them?” “And then be like little stories each time”. It would show what is around the ship: a comet, asteroids, somebody to save, something strange. Each one is a little story, and the child goes closer or stays away. Marc sees the stories first.

## Written down, not fixed

- When Zephyron is built, its sign goes and it lights up like the others: take `sign` and `dark` off its row in `KTG`, and give it a name, a colour and a landing.
- From Codex's review, for the pilot's seat later: reading messages, choosing coordinates and scanning. Planets seen through the window can't be tapped yet.
- While a child is inside the ship, classmates see them at KIS.
- If Tess is waiting in the cockpit and the child lifts off without going in, she isn't aboard in space. Her story waits at KIS.
- KIS's own Bag doesn't show things from the planets. Typing their names inside the ship isn't understood. Tapping them is.
- The suit a child picks in the ship's locker may not show on the planets.
- The ship's name is a little too long for its plate in the cockpit. Inside the ship, Practice under My cards only says how to fly again.
- In space the ship is always cream and orange, also when the child painted it green or purple inside. Code can do this, without a new picture.
- Marc, 1 January: “Do we need any more images from Gemini?” In space, yes. Tally Station and the trade beacon are flat drawings by code, beside painted galaxies, a painted KIS and a painted ship. The planets are code too, and small (220 to 560 pixels). Gemini could paint Tally Station dark and lit, the beacon, the six worlds and the four dark planets. If planets should turn slowly one day, ask for each surface as a flat map, which the game wraps round a ball. Nothing is ordered yet.
- Ossaline, another unfinished world, still opens when someone types “teacher ossaline”.
- An idea, shown to Marc and not built: a second tap on Zephyron could find the Levitiger, the floating cat on his 2023 page.
- From Codex's review, for later: the dark planets are the same four kinds in every galaxy. Each galaxy could have its own strange reasons.
- After a child has mended Tally Station's power, the words in space still say it is dark and quiet.
- In the children's game, Voltara's city lights show from space even while the city is dark.
- At Voltara, the Actions list still calls the belt “belt practice”.
- The belt still shows the old drawn rocket, not the child's painted ship. The film of landing on Voltara shows the old trade beacon.
