# KIS rooms · repairs after the recheck · 27 December 2026

[Codex's recheck](../2026-12-26-codex-recheck/README.md) · [Short brief for the next recheck](../../CODEX_CHECK.md) · [The five repairs before this](../2026-12-26-repairs/README.md) · [KIS history](../README.md)

**The three things Codex left open are repaired. They wait for Codex to check them.** Marc sent the instructions on 27 December and said not to publish yet. Later that day he chose a better way to give and use things than Tally's, and that is built too. His link still shows the version before all this. The class game, the dialogue and Tess's story were not touched.

## 1. Firefly's sum is true while the child types

**Arrival Dock.** Type 20 and it asks **65 + 20 = ?**. Tap Get energy and it says **65 + 20 = 85**. The goal, 95, stays in the question and beside the bar. Code: [auditfix.py](../../revision/auditfix.py). The other 14 tasks were read for the same fault. None has it.

![Before, typing 20 showed 65 + 20 = 95. Now it shows 65 + 20 = ?](pictures/firefly.jpg)

## 2. Giving and using things

**Marc chose a new way, and it replaces what Codex asked for.** The first repair copied Tally's Put, Give and Drop. Marc didn't want that:

- “I kind of liked how the newer version was. Where I could touch an item and I could merge your items together and I could choose to give or use an item and touch the thing. I think that's the one thing with the tally station was not good.”
- “There's no need to actually drop anything ever?”
- “Because this one has a lot more quests and tally did we actually have to find things and give them to different people”

He was shown the steps below with a picture and said “Ok. That works”. Code: [bagflow.py](../../revision/bagflow.py) and [bagflow.js](../../revision/bagflow.js).

1. Open the Bag and touch a thing. Its picture and words come up.
2. Touch **Give**, **Use** or **Join with…**.
3. The Bag closes and a yellow bar says what to do: “Give the crew photo copy · Tap a person”, with a **Cancel ×** button.
4. Touch the person or the thing. Afterwards the bar says who has it: “The crew photo copy is still in your bag.” or “Leo has the mustard now.”

![Touch the thing, then Give, then the person. A wrong tap says Tap the person you want to give it to, and keeps waiting.](pictures/give-steps.jpg)

| Child does | What happens |
|---|---|
| Chooses Give, then touches a wall or a table | “Tap the person you want to give it to.” Give keeps waiting |
| Chooses Use, then touches something it doesn't fit | “You can’t use that here.” Use is finished |
| Walks through a door | The choice goes too. The right person may be in another room |
| Is in a room with nobody in it | The bar says “Find a person” |
| Chooses Use, then touches a person | It counts as giving |
| Chooses Give, then touches where the thing belongs | It counts as using |
| Chooses Join with… | The Bag asks for the other thing. Touch its picture |
| Actions → Give or Use | The Bag opens. One touch on a thing chooses it |
| Changes their mind | **Cancel ×**, the Bag, or another action |
| Types “give the paper bird to Sam” | Works too |

![Afterwards the yellow bar says the photo is still in your bag. Actions, then Give, opens the Bag. The choice goes through the door.](pictures/give-more.jpg)

**There is no Put and no Drop.** No quest needs them, and the Bag holds all 22 things. So nothing can be left behind. Typing “drop the ball” says “Keep that in your bag.” The Look button is gone too, because touching a thing already shows everything Look said.

**Things stay safe.** A thing is always in the Bag or in a person's hands. If a save from a test build has something lying in a room, it goes back in the Bag when the game opens.

## 3. The Crawl Tunnel shelf

The shelf leg no longer shows between the boots. Marc then saw that the shelf and hose were far too big: “Is that not a huge hose and a huge shelf compared to the Student?” “Yeah. Shrink it down”. The shelf is now about waist high. Code: [shelffix.py](../../revision/shelffix.py). A size check is in the saved tests.

![Before and after, at the same scale.](pictures/shelf.jpg)

**Older saves.** Anyone saved where the shelf now stands steps onto the floor beside it. 16,673 spots from the last two layouts were tried. All land on the floor and none are cut off. This is save layout 16.

## What independent players found

Nine AI players tested by touch, without seeing the code. There were three rounds, with one player at each screen size: the first repairs, Marc's new way, and the new way again after changes. Two of the first three had already heard that the hose was too big, so their view of its size doesn't count.

**Nobody lost a thing, doubled one or got stuck.** In the third round every job that was reached worked. Two players ran out of touches on the way to another room.

| What confused them | Now |
|---|---|
| On the phone the fourth card in the Bag was hidden. On iPad two things hid on page 2 with half the screen empty | Every card on a page shows, at all three sizes. An iPad page holds nine, a phone page four, and a small phone page three. The button says “Page 2 ▶” |
| While “Tap the person…” was showing, touching the right person did nothing | It works straight away |
| “No thanks. You keep it.” was still showing under the next thing | Old words go when something new starts |
| After giving, nobody said who had the thing | The yellow bar says so |
| “Cancel ×” looked like part of the sentence | It looks like a button |
| Use kept waiting after it had failed. The floor grille and some screens didn't mention the wrench at all | Use gets one answer, “You can’t use that here.”, then it is finished |
| Join with… was a list of words with two ways out | It uses the pictures in the Bag. **Back** goes to the thing they came from |
| Third round: on iPad sideways, My ship and My cards covered part of the yellow bar | It fits, with all 22 things, at all three sizes |

Three changes came after the third round: Back, the covered bar, and the Bag's fit on phones. The saved checks cover them. No player has tried them.

**Marc decided about Use.** The first steps he agreed to kept waiting after any wrong tap. Asked again after the players were confused, he said: “Use shoud not keep waiting after a wrong tap. It should "you can not use that here"”. “You don't keep tapping”. So one try finishes it, with those words. Give still waits for a person.

## Checks

**All 292 saved checks passed in one run** on game commit `12738fc1`, `Station.html` `32e0c855a778…`. The run took about two hours. [run.sh](../../revision/play-tests/run.sh) repeats it.

**The version to check is one step newer:** `aaf98146`, `Station.html` `99663c7ddc0f…`. Only words changed: Use in the wrong place now says “You can’t use that here.” The 98 checks that use the Bag, the rooms' finds and the shared rules were run again on it, and all 98 passed. The other 194 were not repeated.

| What | Checks |
|---|---|
| Giving, using and joining things, at three screen sizes. This includes six long random sessions that count every thing after each step | 76 |
| Everything else: Firefly's sum, the shelf and its size, the 15 tasks, doors, floors, cards, battles, live play, and older saves | 216 |

- The room code was compared with Tally's again: 120 functions are the same, with 16 listed differences.
- The Bag was also opened at eight real iPad sizes. Every card on the page shows on all of them.
- **An earlier run found two things.** The phone page scrolled slightly when the Bag was open, which was a real fault and is fixed. One older check still looked for the old Join with… list, so that check and two like it were updated. All 292 were then run again from the start.

## Noticed, not changed

These were there before. Marc said not to widen the work.

- **Shield power:** a third digit wipes the number. 30, then 0, shows 0.
- **Shield power:** “Tap the weakest section” already shows that section red and cracked.
- **Shield power:** a right answer goes straight to “The extra 30 units you asked for are here!” without showing 65 + 30 = 95.
- **Crawl Tunnel:** the front opening does nothing when tapped. The footprints are the way on. The words say “around the corner” and there is no corner.
- **Crawl Tunnel:** the shelf says it is “low enough to sit on”, but Sit doesn't work and nothing fits beside the hose. The lamp's words mention a drawn ship that can't be seen.
- **Old Store:** the paper bird is wider than the cadet's helmet. The words say one chair leg and the picture shows four.
- **My ship and My cards:** the red dots go after a reload, even if the child hasn't looked.
- **Doors have no names.** In the third round all three players guessed a door and got the wrong room. The Map helped.
- **“You can’t use that here”** is all the magnet gets on a metal spoon or the fridge. A curious child might expect it to stick.
- **Sam's jokes** about the bird and the ball don't say whether Sam takes them. The yellow bar now does.
- **The Bag** button opens a screen called Inventory. The striped pencil's words there say “You find a striped pencil”.
- **Navigation Bay and Dining Hall:** people sometimes stand on top of each other.

## Not checked

- A real iPad, live play between classmates, and class logins.
- Pupils. Nobody in the class has tried this build.
- The players didn't play the maths jobs in the other rooms. The saved checks cover those.
- Going back. A save made in this build won't open in the older one on Marc's link.

<details>
<summary>Every new line a child can read</summary>

- Give the … · Tap a person
- Give the … · Find a person
- Use the … · Tap a person or thing
- Cancel ×
- The … is still in your bag. / The magnet and string are still in your bag.
- … has the … now.
- What will you do with Pip’s key card?
- Tap the thing you want to give. / Tap the thing you want to use.
- You can’t use that here. (In place of three older lines: That doesn’t work here. You keep it in your bag. / There’s nothing here that fits the jaws of your wrench. / That didn’t work. You still have it.)
- Tap the person you want to give it to.
- There’s no one here. Find someone to give it to.
- ◀ Page 1 / Page 2 ▶ / Back

From Tally: Your bag is empty. Tap a thing to examine it. / Check your bag. You don’t have that item.

Already in KIS: “No thanks. You keep it.” / What would you like to join to the …? / Keep that in your bag. / Which one? / Which thing? Tap it in the room.

</details>
