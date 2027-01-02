# Voltara · look first, then one page for Marc

Written by the Conductor (the KIS Station thread) on 1 January 2027, for the thread that takes on Voltara. Read [AGENTS.md](../../AGENTS.md) first, then this.

## Now · 2 January 2027

Marc told the Conductor: “right. start conducting. this needs to be organized. especialll the way the bag is going to work now”. He asked whether he should start the threads himself or whether the Conductor gets them going.

**The job:** three small faults this thread already listed in [LIKE_KIS.md](https://github.com/christopherfi-dev/galaxy_math_quest/blob/claude/voltara/design/voltara/LIKE_KIS.md), “Seen, not fixed”. Repair them in the private piece, `voltarakis`:

1. On a phone, the label “FlavorBursts” covers “your ship”.
2. At the plan table, with the iPad sideways, the words about a place run over the line that counts happy and unhappy people.
3. After the tower count, the card cuts one of Lumi's sentences in two.

No new words and nothing else. Look at the three at the three sizes, push, tell the Conductor in a few lines, and stop.

**Then wait for Marc to play it.** Nothing new on Voltara before that. The Conductor is making [one Bag for every place](../../WORLD_MECHANICS.md#one-bag-everywhere), and starts from the Bag code in `voltarakis.js`. So leave that part of the file alone.

Everything below is the first job. It's done.

Later that day Marc asked whether Voltara starts easy, and whether its choices matter. What the Conductor saw, and three options for him: [EASY_START.md](EASY_START.md). Nothing is chosen yet, so build nothing from it.

Then a child wasn't impressed by how Voltara looks. Marc has chosen its people, and seven paintings are finished: [the pictures](pictures/README.md). The Conductor has put them in, [in his private copy only](../../checks/kis01/archive/2027-01-02-voltara-painted/README.md). Nothing for this thread to do there. Marc plays it first.

## The first job

**This job builds nothing.** Play it, think, write one page, stop.

## Marc's rules

The [eight rules](../../checks/kis01/leaving/README.md#marcs-rules-for-this-thread--31-december-2026) for the flight thread apply here too. The ones that matter most for this job:

- “Look” and “check” mean tell him. They never mean fix.
- No AI testers and no big test runs. Play it yourself.
- Don't change the game, the children's link, `codex/tally-build-07` or `claude/leaving-kis`.
- When the page is written, stop. He chooses what happens next.

## What Marc said, 1 January 2027

> I'm afraid it may be disappointing. Like the trophy room could've been previously.

> We need to make the menu mostly the same. And then check the math / story coherence and cohesiveness. The ending is not very clear.

> And I dunno if [Voltara] could have more mysteries but the one we are doing now is just this one small area of it. ?

He dictates on his phone. “Voltara” is the Conductor's reading of the word in brackets.

## The one page

Save it as `design/voltara/ONE_PAGE.md` on the branch `claude/voltara`. One page, plain English, short sentences, with two or three screenshots. Answer these, in this order:

1. **Would a child love it?** Play from the landing to flying away. Say where you were curious, where you were bored and where you were lost.
2. **What to keep.** Be specific.
3. **Maths and story.** Go through the ten jobs in a small table: what the child does, why the story needs it, and whether the two fit. Recompute the numbers. Say where a question can be read two ways.
4. **The ending.** What does a child see now, in each of the four endings? Then two ways to make it clear, as something the child *sees happen* in the city. Say what each would cost to build.
5. **The menu.** What has to change so Voltara has the same menu as KIS and the ship? The flight thread has built that menu in its private copy. Don't build another one.
6. **Mysteries.** What would make *this* area worth exploring, even with no job to do? Then three one-line ideas for the rest of the planet, for later.
7. **What to do first.** Your choice of one thing, and why.

Mark ideas **Proposal**. The choices are his.

## What the Conductor saw

A quick look at the main screens at iPad size, plus the code. I didn't play it through. Check it, and say where it's wrong.

- **Strong:** a dark city, 240 energy gone every night, tiny people hidden under the hill, and then a choice about sharing. That's a real mystery and a real decision.
- **The biggest decision is a list of 21 buttons** at the side. The city itself isn't used to choose.
- **On Home Street, every place is the same tower block** with a small picture on it, including the school, the zoo and the pool.
- **KIS is forgotten.** In Cargo Load at KIS, Voltara needs spare parts and power cells for its tower. I found nothing on Voltara that mentions them.
- **The ending:** Lumi's celebration comes only after a day that meets both goals: 600 more happy than unhappy, and 1,650 in the tower. Otherwise the child flies off to a table of numbers and a title such as “Power, but not happy”.
- **Old menu:** a white panel with a typing box, and a Bag that doesn't show the child's KIS things.

## Where things are

- **Facts to keep:** [VOLTARA_Facts_To_Keep.md](VOLTARA_Facts_To_Keep.md). Start here. It says which facts are Marc's own.
- **Marc's 2023 quest:** [the notes](../../reference/gmq-site-2023/notes/numerix_databa.md), section 3. [The quest guide](../../proposals/GMQ_Voltara_Quest_Guide_v3_2026-11-17.md). [Values and needs](../../proposals/GMQ_Voltara_Values_vs_Needs_v2_2026-11-17.md).
- **What he has already said:** search `INFO_FROM_MARC.md` for “voltara” before you ask him anything.
- **The game:** `checks/kis01/revision/flight.html`. Search for `const VSC` (the nine places), `const STEPS` (the ten jobs), `startPlan`, `startEnding` and `ENDING`.
- **To see it:** `node design/voltara/look.js FOLDER` (add `phone` for a phone) opens Voltara with a finished ship and saves a picture of each place. Build on that script to play it yourself. `flight.html` goes back to KIS if there's no KIS game saved.
- **Earlier findings:** the flight thread reviewed Voltara and the worlds. See `checks/kis01/leaving/REVIEW.md` on `claude/leaving-kis`. Most weren't double-checked.
- **What KIS feels like now:** play the [children's version](https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/) for a few minutes. That's the standard to compare with.

## Why no building yet

Voltara and the flight are in the same file, and the flight thread is working in it. Building starts after that job is finished, and after Marc chooses.

The repository is public. Keep names, family and anything private out of it.
