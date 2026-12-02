# Tally Station: version 121, the interaction pass (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For the main thread's review, then Marc tries it on the preview.

**Why** [Source: Marc, 1 December, after walking Tally Station]:
- "It's frustrating when there's a cup of cocoa on a table and you can't take it."
- "I said sit on the bench. It didn't understand that."
- "It's like Dungeon Crawler Carl: you want to take everything."
- "We were able to interact with things in the space station. Stardust kind of lost those sorts of things."

Version 118 refused every "take" politely. That answered Marc's question "should we be able to take it?" with no for him. It was wrong.

The plan is the main thread's: `proposals/GMQ_Interaction_And_Shared_World_v1_2026-12-01.md` §3 [Proposal].

## 1. What was wrong on 120 (reproduced first, by typing)

| Typed | Where | 120 said |
|---|---|---|
| take cup | Galley | "Leave it for her." (a refusal) |
| drink cocoa, smell cup, sit, sit on the bench | Galley | "Tap a thing in the picture to look at it. Or type: north, south, east, west." |
| take suit, wear suit, sit on bench | Entry Hall | the same dead-end line |
| lie on bed, sleep, open locker | Living Quarters | the dead-end line |
| open fridge, put leaf in fridge | Food Storage | the dead-end line |

## 2. What 121 does

**The rule: if it could be picked up, you can pick it up. Everything else answers what you try, in the story.**

1. **One table of facts for every thing in every room** (`TKIND`, `TSYN`, `TLOOSE`, `THOLD`, `TANCHOR`, `TKV`, `TFACTV`).
   - Each thing has a kind (a seat, a bed, a table, a box, the fridge, a machine, a screen, a pipe, a job, a loose thing...), its words, whether it can be taken, and what it holds (in or on).
   - Each kind says how it answers: sit, lie, open, close, push, pull, smell, touch, listen, knock, climb, eat, drink, wear and read. A few things say more than their kind (the two benches, the telescope, the Chief's locker, the lockers).
   - It is written as facts, so an AI narrator could read it later (the main thread's plan §4, option C).
2. **Taking.**
   - Loose things go in the Bag: Nok's cup of cocoa, the bowl of peas, the Chief's diary, Ada's note, the watering can, the Chief's clipboard, the spare space suit. Taking a cut-out hides it in the picture.
   - Taking the suit also finds the key card in its pocket (the secret is found, not lost).
   - Things a job happens at stay, and say what to do instead: "The visitors' book belongs to the station... It stays on its stand. Open it: tap the book." (the book, thermometers, gauges, charts, crates, the heap, the pump, the board, the lever, the dish, the radio).
   - Big fixed things say why, in the story ("The telescope is fixed to the dome").
3. **Using what you carry.**
   - Drink the cocoa: "Sweet, and very cold. Now you carry an empty cup." It works on the table too.
   - Wear the suit: "The sleeves flop past your hands and the boots are like boats."
   - Eat a pea, smell the cup, read the note or the diary.
   - Give a thing to Chief Nok (she answers, and keeps her own things: the cup, her diary, her clipboard) or to Mop ("He can't hold things: he has no arms").
   - Her old gifts (cocoa, presents, badge, stick, first-aid kit) work as before.
4. **Leaving things.**
   - "drop X" puts it on the floor where the cadet stands. "put X in/on Y" puts it in the fridge, a locker, a drawer, the cupboard, a crate, your ship, the sink; or on a table, the desk, a bench, a bed, a shelf, the stove.
   - It stays there: "look" lists it ("Left here: Nok's cup of cocoa (on the table)"). Opening the fridge shows what is inside. A thing on a table or the floor is drawn in the picture.
   - It survives closing the game. "take X" picks it up again.
   - **The Bag goes between worlds:** a Xylophora square leaf can go in the Galley fridge, and Tally Station's things show in the Bag on other worlds.
   - **Kept in a shape a server could share later:** `{ room, thing, at, how, x, y, who: { cadet, ship }, when }`. The login name is never stored; the server knows whose save it is.
   - **One thing cannot be dropped:** the first-aid kit while the Chief needs it ("Keep the first-aid kit: someone in the Observatory needs it."), so the main road can't be lost.
5. **Natural verbs on fixed things:**
   - "sit on the bench": "You sit on the bench, where the crew pulled their boots on."
   - "sleep": "You lie down on the bunks. The pillow is flat, but the blanket is warm..."
   - "open fridge": "Cold air spills out. It is empty: the crew took everything for the shuttle."
   - "knock on the pipe", "smell the stove", "sit on the bench" in the Galley (no bench there: "There's no bench here. You pull up a chair and sit at the table.").
6. **Never the dead-end line for a thing that is here.**
   - A verb the game doesn't know, on a thing here, gets a story line and one thing to try: "You try to dance on the table. Nothing happens. You could sit at it."
   - A thing that isn't here: "You don't see a fridge here." plus what you could take.
7. **Words matched in this room only.** "suit" finds the space suit. "sleep" and "open locker" never reach another room.

**Also:**
- The Bag folds when it holds more than five of Tally Station's things ("+ N more").
- The verb chips on Tally Station are look, take, open, sit, put, give, use, go.
- The HERE words for hiding places are now "space under the bed", "space under the desk", "space under the bunk" and "gap behind the crates" (no more "the under the bed").

## 3. Not right yet (said plainly)

- **Fixed with the painted rooms thread (its cd6c26d, synced):** the cup and the suit were painted into their rooms as well as being things. After "take cup", a mug still showed on the Galley table; after "take suit", the suit still hung on its hook. Now the Galley swaps to a table without the mug, and the Entry Hall to an empty hook (the piece's `alt` pictures, flags `cupTaken` and `suitTaken`). Checked in pictures before and after taking every loose thing: all seven leave the picture.
- **More painted things a child may try to take**, found by the painted rooms thread: the slippers (Living Quarters), the pill bottles and tray (Sick Bay), the tins on the high shelf (Galley), the playing cards and the small potted plant (Common Room), the green box (Control Room). They are not things yet: typed, they get "You don't see..." and what you could take. Each needs a cut-out and a picture without it [Proposal: one small job each, if Marc wants them].
- **Other worlds' things** (the station's key card, Voltara's things) can't be left on Tally Station yet; only Tally Station's things and Xylophora leaves can [Proposal: a quest item left behind on another world could block a quest].
- **Tapping a thing in the picture still looks at it** (as before). The new verb chips work with the HERE words: tap "sit", then "bench" (checked).

## 3b. Fixed after the main thread's review (same label, 121)

Found by the main thread, typing as a child:

| # | Typed | 121 said | Now |
|---|---|---|---|
| 1 | inventory, bag, i | the dead-end line ("i" even gave the drinks chart) | "You look in your Bag. You carry: ..." (or "It is empty. What you take goes in it."). Also "my bag", "check bag", "what do I have", "what's in my bag". "i" never matches a thing. |
| 2 | put cup in fridge, then look in fridge | "The fridge is nearly empty. No fresh food is left." | "You look in the fridge. Inside: Nok's cup of cocoa." Every holder: look in, look at, and open list what was put in or on it (fridge, lockers, table...). |
| 3 | take crate, take crates, look at the crates (Food Storage) | the gap behind the crates ("Behind the crates: dust.") | the packing crates. A word after "behind" or "under" in a name only says where a thing is; "look behind the crates" and "look in the gap" still find the gap. |
| 4 | open lockers (Living Quarters) | Nok's locked locker | "The crew's lockers... Only the one that says NOK is locked." "open locker" means the crew's lockers too; "open Nok's locker" means hers. |
| 5 | (a reload anywhere after the station's launch) | the KIS station's Mission report opened in the side panel, on Tally Station too ("Secrets found: 0 of 24... Six are on Voltara") | It opens on load only at the station or in space. Play again is unchanged. |

How the words are matched now: the word itself counts more than its singular or plural ("lockers" is the crew's lockers); words after "behind", "under", "of" in a name count less; "Nok's" is a word that names things (it was ignored before).

## 4. Tests

See `checks/RUN_ALL.md`, version 121.
