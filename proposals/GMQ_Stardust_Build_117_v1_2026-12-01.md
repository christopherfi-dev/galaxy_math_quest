# Operation Stardust, part 3b: version 117 (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For review only. It is not on any link.

Version 117 adds the two big jobs of part 3: **J9, packing the food in two crates** and **J12, the tanks**. Each gives a card [Source: Marc, 29 November: a card for each big job, J3, J4, J9, J12, J13].

## 1. What a child does now

When the stores are sorted (J7), the Chief asks for the packing, and Mission Control, on the radio, asks for the tanks.

**J9, packing the food** (Food Storage) [Source: Story §4 job 4; Marc, 28 November: food groups, the parts of the trip packed separately, a tally afterwards, "not too hard to get within the limits"; 29 November: four groups, the food job as written]:
1. **The finished example first:** the Chief's torch-battery plan from last month, for a trip in two parts. It is a different quantity (batteries, not food), with 4 people and 2 months a part. It is worked step by step:
   - 4 people × 2 months = 8; small 8 × 1 = 8; big 8 × 2 = 16;
   - the cheap batteries go flat after month 2, so they go in part 1;
   - her tally of each box.
2. **Pack two crates.** The picture shows:
   - the Chief's health list: each person, each month, needs 1 or 2 cartons of each group;
   - "Five of us. Three months a crate.";
   - two tabs, "Crate 1: months 1 to 3" and "Crate 2: months 4 to 6";
   - the 8 sorted foods from J7, each with its group and its label ("good until the end of month N"), and a box for how many cartons go in;
   - a bar showing how full the crate is, and "The crate holds N cartons."

   Nothing adds up the groups for the child, and nothing judges while they pack. Only a crate past full is stopped [Source: Story].
3. **The child's own tally.** For each crate, the cartons of each group (8 boxes). A wrong tally says how many boxes do not match, and nothing more.
4. **Only now the trip plays out**, month by month, in the same place [Source: Story]:
   - "Month 2. Everyone is tired. Not enough protein." (a group short in crate 1)
   - "Month 4. The crew opens the second crate. The fresh milk has gone bad." (a food that does not last into part 2)
   - "Month 5. Everyone is tired. Not enough dairy." (a group short in crate 2, counting spoiled food as missing)

   The Chief reads the child's tally against her list. If anything went wrong: "Let's repack." The crates stay as packed and the tally is cleared. If all is well: "Month 6. The Stardust lands. Everyone is well fed." Then "Seal the crates", and a card.
- **Marc's dairy question** [Source, 28 November: "How are they get dairy in the last three months?"]: the long-life dairy food (milk powder or hard cheese) is always on the shelf. A child who reads the labels finds it.

**J12, the tanks** (Hangar and Fuel Store, back and forth [Source: Marc, 20 November, enjoyed going back and forth]):
1. **The finished example first:** the glass test tank in the Fuel Store. It holds 10 litres, in 5 equal parts of 2 litres, with 3 parts full. 2 parts of 2 litres is 4 litres more. A gauge under it shows the needle on the third mark of five.
2. **The gauges** (Hangar): the Main, Backup and Reserve tanks. Each gauge is cut into equal parts, with its size written on it ("holds 200 litres when full"). No litres to add are given. The child can write each tank's litres in their notes.
3. **The pump** (Fuel Store): a dial for each tank, with the child's notes beside it.
   - Too much: "The Backup tank overflows. Fuel runs across the floor!"
   - Too little: "The needle stops short of FULL."
   - A tank that is right stays full, and the wrong fuel is let back out of the others.
4. **All three full:** "Fuel is go." A card.

Leaving and a reload keep the crates, the tally, the notes and the full tanks.

## 2. Numbers

- **J7 changed a little** so that J9 always works. Each group now gives one fresh pack (good until month 1 to 3) and one long-life pack (month 6 to 12). So every group has a food for the second crate. J7's time sort now always has 4 packs in each bin. J7's check number moved (to 225931652); 116 was only on the preview link.
- **J9** [Proposal, the numbers are mine]:
  - Each group's amount per person per month is 1 or 2 cartons, not all the same.
  - So a crate needs 15 or 30 cartons of each group (5 people × 3 months × the amount). That is "at least": more is fine.
  - Each crate holds 10 more than all four groups together: room to spare, as Marc asked.
  - It is easy to get within the limits; the thinking goes into which food goes in which crate.
  - The four groups (Fruit and vegetables, Grains, Protein, Dairy) are the main thread's pick, kept in one table (`TFG`) that can be changed.
- **J12** uses the six-room ship's tank numbers, checked by `checks/stardust_quest_check.py`. Each gauge has 2, 4, 5 or 10 equal parts; the litres to add are a whole number, more than 0 and less than full.
- `checks/tally_jobs_check.py` checks on 20,000 seeds:
  - every group has a long-life food;
  - the health list and the crate size follow the rule;
  - the J7 rules still hold.

## 3. Things to look at

- **The numbers are mine** [Proposal]: the health list (1 or 2 cartons per person per month), cartons as the unit, and the crate size. Marc may want his own.
- **Two steps of maths, then a check.** The child works out 5 × 3 × the amount for each group, then tallies by adding the foods of each group. It is longer than the station's tasks, as the Story's job 4 is.
- **Fresh food in crate 1 is always fine**, even a food good only until month 1, as the Story says ("it will be eaten before it goes bad"). A stricter reading would count months within a crate; I kept the Story's.
- **On a phone**, the packing list scrolls inside the picture, and the health list is narrow. Both iPad sizes show all 8 foods.

## 4. What was checked

- `checks/tally_jobs_test.js` now also plays 117 at three sizes:
  - **J9:**
    - the battery plan first;
    - an empty crate; more than a crate holds;
    - leaving and a reload with both crates packed;
    - a wrong tally;
    - the trip with a short group and a spoiled food, then "Repack";
    - the right packing, the seal, and the card.
  - **J12:**
    - the gauges before the glass tank;
    - the glass tank first;
    - notes that survive a reload;
    - too much, too little and right on one pump;
    - all full, and the card.
  - the Mission panel (ten ✓).
  - PASS, 2 runs in a row.
- `tally_test.js`: the packing crate and the gauges now say they wait (they were "This job comes soon.").
- Looked at as pictures at three sizes. Fixed from the pictures:
  - the number boxes were dark on the cream sheet;
  - a gauge's label sat under its needle;
  - the glass tank's gauge overlapped the tank;
  - the battery plan was small.
- Fixed by thinking it through: a trip with a spoiled food in crate 2 said "well fed" when the rest was enough. Now any spoiled food means repack.
- Not done: an iPad, WebKit, the full set.

## 5. The main thread's review of 23acc88, and what changed

- **The Hangar's painted gauges** showed the nearest quarter. A tank at 3/5 or 7/10 then read differently on the wall and in the close-up, so a child could be misled by a reading the game itself showed. Now the game draws each wall gauge itself, in the painted gauge's place:
  - the same number of equal parts as its close-up (2, 4, 5 or 10);
  - the needle on the same mark;
  - FULL once pumped.
- `tally_jobs_test.js` checks on 300 seeds that each wall gauge has the close-up's parts and needle.
