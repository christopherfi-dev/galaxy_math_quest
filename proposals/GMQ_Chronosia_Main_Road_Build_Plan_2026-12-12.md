# Chronosia's main road: a reflection on the design passes, and a build plan

**Date:** 12 December 2026. **From:** the main thread. **For:** Marc, and then the builder.

**What I read:** the design thread's note, pass 3a, its addendum 1, pass 4 in full, pass 3b's D3, and the design thread's entry in `INFO_FROM_MARC.md`. All are now on the work branch, in `design/chronosia/`.

**Labels:** [Found] in the game today (146.4). [Source] Marc's material. [Decided] Marc's word. [Proposal] mine.

---

## 1. Reflection: what the passes do well

- **The maths is inside the story now.** Each maths moment has one sentence: "The story cannot move on until…". For example, the great clock will not run until all eight small clocks are true. Where no such sentence could be written, the step was cut or made ordinary. This fixes the main fault the story review found: Chronosia had maths stuck on as the story.
- **The promise is kept.** Sara hands over "the last new Engine Core the Council had". The story review found that the Core was promised and never given.
- **Help comes after a miss, and it is done together.** Each example comes from the place: the Keeper's spare wheels, the skipping game the valley children play, and Alex's robot dog. Each uses smaller, different numbers, and the child finishes the last step.
- **The numbers were checked hard.** A reviewer modelled the whole clock board in code: every hour 0 to 29, every minute 0 to 99, and every mark. I recomputed the main answers myself:
  - the seventh quake: on at 5:34, off at 6:09 (it starts 60 minutes after the sixth, and lasts 35 minutes);
  - clock 8: 2:90 is 3:30;
  - the week: Sara 3, Tim 0, Alex 7, Zara 5 (Zara's mission runs 14:45 to 15:45, an hour, and she can be away only 45 minutes).
- **The reviews failed it many times, and it was fixed each time.** Pass 3a took four full reviews and four quick checks. You were right that this is a good sign.
- **The words are short.** Pass 4's quoted lines for the main road hold about 1,100 words, in 121 sentences of 9 words on average. (A few short lines written inside its notes are not in that count.) Seven sentences run to 18–25 words. The longest is the Watcher's: "The Stabilizer can hold it, but only if it switches on at the very minute it starts, and off at the very minute it ends." (25 words.)
- **It says what it replaces.** Every line names the game line it replaces or joins, and every removal is listed.

## 2. Reflection: what I would watch

These are things the reviews cannot settle. Only code or children can.

1. **The clock board has many rules now.** Here is what it does:
   - a plain time is read in the clock's own half of the day;
   - a wrong AM or PM misses;
   - a window shows its mark after a pull;
   - five spares are chosen by a rule.

   Each rule is fair on its own. Together, they are a lot for a Grade 3 child to feel as fair. The new AM / PM / neither choice adds a control. A child may tap AM "to be safe" and miss for a reason they did not see. **What to watch:** do children touch the AM / PM choice at all, and when they miss for a wrong mark, do they understand the Keeper's line?
2. **One help example lands on the hour you found confusing.** You said of clock 8, "the 00 may be confusing". The addendum then keeps every board reading out of the 0 hour. But the spare for the hour slip is 24:10, and its answer is 0:10, so a child types 0 in the hour box. The brass plate says "After 23 comes 0", so it is taught. Still, this is the one place a child meets a 0 hour. **What to watch:** does that step confuse? (The board's hour slip is 25:00, true at 1:00, so 24:10 is the only smaller spare there is.)
3. **The gears show which clocks are wrong (D6 A, which you accepted).** A child can find the wrong clocks by pulling the lever, though never their true times.
4. **Fit on the iPad.** The board gets an AM / PM choice beside the number boxes, and the Stabilizer's dials get one too. The side panel is already full on the phone. No pass checked fit. The build must.
5. **Half the world stays old for now.** The note builds only the main road. The portal case, the cave passage, the climb and the digger keep today's lines until their lines are written. So on the preview, Chronosia will be new on the main road and old at the sides.
6. **The game has moved since pass 4 was written.** Pass 4 names lines from version 142. Today they sit about 355 lines later (its "line 8011" is now line 8366). The builder must find each line by its words, not its number.

## 3. Picks for you

**P1. The Engine Core clash.** [Found] Operation Stardust already gives the Engine Core Level 2 card (U-EC). If a cadet already has it, Chief Nok says "Your Engine Core is already Level 2" and gives nothing. You decided the Council's Core is "an upgrade to the next level. Level 2" [Decided].
- **A [pick, the design thread's]:** the Council's Core gives Level 2. A cadet who already has Level 2 gets Level 3 instead. [Proposal, mine] Stardust would do the same, so the order a child plays them in does not matter. Cost: a new Level 3 card, and its numbers are yours (Level 2 is HP +4 and AP +5).
- **B:** keep it as Stardust does today: whichever comes second says "already Level 2" and gives nothing. Cost: for some children, Chronosia's promised reward is nothing, which is the fault the story review found.
- Until you choose, the builder builds the Level 2 hand-over only, and the "already Level 2" case waits.

**P2. The ultra card and the +3 battles.** The slice ends at the Core, not at the world's end (the portal case is not rebuilt yet). Neither rule is built yet, and the battle rule waits on your yes.
- **A [pick]:** Chronosia's ultra card and +3 come at the world's end, once the case is rebuilt.
- **B:** they come at the Core, the end of the main road.

**P3. The old design branch.** The design thread asks whether to delete `claude/chronosia-world-author-2026-12-11`. Its work is now on the work branch. [pick: yes]

## 4. The build plan

**Who builds.** A fresh builder. [Proposal] The painted Chronosia builder knows the code best, but its memory is about three-quarters full. It could run out partway through. It will be told to stay off Chronosia's code while the new builder works.

**Where.** The preview only (`/next/`), as version 147. The class link stays at 135.

**What it builds, in order** (from the note, pass 3a with addendum 1, and pass 4):
1. **Each cadet's own clock board (D1 A).** A seeded rule, per addendum 1:
   - four minute slips, one of them on a starship hour after 12;
   - one hour slip past 23;
   - three true clocks, each with AM or PM;
   - no 0-hour reading;
   - no slipped clock true in the 0 or 12 hour;
   - no clock past both 59 and 23;
   - no reading or answer that matches a spare's reading or answer.

   Tested on 10,000 seeds before it goes in. A model of the board tries every hour, minute and mark on every clock.
2. **The board:** the plate of hours, the AM / PM / neither choice, the gears that turn for true clocks, the wrong-mark lines, and the five spares done together (1:62, 24:10, 13:20, 7:50, 6:40).
3. **The Quake Station:** the dials take AM, PM or neither. The crank winds back to 5:04 only. The nudges come only after a miss. Then the skipping-game slate, and the held quake at 5:34 to 6:09.
4. **The evening** lines.
5. **The Council's week:** Zara's first meeting, each member's limit and miss lines, the robot dog after a second miss on Zara, the plan line, and the Core hand-over (Level 2).
6. **The new look entries and typed words:** the plate, the number wheels, the spare wheels, the valley plates, the slate, and the crank.
7. **The removals:**
   - the "Maths word" boxes;
   - "A stretch";
   - hints before a try;
   - "ask me for a hint";
   - "You earn a card";
   - the time wisps' link to the Stabilizer;
   - `match`, `tortoise` and `cougar` in the case help, which now comes only after a miss (pass 3b D3 A).

**Old saves are kept safe:**
- a child who finished a step keeps it finished;
- cards already earned stay;
- each job's record in the log keeps its name, so the battle count does not change (`gmqBattleCount` counts jobs by the record's name);
- a child partway through the board gets the new board, and loses only what they had typed.

**Checks before I publish it:**
- the note's checks:
  - the eight clocks on many seeds;
  - the Stabilizer's reading, and the crank back to 5:04 only;
  - the week from `CMISS`;
  - the new look entries.
- Chronosia's own tests, `every_verb_test`, `words_after_use_test`, `save_guard_test`, `server_battle_count_check` and `parse_check`.
- Pictures at iPad sideways, iPad upright and a phone, with every word checked against the picture.
- A play-through as a child: wrong answers, leaving, and closing the game.
- Then a fresh reviewer plays it with no notes, and says what happened in three sentences. That should match Chronosia's three sentences.

**Then your students** [Proposal]. On the preview, three children: a strong reader, a middle reader and one who struggles. About 20 minutes each. After it, one question: "What happened on Chronosia?" Watch for:
- the AM / PM choice;
- how many pulls before the first spare;
- whether they read the Keeper's first words;
- whether they can say why a clock was wrong.

I can make a one-page sheet for this.

**Not built now** (from the note): the portal case, the passage, the climb, the digger, the gear door, the nest, Cougar Rock, and the other people's lines. Pass 4a (the talk fix) is set aside.
