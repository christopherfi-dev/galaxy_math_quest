# KIS rooms · repairs after the recheck · 27 December 2026

[Codex's recheck](../2026-12-26-codex-recheck/README.md) · [Short brief for the next recheck](../../CODEX_CHECK.md) · [The five repairs before this](../2026-12-26-repairs/README.md) · [KIS history](../README.md)

**The three things Codex left open are repaired. They wait for Codex to check them.** Marc sent the instructions on 27 December and said not to publish yet, so his link still shows the version before this. The class game, the dialogue and Tess's story were not touched.

## 1. Firefly's sum is true while the child types

**Arrival Dock.** Type 20 and it asks **65 + 20 = ?**. Tap Get energy and it says **65 + 20 = 85**. The goal, 95, stays in the question and beside the bar. Code: [auditfix.py](../../revision/auditfix.py). The other 14 tasks were read for the same fault. None has it.

![Before, typing 20 showed 65 + 20 = 95. Now it shows 65 + 20 = ?](pictures/firefly.jpg)

## 2. Put and Give remember the choice

**Everywhere.** Choose Put, then the paper bird, then a crate. The bird goes on the crate. It works as [Tally](../../../../WORLD_MECHANICS.md) does, filmed side by side first. Code: [putgive.py](../../revision/putgive.py) and [putgive.js](../../revision/putgive.js).

![Before, Put opened the Bag and forgot. Now it says Tap a place, and the bird goes on the crate.](pictures/put.jpg)

| Child does | What happens |
|---|---|
| Actions → Put, Give or Use | The Bag's things show as a list. The choice then waits until the child uses it or taps **Cancel ×** |
| Put on a crate, table, counter, bench or stool | It rests there. Up to three things fit, and it says when a place is full |
| Give to a person | Pip takes his card back. Others look, then say no, and the child keeps it |
| Bag → Drop | It lies by the cadet's feet in a gold ring, as in Tally |
| Tap a thing left out | **Pick up** or **Leave it here** |
| Types “put the paper bird on the table” | Works too, and so do drop, give and pick up |

![Give, Drop and picking up.](pictures/give.jpg)

**Things stay safe.** A thing is always in one place: the Bag, a room or a person's hands. The game checks this each time it opens. The steel key can't be left behind, because a door needs it. If Pip's key card is left somewhere, his clue now says which room. Places to put things: Dock, Dining Hall, Observatory, Launch, Engine and Shield Bay, and the Trophy Room. Drop works in every room.

## 3. The Crawl Tunnel shelf

The shelf leg no longer shows between the boots. Marc then saw that the shelf and hose were far too big: “Is that not a huge hose and a huge shelf compared to the Student?” “Yeah. Shrink it down”. The shelf is now about waist high. Code: [shelffix.py](../../revision/shelffix.py). A size check is in the saved tests.

![Before and after, at the same scale.](pictures/shelf.jpg)

**Older saves.** Anyone saved where the shelf now stands steps onto the floor beside it. 16,673 spots from the last two layouts were tried. All land on the floor and none are cut off. This is save layout 16.

## What independent players found, and what changed

Three AI players who could only see and touch the screen played at 1180×745, 820×1180 and 390×760. They didn't read the code. **Every sum they saw was true, and nothing was lost, doubled or stuck.** All three said the hose and shelf look the right size. Two of them had already seen that worry in notes loaded into their session, so that answer wasn't blind.

They found these, now fixed:

- **The cadet stood in front of what was just put down,** so it looked lost. The cadet now stands beside it.
- **The spoon hung off the breakfast table.** Every tabletop was measured and the places moved in.
- **The table's leg and the lower crates said no.** Any part of the furniture now works.
- **“wooly hat” wasn't understood** when typed. A doubled or missing double letter is now fine.
- **“the pip's key card”** in the Bag. It now says “Pip’s key card”.

![Before and now: the stool and the table.](pictures/safe.jpg)

## Checks

**Still running.** The whole saved set, 288 checks, is running on `7888b1ab63bc…`. Results go here before Codex starts.

## Marc decides

**These three work exactly as in Tally, and the players found them confusing.** Change them in both games, or leave them?

1. Give, then a tap on something that isn't a person. It says “Choose someone to give it to”, but Give has already stopped.
2. Put, then a tap on the bare floor. The cadet walks there and nothing is said. Drop and typing do work on the floor.
3. A dropped thing shows as a round badge over the cadet's legs. It doesn't look like it is lying on the floor.

## Noticed, not changed

These were there before. Marc said not to widen the work.

- **Shield power:** a third digit wipes the number. 30, then 0, shows 0.
- **Shield power:** “Tap the weakest section” already shows that section red and cracked.
- **Shield power:** a right answer goes straight to “The extra 30 units you asked for are here!” without showing 65 + 30 = 95.
- **Crawl Tunnel:** the front opening does nothing when tapped. The footprints are the way on. The words say “around the corner” and there is no corner.
- **Crawl Tunnel:** the shelf says it is “low enough to sit on”, but Sit doesn't work and nothing fits beside the hose. The lamp's words mention a drawn ship that can't be seen.
- **Old Store:** the paper bird is wider than the cadet's helmet. The words say one chair leg and the picture shows four.
- **My ship and My cards:** the red dots go after a reload, even if the child hasn't looked.
- **Navigation Bay and Dining Hall:** people sometimes stand on top of each other.

## Not checked

- A real iPad, live play between classmates, and class logins.
- Pupils. Nobody in the class has tried this build.
- The players didn't reach Power Bay or the other maths jobs. The saved checks cover those.
- Going back. A save made in this build won't open in the older one on Marc's link.

<details>
<summary>Every new line a child can read</summary>

From Tally, with KIS's “the” and small “bag”:

- … · Tap a place · Cancel × / … · Tap someone · Cancel ×
- You put the … on the crate (counter, table, bench, stool).
- You put the … down. Tap it to pick it up again.
- You left the … here. / Pick up the … / Leave it here
- You take the … back. It goes in your bag.
- There’s no place to leave it there. You keep the … in your bag.
- Choose someone to give it to. It stays in your bag.
- Choose Give if you want Sam to have it. It stays in your bag.
- Your bag is empty. Tap a thing to examine it.
- That item is no longer here.
- Check your bag. You don’t have that item.

From the shared station engine: Keep that in your bag. / That place is already in use. / Walk a few steps first. There is already something here. / Which one? / Which thing? Tap it in the room.

Joined from two KIS lines: Pip needs his key card to open the tool cupboard. You left it in the Dining Hall.

</details>
