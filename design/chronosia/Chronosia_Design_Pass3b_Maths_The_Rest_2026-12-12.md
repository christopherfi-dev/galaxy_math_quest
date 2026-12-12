# Chronosia, pass 3b: the maths of the rest of the world

**Final.** The second pass is clean (12 December): two full reviews and four quick checks of the changed lines, each by a fresh sub-agent (§8). The last quick check passed, with four wording notes, applied.

**Date:** 12 December 2026. **For:** Marc, and then Claude Code. **From:** the Chronosia design thread, under GMQ World Design v0.9.

**What this pass is.** This pass is step 4 for the rest of pass 3a's list:
- M4, the portal case;
- M5, the flooded passage;
- M7, the climb;
- M8, the digger's store.

It also runs step 3's test on the two places pass 3a left open: the gear door and the tortoise's nest. It rests on passes 1, 2a, 2b and 3a (with addendum 1), all final and answered. It holds to the three sentences, and keeps backstory out of what a cadet reads.

**Labels:**
- [Source] Marc's material.
- [Decided] Marc, or the main thread on his word.
- [Found] in the game itself (version 142).
- [Proposal] mine.

This pass's decisions are D1 to D3.

**Who leads a together-example where no figure is present:** the game itself, as CLAUDE.md says ("the game shows the first step, does the next one with the child, and the child finishes it"). [Source: CLAUDE.md] Where a figure is present, the figure leads.

---

## 1. The two places left open

**The gear door: made ordinary.** [Proposal]
- Today the cadet reads two tooth counts and types "How many turns of the handle?" [Found: game line 8268]
- The story cannot move on until… the door opens. But a cadet at a real door would turn the handle and watch the bolt, and needs no number.
- A door that opens only to someone who works out a count is a riddle, kept for its own sake.
- By the doubt rule, the door opens when the cadet turns the handle: the wheels turn, and the bolt slides back.
- Its card today is a gold "EPIC" card [Found]. [Proposal] The card moves to reaching the workshop, so it is still earned by getting there.

**The tortoise's nest: made ordinary.** [Proposal]
- Today the cadet shares cold eggs equally among sand pits [Found: game line 8524].
- The story cannot move on until… the eggs are warm. Nothing in the place needs them shared equally.
- [Proposal] The cadet carries a warm stone from Cougar Rock (pass 2b §4.8) and sets it in the nest, and a baby tortoise hatches. Today the nest asks for "warm sand", and hatches after the eggs are shared [Found: game lines 8524 and 8525]. The nest's line changes from warm sand to a warm stone.
- Today Cougar Rock gives no more stones once the tortoise has its own ("You leave the rest." [Found: game line 8291]). [Proposal] It gives a warm stone whenever the bag has none, before and after the tortoise has its own, so neither order leaves a dead end.

**So the world holds seven maths moments:** M1 to M5, M7 and M8. Numbers M6 and M9 are left unused.
- **Variety** (count 8): only M1 and M2 share both reason and act (a mechanism, set by the cadet). That is two of seven.
- **Requests for help:** only M8 is a request, so the request shape fills one moment of seven.

---

## 2. M4: the portal case

**1. The thing.** [Found unless marked]
- The case board's note: "Last night someone used the time portal, and did not sign the log … Sara, Tim, Alex and Zara have keys. Who went?"
- **Three clues, each in its own place:**
  - **the portal's log:** a clock for when last night's traveller left, and one for when they came back. The cadet works out how long they were away;
  - **the chart house map:** a grid, and a point the portal's dial still shows. The cadet finds the place at that point;
  - **the danger meter:** "A dial on a post. A needle points along a line." A note: "Past one half, something big is coming. Then a trip is risky." The cadet reads where last night's needle stopped. It moves to the Portal Terrace. [Decided: pass 1 D8 A]
- **Each member's rule** [Found: `FCASE.rule`]: Sara must stay on Chronosia; Tim cannot go to other dimensions; Alex takes no risky trips without a chaperone; Zara cannot be away longer than 45 minutes.
- **The casebook's grid** [Found]: a ✓ or ✗ for each member against each clue. The one with three ✓ went. The clues always leave exactly one [Found: `checks/case_test.js`, 5,000 seeds]. The traveller differs for each cadet.

**2. What the cadet meets first.** The whisper at landing (pass 2a), and the case board's note. The clues open only after the note. [Proposal: pass 2a §4. Today they open first, Found]

**3. What the cadet does.**
- Works out the minutes away: 20 to 40 for Zara, and 50 to 85 for the others [Found: `fCase`]. They often cross the hour.
- Finds the map's place, and reads the meter's needle.
- Marks the grid, names who went, and chooses to tell or keep the secret. [Found]
- **The cadet can name someone only once the casebook holds all three clues, and the grid agrees with the casebook's own entries** (the cadet's own minutes, place and needle). [Proposal] A grid that does not agree with them gets a miss line that names no box, in the world's words, for example that the casebook and the grid tell two different stories. [Proposal, for pass 4] Today any grid with one row of three ✓ is taken, and compared only with the traveller [Found: game lines 8758 to 8761], so a cadet could guess a row and try four names without reading a clue.

**4. Each way to miss.**
- **Naming before all three clues are in:** the casebook says it is not finished yet. [Proposal]
- **A grid that does not agree with the casebook's own entries:** a line that names no box (part 3). [Proposal]
- **A clue read wrong** (a duration, a place or a needle) [Found]: the grid ends with "Nobody has three ✓. Go back and check your clues." or "N people have three ✓. Go back and check your clues."
- **A casebook entry read wrong** can leave one wrong member with three ✓ [Found: game lines 8758 to 8761; Proposal: that the grid must agree with the casebook]. **Naming them** [Found]: that member gives their alibi, pointing to the clue that clears them, for example "Check how long that trip lasted." [Found: `FCASE.alibi`]

**5. Help.** The case board is open from landing, so no figure is there; the game leads. [Proposal]
- **After a miss:** the grid's line, or the alibi. The nudges, which today come before a try, come only after a miss. [Found: `FCASE.nudges`]
- **After a second miss, or "Show me",** the example fits the clue that went wrong. If more than one is wrong, it fits the first in the order log, map, meter. If no clue has been written yet (including on "Show me"), or the grid does not agree with the casebook, it is the pie mystery first, after the second miss; a clue's own example follows after the third, if that clue is still wrong.
  - **For the minutes:** the cat's nap. The cat slept from 7:53 to 8:09. How long? The game shows the first step: 7:53 to 8:00 is 7 minutes. Together: 8:00 to 8:09 is 9 more. The cadet finishes: 16 minutes. (Its times and answer are not multiples of 5, so they never match a cadet's own log, and 16 is shorter than last night's trip, which is always 20 minutes or more [Found: `fCase`].)
  - **For the needle:** a jug marked in 10 equal parts, filled to 6 marks. Is it past one half? The game shows the first step: the jug has 10 marks. Together: one half of 10 marks is 5 marks. The cadet finishes: 6 is more than 5, so it is past one half. (The meter is marked in 4, 6 or 8 parts [Found: `fCase`], so 10 parts never matches a cadet's own needle. It is the one example here that is not smaller than the job: the next even number of parts after 4, 6 and 8 is 10, and 2 parts would leave nothing to compare.)
  - **For the grid:** the pie mystery [Found: `FCASE.ex`, today shown finished before any try]. Bo never goes near water; Pip sleeps all night; there were crumbs by the river, and the pie was eaten at night. The game shows the first step: the crumbs clear Bo. Together: night clears Pip. The cadet finishes: Wen.

**6. What changes.** [Found]
- Tell: the portal is locked by night.
- Keep: the member promises never to go again, and the cadet must still wake the guard to stop the night trips (pass 2a).
- The crack begins to fade once the day has turned and the night trips have stopped (pass 2a D3). On the keep path, that is only once the guard is woken.

**7. For Claude Code.**
- **Goal:** the traveller. **Right answer:** `fCase(seed).W`. **Evidence:** the log's two clocks, the map's grid point, and the meter's needle.
- **Wrong answers:** part 4. **Help:** part 5, chosen by the clue that is wrong.
- **Change:** the clues open only after the case board. A name can be given only once all three clues are in the casebook and the grid agrees with them.
- **Remove:** the finished example before a try; the nudges before a try; "You earn a card".
- **The case's lasting help:** D3.

## 3. M5: the flooded passage

**1. The thing.**
- A passage down to the Clockmaker's workshop floods and drains with the river. [Found]
- **The Clockmaker's table, cut in the cave wall** [Found: game line 8249], shows when the water goes out and comes in: the water in the passage now, and when it goes out; the next flood, in and out; and the flood after that.
- **The cave's water clock** shows the time now. [Found: game line 8251]
- The walk down takes a set number of minutes. [Found: `T.W`, 15, 20 or 25]
- Why the water clock shows its own time [Proposal]: time runs at its own speed down in the cave, as it does in other places (law 1). The water clock runs on water, so the quakes did not stop it, and it keeps the cave's own time, which is in the afternoon. This is why its times (12:50 to about 3:45) are not the valley's 5:04.
- What each part does: the table's times show the dry spells; the walk must fit inside one.

**2. What the cadet meets first.** [Found]
- The black cave, which needs a light (the lantern from three planets [Decided]).
- The passage, full of water, and the water clock on the wall.
- The cadet's reason is the workshop below: the Clockmaker's notes, and the guard key's trail (pass 2b C5, C6).

**3. What the cadet does.** Chooses the time to step in. [Found: "You step in at …"]

**4. Each way to miss.** [Found: game line 8261]
- **Too early,** or after the last flood: "The passage is full of water. You wade back."
- **A time typed with AM:** it is read as the morning, long past in the cave's day; nothing happens, and the miss line says how it was read. [Proposal, for pass 4]
- **Too late,** or in the dry spell that is too short: "… the water comes in. It rises to your knees. You wade back."

**5. Help.**
- **After a miss:** the miss line, which says whether the water was still there or came back.
- **After a second miss, or "Show me":** the bakery's oven, led by the game, because no figure is in the cave. [Proposal]
  - The oven is free from 10:21 to 10:29, and again from 10:52 to 11:09. A loaf takes 12 minutes. When can it go in?
  - the game shows the first step: the first free time lasts 8 minutes;
  - together they find the second: 17 minutes;
  - the cadet finishes: only the second fits, so the loaf goes in at any time from 10:52 to 10:57.
- It has the passage's shape (two spells, one too short, the long one crossing the hour), with a loaf, not a walk. Its lengths (8, 12 and 17) are not multiples of 5, so they never match a cadet's own walk or spells. Its times, and its answer, are in the morning, outside the cave's 12:50 to 5:40, so copying them can never open a cadet's own passage. The loaf's 12 minutes is shorter than any walk (15 to 25), and the long spell's 17 is shorter than any long spell in the job (20 or more). [Self-check, in code]
- **[Self-check, in code]:** today's rule (`cTide`), run on 20,000 seeds, gives two dry spells for every cadet. Exactly one is long enough for the walk: the first in 10,074 seeds and the second in 9,926. In 9,733 seeds, a dry spell crosses the hour. So the cadet must compare the walk with each spell, not just take the first.

**6. What changes.** [Found] "You step in at … The floor is wet, but the water has gone. … you are at the bottom, with dry feet." The workshop is open.

**7. For Claude Code.**
- **Goal:** a start time that fits a dry spell.
- **Right answers:** any start in a dry spell long enough for the walk [Found: `tideOk`], typed plain (read as the afternoon, the water clock's half of the day), with PM, or in starship time. [Decided: pass 3a D5 A and addendum 1. Proposal: the water clock's half]
- **Change:** the passage's time entry refuses hours past 12 today [Found: game line 8258]. That refusal changes as on the Stabilizer: it is kept only for times that cannot be.
- **Wrong answers:** part 4.
- **Help:** part 5.
- **Remove:** "You earn a card".

---

## 4. M7: the climb

**1. The thing.** [Found unless marked]
- The Backward Mountain grows younger and smaller as you climb (law 4).
- The climber's log book: "I climbed for 10 minutes. The top came down … metres. The mountain grew … years younger. Every 10 minutes, the same."
- The sign gives today's height. The notice says when Sara buried the capsule.
- Three trails climb at different rates. Only the Stair reaches the top after the capsule was buried; the Ramp and the Long Way reach earlier tops. [Found: the climb's outcomes]
- Each cadet has their own numbers [Found: `FPROB.climb`, tested on 20,000 seeds in `checks/chronosia_climber_help_test.js`].

**2. What the cadet meets first.**
- the notice (the Unveiling, and nobody has brought the capsule down);
- the climber's own words about her mountain [Found];
- her rule: "Tell me your plan. Then you may climb." [Found]
- Pass 2b's reason: the capsule is a gift for Sara's week (pass 2b D2).
- The climber does not say which trail she climbs, or what any top shows, before the plan (pass 2b §1).

**3. What the cadet does.** Chooses a trail, and gives the climber a plan for it: the minutes to the top, how tall the top is then, and how many years younger it is. [Found] Then climbs.

**4. Each way to miss.**
- **A plan that does not fit the trail:** the climber says what the plan did, never the answer. For example: "After 30 minutes, you are 48 m up. The top is 66 m. You have not met yet." [Found]
- **A right plan on the wrong trail:** the cadet climbs, and finds a top from before the capsule. One shows "one thin crack" far off; one shows "Nobody has been here yet" and a sky "whole, with no crack at all." [Found] These are finds (pass 2b C4), and the cadet climbs back down to try another trail.

**5. Help.** [Found, and Decided: Marc, 10 December, "B"]
- **After a miss:** what the plan did (above).
- **After two misses, or "Show me":** her gran's candle and snail, done together. A candle burns down, and a snail climbs up; when do they meet? "I do the first hour, we do the second, the child finishes." Its numbers are never the cadet's own [Found: game line 3290].
- Kept as it is.

**6. What changes.**
- At the Stair's top, the capsule. The cadet may carry it down sealed, and Sara hugs it: "You brought it down sealed! We open it at the Unveiling." [Found]
- Or the cadet may open it there, and the Unveiling is spoiled. [Found]

**7. For Claude Code.**
- **Keep:** the climb, its help and its numbers.
- **Change:** the climber's look line, typed words and lines lose "old" and the stick (pass 2b D2), including "The old climber says" in her help (game line 3536) and game lines 8533, 8534 and 8538.
- **After the cadet's own climb,** she shares what the Long Way shows, and that she has watched the crack grow (pass 2b §1).
- **Remove:** "You earn a card".

---

## 5. M8: the digger's store

**1. The thing.** [Source: Marc, 11 December, unless marked]
- The digger needs 780 seeds for its family's winter. It has 377. "He doesn't know how many more he has." It must stay home with its sick babies, and has no time.
- It asks for help, and offers a card it found.
- The seeds grow on soonseed trees [Decided: the name]. The cadet must bring the right number, because "If I have too much, they won't fit."
- **The soonseed trees** [Proposal]: they grow in the Tortoise Grove, where young and ancient trees stand side by side [Source], far from the burrow.
  - A soonseed flower has ten petals, and each petal leaves one seed, so each ring holds ten seeds. A head grows one new ring each day for ten days, so a ripe head holds ten rings. A ripe ring breaks off whole and rolls away from the tree, which is how the tree spreads its seeds.
  - Away from the trees, a soonseed sprouts as soon as it is out of stone or the digger's woven sack: on the ground, in a hand, or in any other bag. That is why the digger keeps its seeds in stone, and carries them in its woven sack. [Proposal]
  - Only at the tree do heads come apart into rings, and rings into seeds, and extra pieces can be hung back on the branches. So the cadet chooses the load at the tree, straight into the sack: whole heads, single rings, or loose seeds.
- **The store** [Proposal]: a stone hollow deep in the burrow, drawn with the burrow cut away so the cadet can see it, which holds exactly what the family needs, with a stone lid that keeps out the winter cold. The lid closes only when the hollow is full to its brim, and no fuller.
- **The digger's seed sack** [Proposal]: the digger lends the cadet its woven sack, which becomes the store's top sack. The burrow is small [Found: "A small burrow"], so the cadet cannot reach the store. Only the sack fits through the mouth. The family lowers the whole sack into the stone hollow, on top of the seeds already there, and the seeds stay inside it.

**2. What the cadet meets first.** The frightened digger in its burrow [Found], and its few words: what it needs, that it does not know how many more, why it cannot go, and what it offers [Source]. The rest is in the picture: the store with its stone lid, which plainly closes only when full ("they won't fit"), and the digger pointing toward the grove where the soonseed trees grow. The store's gap is a picture that cannot be counted, never a number (pass 1 #12).

**3. What the cadet does.** Works out how many more the store needs (in Marc's numbers, 403). Picks that load at the soonseed trees into the seed sack (for example, 4 heads and 3 loose seeds, or 40 rings and 3 seeds). Carries it back, and passes the whole sack in through the burrow's mouth. The sack shows what the cadet has picked, which is the cadet's own count.

**4. Each way to miss.** [Source: Marc's design. Proposal: how it looks]
- **Too many:** "they won't fit". The sack stands above the brim, and the stone lid will not close. The family lifts the whole sack back out and pushes it through the mouth. Its seeds never leave it at the burrow, because out of the sack they would sprout, so nobody can take off just the extra. The load can be changed only at the trees, where pieces are hung back on the branches. Too many costs a walk, as too few does, and nothing at the burrow tells the cadet how many.
- **Too few:** the sack sits below the brim, and a gap is left above it. The family lifts it back out. The cadet adds more at the trees, and brings the same sack back.
- Nothing is lost. Taking a soonseed out of the sack away from the trees is refused, because it would sprout.

**5. Help.** The digger "doesn't know how many more", so the game leads the example, not the digger. [Proposal]
- **After a miss:** what the try did, for example "Your sack held 393 seeds. A small gap is left above it." It is the cadet's own number, never the answer.
- **After a second miss, or "Show me":** the children's chalk box. It holds 60 sticks of chalk, and 27 are left. How many more will fill it? The game shows the first step: the ones, after breaking a ten (10 take away 7 is 3). Together: the tens. The cadet finishes: 33. It is about chalk, not seeds, with smaller numbers.

**6. What changes.** The sack fits exactly, the lid closes, and the store is full, and the cadet sees it full. The digger's family will last the winter. The digger gives the cadet its card. [Source] It sits outside its burrow at evening [Found: "The digger sits outside its burrow, in the last of the sun."]

**7. For Claude Code.**
- **Goal:** the store full, exactly, and its lid closed. **Right:** a sack that brings the store to exactly what is needed, in any mix of heads, rings and seeds. **Too many:** the lid will not close, and the sack comes back out whole. **Too few:** the gap is shown above the sack, and it comes back out. The sack always goes in whole, and stays in the store only when the lid closes. Taking a piece out of the sack anywhere but the trees is refused, with a line saying it would sprout; a soonseed is never put in the game's Bag.
- **Name:** the digger's seed sack is its own thing, not the game's Bag, so the lantern and the warm stone are never poured into the store.
- **Numbers for each cadet (D1):** see §6.
- **Remove:** the old find, "How many are gone?" [Found: the burrow's lock], which Marc called "pointless".
- **New:** the soonseed trees in the grove, the digger's seed sack, the store and its lid, and the card given by the digger.

---

## 6. Decisions for Marc

**D1. The digger's numbers: Marc's for everyone, or each cadet's own?**
- **A [pick]:** each cadet's own, by the shape of Marc's numbers. The family needs a three-digit multiple of ten, from 600 to 900. It has a three-digit number from 200 to 499 whose ones digit is not zero, and whose tens digit is smaller than the need's tens digit. So the cadet breaks a ten once, for the ones, and never again, as in Marc's 780 − 377 = 403. [Self-check, in code: 3,645 pairs fit; the answers run from 201 to 689; Marc's pair is one of them; none is 27, 33 or 60.] Cost: the build must pick from these pairs by seed, and test it. It departs from Marc's 780 and 377, which stay as the model. The load to carry ranges from 3 to 23 heads, rings and seeds, against 7 for Marc's numbers. Needs of 600, 700, 800 and 900 never come up.
- **B:** Marc's 780 and 377 for everyone. Cost: in a class of 14 side by side, one cadet's 403 fits everyone's store.

**D2. Where the soonseed trees grow.**
- **A [pick]:** in the Tortoise Grove, where young and ancient trees stand side by side [Source]. It is far from the burrow, which is why the digger cannot go. Cost: the grove's trees are drawn as soonseed trees, or a few are added, and the grove's look lines change.
- **B:** at the edge of the Landing Field, near the burrow. Cost: the digger could almost reach them, which weakens its reason to ask.

**D3. The case's lasting help** ([Conflict]).
- **The two sides:** after the cadet tells or keeps the secret, today's game adds a tip to the main road's tasks before any try: "The Council's note: 'We trust you, cadet. …'", or a whisper from the one who went [Found: `caseHelp`, game line 8768]. Marc agreed to it on 21 November (version 76–78, `INFO_FROM_MARC.md`). Pass 3a and v0.9 say help comes only after a miss, and so did Marc himself later: "help after a miss" (8 December, CLAUDE.md, "choice A").
- **A [pick]:** keep it as a reward, but it appears only after a miss on those tasks, as the first help. Remove the three tips for steps that were cut or are not maths moments (`match`, `tortoise` and `cougar`). Cost: the reward is felt later, and only by a cadet who misses. It adds a first help to M1, M2 and M3, whose help pass 3a set as final, and the clocks' tip ("When the minutes pass 59…") repeats the Keeper's own sentence after a first miss, so pass 4 must merge the two.
- **B:** keep it as today, before any try. Cost: help before a try, against pass 3a and v0.9.
- **C:** remove it. Cost: the case loses a reward Marc chose.

---

## 7. New facts, facts to preserve, open questions

**New facts** [Proposal]:
1. The gear door opens by its handle; the nest is warmed by carrying stones (§1).
2. The case's clues open after the case board; the pie mystery comes after a second miss, done together (M4).
3. The cave's water clock keeps its own time (law 1), in the afternoon; a plain time there is read as the afternoon (M5).
4. The cat's nap (16 minutes), the jug of ten marks and the pie (M4), with a rule for which is shown; the bakery's oven (M5); the chalk box (M8); the game leads an example where no figure is present.
5. The stone store and its lid, which closes only when full, drawn cut away; the soonseed flower's ten petals and a head's ten days of rings; away from the trees, a soonseed sprouts as soon as it is out of stone or the woven sack; the digger's seed sack, which becomes the store's top sack, goes in whole through the small burrow, and is lifted back out whole if the lid will not close; loads change only at the trees, where extra pieces are hung back on the branches (M8).
5a. The gear door's card moves to reaching the workshop; the nest takes a warm stone, not warm sand; Cougar Rock gives a stone whenever the bag has none (§1).
5b. A name can be given in the case only once all three clues are in and the grid agrees with the casebook's own entries (M4).
6. D1 to D3's picks.

**Facts to preserve, added if Marc accepts:** the seven maths moments; the store holds exactly what is needed; the water clock keeps its own time.

**Open questions:** unchanged.

---

## 8. Notes for the next pass, and what was checked

**For the vertical slice (pass 4, main road first):** M1, M2 and M3 are ready for lines. M4, M5, M7 and M8 come after the slice has been played.

**Weaknesses of this pass:**
- The digger's numbers rule (D1 A) is checked as a set of pairs, but the build's seed picker is not yet written.
- The seed sack's display must not become a running total of the store. The gap above a sack that is too small, and the height a sack that is too big stands above the brim, must not be countable.
- A cadet can still write made-up casebook entries, fill a grid that agrees with them, and try names. That skips the maths, though not the logic, and costs alibis.
- A cadet can still fill the store by trying loads, one walk to the trees each time.
- In the cat's nap, the jug and the chalk box, the cadet's last step is small (7 + 9; a comparison; joining 30 and 3).
- **For Marc:** the jug (10 parts) is the one together-example that is not smaller than the job (the meter's 4, 6 or 8 parts), because halves need an even number of parts and the job uses 4, 6 and 8.

**Checked:**
- in the game: the gear door (game line 8268), the nest (game line 8524), the case's clues, rules, alibis, example and nudges (`FCASE`, game line 8691), the passage (`cTide` and `tideOk`, game lines 8243 to 8261), the climb and its help (`FPROB.climb`, game lines 3284 to 3290 and 8504 to 8541), and the digger's lines;
- the case and climb tests that exist (`checks/case_test.js`, `checks/chronosia_climber_help_test.js`);
- the passage rule on 20,000 seeds, in code, before review;
- the examples, in code: the oven's 8 and 17 minutes against 12, with the start from 10:52 to 10:57; the cat's 16 minutes; 6 tenths against 5; 60 − 27 = 33; Marc's 780 − 377 = 403.

**Second pass:** one full review by a fresh sub-agent. It failed the first version on nine faults (too many seeds filled the store; Marc's "doesn't know" was dropped; the oven used the job's numbers; the case's meter and grid misses were missing; the passage's time entry; the case's lasting help; two helpers who could not be there; the soonseed heads' reason; a false [Found] on the water clock) and eleven notes. A second full review failed the next version on three faults (too many seeds had no cause in the world and could still be worked round; the case could be solved by guessing; a dead end at the nest) and nine notes. A quick check of the fixes found three more (the store could still be filled a piece at a time at the burrow; a grid that disagreed with the casebook had no line; the oven's answer could open a cadet's own passage) and notes. They are fixed here, and a second quick check followed. It found two more (pieces held in a hand or another bag at the burrow; a new fact left out of the list) and notes; they are fixed, and a third quick check followed. It found two contradictions (refused or lost; the whole-load reason) and notes; the sack became the store's top sack, and a fourth quick check followed, and it passed.

**Not checked:** play in a browser; the paintings.

---

## 9. Marc's answers (12 December, after the pass was final)

- **D1, D2 and D3:** "Accept all three picks." [Decided: Marc, 12 December] So each cadet has their own digger numbers in the shape of 780 − 377; the soonseed trees grow in the Tortoise Grove; and the case's lasting help stays as a reward, shown only after a miss, with the three tips for cut steps removed.
