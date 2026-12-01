# Operation Stardust, part 3a: version 116 (build note)

The Stardust builder, 1 December 2026. Branch `claude/stardust-build-2026-11-30`. For review only. It is not on any link.

Version 116 is the first of part 3's four versions (the main thread approved the plan: 116 to 119). It adds **the Chief's first jobs: J7, sorting the sealed stores; J8, what the crew ate; and J14, the plants** (a side job).

## 1. What a child does now

**The Chief asks.** Once she is free, the first time the child talks to her in Food Storage: "Now, two jobs. The Stardust's sealed stores came out of their lockers in a heap, here. Help me sort them, first by food group, then by how long they last. And in the Galley, the crew's food charts: tell me which food they ate much less of by the end." Before she asks, the heap and the charts only say what they are. [Source: Scope §2b; Story §3c step 4]

**J7, sorting the sealed stores** (Food Storage) [Source: Scope J7; Marc's 2023 Level 1: "sort by how long food lasts" and "sort by food type"]:
- First, the finished example: the Chief's clipboard. It shows her sort of the Sick Bay's medicine shelf, done two ways: by kind (bandages, medicines, creams), then by how long each lasts. It is read aloud.
- The picture shows the heap of 8 sealed packs and four bins: Fruit and vegetables, Grains, Protein, Dairy. Each pack shows its name and its label, "Good until the end of month N".
- The child taps a pack, then a bin. A tap on a pack in a bin puts it back on the heap.
- "Ask the Chief to check": she picks up a pack that is in the wrong bin and says what it is ("Tuna is fish: protein."). She puts the wrong ones back on the heap. Nothing is judged while the child sorts.
- Then the same packs again, into two bins: "Goes bad before month 4" and "Lasts the whole trip". A wrong one: "Look at its label: good until the end of month N."
- Right: "Sorted two ways. Now I know what we have, and what must be eaten first." This leads to J9 in 117. It is a small job, so there is no card.

**J8, what the crew ate** (Galley) [Source: Story §4 job 3; Scope J8]:
- First, the finished example: the Galley's drinks chart, the crew's first month and their last (tea, cocoa, juice). It is worked: "Cocoa fell the most, by 8. They had run out of cocoa!" (a nod to the cook's tin).
- The picture shows two bar graphs with a scale of 50: the first three months and the last three months.
- The child picks a kind and types how much it fell.
- Three kinds of wrong answer:
  - a kind on only one chart: "look for a kind on both";
  - another kind: "We ate plenty of that. Look again." [Source: Story];
  - the right kind, the wrong amount: "it fell by more (or less) than N. Read both bars again."
- Right: she packs a welcome crate of it for the crew's first meal, in the Stardust's cabin. Small job, no card.

**J14, the plants** (Greenhouse; side job) [Source: Scope J14; Story's side job]:
- The picture shows the beds, the can with its note ("This can holds N litres") and a sign ("Each bed drinks N litres a day").
- "How many full cans do these beds need today?"
- Too few: the beds that got water turn dark and green in the picture, and the rest stay dry. Too many: "water left over".
- Right: the leaves lift. Side job, no card. [The old six-room ship gave a card here; Scope §4 gives cards only for J3, J4, J9, J12 and J13.]

The Mission panel lists J7, J8 and J14 once asked, each with a ✓ when done.

## 2. Numbers

- **J7** has its own seed stream (`tNums3`), so the earlier check numbers did not move.
  - Each cadet gets 8 packs, two from each group, from a fixed list of 23 foods.
  - Fresh foods are good until the end of month 1, 2 or 3. Long-life foods last until month 6 to 12. So no label falls between the two bins.
  - Each time-bin holds 3 to 5 packs.
  - `checks/tally_jobs_check.py` checks it on 20,000 seeds (check number 3: 282196243), and the play test asks the game for the same number.
- **J8 and J14** use the six-room ship's numbers, already checked by `checks/stardust_quest_check.py` (still PASS):
  - J8: one kind clearly fell the most, by at least 150.
  - J14: a whole number of cans, at least 2.

## 3. Things for Marc and the main thread to look at

- **The four food groups** are my reading [Proposal]: Fruit and vegetables, Grains, Protein, Dairy. Marc chose four groups on 29 November but did not name them. His 2023 list had eight kinds (Fruits, Vegetables, Protein, Grains, Dairy, Snacks, Canned, Freeze-dried).
- **The foods were chosen so their group is clear.** I left out foods that sit in two groups (peas and lentils are both vegetable and protein; peanut butter is argued about).
- **[Conflict, small]** J8's charts use the six-room ship's kinds: Protein, Dairy, Grains, Snacks, Fruits, Vegetables, Canned, Freeze-dried. These are kinds of food eaten, not J7's four groups. They work as the crew's own record, but a child may notice they differ. Two ways to settle it:
  - keep them (the charts are the crew's own record);
  - change J8's kinds to match the four groups. That needs a new rule and a new check.
- **On a phone, J7's bins are just below the heap:** the child scrolls the picture to reach them (about 100 px). On iPad sideways and upright everything fits, for every seed tried.

## 4. What was checked

- `checks/tally_jobs_test.js` now also plays 116 at three sizes:
  - the Chief's ask, and the heap before she asks;
  - the clipboard first, and real taps on packs and bins;
  - a bin tapped with no pack chosen, and a wrong group;
  - leaving and a reload in the middle;
  - the time sort and a wrong label;
  - J8's three kinds of wrong answer and the right one;
  - J14 too few, too many and right;
  - the Mission panel (eight ✓);
  - check number 3.
  - PASS, 2 runs in a row.
- Looked at as pictures at three sizes. Fixed from the pictures:
  - J7's packs and bins overlapped on a phone.
  - J8's charts were small.
  - The clipboard's words were small.
- Not done: an iPad, WebKit, the full set.

## 5. The main thread's review of 4843025, and what changed

1. **J7's second sort could be read two ways.** A pack good until month 4 or 5 would fit neither old bin. No pack has those months on any seed (fresh 1 to 3, long-life 6 to 12). The bins are now named as the crates work:
   - "Use in the first crate (months 1 to 3)";
   - "Still good at the end of month 6".
   The Chief's clipboard uses the same words. `tally_jobs_check.py` now also checks the two edges on 20,000 seeds: a month-3 label goes in the first crate and a month-6 label in the second, both occur (25,253 and 11,959 times), and no label is month 4 or 5.
2. **J8's charts were too small on iPad upright and a phone.** Each chart (and each drinks chart) now opens big on a tap, with "◀ Both" and a button to the other chart.
   - The play test measures the big view at three sizes: the chart is at least 150 px tall and every label at least 12 px high.
   - On a phone the picture is only about 200 px tall. There, the big chart's room names slant, and the picture scrolls to show the whole chart.
   - My first try failed on a phone: the buttons filled the picture and squeezed the chart to nothing. The test missed it at first, because it skipped labels with no height. It now checks the chart's own height.
3. **Phone, J7:** the bins sit below the heap (known limit, as noted). Phone, J8's big view: the picture scrolls (new known limit).

**Marc's answers through the main thread (1 December):** yes to the three picks for 119 (the Chief plays the practice deck; the first game is free and a rematch uses a battle; no second U-EC card). J8 keeps the crew's own eight kinds, as their record. A Gemini sheet of the food packs (C10) may come later; J7 keeps its text packs until then.
