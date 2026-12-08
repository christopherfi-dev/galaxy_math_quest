# Taking everything, and a shared world: the plan and the options

The main thread, 1 December 2026. For Marc.
Everything is a **[Proposal]** unless it is marked **[Source]**.

---

## 1. The goal, said again [Source: Marc, 1 December]

> "We're losing sight of the goal where they can go explore and they can do different skills in different domains... visit and do one of six different worlds."

- The children choose. There is no route through the worlds.
- So "which world comes next" was the wrong question. I've taken it out of the look note.
- The order of painting is only an order of work. It never decides where a child may go.
- When a world is being repainted, it stays open in its old look until the new one is ready.

---

## 2. Taking everything: what is wrong now

**[Source: Marc, 1 December]:**
- "It's frustrating when there's a cup of cocoa on a table and you can't take it."
- "I said sit on the bench. It didn't understand that."
- "It's like Dungeon Crawler Carl: you want to take everything."
- "We were able to interact with things in the space station. Stardust kind of lost those sorts of things."

**Checked in the game (version 120), by typing these words:**

| Typed | Where | What the game said |
|---|---|---|
| take cup | Galley | "It's Nok's cup... Leave it for her." (a refusal) |
| drink cocoa, smell cup, sit, sit on the bench | Galley | "Tap a thing in the picture to look at it. Or type: north, south, east, west." |
| take suit, wear suit, sit on bench | Entry Hall | the same line. ("take suit" fails although "space suit" is here.) |
| lie on bed | Living Quarters | the same line |
| sleep, open locker | Living Quarters | the Entry Hall bench's words (a wrong match) |
| open fridge, put leaf in fridge | Food Storage | the same line |

**Our mistake:** in version 118, every "take" got a polite refusal. You had asked "Should we be able to take it?" We answered no for you. That was wrong.

---

## 3. The interaction pass (version 121) [Proposal; you try it on the preview before class]

**The rule: if it could be picked up, you can pick it up.** Everything else answers what you try, in the story.

1. **One table of things.** Every thing in every room gets a few facts: can it be taken, and what it answers (sit, lie, open, close, push, pull, smell, touch, listen, knock, climb, eat, drink, wear, read).
2. **Taking:**
   - Loose things go in the Bag: the cup, the space suit, notes, tools, plates, a leaf.
   - A few things stay where they are because a job happens there: the visitors' book on its stand, the thermometers, the gauges, the crates. They say so in the story, and say what you can do with them instead.
   - Nothing taken ever breaks a job or a secret. A test proves it: take everything takeable at every stage, then finish every job.
3. **Using what you carry:**
   - Drink the cocoa: the cup becomes an empty cup.
   - Wear the suit.
   - Give a thing to the Chief or to Mop, and they answer.
4. **Leaving things:**
   - Drop a thing anywhere, or put it in or on something (the fridge, a locker, a crate, a shelf). It stays there. "look" lists it.
   - The Bag goes with you between worlds. A leaf from another planet can go in Stardust's fridge, and it is still there next time.
5. **Fixed things answer the natural verbs.** Sit on the bench. Lie on the bunk. Open the fridge: what is inside, or that it is empty. Knock on the hatch. Smell the stove.
6. **Never the dead-end line.** A thing that is here never gets "Tap a thing... north, south". A verb the game doesn't know gets a line in the story, and one thing you could try.
7. **Matching words properly.** "suit" finds the space suit. "sleep" never finds a bench in another room.

**Checks before you see it:**
- every thing, with every common verb, answers in the story;
- taking everything never blocks a job;
- dropped things survive closing the game;
- pictures of the Bag and of a placed thing, at three sizes.

**Who builds it:** the Stardust builder. It knows Tally Station, and it is idle now.

---

## 4. Any sentence at all: the AI's part [Proposal; your decision]

A table of verbs will always miss something a child types. Your design already has the answer: the AI runs the world inside its rules, and the code holds the facts (CLAUDE.md).

| Option | What it means | Cost |
|---|---|---|
| **A. The table of verbs only** | Works on the class link, today. | It misses odd sentences. |
| **B. The AI only** | Any sentence gets an answer, in the world, from the room's facts. | Needs your server and an AI key. It costs money for each answer, and it has never answered a child yet. |
| **C. Both** | The table first, everywhere. On your server, the AI answers anything the table doesn't know. The code still decides what is in the Bag and where things are. | A over the next days; the AI part later, with the server thread |

**My pick: C.** Version 121's table of facts is written so the AI can read it later.

---

## 5. A shared world: classmates, traces and persistence

**[Source: Marc, 1 December]:**
- Children see each other on the same world at the same time.
- Each still does the tasks with their own numbers.
- They leave traces: a note written somewhere, or a leaf from another planet in Stardust's fridge, "Cadet Michael left this leaf here".
- Traces never touch the quests or the secrets.
- "Persistence across the server."

**Is it possible? Yes, on your server.** Your server already runs a live battle room. It checks every second which classmates are there, and it shows them as tiles with their names. Seeing classmates in a room uses the same idea.

**The honest limits:**

| Limit | What it means |
|---|---|
| **It needs your server.** | The class link on GitHub has no server, so it can't share anything between iPads. The class would play the copy of the game on your server, with the class code log-in the battles already use. That is the "move my game" step, still to do. |
| **Notes are typed by 8-year-olds.** | They need care. Notes chosen from a list of phrases, or typed and passed through the kind-words check the ship names use. Either way, you can clear any trace from the Desk. |
| **Seeing each other can pull children off their tasks.** | You switch it on or off at the Desk. |
| **No free chat.** | Waves and set phrases only, for safety. |
| **Load** | 16 iPads asking every 2 or 3 seconds is light for your server. The battle room already asks every second. |

**In three steps, each one usable on its own:**

1. **Your own traces (in 121, no server):** things you drop or put stay where you left them, in your own game. This is the Bag and "put" from §3.
2. **Shared traces (server):** what a cadet leaves in a room shows to classmates the next time they come: "Cadet Nova left a Xylotree leaf here." Notes from a phrase list, or filtered. You can clear them at the Desk. A room keeps the newest few, and the oldest fade away.
3. **Seeing each other (server):** classmates in the same room appear as their cadets, with their names, and move every few seconds. They can wave. Each one works on their own job.

**Who builds it:** the server side by the server thread (it built the battle room), the game side by a builder. Only after you say yes, and only after the class plays on your server.

---

## 6. Your decisions

| # | Question | My pick |
|---|---|---|
| 1 | Build the interaction pass (§3) as version 121, for you to try on the preview? | Yes. I've asked the builder to start; nothing reaches the class until you say. |
| 2 | Any sentence at all: the table only, the AI only, or both? | Both (C) |
| 3 | The shared world: yes, in the three steps? | Yes. Step 1 comes with 121; steps 2 and 3 after the class plays on your server. |
| 4 | Notes: from a phrase list, or typed and filtered? | A phrase list first. Typed notes later, if it goes well. |
| 5 | Seeing each other: on by default, or switched on by you? | Switched on by you, at the Desk |
| 6 | Move the class to your server copy of the game? This is needed for steps 2 and 3. | Yes, when the server copy has 120 or 121 and has been tested on two iPads |
