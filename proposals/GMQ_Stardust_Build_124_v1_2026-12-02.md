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
- **Taking the two painted bottles:** they go in the Bag as "two empty vitamin bottles". The rooms thread's patch (1d39340) is laid on the bedside table in their place. It is made to sit beside the tray's patch, in either order. Picture: `proposals/pictures_stardust_123_2026-12-02/sickbay_vitamins_taken.png`.
- Nothing about them touches a quest, a number or a card.

**Giving to Nok**
- "give X to Nok" works for everything a child can carry. Tapping a thing in the Bag offers **"Give it to Chief Nok"** when she is in the room, plus "Read it" where there is something to read, and "Drop it here".
- **She answers each thing in her own voice** [Proposal; the vitamins' line is Marc's: "Oh thanks! I just finished these."].
  - She **keeps** the crew's lost things (they leave the Bag): the sock, her half-knitted hat, the boot, the gloves, the headphones, the yo-yo, the duck, the spoon, the joke book, the vitamins...
  - She **hands back** Teo's toy rocket ("he'll want it back") and every quest thing: the key card, the maps, the crew's cards, the seeds, the battery, the recorder, the Handbook ("Keep it, Cadet: that's for the trail").
  - The cocoa, the presents, the badge, the stick and the first-aid kit keep their story, as before.
- **Nothing given changes a quest, a secret, a card or a number.** The new test checks this for every thing, with Nok in the Observatory (before she is free) and in Food Storage (after).
- **The story thread checked the lines** (2 December). Its rule: the birthday hunt is a surprise for Nok, so she never says "trail", "quest", "secret" or "birthday" before the presents are opened. Its changes:
  - **the hat:** "It's for Teo: his ears get cold in the shuttle. Nearly done." (not a birthday);
  - **the duck:** Teo floats it in the water tank (a station has no bath);
  - **the rocket** stays: she hands it back;
  - **a line in the story for each quest thing, always handed back:**
    - the key card: "You open my locker for me, Cadet. My ankle won't let me kneel.";
    - the map halves: "That's Ravi's writing... I won't look!";
    - the recorder: "Take it to the Listening Room";
    - the crew's cards: "Keep it safe: he'll want it back.";
    - the seeds: "There's an empty bed in the Greenhouse.";
    - the battery: "That's Mop's size! Have you found him?" (a spoken hint only);
    - the Handbook;
  - **the Galley mug:** "My mug! I left it there the morning they flew." (it confirms that someone stayed);
  - **before she is free**, nothing passes through the vent or the speaking pipe: "The gap is too small to pass that through."
  - **The diary's old line** "nothing secret in there" became "nothing interesting in there".

## 3. Tests

See `checks/RUN_ALL.md`, version 124. New: `checks/tally_give_test.js`.

## 4. Version 124.1

- "look at the vitamins" (or "the pills"): "Two small white vitamin bottles with grey lids, one big and one small." The sentence comes from the rooms thread's list (ec5fde8, synced), as the main thread asked.
- The list now gives the bottles `existing: 'pills'`, the cover's id, and no spot has that id. The game now takes "existing" only when the room has that spot. Otherwise the thing is treated as new.
