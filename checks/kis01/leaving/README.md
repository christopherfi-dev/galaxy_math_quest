# Leaving KIS · the flight, space and arriving somewhere

For the thread that takes over what happens after lift-off. Written by the Conductor (the KIS Station thread) on 31 December 2026. Read [AGENTS.md](../../../AGENTS.md) first, then this. Look other things up when you need them.

## Now · 31 December

**In a private copy, waiting for Marc. The children's link is unchanged.** Made with [private/make.py](private/make.py). It has two starts: a finished ship, and a child already in space under the old rule.

- **Any open galaxy first.** The gate is gone, also for children already in space. The ten sums are still there. What replaces them is Marc's choice.
- **Words at the flight desk.** “Your ship is ready to fly to Galaxy Numerix.” is now “Your ship is ready to fly.” “Fly to Galaxy Numerix, then land on Voltara.” is now “Choose a galaxy on the space map.” A returning pilot already heard that one.
- **The other worlds have their paintings.** On the children's link, Chronosia, Tamber and Tally Station are black screens, because the game looks for `rooms/img/` in a folder that isn't there. `flight.py` now points to the website's own folder. **Release this together with the free choice, never the choice alone.**

Tried in a browser: Voltara, Chronosia, Tamber, Xylophora, Brindaro and Tally Station all open, reopen and get home. Spread over iPad size both ways and a phone, not every world on every size. A second trip keeps the station and Tally progress. **Not tried:** a real iPad. The private copy uses the smaller paintings.

Seen, not fixed:

- **Leaving a world is hidden.** Tapping the ship on Voltara only describes it. The way out is under Actions, or typing “fly”. At Galaxy Numerix the way home is under Actions too.
- **A pretend cadet's ship can drift over a galaxy** and catch the tap: “Another cadet.” It happened at Databa.
- **Galaxy Geometrica** says its planet isn't built yet, but Actions offers “land on Orrindell”, an unpainted placeholder.
- The child's own painted ship becomes a plain red and white rocket in space.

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
