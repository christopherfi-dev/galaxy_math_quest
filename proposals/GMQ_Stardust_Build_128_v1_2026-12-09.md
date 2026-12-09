# Version 128: the child chooses from the Bag; help after a miss

Built by the Stardust builder on 9 December. The main thread asked for it, on Marc's word: "A. And yes." [Source].
Branch: `claude/stardust-build-2026-11-30`. Merged first: the main thread's `claude/charming-darwin-bm6rjs` (126.3).
`docs/` was not touched.

## Job 1: item buttons, choice A

Where the child sees something is wrong and has to work out which thing helps, the button is "Try something from your Bag". The thing's own words no longer name the item.

**KIS Station.** The picker was already there from 125.1. Five lines still named the item:

| Thing | Was | Now |
|---|---|---|
| Drawer, "open" | It is locked. It needs a card. | It is locked. It will not open. |
| Drawer, "use" with nothing | It needs a card. | It is locked. Something must open it. |
| Fuse box, "open" | One fuse is burnt. You need a new one. | One fuse is burnt black. The lights stay off. |
| Fuse box, "use" with nothing | It needs a new fuse. | One fuse is burnt black. Something must go in its place. |
| Robot, "use" with nothing | It is broken. It needs a tool. | It is broken. One arm hangs loose. |

The items' own words are kept: the wrench "Good for screws and loose arms", the drawer's "card slot". The child connects these clues for themselves.

**Tally Station.**
- **Mop, behind the drums.** The old button was "Put in the battery", and the line said "Its battery is flat." Now:
  - the line reads "A little door on its back hangs open. The space inside is empty." (DRAFT);
  - the button is "Try something from your Bag";
  - a wrong thing gets "Nothing happens. Its eyes stay shut." (DRAFT), and the child keeps it.
- **The empty plant bed.** The old button was "Plant the apple seeds". Now:
  - the button is "Try something from your Bag";
  - a wrong thing gets "That will not grow. You keep it." (DRAFT).
- With an empty Bag, neither thing shows the picker. Nok's locker already worked this way (125.1).
- **Buttons that stay** (the story already asked for the thing by name): Ravi's recorder, the cards at the seats, the two notes, the first-aid kit, and the gifts.

**Found while testing, and fixed:**
- **"An apple seeds."** The Bag picker listed "An apple seeds". The game also wrote "an another pair of slippers" and "a safety goggles". Now:
  - the game writes "some apple seeds", "another pair of slippers" and "some safety goggles";
  - a Bag button shows the thing's name without "a" or "some": "Apple seeds", "Walking stick". This applies to Nok's locker too.
- **Typing did nothing.** "put the battery in the robot", "use battery on mop", "plant the seeds" and "put seeds in the empty bed" all answered nothing, or the wrong thing. Typing now does what the right Bag choice does. (Mop must have been found first.)

**Not changed (not mine):** the painted rooms piece has its own line for the sleeping robot, "Its battery is flat." (`docs/rooms`). The game does not show it, because tapping Mop goes to the game's own words. The painted rooms thread may want to change its test page to match.

## Job 2: Tally Station's 13 examples, help after a miss

[Source: Marc, 8 December, choice A; 9 December, "yes"; CLAUDE.md]

1. **The first try is the child's own.** Every job opens straight away. No example and no Handbook chapter comes first. Thirteen gates were removed, including the warmth job (J4). J4 still had the reports chart and chapter 3 in front of it.
2. **After a miss, the job says what the answer did.** Each job's own line, as before (`tally_wrong_test.js`). Two lines did not say it, and now do:
   - J5, how much was freed: "Not quite. Together, the two rooms came down by more than 20. …"
   - J15, the wrong name: "Teo? Ha! Teo won fewer games. Count again." If the child picks Nok herself: "Me? Ha! I won fewer games." (DRAFT).
3. **After a second miss,** the job's line stays in view. Under it: "Stuck? We can do a smaller one together first." (DRAFT), and a button, "Do one together".
4. **Any time before that,** a quiet "Show me" button is on every job screen.
5. **The example is done together** (I do, we do, you do). It is about a different quantity, on smaller numbers. These are 122's examples, unchanged.
6. **Its last button goes back to the job,** where the child left it. The offer waits for two more misses.
7. **An example left half-way opens where the child left it,** even after the game is closed.

Which example each job offers:

| Job | Example |
|---|---|
| J2 the visitors' book | Handbook ch. 1 (the tally), ch. 2 (the picture graph) |
| J3 the shuttle's log | the crew's bike chart |
| J4 the warmth job | ch. 3 (setting bars on a scale), then the reports chart (outside the lines, and by how much) once the chart is right |
| J5 the power board | ch. 4 |
| J6 the star count | ch. 1 (the live tally), ch. 2 (the picture graph) |
| J7 the sealed stores | the Chief's clipboard |
| J8 the food charts | the drinks chart |
| J9 the crates | the battery plan |
| J10 the grow-light | ch. 5 |
| J11 the seedlings | last season's bean pods |
| J12 the tanks | the glass test tank |
| J13 the radio | Ravi's old printout |
| J15 the scoreboard | ch. 2 |

The Handbook stays in the Bag, so a child can read it any time. Its checks (a quarter credit and a stamp) are offered when the child opens it, not when it comes as help.

**[Proposal] Choices I made that are Marc's to change:**
- **The offer after the second miss is a button, not a screen that opens by itself.** That way the child's own answer, and the line about it, stay in view. Option: open the example by itself after the second miss. It costs the child the line about their answer.
- **The job's numbers stay the same after the example. They are not fresh numbers.** Tally Station's numbers are the station's own facts: the thermometers, the visitors' book, the fuel log. New numbers would change what the station is. The example never uses the job's numbers, so it does not give the answer away.
- **J4 keeps Mission Control's own offer after 3 misses** (decision 16: a walk through one room that was fine). So J4 now has both: "Do one together" after 2 misses, and Mission Control's walk-through after 3. Option: drop one of them.
- **J9's "Back to packing" counts as a miss** (it did before). The offer can come after two trips back.
- The example's eyebrow names where the example is from (for example, "The Common Room · the crew's bike chart"), even when the child is in another room. It is a chart the child remembers, not one in front of them.

## Checks

- **New `checks/tally_help_test.js`.** All 13 examples, reached from their jobs. Each job:
  - opens first, with a quiet "Show me";
  - first miss: the job's line, and still only "Show me";
  - second miss: "Do one together" and the offer line;
  - the example: I do, we do, you do;
  - then back to the same job, with the misses kept;
  - reload half-way: the example opens where the child left it.
  - PASS.
- **New `checks/tally_bagpick_test.js`.** Mop and the plant bed:
  - no picker with an empty Bag;
  - the line does not name the item;
  - the picker lists every thing and "Never mind";
  - a wrong thing answers in the story;
  - a reload keeps the state;
  - the right thing works;
  - typing works.
  - PASS.
- **`story_sample_test.js`.** New check: none of the drawer's, fuse box's or robot's lines names the card, the fuse or the tool.
- **`tally_jobs_test.js`, `tally_end_test.js`, `tally_test.js`.** Rewritten where they expected an example first, or Mop's old button.
- The full list of runs, and what passed, is in `checks/RUN_ALL.md` (version 128).

## Pictures

In `proposals/pictures_stardust_128_2026-12-09/`, at iPad sideways (1180×745), iPad upright (820×1180) and a phone (390×844):
1. KIS: the Bag picker;
2. Mop;
3. Mop's Bag picker;
4. J3 opening first;
5. J3 after two misses;
6. the bike chart, together;
7. its "we do" step.

Seen, and fine at all three sizes. One thing seen that was already there before 128: on the phone, J3's two charts are small. The charts on that screen are drawn about 160 pixels tall.
