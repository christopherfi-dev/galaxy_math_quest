# Galaxy Math Quest | Interaction constraint architecture v0.1

16 December 2026 · Design reference for Marc and world builders  
First implementation in the separate Tally Station test copy · Pending physical iPad review

## 1. What a child is entitled to expect

A child can take the slippers, put them on a bench, go exploring and find them on that same bench later. If the child offers them to Nok, she can recognize them. That small adventure can end there. It needs no score, lesson or secret reward.

**A tap identifies a particular thing. A word helps identify it. Only the rules of that thing, in its current state, can authorize an action.**

The player may try an unexpected idea. The world should acknowledge what the player tried and preserve everything the attempt did not change.

## 2. What exists

Before approving a room, record these facts for each distinct object a child is likely to try.

| Fact | Required decision |
|---|---|
| Identity | Which exact object is it? Can two similar things be told apart in the picture, the Bag and a spoken or typed description? |
| Location | Is it part of the painting, held, on a surface, inside a container, installed, used up or held by a character? Which room or owner? |
| Physical properties | Can it move? What supports it? Can anything fit inside it? Can it support another object? |
| Interaction | Which part takes a tap? Where do the cadet’s feet go? What happens if a person or another object blocks the view? |
| State | What changes when the item moves, a door opens, the lights change or a character leaves? |
| Recovery | How does a child find and retrieve it without typing? What happens if the game resumes from an older save? |
| Story | Is it ordinary, a clue, a character possession or essential to progress? What evidence permits a new action? |

Do not count search words as physical properties. “Grey box” can help a child locate a monitor. Its screen and knob provide no opening for a pair of slippers.

## 3. Actions that cannot occur

- A search synonym cannot create storage, a hidden compartment or a quest result.
- A tap on one pillow cannot search a different pillow. A tap on a crew locker cannot unlock Nok’s locker.
- A request to put something **under** a table cannot silently leave it **on** the table.
- An ambiguous name cannot decide which physical item leaves the Bag.
- A failed attempt cannot spend, move or duplicate an item. Cancel cannot commit a pending action.
- A person who has left cannot respond from an empty spot. A radio call or recording must make its source clear.
- An ordinary Use action cannot silently give away a possession. Giving something to a character must be deliberate.
- A new rule cannot make an item in an older save impossible to recover.
- A menu cannot reveal an undiscovered item just because the code already knows its location.

## 4. What the player sees

Keep **Bag · Radio · Hint · Actions · ☰** in that order on Tally. Preserve the positions and purposes when another world changes their names. Keep the room picture available for direct exploration. A typed command remains optional.

| Control | What it means |
|---|---|
| Tap a thing | Approach that exact thing. Show relevant choices or open its activity. |
| Look in, under or behind | Search the chosen location. Do not search every object sharing the same name. |
| Take | Transfer the identified item to the Bag. Remove it from its old location. |
| Use | Try an item for a purpose. A special use needs a specific item, target and valid state. |
| Put | Select an item, then tap a destination. A permitted container accepts it inside. A permitted surface supports it on top. |
| Drop | Leave it at the cadet’s feet with a way to pick it up. |
| Give | Offer the identified item to someone present. Their words and the Bag must agree about who kept it. |
| Cancel | Clear the choice. Leave the room and possessions as they were. |

In the test copy, opening a Tally item in the Bag offers **Put** alongside the existing actions. The two slipper pairs refer to the left and right bunks. Give appears in the Bag when Nok is present. The existing Actions route remains available.

## 5. How to decide what happens

1. Identify the action, exact item, target and intended location. Preserve a tap’s identity. Ask the child to choose when words are ambiguous.
2. Check what the cadet possesses, what is present, and whether the target is accessible now.
3. Check for a specific interaction such as fitting a battery into Mop. Verify its conditions before changing anything.
4. For ordinary placement, look up the room and target. Check lock state, fit and the requested relationship. With no supported placement, explain the obstacle briefly.
5. Change the source and destination together. Refresh the picture, menu, description and saved state. Preserve the child’s investigation.
6. Test the reverse journey. Leave, return, recover and try again. Count a transfer only once.

**Examples of acceptable responses**

| Child’s attempt | Response or visible result |
|---|---|
| Put the slippers in the monitor. | “The monitor has a screen and a knob. There’s no opening.” The slippers stay in the Bag. |
| Put the slippers under the table. | Offer the tabletop as a possibility. Wait for the child to choose it. |
| Put slippers in the lockers while carrying two pairs. | Ask which pair. Keep both until the child chooses. |
| Put an ordinary item in a planting bed. | Acknowledge the soil. Keep the item. Leave the planting decision to the child. |
| Recover a battery stored in the monitor by an older version. | Offer the existing battery back. Once removed, it cannot be stored there again. |

## 6. Tally decisions to review

The previous copy accepted slippers at 51 targets. This version allows 39. Twelve no longer accept ordinary possessions. Two closed crates now support items on top. The counts below refer to game targets. Several may belong to a single piece of furniture.

| Room | Inside | On top |
|---|---|---|
| Listening Room | — | Desk |
| Control Room | Green case, drawer | Office chairs |
| Power Room | Spare box | — |
| Living Quarters | Crew lockers, Nok’s unlocked locker | Left and right shelves, three bunk targets |
| Common Room | — | Side table, three sofa seats, stools, card table |
| Galley | Fridge, sink, drawer | Tin shelf, counter, table |
| Entry Hall | — | Left and right benches |
| Sick Bay | First-aid cupboard, sink | Bed, mattress, bedside table, medicine shelf, step |
| Food Storage | — | Back shelf, sorting shelf, left and right shelves |
| Docking Bay | — | Packing crates, welcome crate |

The Observatory, Greenhouse, Engine Room, Water Room, Fuel Store and Hangar retain floor drops, discoveries and object-specific actions. No ordinary storage target is designated there yet.

Provisional decisions include allowing sink basins, excluding the portable tray as a surface, and screening out six bulky items from a short list of small destinations. These fit judgments are authored estimates. No physical dimensions have been measured. Other worlds need their own placement lists.

## 7. Evidence and release boundary

The isolated copy passed 724 interaction assertions. They include the 200 non-exit targets active in the starting test conditions, all 39 declared destinations, 48 Tally Bag names, and recovery from 51 simulated older placement records. Tests covered one representative item per destination, all 48 names against the crew lockers, selected errors, and a set of menu callbacks. The earlier checks for 17 optional finds and 775 walking routes also passed.

This verifies selected game logic. Screen layout, finger accuracy, complete save restoration, long play sessions and the full range of typed language remain unverified. The game still has separate handling for several story actions. This document sets a standard for future work.

### Five-minute iPad check

1. Take both pairs of slippers. Ask which came from the left. Put the right pair in the lockers and retrieve it without typing.
2. Try the monitor, then the bedside table. Check that the same pair stays in the Bag after the first attempt and appears on the table after the second.
3. Select Put, cancel and tap elsewhere. Open the Bag again. Check that no earlier choice is still active.
4. Try the crew lockers and Nok’s padlock with the same key card. Compare their consequences. Try a wrong item with Mop before the battery.
5. Reload with an item in a drawer and another on a bench. Recover both. Confirm that Nok responds where she is and that her optional card game remains available.

Record the child’s first tap, what they expected and whether they recovered independently. If a child needs an explanation, record the exact wording or screen that caused the pause. Keep this version provisional until those observations are available.
