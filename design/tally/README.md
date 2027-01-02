# Tally Station · compare it with KIS, then one page for Marc

Written by the Conductor (the KIS Station thread) on 2 January 2027, for the thread that takes on Tally. Read [AGENTS.md](../../AGENTS.md) first, then this.

**This job changes nothing.** Play both stations, think, write one page, stop.

## What Marc said, 2 January 2027

> I need another thread on Max thinking looking at tally station and making sure that it's walking and it's bags and it's menu aligned with KIS station now?

> So we need it to analyze first before making any changes

KIS Station as it is now is the model. Tally is the one to compare with it.

## Marc's rules

The [eight rules](../../checks/kis01/leaving/README.md#marcs-rules-for-this-thread--31-december-2026) for the flight thread apply here too. The ones that matter most for this job:

- “Look”, “check” and “analyse” mean tell him. They never mean fix.
- Three things only: walking, the Bag and the menu. Anything else you notice goes on a short list at the end. Don't look into it.
- No AI testers and no big test runs. Play it yourself.
- Don't change the game, the children's link, `codex/tally-build-07`, `claude/leaving-kis` or `claude/voltara`.
- When the page is written, stop. He chooses what happens next.

## Which Tally

The one children fly to from KIS, in their own ship, on the [play link](https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/). It's inside `checks/kis01/revision/flight.html`. The [Tally demo](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) is a separate, older copy. Leave it out of the comparison.

## What he has already decided

- **Walking and doors:** KIS was built to walk exactly as Tally does. “We are supposed to be using the mechanics from Tally demo for everything” (26 December). So expect small differences, from what KIS changed since.
- **The Bag:** KIS, not Tally. “I could touch an item and I could merge your items together and I could choose to give or use an item and touch the thing. I think that's the one thing with the tally station was not good.” “There's no need to actually drop anything ever?” (27 December). Use is one try, then it's finished: “You don't keep tapping”.
- **When a try does nothing:** “That didn't work here.” Never “You can't do that” (28 December).
- **The menu:** “We need to make the menu mostly the same” (1 January, about every place).

## What the Conductor saw

A quick look at the first screen of each, on an iPad and a phone, with a made-up game. I didn't play Tally through. Check it, and say where it's wrong.

| | KIS now | Tally now |
|---|---|---|
| Buttons on the bar | MY SHIP, MY CARDS, Bag, Call Control, Hint, Actions ▾, ☰ | Bag, Call Control, Hint, Actions ▾, ☰ |
| Behind ☰ | Mission, Word Book, Join my class, Sound, Music | The same, plus MY SHIP and MY CARDS |
| Touch a thing in the Bag | Give, Use, and Join with or Untie | Look, Use, Put, Drop |
| Things in the Bag | Each has a picture | Words only |
| A try that does nothing | “That didn't work here.” | “That doesn't work here. You keep it in your Bag.” |
| Work for the iPad on every frame | Less, since an older iPad was slow (31 December) | More. That repair never reached Tally |
| Whose things are in the Bag | The child's KIS things | Only things found on Tally. The KIS things wait at KIS. I found no words that tell a child so |

On an iPad held sideways, Tally's ☰ also opened on top of Mission Control's words.

## The one page

Save it as `design/tally/ONE_PAGE.md` on the branch `claude/tally-align`. Plain English, short sentences, with a few pictures of the two stations side by side. Play on an iPad sideways (1180×745), an iPad upright (820×1180) and a phone (390×745). Answer these, in this order:

1. **The answer first.** How close are they today? What would a child who knows KIS trip over on Tally?
2. **Walking.** Do the same things in both: tap the far floor, tap behind furniture, tap a person and a thing, go through a side door and a back door, try a locked door, change your mind halfway. Where does the cadet stop, which way do they face, and how long does it take? Time it. Don't judge it from the code alone.
3. **The Bag.** List every thing a child can carry on Tally: where it's found, what it's for, and which word finishes the job today (Give, Use, Put or Drop). Then say whether the KIS way would still finish it. **This is the part that could break a mystery**, so check every one. Also say what happens to a thing a child has already put down, if Put and Drop go.
4. **The menu.** Button by button: name, place, what opens, how it closes, and what it covers. The trips have [a third menu](../../checks/kis01/leaving/trip/README.md) for the ship. Say what one menu for all three would be.
5. **What to change.** A small table: the change, what a child would notice, what it could break (saved games, a mystery, the story), and how big it is. Put them in the order you would do them. Say what should stay different, and why.
6. **Questions for Marc.** Three at most, each with your pick.
7. **Anything else you noticed.** One line each.

Mark ideas **Proposal**. The choices are his.

## Where things are

- **To see both:** `node design/tally/look.js FOLDER` (add `phone` or `upright`) opens KIS and Tally from the play link with a made-up game, and saves four pictures of each. Build on that script to play them yourself. It can't reach the class server. Keep it that way.
- **How Tally is made:** [tallynew.py](../../checks/kis01/revision/tallynew.py) takes `tally-base.html` and makes its small changes. [flight.py](../../checks/kis01/revision/flight.py) joins it to KIS. Never edit `flight.html` or `Station.html` by hand.
- **The KIS Bag:** [bagflow.py](../../checks/kis01/revision/bagflow.py) and `bagflow.js`. The reasons are at the top of the file.
- **The KIS doors:** [doorwalk.py](../../checks/kis01/revision/doorwalk.py). **Less work for an older iPad:** [smoother.py](../../checks/kis01/revision/smoother.py). Tally's page has neither of its two repairs.
- **Walking, function by function:** `python3 -B checks/kis01/revision/tally-tests/same.py` compares KIS with the older demo. It reports five functions today. They look like later KIS work that was never added to its list. It's a place to start, not the answer.
- **Shared controls:** [WORLD_MECHANICS.md](../../WORLD_MECHANICS.md) says new worlds copy Tally, except for the Bag.
- **What he has said about Tally:** search `INFO_FROM_MARC.md` and `checks/kis01/archive/README.md` for “tally” before you ask him anything.

## Who does what after this

Nobody builds until Marc has read the page and chosen. Tally is in the same file as the flight and Voltara, and those threads are working in it. The Conductor brings finished work together.

The repository is public. Keep names, family and anything private out of it.
