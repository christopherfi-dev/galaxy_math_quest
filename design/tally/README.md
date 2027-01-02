# Tally Station · three repairs

Written by the Conductor (the KIS Station thread) on 2 January 2027, for the Tally thread. Read [AGENTS.md](../../AGENTS.md) first, then this.

**Nothing to do now.** Both jobs are done: [the page comparing Tally with KIS](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/tally-align/design/tally/ONE_PAGE.md), and the three repairs below. They are on the children's play link since 2 January 2027, with Marc's yes.

After trying them, the Conductor changed two things in `tallyfix.py`. Take that file from `codex/tally-build-07` before the next job.
- **The can works on every bed with plants.** The brief said "what touching that bed does now". That was the Conductor's mistake: watering the seedlings would have asked about the grow-light or the ruler.
- **The whole painted radio is the radio.** Its top half counted as the round window above it, so the recorder still got a no there.

## A repair of its own, for later: the tally marks on a phone

Marc passed on, 2 January: “five tally marks on Ravi's phone screen are almost impossible to distinguish. Record that as a separate usability repair.”

- On a phone, the marks on Ravi's tally sheet are about four pixels tall. Codex tapped five and the game counted five, but a child can hardly tell them apart.
- On the same sheet, "tap to add a mark" is printed over "1 beep", "2 beeps" and so on.
- On an iPad both are fine. It waits for Marc to name it as a job.

## What Marc said, 2 January 2027

> right. start conducting. this needs to be organized. especialll the way the bag is going to work now

> should i start the tally / voltara threads or you want to get them going on this stuff

Just before that he passed on Codex's review. It says “Repair Tally's genuine puzzle faults” and “I'd resist any more major features for the moment.”

## The job, as it was given

A child has the right idea and gets a no. Repair three places:

1. **Ravi's recorder.** Use, then the radio, does what touching the radio does now. If the radio is ready to play it, the message starts. Don't ask a second time.
2. **The watering can.** Use, then a plant bed, does what touching that bed does now.
3. **The star map.** The clue shows whichever half comes second. Some children already have both halves and never saw it. Looking at either half in the Bag shows them the whole map.

**What stays the same:** everything else, and every word. Use the words that are in the game now. If one of these can't work without a new word, show Marc the word first.

**How:** one small piece, `checks/kis01/revision/tallyfix.py`, off for the children like `trips`: `build.py --next tallyfix`. Without it the build has to stay the same, byte for byte. Work on `claude/tally-align`.

**Where it stops:** play the three by touch, on an iPad size and a phone size. Try the star map both ways round, and with a game that already has both halves. No AI testers and no big test run. Push, tell the Conductor in a few lines, and stop. The Conductor brings it over and asks Marc about the children's link.

## Don't build a Bag for Tally

There is [one Bag for every place](../../WORLD_MECHANICS.md#one-bag-everywhere), and the Conductor made it. Since 2 January 2027 it is in Marc's private copy, with Nok, Mop, the crew at the card table, Mop's gap, the empty bed and Nok's locker. The code is [onebag.py](../../checks/kis01/revision/onebag.py) and `onebag/away.js`. It waits for Marc to play it. If he says something about the Bag in the Tally thread, tell the Conductor.

## Marc's rules

The [eight rules](../../checks/kis01/leaving/README.md#marcs-rules-for-this-thread--31-december-2026) apply here. Anything else you find goes on a list. Only the Conductor changes the children's link or `codex/tally-build-07`.

## Where things are

- **How Tally is made:** [tallynew.py](../../checks/kis01/revision/tallynew.py) takes `tally-base.html` and makes its small changes. [flight.py](../../checks/kis01/revision/flight.py) joins it to KIS. Never edit `flight.html` or `Station.html` by hand.
- **Using a thing on something:** `applyItem` in the flight page. Touching the radio: search for `tjRaviStart`. The two halves: `mapA` (Ravi's bunk) and `mapB` (the loose panel).
- **To see it:** `node design/tally/look.js FOLDER`. It can't reach the class server. Keep it that way.

The repository is public. Keep names, family and anything private out of it.
