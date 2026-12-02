# Tally Station: version 124, Marc's decisions of 2 December (build note)

The Stardust builder, 2 December 2026. Branch `claude/stardust-build-2026-11-30`. Built on 123.2. For the main thread's review, then the preview.

## 1. Marc's decisions [Source: Marc, 2 December, relayed by the main thread]

1. **The tap choice buttons: keep them.** Nothing changed: 123 built them.
2. **The pill bottles become vitamins.** "call them vitamins. empty vitamin containers. astronauts need them for extra nutrition. Students can take them if they want. one can be calcium (for strong bones). a couple others could have names. kids take them. they do nothing."
3. **Anything can be given to Nok.** "'Give item to Nok' 'Oh thanks! I just finished these.' Nok should be able to take and respond to anything given... as long as they don't affect any quests."

## 2. What 124 does

**The vitamins (Sick Bay)**
- The two painted bottles are "vitamin bottles". "pills", "medicine", "tablets", "vitamins", "calcium" and "bottles" all find them.
- **Look in:** "Both bottles are empty. Astronauts take vitamins for extra nutrition. One says CALCIUM: for strong bones. The other says VITAMIN D: for when there's no sunshine." This replaces "Not for taking without a grown-up".
- **The names:** Calcium is Marc's. Vitamin D [Proposal].
- **A third bottle** is a find under the bedside table: "VITAMIN C: for fighting off colds" [Proposal]. It is empty and can be taken.
- **Taking the two painted bottles:** the game is ready, waiting for the rooms thread's cut-out and patch (`covers.pills`, cut-out `vitamins`). Until it lands, "take" picks them up, reads their labels and puts them back.
- Nothing about them touches a quest, a number or a card.

**Giving to Nok**
- "give X to Nok" works for everything a child can carry. Tapping a thing in the Bag offers **"Give it to Chief Nok"** when she is in the room, plus "Read it" where there is something to read, and "Drop it here".
- **She answers each thing in her own voice** [Proposal; the vitamins' line is Marc's: "Oh thanks! I just finished these."].
  - She **keeps** the crew's lost things (they leave the Bag): the sock, her half-knitted hat, the boot, the gloves, the headphones, the yo-yo, the duck, the spoon, the joke book, the vitamins...
  - She **hands back** Teo's toy rocket ("he'll want it back") and every quest thing: the key card, the maps, the crew's cards, the seeds, the battery, the recorder, the Handbook ("Keep it, Cadet: that's for the trail").
  - The cocoa, the presents, the badge, the stick and the first-aid kit keep their story, as before.
- **Nothing given changes a quest, a secret, a card or a number.** The new test checks this for every thing, with Nok in the Observatory (before she is free) and in Food Storage (after).
- The lines were sent to the Stardust story thread for checking. Its answer may change some words.

## 3. Tests

See `checks/RUN_ALL.md`, version 124. New: `checks/tally_give_test.js`.
