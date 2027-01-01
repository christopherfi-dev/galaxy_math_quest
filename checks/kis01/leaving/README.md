# Leaving KIS · the flight, space and arriving somewhere

For the thread that takes over what happens after lift-off. Written by the Conductor (the KIS Station thread) on 31 December 2026. Read [AGENTS.md](../../../AGENTS.md) first, then this. Look other things up when you need them.

## Now · 1 January

**One job: [the trips from KIS to every galaxy](trip/README.md).** Metrica came first. Marc played it, asked for a number of planets in each galaxy with only one lit and named, and said “Go. Do that for every galaxy.” Then the ship got KIS's menu, with Messages and Coordinates: “Yes please. Continue”. Then a child could go inside the ship while flying: “Yes”, with Codex's conditions. Then all of it moved onto the children's newest game, with the full-screen Tally Station: “Yes”. It is a private copy, waiting for him to play. [What comes next to make it one game](trip/README.md#one-game-again). Patternox stays shut. Everything below stays paused.

## Now · 31 December

**Paused by Marc on 31 December. The full account, with what is still wrong, is in [REVIEW.md](REVIEW.md). Change nothing until he says so.**

**In a private copy, waiting for Marc. The children's link is unchanged.** Made with [private/make.py](private/make.py). It has two starts: a finished ship, and a child already in space under the old rule.

Marc chose **A, “for now”**: flying is free, and the rocks are a place to choose. He also asked for planets inside each galaxy, a repair of “getting a leaving places”, a look at Voltara, and a way from KIS to Tally Station.

| Part | What a child gets | Code |
|---|---|---|
| Space map | Five galaxies that look different. Tap one and fly in. The child's own painted ship does the flying. | [space.js](space.js) |
| Inside a galaxy | Its planets, each with its own look, name and one line. Tap one and the ship shrinks towards it. “Space map” goes back. | `SPIN` in space.js |
| Asteroid belt | One more place on the map. Ten sums, for those who want them. It gives what a forced flight used to give. | `spBelt` |
| Leaving | “Fly away” in the same corner on every world. Touching the ship asks the same question. | `wayWhat`, `wayAsk` |
| Tally Station | “Fly to Tally Station” at the flight desk. “Fly home to KIS Station” at Tally. | `depart` in [launch.js](../revision/launch.js), `tallyHome` |
| Voltara | Signs and things answer where you touch them. Pick the fruit and give it to the Gumblefish by touch. The river is no longer covered. | [space.py](../revision/space.py), `vHand` |
| The other worlds' paintings | Chronosia, Tamber and Tally Station are black screens on the children's link. The game looked in a folder that isn't there. **Release this together with the free choice, never the choice alone.** | [flight.py](../revision/flight.py) |

The planets' own jobs, sums, cards, saves and the battle rules are as they were. Pictures are in [art/](art/): galaxies and interiors are cut from Gemini's `M4.jpg`, the ship is the one from the Dock, and [bake.js](art/bake.js) draws the planets, the rocks, the trade beacon and a stand-in for Tally Station. The child's own painted ship stands on Voltara, Brindaro, Xylophora and the small worlds, instead of a red and white rocket. Chronosia and Tamber show no ship.

**Checked by AI players, not by children, and never on a real iPad.** Two rounds, by touch, at iPad size both ways up and at phone size. Games saved in the children's version were opened in this one, also in the middle of a flight, in the belt and on Voltara: nothing was lost. The repairs are the last part of [space.py](../revision/space.py).

### Words that changed. Marc hasn't approved them yet

| Where | Old | New |
|---|---|---|
| Flight desk | Your ship is ready to fly to Galaxy Numerix. | Your ship is ready to fly. |
| Before lift-off | Fly to Galaxy Numerix, then land on Voltara. Space rocks are in the way! Each right answer gets you past some. Be quick! | Where will you fly? Lift off to the space map and choose a galaxy. Or fly straight to Tally Station. It has gone quiet. Nobody answers its radio. |
| Belt | An asteroid belt rings every galaxy, all the way round. The only way in is through it. | Fly through the rocks? You don’t have to go in. Pilots fly through the belt to win cards and credits. |
| Leaving | To leave, type: fly. | Fly away from Voltara? You can come back any time. Everything here will be as you left it. |
| Zephyron | One planet waits here: Zephyron. It is not built yet. | Thick clouds hide Zephyron. Nobody can land there yet. |
| Planet lines | (none) | A city without light. · The sun has stopped. · Everything is measured. · A land of squares. · Its long day is ending. · Dark and quiet. After the child has helped: The city shines again. · The lights are on again. |
| Leaving Tally Station | Fly away | Fly home to KIS Station · Fly out to space · Stay here |
| Leaving a cave on Tamber | (none) | Way out |
| Bag, on a planet | Empty. Find things and take them. | Nothing from here yet. Your things from KIS are safe on your ship. |
| After the belt | You turn back. · The rocks close in. | You turn back to Galaxy Metrica. · The rocks close in. Your ship is pushed back to Galaxy Metrica. · Through the asteroid belt, in 31 seconds! You come out by Galaxy Metrica. |
| Small worlds | Planet B | Veta (Planet B) |
| A place in another galaxy | (it landed somewhere else) | Voltara is in Galaxy Numerix. Fly there first. |

### Is Voltara's side view right?

**Keep it.** It fills the screen better than any other world, also on a phone. What let it down was touch and leaving, and those are repaired in the private copy. Next, in this order: make the energy plan in the picture, let night fall with only the chosen places lit, then paint one street as a sample before painting the rest. What could prove this wrong: children still hardly touch anything there.

### Needs Marc

- **The Tally Station here is the old class one:** a small picture beside a typing box. His full-screen Build 07 has never been in this version. A trial showed that it can open with a KIS game and fly home. Real work is left: cards, battles and saves between the two, iPad upright, phone, and a bigger download.
- **Battles.** Free flight means fewer forced sums, so children who skip the belt earn fewer battles. The rule itself is unchanged.
- **Two sums on Voltara have two meanings.** 750 to the nearest hundred, and a fourth river stone that is always exactly halfway.
- **Zephyron.** The 2023 site puts it in Geometrica. On 1 December he moved it to the measurement galaxy.
- **Orrindell** was added by AI and has no pictures, so nothing opens it any more, except the teacher's own switch. Marc, 1 January: “Orindell shouldn't be a place we can visit right now.” In [the trips](trip/README.md) that switch is gone too. The children's game still has a way in.

### Seen, and left alone

Older than this work, and mostly his to decide:

- **Voltara:** two stones are blank though the words promise two numbers. The rock moves only for “push”. The zoo, park and pool are drawn as tower blocks.
- **Belt:** a wrong answer gets “Not that. Try again.” and no help. Touching every number in turn wins cards. Nothing says that a battle was earned.
- **The worlds:** Chronosia, Tamber and Tally are pictures in a black box, small on a phone. Xylophora and Brindaro look unfinished beside the painted planets.
- **Bag:** each world has its own. Things from KIS can't be used on a planet.
- **At KIS (the Conductor's):** the words at the runway window still speak of Voltara. Closing the game during Jo's welcome loses it. Rooms on the station map touch the edge.

## What Marc said, 31 December

> We need to fix the flying universal. I don't think they should have to go voltara rigth away. I made it every time they fly through space like do you like some addition problems it's kind of annoying. Should I can you start another thread and explain what it should do everything after they leave the KIS station what needs to look for the rules everything you understand make sure it understands. And easy work and the same way we've been doing even doing a good job lately fixing the right things and not doing too much make it so new thread. Start looojg at what happens when we leave. You can advise if if needed

He was dictating on his phone. How the Conductor reads it:

1. **Children choose where to fly.** No “Voltara first”.
2. **Ten sums on every trip are annoying.** What replaces them is still open. It's his choice.
3. **Start by looking** at what happens when a child leaves. Fix the right things. Don't do too much.

## What a child meets now

Flown on the children's version (`8474215d`) in a browser at iPad size, on 31 December.

1. In Launch Bay the flight console says “Fly to Galaxy Numerix, then land on Voltara. Space rocks are in the way! Each right answer gets you past some. Be quick!” Then the take-off plays.
2. [Space](pictures/space.jpg): “Tap a galaxy to fly there.”
3. Tap any other open galaxy and [the game says no](pictures/voltara-first.jpg): “Voltara is waiting for you. Fly to Galaxy Numerix first, and land on Planet Voltara.” Galaxy Patternox is closed for its own story reason. Leave that.
4. Tap Numerix and [the asteroid belt stops the ship](pictures/belt.jpg): ten sums in two minutes. It happens again on **every** flight to a galaxy. Only the way home is free. If time runs out, the ship doesn't get there.
5. Then the planet, the landing and [Voltara's meadow](pictures/voltara.jpg).

## These were his decisions. His new words replace them

- **Voltara first, then free** · agreed 21 November. The station's story points there.
- **The belt can't be bypassed** · 28 November: “it doesn't make any sense as students can just bypass it. Each time they wanna go to someplace they should have to do these 10 questions”. Search `INFO_FROM_MARC.md` for “asteroid belt”.

So the reasons behind them still matter: maths should not be easy to skip, and battles are earned by doing things.

## What hangs on them

- **Battles.** Two belt passes earn one battle ([the rule](../../../README.md#what-every-contributor-must-preserve), point 7). Battle rules are Marc's. Don't change them without asking.
- **Cards and credit.** A belt pass gives ¼ credit, and a card for the first pass at each level.
- **The story.** At KIS the child packs parts and power cells for Voltara's broken tower. Voltara can still ask for help. It just can't be a locked gate.
- **Children already in space** have `S.vFirst` in their saved game. They must be set free too.
- **Voltara keeps its mud rats and Chronosia its time wisps.** They share code with the belt. Marc hasn't mentioned them.

## The Conductor's advice on the sums

| | What changes | Cost |
|---|---|---|
| **A. Flying is free. The rocks become a place you choose to go** (my pick) | Tap and fly. Fly into the rocks when you want a card, credit or a battle. `practice` already does this, but only by typing it, or from Actions at Galaxy Numerix. | Small. Some children will fly past the maths, though each world has its own. |
| **B. Only the first trip to each galaxy** | Four belts in all, then free. | Small. The first trip still feels like a toll. |
| **C. A real pilot's decision instead** | For example, a route with enough fuel. | Bigger. It's a new maths task, so Marc has to play and approve it. |

A now. C later, if flying feels empty without the sums.

## Also seen, not asked for

Tell Marc about these. **Don't fix them until he says so.**

- After lift-off the game drops from the painted full-screen station to the old look: a typing box, a side desk and a “Mission report” table listing the maths and the corrections.
- The Bag says “Empty”, though the child packed things at KIS.
- On 11 December he asked to zoom into each galaxy and tap a planet, with the ship getting smaller as it flies in. No answer to the plan is on record. Search `INFO_FROM_MARC.md` for “zoom into each galaxy”.

**Not checked:** a phone, a real iPad, and whether every other world opens from the children's link and lets a child get home. Check the worlds before you open the gate. Children will go straight there.

## Where things are

- `revision/flight.html` is made by [flight.py](../revision/flight.py) from an older class version. **Never edit `flight.html` by hand.** Put changes in `flight.py`, or in a new file it uses. Build with `python3 -B build.py` in `revision/`. `--out FOLDER` builds somewhere else.
- In `flight.html`: `flyTo` has both the Voltara gate and the belt. `HAZON` is an on/off switch for the belt that already exists. `land` clears the gate. `GAL` lists the galaxies.
- The words before take-off are in `confirmFlight` in [launch.js](../revision/launch.js), changed again by [farewell.py](../revision/farewell.py). `depart` in `launch.js` sets the gate. These three are the only station code this thread should need.
- Lift-off carries the child's station game along as `S.kisHome`, and landing at KIS puts it back. If that breaks, a child loses the station. Test leaving, closing the game in space, and coming home.
- To start with a finished ship: “A finished ship” in [the private copy's start screen](../archive/2026-12-29-star-projector/private/make.py).

## Two threads, one game

- **The Conductor** keeps KIS Station: rooms, people, jobs, Tess, the ship's inside. Children are playing it now.
- **This thread** has everything from “Lift off” until the ship is back at the dock.
- Work on your own branch, started from `codex/tally-build-07`. Fetch that branch before you merge into it. Never force a push.
- **The children's link changes only after Marc says yes in your own thread.** Then follow [how the play copy is made](../playtest/README.md): merge, build, put the new hashes in `playtest/make.py`, and change only `docs/kis-play/` on the website branch. Every update makes each iPad download the whole game again, so put changes together.
- Give Marc a private copy to play first. Make your own. Leave “KIS private copy” to the Conductor.

## How this has worked well with Marc

- Look at the real thing first. Play it as a child would.
- One thing at a time. Fix what he named, tell him what else you saw, then stop.
- He's on his phone. Short, plain messages. Answer his question first. Give a choice with your pick, not a report.
- A few checks that fit the change. No long test runs. He judges by playing.
- Changing words? Show him the old and the new.

**Learned the hard way.** On 31 December a new function had the same name as an old one, and Target Practice died on the children's link. Nothing gave an error. Before a release, use every single thing your change could touch, including the ones you didn't mean to touch.

## First message to Marc

Look, then send him one short message: what happens now when a child leaves, the choice about the sums with your pick, and the few other things you saw. The free choice of galaxy is decided, so you can build that in a private copy while he thinks. Build nothing else before he answers.
