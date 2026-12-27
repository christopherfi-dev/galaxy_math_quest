# KIS rooms · Bag repairs after the touch recheck · 27 December 2026

[Codex's touch recheck](../2026-12-27-codex-recheck/README.md) · [Short brief for the next recheck](../../CODEX_CHECK.md) · [The repairs before this](../2026-12-27-repairs/README.md) · [KIS history](../README.md)

**Codex found four faults in the Bag. All four are repaired, and so are the same faults in other places.** Firefly's sum and the Crawl Tunnel shelf were already fixed and weren't touched. Not published. The class game, the dialogue and Tess's story were not touched. Code: [bagflow.js](../../revision/bagflow.js) and [bagflow.py](../../revision/bagflow.py).

## 1. Nothing hides or moves when a thing is open

**On a phone the thing opens where it is.** Before, its big picture went on top and pushed the last things off the screen. **Join with…** now starts on the page the child was on, so the String is there beside the Magnet.

![Before: String was off the screen, and Join with went back to page 1. Now it shows both times.](pictures/phone.jpg)

After joining, **Bag** goes back to the thing the child was joining. It used to go back to page 1 (found by the phone player).

**Also found: iPads had the same fault.** On a 768×1024 iPad with a full Bag, opening one thing hid a whole row, with the Magnet in it. The two iPad players then found something worse: the big picture pushed the list down 150 pixels, so the next touch landed on the wrong thing. That caused every wrong touch on the upright iPad.

**Now the open thing goes under the list, in a place kept for it.** The list never moves. If a page is too tall, the pictures and gaps get smaller. On an upright iPad the Bag button stays still too, when the yellow bar comes and goes.

![Before: the Wrench and Magnet were off the screen. Now all of the page shows.](pictures/ipad.jpg)

## 2. Use gets one answer everywhere, then it is finished

**The first floor crate answers like every other crate** until it moves. It no longer gives itself away as the one that hides the stairs.

![Before, Use was still waiting after Leave. Now it says You can’t use that here, and it is finished.](pictures/crate.jpg)

**Also found: three more places left Use waiting.** Every way out of every room was tried.

| Where | Now, with Use |
|---|---|
| The lift in Navigation Bay before it is loaded, and the shut hatch in the Old Store | “You can’t use that here.” Finished |
| The stairs, the open hatch and the footprints, which ask first | Going through takes the thing along. Staying finishes it |
| Open doors | The thing goes through with the child, as before |

## 3. Give waits for a person

Give the woolly hat, then touch your own cadet: “Tap the person you want to give it to.” It keeps waiting. The hat joke is only for Use. The same goes for everything else in the Bag, and for the first floor crate.

![Before, Give did the hat joke and stopped. Now it asks who.](pictures/hat.jpg)

**Also found:** after the hat joke, nothing said where the hat was. Now the yellow bar does.

## 4. The bar says who has it, whichever way it was given

Touch Leo or touch his lunch: “Leo has the mustard now.”

![Before, the bar said nothing. Now it says Leo has the mustard.](pictures/leo.jpg)

**Also found:** Pip's tool cupboard had the same gap. Now it says “Pip has the key card now.”

## What independent players found

Three AI players, one at each screen size, played by touch without seeing the code. They were given jobs that covered all four faults and weren't told what had changed.

**All four repairs worked at every size where they were tried. Nothing was lost, doubled or stuck.**

| What they found | Now |
|---|---|
| Both iPad players: the list jumps when a thing opens | Fixed, above |
| Upright iPad: the yellow bar pushed the Bag button down and a touch missed it | Fixed, above |
| Phone: after joining, Bag went to page 1 and the joined thing was on page 2 | Fixed, above |
| Phone and upright iPad: Leo gave a string, but the Bag didn't gain one | Not a fault in the game. The test Bag started with a string, which only Leo can give. On the real path his string is safe, even if the game closes at once. That is a saved check now |

These fixes came after they played, so no player has tried them. Each ran out of touches before one or two jobs: the third and fourth crates, joining on the upright iPad, and saying yes to the stairs. The saved checks cover those.

## Checks

**Still running:** all 307 saved checks on game commit `b5d5a71a`, `Station.html` `c0b016d0649a…`.

**Why our own checks missed these.** They skipped every way out of a room. They expected the hat joke for Give. They looked at the open Bag on iPads only, at one size each. They didn't read the bar after a gift to a person's things. All of that is checked now. The new checks were run on the old version first, and they failed there as they should.

## Noticed, not changed

The [older list](../2026-12-27-repairs/README.md#noticed-not-changed) still stands. These are new, or were named again.

- **“Tap a person”** is what the bar says for Give. All three said they wouldn't have guessed that touching Leo's lunch works too.
- **“Step back”** after joining two things: would it undo the join? One player hesitated.
- **Map looks bright but does nothing** while a message is open.
- **Bag, Inventory and Your things** are three names for one place. The striped pencil's words there still say “You find a striped pencil”. All three players named it.
- **Stairs in the Dock:** the light spills “down”, “across” and “up” them in three different messages.
- **Phone:** the buttons still move by up to 35 pixels when the yellow bar comes. Opening a thing still moves the cards below it a little.

## Not checked

- A real iPad, live play between classmates, and class logins.
- Pupils. Nobody in the class has tried this build.
- Codex once needed a second tap on **Bag** after talking, on phone and on upright iPad. Ten tries on the phone, straight after talking to Bea and to Jo, all opened the first time. The upright iPad wasn't tried.

**Words.** No new lines were written. The lines a child reads here were all in the last build.
