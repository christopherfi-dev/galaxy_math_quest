# Tally Station: version 123, everything seen is really there (build note)

The Stardust builder, 2 December 2026. Branch `claude/stardust-build-2026-11-30`. Built on 122.1. For the main thread's review, then Marc on the preview.

**Why** [Source: Marc, 2 December, after 121]:
- "I type look under the pillow and it says tap on something to see it."
- "Anything that mentions in a description... it must be something we can look at."
- "In the sick bay I found something under the bed because I said look at the bed... it gave me an automatic 'you look under the bed'."
- "There's clearly some pills and things on the bedside table, but I can't look at those either... the world I'm looking at is not actually there."
- "There's something under the pillow, or there's nothing under the pillow, but at least I'm curious."

## 1. What was wrong on 121 (typed by the main thread)

| Where | Typed | 121 said |
|---|---|---|
| Sick Bay | look under the pillow | "The space under the bed..." (a wrong match) |
| Sick Bay | look at the pills, look at the tray | the dead end ("Tap a thing in the picture...") |
| Sick Bay | take pills | "You don't see a pills here to take." |
| Sick Bay | look at the bedside table | the bed's line |
| Sick Bay | look at the medicine | "An open cupboard." |
| Living Quarters | look under the pillow, look under the blanket | the space under the bunk |
| Living Quarters | look at the slippers | the dead end |
| Living Quarters | look at the lockers | Nok's locker |
| Galley | look at the chairs, look under the table | the table's line |
| Galley | look at the plates | the dead end |

## 2. What 123 does

**The list of things.** The painted rooms thread listed everything a child can make out in each lit picture: 298 things, 154 of them new. It is `docs/rooms/tally_visible_things.json`. The game holds the same list (`TVIS`), and `checks/tally_vis_sync.py` keeps the two the same.

**Every listed thing answers, in the story:**
- **look at**: what the picture shows ("Two small white bottles with grey lids, one big and one small.");
- **look under, behind, in, on**: what is there, usually nothing, said in varied ways ("Only dust, and a little fluff", "a few crumbs, nothing more");
- **take**:
  - a small painted thing is picked up, looked at, and put back ("They rattle: something small inside...");
  - a big thing: "too big to carry";
  - a fixed thing: what it is fixed to.
- **A thing that isn't in the picture** gets a line in the story, never the dead end: "You look for a ladder, but there isn't one in the Galley." For the Galley's plates (the story thread's words): "There are no plates out. Only one mug is left on the table."
- **Doors, ladders and vents** can be looked at too: what they look like, and where they lead.

**No auto-reveal.**
- "look at the bed" describes the bed. What is under it shows only when the child chooses "look under the bed".
- That choice presses the secret's own button for the child (Ravi's notebook under the Sick Bay bed, the snack tin under the bunk, Ravi's card under the desk, the seeds behind the crates...).
- The height chart's faint marks now need "Look closely".

**Taps** [Proposal, the main thread's; Marc decides]:
- A tap on a thing shows its look line and small choice buttons for that thing: "Look under the pillow", "Look in the bottles", "Take the tray".
- A find shows only after the child picks one.
- The smallest box under the finger wins.
- A box that covers a door's middle (the keypads on both sides of the Observatory door) comes after the door, so the door's middle still walks through it.

**Parts of a thing** (the telescope's eyepiece, the Galley's chairs, the stove's knobs, the sofa):
- Typed, they answer with their own sentence.
- A tap on them is the thing's own tap, as before, so the jobs and secrets there are unchanged.

**The small finds** [Proposal; checked by the Stardust story thread, 2 December]. One find in most rooms, two in the Living Quarters and the Sick Bay, none in Food Storage:
- Each is found only by choosing to look under, behind or in one thing.
- It goes in the Bag.
- None touches a quest, a secret, a card, a number or the presents.
- No tools: a torch or a spanner would be tried on the dark gaps and the drain.

| Room | Where | Find |
|---|---|---|
| Entry Hall | under the bench | a spare boot (this makes the old bench line true) |
| Docking Bay | behind the crates | a blue work glove |
| Hangar | under the console | a bolt |
| Observatory | under the pillows on the blankets | a woolly sock (only after the Chief has left) |
| Listening Room | in the desk's cupboard | Ravi's headphones |
| Control Room | in the green case | a roll of tape |
| Power Room | behind the copper drum | safety goggles |
| Greenhouse | behind the back-right plant bed | a gardening glove |
| Living Quarters | under Ravi's pillow | his puzzle book, and "The mattress sits a little high." (it points to half the map, already hidden there) |
| Living Quarters | under the neat bunk's pillow | Nok's half-knitted woolly hat |
| Common Room | under the sofa cushions | a yo-yo |
| Engine Room | behind the wall boxes | an oily rag |
| Water Room | behind the cleaning machines | a rubber duck |
| Galley | in the drawer | a wooden spoon |
| Fuel Store | behind the glass tank | Teo's toy rocket |
| Sick Bay | under the pillow | a joke book ("read" tells a joke) |
| Sick Bay | in the pill bottles | vitamins, "not for taking without a grown-up" (they stay) |

**Words that named what isn't painted** (the rooms thread's 29 "named only" things). Each now names only what the picture shows:
- Ravi's desk: no headphones or tea (the headphones are a find).
- His bunk: no puzzle book on the pillow (it is a find).
- The lockers: no names on the plates.
- Nok's locker: "a gold padlock. Where a keyhole should be, there is a thin slot, just the size of a card" (the story thread agreed).
- The bench: no boot on view (it is a find).
- The frame: "moves when you touch it".
- The visitors' book: lies open.
- The Hangar's floor hatch: a slatted grate by the Stardust.
- The tanks: joined to the ship by hoses.
- The lever: on the power board.
- The height chart: faint marks.
- The peas: a bag.
- The telescope: a stair.
- The dish: glass when lit, a shutter when dark.
- The sofa seats: "a seat on the sofa".
- The bike's films: on the big back-wall screen.
- The Galley panel: "one screw is missing from its corner".

## 3. Not right yet (said plainly)

- **Three things are now drawn** (the rooms thread's d8db472, drawn in code in the rooms' style):
  - the bike chart on the wall behind the bike, with the game's two charts on it (minutes and distance);
  - the grow-light over the back-left bed, which glows pink once J10's timer is set, and its timer box ("ON" when set);
  - four faint pencil marks on the height chart; Mop's low mark is drawn only after the child has looked closely.
  The list now has 302 things.
- **The painted small things can't go in the Bag yet**: they would stay in the picture. For now, "take" picks them up and puts them back.
  - The rooms thread can cut out the pill bottles and the tray, both pairs of slippers, the Common Room's mug and plant, and the Galley's counter tin, at about 15 minutes each.
  - It can't cut out the pillows, the blankets or the cards: the bed or table under them would need a new picture.
  - [Proposal: the main thread decides whether to ask for them.]
- **Very wide things and the floor's own marks** (lamps, pipes, floor grates, cables on the floor, painted lines) answer typed words only. If they were tap spots, a tap on the open floor would show "Three slatted metal grates" instead of walking: the update test caught this.
- **The list maps its two open crates in Food Storage** to the spot `crate1`, which is the heap of sealed stores (J7). In the game their words go to `crate2`, the packing crates (J9). [Conflict, asked of the rooms thread: should the list's `existing` say crate2 for both?]
- **A full Bag:** 16 finds on top of the trail items. The Bag folds after five of Tally Station's things ("+ N more"). Pictured at phone size.

## 4. Tests

See `checks/RUN_ALL.md`, version 123: all 15 Tally checks pass. Not run: the full set, an iPad, WebKit.

Pictures in `proposals/pictures_stardust_123_2026-12-02/`: the Greenhouse with the grow-light off and on, the Common Room's bike chart, the Sick Bay's faint marks, and a tap on the pill bottles with its choice buttons (iPad sideways only).

## 5. Version 123.1 (the main thread's review of 123)

- **"the thing" never shows.** A door or spot with no name of its own takes the painted rooms' word for it. Looking behind or in a door says where it leads ("Behind the door is the Water Room. Go through it to see."). Under a door: "There's no space under the door: it goes right down to the floor."
- **The mattress is not the bed.**
  - A tap on the Sick Bay mattress shows the bed's card, with "Look under the bed".
  - "look under the mattress" has its own line ("You lift the edge of the mattress. Only the bed's metal frame.").
  - Only "under the bed" gives Ravi's notebook.
  - In the Living Quarters, "look under the mattress" stays Ravi's bunk's secret (half the map, once the stars are found); before that, it answers about "the mattress".
- **"look closely at X", "look carefully at X", "examine X"** press that thing's own "Look closely" button (the height chart, the duty board).
- **The Sick Bay's "look"** names "bedside table with two small bottles" too.
- **New checks in `tally_look_test.js`:**
  - no answer anywhere says "the thing";
  - "look behind the door" in every room;
  - the mattress: typed, and tapped;
  - "look closely at the height chart" and "examine the duty board".
- **The crates in Food Storage** (the rooms thread, 2 December): both open crates in the picture are packing crates (J9). The game had called the left one "sealed stores", with the heap's words, and J7's hints pointed at it. Now both crates are packing crates, and tapping either goes to J9. The heap of sealed stores is the spot `stores` (drawn by the game), and J7's cues and hints point there.
- **Six painted things can now be taken** (the rooms thread's 99815d1, chosen by the main thread): the Sick Bay tray, both pairs of slippers, the Common Room's mug and plant, and the Galley's counter tin.
  - When one is taken, a small patch of the room without it is laid on, dark and lit, in any order.
  - It goes in the Bag, and can be dropped or put elsewhere (drawn with its own cut-out).
  - It stays taken after a reload.
  - The pill bottles stay, waiting on Marc. The pillows, blankets and cards would need the room painted again.
- Pictures: `common_before.png`, `common_after.png` (mug and plant taken), `sickbay_tray_taken.png`, `galley_tin_taken.png`.

## 6. Version 123.2 (the main thread's review of 123.1)

- **The echo of what the child typed** showed "> TAKE THE …": the safe-echo word list did not hold Tally Station's words. It now holds them: the painted rooms' words, the names, the synonyms, the room names, the Bag's things and the verbs. The rude-word filter still comes first.
- **"door" where the doorway is an open arch** (the Living Quarters) now means that way out: "Behind the door is the Galley. Go through it to see."
- Checks in `tally_look_test.js`: every listed thing's word shows in the echo; the Living Quarters' door.
