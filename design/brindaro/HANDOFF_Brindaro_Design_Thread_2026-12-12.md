# Planet Brindaro: the background for a new design thread

**Date:** 12 December 2026. **From:** the GMQ main thread (Claude Code), with a helper. **For:** a new design thread in Marc's own Claude project, which redesigns Planet Brindaro from step 1.
**Read with:** the files in this zip (listed in section 0.6).

**Labels used here:**
- **[Source]** Marc's own material.
- **[Decided]** Marc's word, with its date.
- **[Found]** seen in the game on 12 December 2026. It was played on version 146.4 (its label still said "Sketch version 146.3"). The file in this zip is version 147, merged while this handoff was written: 147 changed Chronosia only, and Brindaro's code is the same in both, line for line (checked).
- **[Proposal]** an earlier thread's suggestion, or this handoff's.
- **[Conflict]** two sources disagree.

---

## 0. Start here

### 0.1 Who and what

- **Marc** teaches Grade 3 at KIS International School in Bangkok. His class has 14 children. They play on their own iPads.
- **Galaxy Math Quest (GMQ)** is the space maths adventure he built and ran in 2023–24. Now it is being rebuilt as a typed and tapped world in one web file. The children repair their ship on the KIS Station, then fly to planets and moons in five galaxies. Finished tasks earn cards. Cards are used in battles between the children.
- **Planet Brindaro** is in Galaxy Metrica, with Planet Chronosia, Planet Xylophora and the moon Tamber. It carries measuring length with a centimetre ruler, a line plot, and halves and quarters on a metre rod. Until 1 December it was called "Lengthar". In the code it is still `len`, `LEN()` and `goLengthar`.

### 0.2 Why now

- **Marc, 12 December:** "Ok. Which world next? I think the measuring one is quite egregious about putting the math straight into the kids face? So I really need everything a complete background handoff to give to the next thread about whatever world we're looking at next?" [Decided: Brindaro is next.]
- **The story review of 11 December** played every world as a child would. A child could retell the story of most worlds. For Brindaro, Chronosia and the 20 small worlds, a child could not. For Brindaro it said: "That is a list of jobs, not a story. No, a child cannot retell why." (Section 1.)
- Version 146.4 (11 December) rewrote 38 lines that named the maths. Much is still in the child's face. Section 3 lists every place.

### 0.3 What this thread is for

Redesign Brindaro from step 1, the way the Chronosia design thread redesigned Chronosia: in passes (the place; the story; the people and the past; the maths; the lines), each one reviewed until it is clean. The Chronosia files in this zip show the format.

### 0.4 What this thread must not do

- **Do not build.** You cannot run the game or read the repository. You see only this zip. The main thread builds, with Claude Code.
- **Do not redesign the battle rules.** They are Marc's, and out of scope. You may say which of Brindaro's pieces would count as a task, a mini-quest or a major quest (section 8, item 5).
- **Do not decide for Marc.** Where a choice is his, give options with what each one costs, and mark your pick **[pick]**.
- **Do not keep anything visual for its own sake** (section 0.5).

### 0.5 What may go, and the only things that must survive

**No student has played Brindaro yet [Source: Marc, 12 December], so the redesign can start fresh; nothing of Brindaro's progress needs keeping.**

**The pictures and the characters are not Marc's, and not the style wanted.** [Source: Marc, 12 December, relayed by the main thread] "I don't think we need the images... the images aren't in the type of style that we want anymore. I didn't make any of those or the aliens... they were probably going to just destroy it all."
- Brindaro's scenes, its Measuronians, the foreman, the hall keeper and the Chaos Guardian were all drawn in code by earlier threads. Marc made none of them.
- The redesign is free to replace all of it: the place, the people, the pictures. Nothing visual in Brindaro is to be kept for its own sake.
- This zip has no pictures, on purpose. Section 2 describes what a child meets today **only to show the problems**, above all the maths in the child's face. It is not something to preserve.

**The style that is wanted** is Marc's painted scenes and the characters Marc makes himself, as in painted Chronosia:
- [Source: Marc, 29 November] "I really like how the game is turning out for the new style that we made the Google Gemini images. So we gotta be able to do that for [Chronosia] now."
- [Source: Marc, 1 December] "Any aliens in the different images just look not good now that I've seen the new Stardust station."
- [Source: Marc, 9 December, on Chronosia's first people] "The aliens in chronosia... they seem a bit… Simple? Did I approve these?"; "they just look like flat cut outs"; "Be creative... they're not just people that are just painted a different color"; "The story that exists right now does not need to be the gospel."
- [Source: Marc, 9 December] He then chose Chronosia's people himself, from three written concepts: "I'd use A's story and borrow C's body shape. The quick and slow valleys give Chronosia a reason to exist as a world. The pendulum tail gives its people a chance to look like a species of their own." The same day he made the whole cast in Gemini, from prompts the main thread wrote.
- **So:** new pictures come later, made by Marc from the design (through prompt books written after the design is settled). The design says what each screen and each person must show. It does not draw them.

**The only things that must survive:**
1. **The maths Brindaro carries** (section 6): measuring length to the nearest half centimetre and a line plot (3.MD.4, metric), and fractions on a number line with equal fractions (3.NF.2, 3.NF.3). It is thin elsewhere in the game, so it cannot simply go.
2. **Marc's own sources and words** (section 5).
3. **The links other worlds depend on** (section 7): above all the measuring tape that the lantern plan names, Brindaro's place in Galaxy Metrica, and one of the two free ship parts (Navigation or the Shield Generator).

Everything else (names, people, places, tasks, objects, the order) is open.

### 0.6 What is in this zip

| File | What it is |
|---|---|
| `HANDOFF_Brindaro_Design_Thread_2026-12-12.md` | This file |
| `Brindaro_Review_Extracts_2026-12-12.md` | Every Brindaro finding from five reviews, quoted, with what happened since |
| `CLAUDE.md` | The project's standing rules. Its two checklists apply to you. |
| `prototypes/kis_station_sketch.html` | The game today, version 147 (about 18,300 lines). Brindaro is between the comments `LEN-BEGIN` and `LEN-END`. You cannot run it; search it for words. |
| `proposals/GMQ_Lengthar_Design_v1_2026-11-21.md` | The first design (inches) |
| `proposals/GMQ_Lengthar_Design_v2_2026-11-22.md` | The built design (metric), version 86 |
| `proposals/GMQ_Metrica_Story_Check_v1_2026-11-26.md` | A story test of each task; consequences proposed |
| `proposals/GMQ_Metrica_Measurement_Worlds_v1_2026-12-01.md` | Marc's real measuring quests, and Zephyron |
| `HANDOFF_Lengthar_Story_2026-12-01.md` | The brief for the 1 December story thread |
| `proposals/GMQ_Lengthar_Story_v3_2026-12-01.md` | "The broken bridge": a full rewrite, never built |
| `proposals/GMQ_146_4_Brindaro_Lines_2026-12-11.md` | The 38 lines changed on 11 December, and the lines left alone |
| `proposals/GMQ_Thin_Standards_v1_2026-12-03.md` | Proposals to add 3.MD.5, 3.MD.6 and 3.G.2 to Brindaro |
| `proposals/GMQ_Help_After_Miss_Build_132_v1_2026-12-10.md` | How the peg and rope examples became help after a miss |
| `reviews/shapes_q1_and_measurements_q1.md` | The 19 November review of the "Magnificent Measurements" draft, where the names came from |
| `design/chronosia/NOTE_For_The_Conductor_Chronosia_Main_Road_Slice_2026-12-12.md` | Format example: a build note for a slice |
| `design/chronosia/Chronosia_Design_Pass3a_Maths_Main_Road_2026-12-11.md` | Format example: the maths pass |
| `design/chronosia/Chronosia_Design_Pass4_Lines_Main_Road_2026-12-12.md` | Format example: the lines pass |
| `proposals/GMQ_Chronosia_Main_Road_Build_Plan_2026-12-12.md` | The main thread's check of the Chronosia passes against the game, and its build plan |

### 0.7 How to deliver

- Write each pass as one `.md` file, in plain English and short sentences, with lists where they help.
- Marc brings the passes to the main thread. The main thread checks every claim against the game, recomputes every number, and builds with Claude Code, on the preview link first.
- Give every maths moment a "the story cannot move on until..." sentence, as Chronosia did.
- Give "For Claude Code" parts where the builder needs exact facts.
- In the lines pass, say for each new line which game line it replaces, **by its words** (section 9).

---

## 1. Marc's complaint, and the reviews' findings

**Marc, 12 December:** "I think the measuring one is quite egregious about putting the math straight into the kids face."

**The story review (11 December, played on 146.3).** Main findings, quoted:
- The retell: "A Measuronian's ruler lost its numbers in a storm. I put halves and quarters on a rod, measured eight things on a bench, put Xs on a machine, and caught a Chaos Guardian lying about crystal sizes." Then: "That is a list of jobs, not a story. No, a child cannot retell why."
- "But 'build' what? Nothing is drawn or named as being built. Nothing broken is seen."
- "Each task stands on its own."
- "No, a child will not feel an ending. The card and the tape are rewards, but nothing in the story explains them."
- When the child walks back, nothing has changed. The Measuronian even asks to borrow the ruler again.

**The other reviews (four of 11 December, and the design review of 3 December):** maths-word boxes before the tasks (fixed in 143); "look" alone not understood (fixed in 145); take, drop and look under missing (fixed in 146); four "You earn a card" lines (still there); the hard name "The Unit Alignment Matrix" (waits on Marc).

The full list, quoted, with what has been fixed since: `Brindaro_Review_Extracts_2026-12-12.md`.

**What the main thread's helper found on 12 December (not in any review):**
- The together example for the Long Hall (the peg) is offered as "a smaller one", but it is longer than every one of the child's things for 54.5% of children (section 6.4).
- The rod's together example is a rope of 8 metres, for a rod of 1 metre: not smaller.
- The peg example's last step tells the answer before the child gives it.
- "Some ends are not exactly on a mark. Choose the mark that is nearest." can be read two ways: on the iPad ruler, those ends lie exactly on a millimetre mark.
- The Matrix shows the child's eight numbers as a list beside the line plot, so the plot is not needed to answer its question.
- The Guardian task restates the child's own reading next to the claim ("Your ruler says 7 cm. Is the Guardian right?"), so the judgement is only "are these two numbers the same?".
- The Matrix and the Guardian have no help after a miss at all.
- The tape the child earns cannot be looked at or used anywhere on Brindaro, and no code in the game uses it.
- The report home, sent after leaving, says the planet's facts are maths: "The Measuronians measure in centimetres and metres."

---

## 2. Brindaro now: the walk-through

**How it was played.** The real game, in a browser, at iPad sideways size (1180 × 745), on 12 December. One child's numbers (seed 4321). Landed from Galaxy Metrica as a child does, by typing "land brindaro". Every screen was walked west and east before and after the jobs. Every task was opened, with wrong answers first, then the together examples, then the right answers. Leaving half-way and reopening the game was tried. Reading cards were on for the landing, then turned off (each line otherwise waits on a card with a "Read…" button). Card pop-ups and music were off.

**This child's numbers** (lengths in centimetres):
- the eight things: chalk stick 7, brass key 8, tin whistle 7, paint brush 7½, silver spoon 9, twig 7, seed pod 7, feather quill 7 (the last four end 1 mm off a mark);
- the Matrix question: "How many things are longer than 8 cm?" (answer 1);
- the peg (help example): 11 cm;
- the crystals: 7, 10½, 9½; the Guardian claims 6, 10½, 8½ (a lie, the truth, a lie);
- the rod asks for ¾ before ¼.

**Places.** Five screens in a row, west to east: the Landing Strip, the Workshop, the Long Hall, the Unit Alignment Matrix, the Guardian's Rift. Each has one way east and one way west (the strip has only east; the Rift only west). The neighbouring places' names show near the top, at the west and east edges. No secrets. Nothing to take.

**The side panel** (the desk) holds the typing box; a "Do" row of doing words; the ways ("Go"); the things here ("Here"); the Bag (the ship's ruler is in it from landing); and "More": Mission, My ship, My cards, Word book.
- [Found] Brindaro has no "Do" row of its own. It borrows the station's: look, take, open, push, use, go, and Hint. There is no TALK button, though "talk" opens the Measuronian's request and the Guardian's task.

The Mission panel from the start:
> Brindaro: 0 of 4 jobs. Mend the foreman's rod (the Workshop). Write the eight tags again (the Long Hall). Give the Matrix the eight numbers. Face the Chaos Guardian (the Rift). Next: Mend the foreman's rod (the Workshop).

Below, ⚠ marks a place where the maths is in the child's face, or another fault. Section 3 gathers them.

### 2.1 Landing (space, Galaxy Metrica)

- The child types "land brindaro", or taps the button "land on Brindaro".
- The landing line, on a reading card: "You land on Planet Brindaro. A Measuronian waves at you from the middle of the strip."
- The ship's ruler is put in the Bag at landing. The child did not bring it from the station.
- There are no arrival screens (removed in 120.1).

### 2.2 The Landing Strip (before helping)

What is drawn: the child's ship at the west end, a Measuronian in the middle holding two bars (a peg and a ruler) with a yellow tail, and a signpost reading WORKSHOP.

Lines, in the order a child meets them:
- "look": "You are on the Landing Strip. Your ship stands at the west end, and a Measuronian waits in the middle. A signpost points east. The path goes east."
- "look measuronian": "This is a Measuronian. A long tape curls behind it like a tail. It holds a peg and a ruler." ⚠ "Measuronian" names measuring each time it is said.
- "look peg": "A small wooden peg in the Measuronian's hand. It holds the end of a long tape to the ground."
- "look sign": "This is a signpost. Its arrow points east: WORKSHOP. The distance on it is blank. The numbers fell off." ⚠ Never mended, even at the end.
- "look under sign": "You look under the signpost. You see only dust and the straight lines of Brindaro's ground."
- "look behind measuronian": "The Measuronian turns, so you can see. Nothing is behind it but Brindaro's dusty ground."
- "look in ship": "Inside your ship are your seat and the controls. Everything is ready. To leave, type: fly."
- "take sign": "The signpost is fixed in the ground." "take measuronian": "You cannot take the Measuronian! It steps back and smiles." "push measuronian": "The Measuronian does not like being pushed. To talk, type: talk measuronian."
- "hint": "Talk to the Measuronian. It needs your help."
- "go west": "The strip ends here, at a straight white line. Exactly straight."
- "look ruler": "This is your ship's ruler. It is marked in centimetres. The storm did not shake its numbers off." ⚠ A labelled tool; and the storm is mentioned before anyone has told the child about it here.

### 2.3 Walking east before helping

- **The Workshop:** "You reach the Workshop. This is a stone workshop. The foreman's rod lies on the bench. The storm shook every mark off it." Drawn: a foreman (an orange shape with antennae) and a bench with a plain rod.
  - "look foreman": "This is the workshop foreman. There is sawdust in its whiskers." ⚠ No whiskers are drawn.
  - "look rod": "This is the foreman's rod. It is one metre long. Every mark on it has gone." ⚠ The unit is named before any need.
  - "take rod": "The rod belongs to the workshop. It stays on its bench."
  - "use rod" or "talk foreman": "The foreman looks at you. 'The Measuronian on the strip needs a true ruler. Talk to it first: it is west of here.'"
- **The Long Hall:** "You reach the Long Hall. The hall keeper stands near the door. A long bench runs down the hall, with eight small things on it. The storm wiped their tags blank, and the keeper wants every tag written again." Drawn: a keeper, a bench with eight small coloured bars, each with a blank paper tag below it. ⚠ No door is drawn, and the door is not among the things the game knows on this screen.
  - "look keeper": "This is the keeper of the Long Hall. It looks worried."
  - "look bench" and "look tag": "A long bench with eight small things on it. Each thing has a tag, and the storm wiped every tag blank."
  - "look chalk": "The chalk stick lies on the bench. Its tag is blank. The storm wiped it." "look under chalk": "You look under the chalk stick. There is only the stone of the bench." "take chalk": "The keeper needs the chalk stick on the bench, so its tag can be written again."
  - "use bench": "The keeper shakes its head. 'The Measuronian on the strip needs a true ruler. Talk to it first.'"
- **The Unit Alignment Matrix:** "You reach the Unit Alignment Matrix. A great machine hums here: the Unit Alignment Matrix. Its screen shows an empty line." ⚠ The name says "unit" and "alignment".
  - "look matrix": "The Unit Alignment Matrix. Its screen shows a line, marked in half centimetres, with nothing on it." ⚠ Names the unit and the scale before the task.
  - "use matrix": "The Matrix hums. Its screen says: TAG NUMBERS NEEDED. The tags in the Long Hall are still blank."
- **The Guardian's Rift:** "You reach the Guardian's Rift. The ground splits open here. Something swirls in the crack, and watches you." Drawn: a dark crack and a purple swirl of lines with two eyes.
  - "look guardian": "The Chaos Guardian is a swirl of crooked lines with eyes. It holds three crystals." ⚠ No crystals are drawn.
  - "look crack": "There is a deep crack in the ground. Bent rulers lie at the bottom." "look in crack": "Deep in the crack, bent rulers lie in a heap. It is too far down to reach."
  - "talk guardian": "The Guardian laughs, a crooked sound. 'Little cadet. Feed the Matrix first, if you can.'"
  - "go east": "The Rift is too wide to cross. This is as far as you go."
- Walking back west, each place says only "You reach the …", except the strip, which repeats its line.

### 2.4 The Measuronian's request (the strip)

"talk measuronian" opens the desk. The picture stays the strip.
> PLANET BRINDARO · THE LANDING STRIP
> A Measuronian
> "May I borrow your ship's ruler? The storm shook the numbers off ours. Without true lengths, we cannot build." It holds up a blank ruler, and a peg.
> "Your ruler is the only true one on Brindaro now. Will you help us?"
> [I will help] [Leave]

- ⚠ "Without true lengths, we cannot build." The reason is the maths itself ("lengths"). Build what? Nothing is shown.
- "I will help": "'Thank you, cadet! Our workshop is east of here. Its rod has lost every mark. The Long Hall is past the workshop. The storm wiped the tags on its things.' The Measuronian points the way."
- The ruler is "borrowed", but the child keeps it all the way. It is never handed over or given back.
- "hint" now: "Walk east to the Workshop. The foreman's rod needs its marks back."

### 2.5 Task 1: the rod (the Workshop)

"use rod" opens the task. The picture fills with a wooden rod on a bench, labelled "0" at the left and "1 metre" at the right. The picture's name box says "Space Ruler".

**Opening (step 0):**
> PLANET BRINDARO · THE WORKSHOP · SPACE RULER
> Space Ruler
> "The storm shook every mark off our rod. It is one metre long. Without its halves and quarters, we cannot build."
> [Mark the rod] [Leave]

- ⚠ The title is a task name, "Space Ruler", in three places (eyebrow, heading, picture name).
- ⚠ The reason names the maths: "one metre", "halves and quarters".

**Mark 1 of 5:**
> PLANET BRINDARO · THE WORKSHOP · SPACE RULER · MARK 1 OF 5
> Space Ruler
> Where does the half mark go? Tap the rod: one half of the way from 0 to 1.
> Tap the rod, then Check. You can tap again to move your mark.
> [Check] [Show me] [Leave]

- ⚠ The question is a number-line exercise: "one half of the way from 0 to 1". Nothing is cut, built or fitted with the marks.
- How it is checked: the tap must be within 4% of the rod's length of the true place.
- Check with no tap: "Tap the rod first, where the mark should go."
- Miss 1 (tapped at 0.30): "Your mark cuts the rod into two parts that are not the same length: the part from 0 is shorter. The half mark makes two equal parts." (It says what the mark did. Good.)
- Miss 2 (tapped at 0.62): the same, "longer". Then the offer appears under the message: "Stuck? We can do a smaller one together first." with [Do one together].

**The together example after two misses: "The foreman's rope".**
- Opening: "The foreman picks up a rope, 8 metres long: 'Before the rod, fold this with me.'" Then (the game does it): "Fold the rope so its two ends meet. The fold is where the rope bends." [Your turn]
- "Now you, with help": "Open the rope again. Where is the fold?" with the hint "The two ends met, so the two parts are the same length." Buttons: Near one end / In the middle / At an end. A wrong pick: "The ends met. Are the two parts the same length?"
- "Now on your own": "The rope is 8 metres. How long is each half?" A wrong 5: "Not 5. Two halves, the same length, make 8."
- "Now on your own": "Fold each half again, the same way. Now there are four equal parts. How long is each part?"
- End: "One fold: two halves of 4 metres. Fold again: four quarters of 2 metres. Each fold makes equal parts." [Back to the rod] [Do it again] [Read to me]
- ⚠ Not "a smaller one": the rope is 8 metres and the rod 1 metre. It also turns the job into whole-number division (8 ÷ 2, 4 ÷ 2), which the rod never asks.

**Marks 2 to 5** (this child: ¾, then ¼, then 2/4, then 4/4):
- "Now quarters: four equal parts. Tap where three quarters (¾) goes." Then the same for "one quarter (¼)". ⚠ "four equal parts" gives the method before a try.
- A wrong quarter: "Your mark is nearer to 0 than ¾. Four equal parts: the half mark splits the rod in two. Where would you split each half?"
- "The foreman asks: 'Where is two quarters, 2/4?' Tap it." A wrong tap at ¾: "Your mark is farther from 0 than 2/4. Count the quarters from 0: one quarter, two quarters…"
- Right: "2/4 lands exactly on ½. Two quarters and one half are the same length: 2/4 = ½." ⚠ An equation as a story line.
- "And four quarters, 4/4. Where is that? Tap it." Right: "4/4 is the whole rod: four quarters make 1 metre. 4/4 = 1." ⚠ The same.
- ⚠ After two misses on mark 1, mark 2 opens with "Stuck? We can do a smaller one together first." before any miss on mark 2 (if the child did not take the example). It is still there after closing and reopening the game.

**The last question:**
> One more question
> Which is longer: one quarter (¼) of the rod, or three quarters (¾) of the rod?
> [¼ of the rod] [¾ of the rod] [Show me] [Leave]

- ⚠ A quiz question, titled "One more question". No one needs the answer.
- ⚠ The rod in the picture is now marked and labelled ¼, ½, ¾, 2/4, 4/4, so the answer is in the picture.
- A wrong pick: "Look at the rod. From 0, how far is ¼? How far is ¾? Which part is longer?"
- Right: "'¾ is longer: three of the four equal parts.' The foreman hangs the rod on the wall, marked true again. You earn a card." Then the word line: "The foreman: 'Our rod is one metre long. A door is about 2 metres tall.'" (The word "metre" goes in the word book.) ⚠ "You earn a card" was decided to go on 10 December.
- After: "look rod": "The foreman's rod is one metre long. It is marked again in halves and quarters." "use rod": "The foreman taps the rod. 'Halves and quarters, true again. Thank you.'"
- The marks are kept if the child leaves or closes the game half-way.

### 2.6 Task 2: the eight things (the Long Hall)

"use bench". First, once, in the words box: "The keeper says: 'The storm wiped every tag on my bench. The Matrix needs their numbers, or nothing in Brindaro will fit again. Will you find each number with your ruler?'"
- ⚠ The task opens at the same moment. The child cannot answer the question, and does not see why a machine needs numbers.

The picture fills with one thing at a time (drawn at true picture scale) above a centimetre ruler (numbered 0 to 10 or more, with half-centimetre and millimetre marks; on a phone, no millimetre marks). The ruler starts out of line with the thing. The picture's name box says the question.

> PLANET BRINDARO · THE LONG HALL · UNIT ALIGNMENT · THING 1 OF 8
> How long is the chalk stick?
> Slide your ruler, or tap where its 0 should go. Then read the end, to the nearest half centimetre.
> These are picture centimetres. A real ruler held to the screen will not match.
> The chalk stick is [  ] [and a half] cm [Check] [Show me] [Leave]

- ⚠ The eyebrow says "UNIT ALIGNMENT", a task name.
- ⚠ The heading is a worksheet question: "How long is the chalk stick?"
- ⚠ The method is given before any try: "Slide your ruler, or tap where its 0 should go. Then read the end, to the nearest half centimetre."
- ⚠ "These are picture centimetres. A real ruler held to the screen will not match." breaks the story and names the unit.
- ⚠ The answer box shows the answer's form: a whole number, a button "and a half", and "cm".

**How it is checked:** the ruler's 0 must be at the thing's start (it settles there when it is close), and the reading must be exact, to the half centimetre.
- Answer before lining up (7): "Slide your ruler first, so its 0 is at the very start of the chalk stick. Then read the end." (It never says right or wrong before the ruler is lined up. Good.)
- Lined up, half a centimetre out (7½): "Close. Look at the end again: is it on a number, or on the half mark between two numbers?"
- Further out (9): "Look at where the chalk stick ends, on your ruler. Read the number there." Then the offer: "Stuck? We can do a smaller one together first." [Do one together]

**The together example: "Measure my peg with me".**
> PLANET BRINDARO · THE LONG HALL · THE MEASURONIAN · AN EXAMPLE, TOGETHER
- Opening: "The Measuronian holds out its peg: 'Measure mine with me first. Your ruler, my peg.'" ⚠ The Measuronian is on the strip, not in the Long Hall.
- The game does it: "Put the 0 of the ruler at one end of the peg. Exactly at the end. Not the edge of the ruler: the 0." [Your turn]
- "Now you, with help": "Look at the other end of the peg. Which number on the ruler has it reached, or just passed?" with "Follow the end of the peg straight down to the ruler. Read the number there, or the one just before it." A wrong number: "Not 13. Look at the end of the peg, not its middle."
- "Now on your own": "The end is right on the 11. How long is the peg?" Buttons: 11 cm / 11½ cm / 12 cm. ⚠ The question tells the answer ("right on the 11") before the child gives it.
- End: "The peg is 11 centimetres. The 0 at one end, then read the other end. The middle mark between two numbers is a half."
- ⚠ The peg (11 cm) is longer than every one of this child's things (7 to 9 cm). "A smaller one" is not true.

**Things 2 to 8:**
- Each right answer: "Yes: the chalk stick is 7 cm. 1 of 8 tags have their numbers." Then the next thing opens at once. A green dot and a marked tag appear under that thing on the bench.
- Things 5 to 8 add: "Some ends are not exactly on a mark. Choose the mark that is nearest." ⚠ Method before a try. ⚠ Two readings: these ends lie exactly on a millimetre mark, which is drawn on the iPad ruler. "The mark that is nearest" is then the millimetre mark itself; the game wants the nearest half centimetre.
- A half-centimetre miss on thing 5: "Close. The end is not exactly on a mark. Which mark is it nearest to?"
- Leave half-way: "You put the paint brush down. 3 of 8 tags have their numbers." Reopening the game keeps the three, and "use bench" opens thing 4.
- The end: "'Eight true numbers!' The keeper writes them all on the tags. 'Take them to the Unit Alignment Matrix, east of here.' You earn a card." Then the word line: "The Measuronian: 'Each step on your ruler is a centimetre. Your little finger is about 1 centimetre wide.'" ⚠ The Measuronian is not in the Long Hall. ⚠ "You earn a card."
- After: "look bench": "Every thing on the bench has its number on its tag again." But the Long Hall's own line, at arrival and on "look", still says "The storm wiped their tags blank".

### 2.7 Task 3: the Matrix (the Unit Alignment Matrix)

"use matrix". The picture fills with a dark screen: a line marked 6½, 7, 7½, 8, 8½, 9, 9½ (the child's window and one either side), labelled "length in centimetres".

> PLANET BRINDARO · THE UNIT ALIGNMENT MATRIX
> Feed the Matrix
> The eight tag numbers, from the Long Hall:
> chalk stick: 7 cm · brass key: 8 cm · tin whistle: 7 cm · paint brush: 7½ cm · silver spoon: 9 cm · twig: 7 cm · seed pod: 7 cm · feather quill: 7 cm
> Tap above a number to put an X there. To fix a mistake, tap Take away the last X. Then Check.
> [Check] [Take away the last X] [Leave]

- ⚠ No reason is given for why a machine needs Xs on a line. ("Feed the Matrix" is all.)
- ⚠ The list does the remembering, and stays beside the plot for the question too.
- ⚠ The axis label "length in centimetres" names the maths.
- How it is checked: every column's count of Xs must match. A tap on the line always adds an X; only the button takes one away.
- One X, then Check: "The line has 1 X. You measured 8 things: one X for each."
- Eight Xs, some wrong (tries 1 and 2): "Eight Xs. But some are in the wrong place. Check each length on your list against its X." Third try: "Look at the 7 cm column again. How many of your things are that long?" ⚠ The third line points to the faulty column.
- Right: "The Matrix glows: every number is in place."

**The question** (one of two, by seed; this child got the second):
> The Matrix asks
> (the same list)
> How many things are longer than 8 cm? (A thing that is exactly 8 cm is not longer.)
> Things longer than 8 cm [  ] [Check] [Leave]

- ⚠ A worksheet question; the Matrix's reason to ask is never given.
- ⚠ It can be answered from the list alone, without the plot.
- The other question, for about half the children: "Which number is on the most tags?", answered in a box labelled "The most common length is". ⚠ A statistics phrase in the box.
- Misses: "Look at the Xs to the right of 8. Count only those." Or, for "most": "Look at your line plot. Which length has the tallest stack of Xs?" ⚠ "line plot" is named during the task.
- No "Show me" and no together example here.
- Right: "The Unit Alignment Matrix hums. Across Brindaro, rods and doors settle back to their true lengths. Far to the east, something in the Rift screams. You earn a card." Word line: "The Measuronian: 'An X above the line for each thing measured. We call it a line plot.'" ⚠ The fix is told, not seen. ⚠ No Measuronian is here.
- After: the room's own line still says "Its screen shows an empty line."

### 2.8 Task 4: the Chaos Guardian (the Rift)

"talk guardian". The picture fills with one crystal (a purple bar with flat ends) above the ruler. The Guardian and the Rift are not in the picture.

> PLANET BRINDARO · THE GUARDIAN'S RIFT · CRYSTAL 1 OF 3
> The Chaos Guardian
> The Guardian hisses: "This crystal is 6 centimetres long. Trust me."
> Do not trust it. Check the crystal with your ruler first.
> The crystal is [  ] [and a half] cm [Check] [Leave]

- ⚠ "Do not trust it. Check the crystal with your ruler first." tells the child what to do and what to think, before any try. Then the Guardian tells the truth at least once.
- Measuring is checked as in the Long Hall. A wrong reading (8): "Look at where the crystal ends, on your ruler. Read the number there."
- Right reading (7), then the judging step:
> Your ruler says 7 cm. Is the Guardian right?
> [It is right] [It is wrong] [Leave]
- ⚠ The game restates the child's reading beside the claim. The judgement is then only "are 7 and 6 the same?".
- A wrong judgement: "Compare: you measured 7 cm. The Guardian said 6 cm. Are they the same?"
- Right: "'Wrong! It is 7 cm, not 6.' The Guardian shrinks a little." Or, when it told the truth: "You nod: the Guardian told the truth this time. It looks disappointed."
- No "Show me" and no together example here.
- After the third crystal: "Exact measuring! The Chaos Guardian has nothing left to feed on. It shrinks to a puff of smoke and sinks into the Rift. Far away, the Measuronians cheer. They send you a measuring tape with marks that will never shake off. You earn an epic card." ⚠ "Exact measuring!" names the maths. ⚠ "Feed on" what? The creature "feeds on imprecision": the maths is the story. ⚠ The cheering is far away; the tape arrives from no one.
- The Mission panel: "Brindaro: 4 of 4 jobs ... Every job on Brindaro is done."

### 2.9 After the end

- "hint": "Brindaro's rulers and rods are true again. Walk back to your ship and fly on."
- The Rift still says: "Something swirls in the crack, and watches you." (The Guardian is gone.)
- The Matrix room still says "Its screen shows an empty line." The Long Hall still says "The storm wiped their tags blank".
- The keeper still says "Take the numbers to the Matrix, east of here."
- The signpost is still blank.
- "talk measuronian" on the strip opens "May I borrow your ship's ruler? ... Will you help us?" again, with "I will help".
- "look tape" in the Rift: "You do not see that here." On the strip, "use tape" opens the Measuronian's request. The tape in the Bag cannot be looked at or used on Brindaro.
- "talk measuronian" in the Workshop answers as the foreman; in the Long Hall, as the keeper.

### 2.10 Leaving, and the report home

- "fly" on the strip: "You walk to your ship." "You lift off from Brindaro. Galaxy Metrica turns below you."
- In space, the report home opens (Project Second Home: Earth looks for a new home):
> A REPORT FROM PLANET BRINDARO
> Everything there is built to an exact length.
> A storm shook the marks off their measuring rods. Now they are true again.
> The Measuronians measure in centimetres and metres.
> Could people from Earth live here? [Yes] [Maybe, with work] [No]
> Which fact matters most for your answer? (the three facts again)
- ⚠ Two of the three facts are the maths, and none is a reason to live there.

### 2.11 What the child keeps

- In the Bag: the ship's ruler (from landing) and the measuring tape.
- Cards: three common cards and one epic card. Their names have nothing to do with Brindaro (this child: "Odd Rocket", "Cloud Cover", "Dozen Darts", and the epic "Doubling Drive"). Each card's "How you got it" says, for example, "For Brindaro: Unit Alignment, eight things measured." ⚠
- The word book: centimetre, metre, line plot.
- No ship part. No ultra card.
- The teacher's record: four lines. Battles: the three jobs make one more battle; the Guardian, as a quest, makes another.

---

## 3. Where the maths is in the child's face

Numbered, worst first. Each is quoted, with where it is. ("Show me" beside Check is not on this list: it is help the child asks for, which CLAUDE.md allows.)

1. **The tasks are exercises with no use.** Nothing is cut, built, fitted or mended with the marks, readings or Xs. The rod's marks, the eight readings and the plot only feed abstract things ("the Matrix needs their numbers"). The one consequence is told: "Across Brindaro, rods and doors settle back to their true lengths." (All four tasks.)
2. **The reason given is the maths itself.** The Measuronian: "Without true lengths, we cannot build." The foreman: "It is one metre long. Without its halves and quarters, we cannot build." (The strip; the Workshop.)
3. **Task names as titles.** "SPACE RULER" (eyebrow, heading and picture name, the Workshop); "UNIT ALIGNMENT · THING 1 OF 8" (eyebrow, the Long Hall); "The Unit Alignment Matrix" (a place name, an exit label, hints and four lines).
4. **Worksheet questions as headings.** "How long is the chalk stick?" (heading and picture name, every thing); "One more question: Which is longer: one quarter (¼) of the rod, or three quarters (¾) of the rod?" (the Workshop); "How many things are longer than 8 cm? (A thing that is exactly 8 cm is not longer.)" and "Which number is on the most tags?" (the Matrix).
5. **The method before any try.** "Slide your ruler, or tap where its 0 should go. Then read the end, to the nearest half centimetre." (every thing); "Some ends are not exactly on a mark. Choose the mark that is nearest." (things 5 to 8); "Now quarters: four equal parts." (the rod); "Do not trust it. Check the crystal with your ruler first." (every crystal).
6. **The Guardian's judgement is given away.** "Your ruler says 7 cm. Is the Guardian right?" puts the two numbers side by side. (The Rift.)
7. **The Matrix's list does the work.** "The eight tag numbers, from the Long Hall: chalk stick: 7 cm..." stays beside the plot, and the question can be answered from the list. (The Matrix.)
8. **The rod's answer is in the picture.** The last question asks which of ¼ and ¾ is longer while both are marked and labelled on the drawn rod. (The Workshop.)
9. **Equations as story lines.** "2/4 lands exactly on ½. Two quarters and one half are the same length: 2/4 = ½." and "4/4 is the whole rod: four quarters make 1 metre. 4/4 = 1." (The Workshop.)
10. **The ending is the maths.** "Exact measuring! The Chaos Guardian has nothing left to feed on." The Guardian is "a creature feeding on imprecision" (the old draft's words, kept in the code). (The Rift.)
11. **The people's name.** "Measuronian" in every look, talk, hint and label. (Everywhere.)
12. **Units named in looks, before any need.** "This is the foreman's rod. It is one metre long." (the Workshop); "Its screen shows a line, marked in half centimetres" (the Matrix); "It is marked in centimetres." (the ship's ruler); "It is marked in centimetres and half centimetres." (the tape).
13. **"These are picture centimetres. A real ruler held to the screen will not match."** (The Long Hall, thing 1.)
14. **Labels in the pictures name the maths.** "length in centimetres" under the plot; "1 metre" on the rod; "cm" on the ruler. (The Matrix; the Workshop; the Long Hall and the Rift.)
15. **The answer box shows the answer's form.** "The chalk stick is [ ] [and a half] cm"; "The most common length is [ ] [and a half] cm". (The Long Hall; the Matrix; the Rift.)
16. **Miss lines name the maths word during the task.** "Look at your line plot. Which length has the tallest stack of Xs?" ("line plot" before it is named after use.) And the third Matrix miss points to the faulty column: "Look at the 7 cm column again." (The Matrix.)
17. **Help before a miss.** After two misses on one mark or thing, the offer "Stuck? We can do a smaller one together first." stays on the next mark or thing, before any miss there, and after reopening the game. (The Workshop; the Long Hall.)
18. **The together examples break CLAUDE.md's rule.** The peg is longer than all the child's things for 54.5% of children, though offered as "a smaller one". The rope is 8 metres for a 1-metre rod. The peg's last step tells the answer: "The end is right on the 11. How long is the peg?" (The Long Hall; the Workshop.)
19. **No help after a miss at all** on the Matrix and the Guardian.
20. **A question read two ways.** "Some ends are not exactly on a mark. Choose the mark that is nearest." The ends lie exactly on a drawn millimetre mark. (The Long Hall, things 5 to 8, iPad sizes.)
21. **The words said after use come from someone who is not there.** "The Measuronian: 'Each step on your ruler is a centimetre...'" (in the Long Hall); "The Measuronian: 'An X above the line for each thing measured. We call it a line plot.'" (at the Matrix). Saying the word after use is allowed (decision 7d.1 B); the speaker is wrong.
22. **The cards say the maths.** "How you got it: For Brindaro: Unit Alignment, eight things measured." / "For Brindaro: the measuring rod." / "For Brindaro: the line plot."
23. **The report home says the maths.** "Everything there is built to an exact length." "The Measuronians measure in centimetres and metres." (In space, after leaving.)
24. **"You earn a card." and "You earn an epic card."** Four times. Decided on 10 December that these go.
25. **The final hint.** "Brindaro's rulers and rods are true again."

**Other faults that are not maths, for the design to avoid:**
- No want a child can see; nothing changes when the jobs are done (section 2.9).
- Things named but not there: the foreman's whiskers, the keeper's door, the Guardian's three crystals, the bent rulers (only as words).
- The signpost's blank distance is never paid off.
- The tape cannot be looked at or used, and nothing in the game uses it.
- The ship's ruler appears at landing; the child never brought it.
- Five screens in a row, one way each, no secret, nothing to take.

---

## 4. History of versions

From `HANDOFF_2026-11-20.md` section 1 and `INFO_FROM_MARC.md`.

| When | Version | What changed for Brindaro |
|---|---|---|
| 19 Nov | (review) | The "Magnificent Measurements" drafts found in Marc's Drive reviewed (an outline of six tasks and one doc, about length and mass): Lengthar, the Measuronians, an energy anomaly, the Unit Alignment Matrix, task names "Unit Alignment" and "Space Ruler", the Chaos Guardian. No objects, numbers or answer key in them. (On 1 December Marc said it was an AI draft he never used.) |
| 21 Nov | (design v1) | Lengthar designed in quarter inches. Not built. |
| 22 Nov | **86** | Built in centimetres and metres after Marc's "We learn the metric system": five places in a row; three locked arrival screens; a finished peg example on the strip; the rod; the eight things; the line plot; the Guardian; the tape as the thanks. Numbers checked on 20,000 seeds. |
| 26 Nov | (story check) | A story test proposed consequences for each task (a beam cut at the marks; cases that fit or not; rods tuned by the plot; the child's own reading standing at the Guardian). Not built. |
| 30 Nov | 112 | The battle count: "Lengthar: the Chaos Guardian" counted as a quest. |
| 1 Dec | (v3 story) | "The broken bridge" rewrite: Nib, Old Lumm, Hesk, Ormo, a canyon bridge, a festival, 10 screens. Not built; its §8 waits on Marc. |
| 1 Dec | **120.1** | Renamed **Brindaro** (Marc: "a random alien name... a new letter"). The three locked arrival screens switched off (`LINTRO` kept, unused). Landing line names no maths. Old log lines renamed. |
| 3 Dec | 124.5 | "use ruler", "measure" and "look peg" understood. |
| 6 Dec | 124.18, 124.19 | Classmates shown on Brindaro's walking line; music wired in (Brindaro's mix "B"). |
| 10 Dec | **132** | Help after a miss: the finished peg on the strip became the Long Hall's together example; the rod's finished rope became its together example. The strip keeps only the request. The rod keeps its marks. |
| 10 Dec | 136 | The foreman's "Talk to it first" line (marked "[136] DRAFT" in the code). |
| 11 Dec | **143** | Maths-word boxes removed; the words (centimetre, metre, line plot) said after each win (`LWORD`) and put in the word book. |
| 11 Dec | 143.1 | Whole sentences: the unused arrival card says "a strange wave of energy"; the peg example's help lines. |
| 11 Dec | 144.x | The strip's thanks says where the Long Hall is. |
| 11 Dec | 145 | "look" on its own works (`lLookHere`). |
| 11 Dec | **146** | Every thing answers every doing word (`lHands`): take, drop, push, look under, behind and in; the eight bench things. |
| 11 Dec | 146.1 to 146.3 | Whole sentences in 146's lines; the cadet stops beside a person and beside the ship; the moon below the exit labels; walking back to the strip says what is there. |
| 11 Dec | **146.4** | 38 lines that named the maths rewritten. The story reason: the storm wiped the tags on the Long Hall's things; the keeper says this before the first thing; each tag is drawn, blank then marked. Lines owned by others, names waiting on Marc, and the questions inside the tasks were left (`proposals/GMQ_146_4_Brindaro_Lines_2026-12-11.md`, "Found but not changed"). |
| 12 Dec | (decision) | Brindaro is the next world to redesign. |

---

## 5. Marc's words and decisions about Brindaro, and his sources

### 5.1 His words, with dates

- **22 November:** "I agree with your recommendations. We learn the metric system." [Decided] Recorded with it: "Lengthar next (decision 37), made to need one thing from another planet or give one; then the lantern strand", and "3.MD.4 is metric in his class... Lengthar's ruler changes from inches to centimetres."
- **1 December, on the old arrival:** "Lengthar? Terrible intro ... taking the fun of exploring RPG and making it a boring math game. I've not gotten past the initial screen of Lengthar ... Any aliens in the different images just look not good now that I've seen the new Stardust station."
- **1 December, on where the names came from:** "The magnificent measurements was never public. That was just a random document. I had an AI make it, but I never used it." Also: Zephyron's Task 1 "is one of the ones we did"; Chronosia was one measurement quest; another taught distance on a map, in a city, and coordinates.
- **1 December, the rule:** "We can keep Lengthar. We just need to keep it engaging where the math is embedded within the story and it's there for a reason, as opposed to the math and the words of the math being the story. The student should be doing these things because they want to complete the quests, not because they think 'I'm doing math now. Now I'm doing measuring.' ... the math is natural... a natural thing that they just do." [Decided: keep the world; the rule went into CLAUDE.md.]
- **1 December, the name:** "I think Lengthar should change. Choose a random alien name. A planet name with a new letter that we haven't done for a starting letter." [Decided: Brindaro.]
- **1 December (Stardust, a rule for every world):** "it's like Dungeon Crawler Carl, you want to take everything."
- **2 December (a rule for every world):** "The worked example should be one that we are trying to do together? Where we did the first one or the second one and then we need to complete it? This is just dumb."
- **12 December:** "I think the measuring one is quite egregious about putting the math straight into the kids face?"
- **12 December (relayed):** "I don't think we need the images... the images aren't in the type of style that we want anymore. I didn't make any of those or the aliens... they were probably going to just destroy it all." And: no student has played Brindaro yet.

### 5.2 What is Marc's, and what is not

**Marc's own material [Source]:**
- His decision that his class learns metric (22 November).
- His 2023 strand plan (a ChatGPT draft he made and kept as his plan; `reference/marc-2023-strands/`): "Quest 1: Magnificent Measurements... Level 1: Use a ruler to measure the length of various objects in centimeters and meters." On 29 November he decided the 2023 plan is the map of the galaxies and AERO is the checklist.
- His real measuring quests from 2023 (in `GMQ_Metrica_Measurement_Worlds_v1_2026-12-01.md`): Chronosia (time; and a map to measure distances on, "a very cool visual realistic map", 20 November), and Zephyron, "Stranded on Zephyron: The Engine Core Quest" (distances on a world map with a 300 km scale; an entrance 10 miles from a green-flag building; supply runs on a coordinate grid). [Conflict] inside Zephyron: 200 km in the briefing, 600 km in the task; kilometres and miles mixed.

**Not Marc's [Source: Marc, 1 December]:** the names from the unused AI draft: Lengthar, the Measuronians, "a mysterious energy anomaly", the Unit Alignment Matrix, the task names "Unit Alignment" and "Space Ruler", and the Chaos Guardian, "a creature feeding on imprecision". Any of them can go.
- **[Conflict]** The game's code header for Brindaro and the v2 design (§2) still label these "[Source: Marc's Magnificent Measurements drafts]". Marc corrected this on 1 December. Treat them as earlier threads' material.

**Earlier threads' proposals [Proposal]:** everything else: the five places, the foreman, the hall keeper, the twelve objects, the storm link to the KIS Station, the tags, the tape, all the numbers, all the pictures and characters.

### 5.3 Decisions already made that bind Brindaro

- Keep the world; rename it Brindaro (1 December).
- Metric: centimetres and metres (22 November).
- No locked screens of reading before the child can look around (1 December; CLAUDE.md).
- No opening or task tells the child what maths the place is about (1 December; CLAUDE.md).
- Maths words after use (decision 7d.1 B, 10 December): a character says the word at the moment it is used; it goes in the word book.
- Help after a miss, done together (8 December, choice A; 2 December for "together").
- The cross-world list in section 8.

---

## 6. The maths it must carry, recomputed

### 6.1 The standards

- **3.MD.4** [Source: AERO, the school's checklist. The AERO document itself is not in the repository; the notes summarise it as "measure lengths; line plot" and "AERO says halves and fourths (of an inch)" (`proposals/GMQ_AERO_Map_v2_2026-11-29.md`)]. The Common Core standard with the same number, which AERO follows, reads: generate measurement data by measuring lengths using rulers marked with halves and fourths of an inch; show the data by making a line plot marked in whole numbers, halves or quarters.
  - **[Conflict]** AERO says inches; Marc's class learns metric. A centimetre ruler has no quarter marks (a quarter centimetre is 2.5 mm). So the built game measures **to the nearest half centimetre**, from 3 to 12 cm, and the line plot is marked in halves. [Proposal, built in 86; v2 §8 asked Marc "Right for your class?"; no answer is recorded.]
- **3.NF.2** fractions on a number line, and **3.NF.3** equal fractions and comparing fractions: built as the 1-metre rod, a number line from 0 to 1, with ½, ¼, ¾, then 2/4 on ½ and 4/4 on 1, then "¼ or ¾, which is longer?" of the same rod.
- **One rule kept all the way through [Proposal, built]:** no changing units. The rod is in metres and the ruler in centimetres. Nobody asks how many centimetres make a quarter metre. That is Grade 4 (4.MD.1).
- **Not built, though the v2 design listed it:** "Then a rod 2 metres long: where is 1½?" [Conflict between the v2 design and the game.]

### 6.2 Why the maths cannot simply go

- In the standards tracker (`proposals/GMQ_Tracker_v1_2026-11-29.md`, rows LE-1 to LE-5), 3.MD.4 is also in Tally Station's seedlings (TA-11, J11, since version 119): one other place.
- 3.NF.2 is also in Tally Station's tanks (TA-12) and Chronosia's danger meter (CH-10). 3.NF.3 is otherwise only in CH-10. (The tracker is of 29 November; the main thread should check it is still true.)
- So whatever Brindaro becomes, it must still carry these, or the main thread must move them first.

### 6.3 Proposals that would add maths to Brindaro (waiting on Marc)

`proposals/GMQ_Thin_Standards_v1_2026-12-03.md` proposes **3.MD.5 and 3.MD.6** (area by unit squares: the floor of a cable basket) and **3.G.2** (a shape cut into equal parts: a festival slab), both inside the v3 story. Its own warning: "Brindaro would then hold three new pieces of maths besides length." Marc has not answered (its section 9).

### 6.4 Every number rule, recomputed

The rule is `lNums(seed)` in the game. Lengths are kept in **half centimetres** (15 means 7½ cm).
- Eight lengths in one window of five neighbouring half centimetres, starting from 3 cm to 10 cm (15 different windows).
- One most common length (no tie), at least three different lengths, at least one whole and one half.
- The first four things end exactly on a mark; the last four end exactly 1 mm before or after one.
- The plot question: "most common", or "how many longer than" a whole centimetre strictly inside the window (answer 1 to 7).
- The peg (the together example): 4½, 6½, 8½, 9½ or 11 cm, never one of the child's lengths or next to one.
- The Guardian: three crystals from 3½ to 11 cm; it lies at least once and tells the truth at least once; a lie is ½ cm or 1 cm off.
- The ruler never starts lined up.

**Checks run on 12 December:**
- The game's own check, `checks/lengthar_check.js`, on 20,000 cadets: **PASS**. Plot questions: 10,602 "most common", 9,398 "longer than". Guardian claims: 30,016 true, 29,984 false.
- An independent recompute by the main thread's helper (the 20,000 number sets taken from the game, then checked again in Python, not with the game's code): no fault in the most common length, the "longer than" counts, the windows, the peg rule or the Guardian's lies.
- The play test, `checks/lengthar_test.js`, at three sizes: **PASS**.
- The walk-through child's answers recomputed by hand: lengths 7, 8, 7, 7½, 9, 7, 7, 7; longer than 8 cm: only the 9 cm spoon, so 1; the spoon ends at 8.9 cm, nearest half centimetre 9; crystals 7 (claim 6: a lie), 10½ (claim 10½: true), 9½ (claim 8½: a lie). All match the game.

**What the recompute found:**
- **The peg is not smaller.** It is longer than every one of the child's eight things for **10,907 of 20,000 children (54.5%)**, and shorter than every thing for the rest. The game offers it as "a smaller one" (`HXOFFER`), and CLAUDE.md asks for "smaller numbers".
- **The peg sits on the Rift's numbers.** It equals one of the child's crystals or the Guardian's claims for **25.1%** of children, and is within half a centimetre of one for **50.7%**.
- **The rope is not smaller.** 8 metres, for the 1-metre rod (every child).
- **Most children have a short tallest stack.** The most common length covers 3 of 8 things for 61.8% of children, 4 for 31.7%, 5 for 6.0%, 6 for 0.5%.
- **Every child gets four "1 mm off" things** (80,000 in all), which is where the millimetre-mark reading in section 3, item 20, bites.

---

## 7. Links to other worlds, and what depends on Brindaro

- **Galaxy Metrica.** Brindaro is one of four places there, with Chronosia, Xylophora and the moon Tamber. The child lands by name ("land on Brindaro" button, or typing). Marc wants each galaxy to hold 5 to 10 worlds or moons in time, and children to choose freely among them (11 December; 1 December).
- **The measuring tape and the lantern** [Proposal, never built]. The world web (21 November) and the master plan (23 November) planned: "The child does the maths that builds it: cutting the glass panes to exact centimetres with Lengthar's measuring tape." Strand A, the lantern, was built in version 96 another way: Voltara's glassmaker weighs the glass in grams (`vGlass`, `startScale`). [Found] No code uses the tape. Its fate is an open question (master plan decision 15; the 28 November list, decision 58: "a prize", picked but not answered). Marc's own words on the lantern (23 November): "If you need a lantern to make the lantern, you need a sand, etc. maybe even to make lantern we need a glow stone."
- **"Made to need one thing from another planet or give one"** (22 November). Today Brindaro gives the tape and needs nothing.
- **A ship part.** One per world (section 8, item 3). Navigation and the Shield Generator are free.
- **Cards and the class board.** Brindaro's end gives an epic card today. The class board draft lists "Planet Brindaro" among the quests whose ultra cards it would count.
- **Battles.** Its record lines feed the battle count (section 8, item 5).
- **The report home** (Project Second Home) shows three facts about each planet after leaving (section 2.10). A new Brindaro needs new facts.
- **The ship's ruler** is given at landing. Nothing elsewhere uses it.
- **The standards tracker** rows LE-1 to LE-5 describe today's tasks. (LE-1 is out of date: it still says the child "watches a peg measured in three steps".)
- **Zephyron**, Marc's real 2023 measuring quest (distances on maps), is an open option as another world later (1 December, decision 1 of the Metrica note). Its Engine Core story clashes with Stardust's Engine Core.
- **Classmates.** Brindaro is one of the places where classmates walking the same screen are shown. A painted Brindaro would follow painted Chronosia's way of doing it.
- **Nothing else depends on Brindaro.** No other world's task waits on it.

---

## 8. Cross-world decisions to keep

Each one checked against `INFO_FROM_MARC.md`.

1. **CLAUDE.md's two checklists** (in this zip). The story reason before the maths; the maths inside the story, never named (Marc, 1 December); take everything (1 December); everything drawn or named answers look at, under, behind and in, and looking at never does the looking under for the child (2 December); the picture shows the task, and the desk holds only words, boxes and buttons (21 November); the first try is the child's own; after a miss, say what the answer did; after a second miss or "Show me", a together example about a different quantity on smaller numbers (8 December, choice A; "together", 2 December); nothing gives the answer away; no question can be read two ways.
2. **Whole sentences in every child line.** Marc, 11 December: "using shorter sentences by removing keywords does not help comprehension. Grade 3 can reach much more than that. Broken English is not helpful." **Maths words after use** (decision 7d.1 B, 10 December; built in 143): no "Maths word" box before a task; a character says the word when it is used.
3. **One ship part per world, at Level 2, handed over by a character in the story, lasting.** [Source: Marc, 22 November: "every planet's big quests upgrade a ship part"; and 30 November: "For the ship part upgrades, they get one each time they complete a world, so Stardust would be one. Voltara another one. Where [a character] talks to you, gives them the upgrade, and says you have the standard one and what the bonus is".] Taken: Operation Stardust gives the Engine Core; Voltara the Power Module [Source]; Chronosia the Weapons System (Marc, 12 December: "I think we can make this an another ship part level two.. We don't need to do aengine core again", then "Sure"). On Level 2: "It's an upgrade to the next level. Level 2." (Marc, in the Chronosia design thread, about the Council's part; recorded 12 December.) Free: **Navigation** and the **Shield Generator**. Which one Brindaro gives is Marc's call. Level 3 numbers belong to the battle rules.
4. **Ultra cards** (Marc, 11 December): a tier above epic; each world's major quest gives one, the same card for every cadet who finishes it, at an equal level; shown on the class board ("show in each students like public record how many they have"). Given at a world's end (Marc's "Yes", 12 December, for Chronosia). Their strength (A, B or C) is still open.
5. **Battles between quests** (Marc, 11 December; the three steps wait on his yes). Read as: a finished small task gives +1 battle, up to 3; a finished mini-quest (about 10 to 30 minutes) fills back up to 3; a finished world's major quest adds +3 saved, past 3. Today's rule: battles left = 3 + earned − used, where earned = (jobs + finds) ÷ 3, rounded down, + quests + belts ÷ 2, rounded down (decision 5, 29 November). **The design must say which of Brindaro's pieces is a "task", a "mini-quest" or the "major quest".** For today's tasks, the 11 December battle note's sorting [Proposal, for Marc to tick] was: the rod and the line plot as tasks, the eight things as a mini-quest, the Guardian as the world's major quest.
6. **Ways out.** Most screens have 3 or 4 ways out, and the world has secrets (Marc, 28 November: "most screens have 3 or 4 ways out, not one way in and one way out"; children "enjoy exploring and finding secrets"). Named signs at ways out on painted screens: a sign with an arrow and the place's name; secret ways unmarked until found (Marc, 12 December: "Yeah", for Chronosia first; the main thread is to check the other painted worlds so every world shows its ways the same way).
7. **Per-cadet numbers**, tested on thousands of seeds (CLAUDE.md). A together example's numbers must be smaller and not near any of the child's numbers (section 9, lesson d).
8. **Every place, name and character original or Marc's own** (CLAUDE.md). The old AI-draft names are neither, unless Marc keeps them.

**Also decided, and broken on Brindaro today:**
- "You earn a card" goes from lines: the card pop-up shows the card (10 December).
- Hint gives no route. Marc, 1 December: "I don't want children relying on hints. Then they just always click it. It must be more clear about where to go. Or several things to do."
- The reason to go to a world is to explore; some places hold ship upgrades and ultra cards (Marc, 11 December).

---

## 9. Lessons from Chronosia (read before you start)

**What worked:**
- **The passes:** the place; the story; the people and the past; the maths; the lines. Each was reviewed by fresh sub-agents until clean. Chronosia had 19 full reviews and 19 quick checks in two days. Most first versions failed with 2 to 9 faults, then were fixed.
- **A "the story cannot move on until..." sentence** for every maths moment. It keeps the maths a need, not a lesson.
- **"For Claude Code" parts** with the exact facts a builder needs.
- **A build note for a vertical slice** (`NOTE_For_The_Conductor_...`): what to build first, for two or three students, from which files, and what to leave alone.
- **Every new line says which game line it replaces.**
- **A retell test:** the child's own story of the world in three plain sentences (Chronosia's: "The day got stuck when quakes stopped the clocks. I set the clocks right, held back the last big quake, and evening came. Then I found out who sneaked through the time portal and tore the sky, and I got my Engine Core." Since 12 December it ends "...and I got a new part for my ship's weapons.").

**Do better:**
- **(a) Name game lines by their words, not by line numbers.** Chronosia's pass 4 numbers were about 355 lines out by build time. Quote the line.
- **(b) Work from the game in this zip,** not an older copy or an older design note. The v3 story (1 December) describes the game as it was at version 118.
- **(c) Check rewards against other worlds.** Chronosia's first reward, the Engine Core, clashed with Stardust's. Brindaro's ship part must be Navigation or the Shield Generator, unless Marc says otherwise.
- **(d) A together example must be smaller AND not near any per-cadet number.** On Chronosia a board clock 1:63 sat one minute from the example 1:62, because the rule compared only exact matches. On Brindaro today the peg is larger than the child's things for 54.5% of children, and equals a crystal or claim for 25.1%.
- **(e) When extending Marc's words, keep his reason everywhere.** He said "the 00 may be confusing", yet an example answer was 0:10.
- **(f) Check fit on the iPad when adding controls.** The desk is narrow at 1180 × 745, and the number pad covers part of it.
- **(g) You cannot play the game.** Use this handoff's walk-through and quotes. Anything not in them, ask the main thread to check.

**Brindaro's own traps:**
- **The v3 story predates five decisions.** It uses finished examples before the tasks (now: help after a miss, 8 December); it keeps "Maths word" thinking as an option (now: words after use, 10 December); it has no ship part, no ultra card and no battle sorting (11 and 12 December); its 10 screens predate the 3-or-4-ways rule being applied to painted worlds. Use it as one earlier idea, not as the base.
- **Keep the consequences.** The 26 November story check's idea stands: the child's number is used to make or do something before anyone checks it, and a wrong number shows its fault in what was made.
- **Watch the window of lengths.** A thing must fit the picture and its half-centimetre marks must stay big enough to read and tap, on an iPad upright and on a phone (lengths 3 to 12 cm today).
- **Picture centimetres.** The ruler grows with the screen, so a real ruler held to the iPad will not match. Today the game breaks the story to say so. The design should decide how (or whether) the story handles it.

---

## 10. Code map, for the later builder

All names below are in `prototypes/kis_station_sketch.html`. Find them by name, not by line number.

**The Brindaro block** runs from the comment "PLANET LENGTHAR (Galaxy Metrica). The planet of lengths. LEN-BEGIN" to `/* LEN-END */`.
- **Places:** `LSC` (names, ways east and west), `LSEE` (each place's line), `lGo`, `lWalkOut`, `lLookHere`. Mode `S.mode === 'len'`.
- **Things:** `LT` (every thing, its words, label, look, talk, use), `lThings`, `lHere`, `LPEOPLE`, `lHands` (take, drop, push, look under/behind/in, the bench things; since 146), `lAct` (the typed words; its verb table `VB`), `lTap` (taps on the picture).
- **Story and help lines:** `lHint`, `lJobs` and `lMissionHtml` (the Mission panel), `lExample` (the Measuronian's request; widget `lex`), `LINTRO`, `lIntro` and `lIntroDue` (the old arrival screens; `lIntroDue` returns false), `landLen`, `goLengthar` (the Teacher shortcut), `leaveLen`, `lShipGap`.
- **The numbers:** `lNums(seed)` (kept in `LNUMS`), `lHalf` (15 → "7½"), `LOBJ` (the twelve objects).
- **The tasks:** `lRod`, `LROD`, `lRodSvg` (widget `lrod`); `lHall` (widget `lhall`); `lPlot`, `lPlotSvg` (widget `lplot`); `lGuard` (widget `lguard`). Shared: `lMeasureSvg`, `lShape`, `lRuler`, `LU` (picture units per centimetre, 50), `lRulerDrag`, `lAnswerBox`, `lReadBox`, `lWhy` (the miss lines).
- **The win:** `lWin` (record line, card, word) and `LWORD` (the words said after use).
- **The pictures:** `drawLen`.

**Outside the block:**
- Help after a miss: `HXJOB` (`hall: ['peg', ...]`, `rod: ['rope', ...]`), `HXEX.peg` and `HXEX.rope` (built on `hxTog`), `HXOFFER` ("Stuck? We can do a smaller one together first."), `hxMount`, `hxDraw`, `hxOffered` (the offer appears when misses minus misses-at-last-example reach 2; this is why it carries over).
- Items: `ITEMS` (`sruler`: "ship's ruler"; `tape`: "measuring tape"), `ITEM_WORDS`, `ITEM_LOOK`, `BAGHOME.len`.
- Space: `SPLACE` (brindaro and lengthar), the "land" command, `NEARPLACE.len`.
- The report home: `RHOME.len`.
- Music: the song table's `len` entry (still named "Lengthar"), `MIX.len = 'B'`.
- The record and battles: `questsBefore` (renames "Lengthar: " lines to "Brindaro: " and marks the quest), `questEnd`, `gmqBattleCount`.
- `knownWords` (the words the echo shows); the Teacher menu button "Go to Brindaro" (`t_len`); typed "teacher brindaro".

**The record lines written today:** "Brindaro: the measuring rod", "Brindaro: Unit Alignment, eight things measured", "Brindaro: the line plot", "Brindaro: the Chaos Guardian" (a quest).

**Tests that touch Brindaro:** `checks/lengthar_check.js` (the numbers, 20,000 seeds; PASS 12 December), `checks/lengthar_test.js` (play test at three sizes; PASS 12 December), `checks/brindaro_rename_test.js`, `checks/battle_count_wired_test.js`, `checks/every_verb_test.js`, `checks/false_endings_test.js`, `checks/help_after_miss_planets_test.js`, `checks/words_after_use_test.js`, `checks/near_line_test.js`, `checks/station_ways_test.js`, `checks/music_wire_test.js`, `checks/chronosia_test.js` (Metrica's arrival line), `checks/class_board_data.py`, `checks/standards_tracker_build.py`. A new Brindaro replaces most of the first two, and updates the rest.

**One build check (not a design limit):** the new Brindaro must not break the rest of the game's saves, the other worlds' progress or the battle counts.

---

## 11. Open decisions and questions for Marc, already known

Search before asking him; these are open as far as the notes show.

1. **The v3 story's §8** (`GMQ_Lengthar_Story_v3_2026-12-01.md`, 1 December): rename the Measuronians; drop the energy anomaly; replace the Chaos Guardian; drop the Unit Alignment Matrix; a festival as a soft deadline; either order for two tasks; the last task needing the bridge; 10 screens or 5; two secret cards; the tape. (Decision 1, the name, is settled. Decision 5, the word boxes, is settled by 7d.1 B. ChatGPT's "the plank cutter's rod snapped" was added to choice 1c on 3 December.) Also its §9 (Xylophora's families).
2. **The Matrix's name** (11 December, the 143.1 note): keep "The Unit Alignment Matrix" with a line saying what it does, or a plain name.
3. **The tape:** leave it as a prize, or design a quest that needs it (master plan decision 15; pick "a prize", decision 58 of 28 November). No answer found.
4. **A short peg at the strip, measured by the child?** (the 132 build note, §7.1, 10 December). Waiting.
5. **3.MD.5, 3.MD.6 and 3.G.2 on Brindaro?** (`GMQ_Thin_Standards_v1_2026-12-03.md`, §9.) Waiting.
6. **Consequences** (`GMQ_Metrica_Story_Check_v1_2026-11-26.md`, §4, decision 1): each task's own consequence, or also a Guardian that feeds on mistakes left in the world. Waiting.
7. **The v2 design's §8:** half centimetres right for his class? The storm carried the anomaly? No answer recorded.
8. **Zephyron as another world later**, and kilometres only (the Metrica note, §7). Open.
9. **Which ship part Brindaro gives:** Navigation or the Shield Generator. Not asked yet.
10. **Ultra card strength** (A, B or C) and **the battles' three steps** (11 December). Waiting.
11. **The look and openings note** (1 December, §9): painted approach scenes and every world painted in order. Partly overtaken by painted Chronosia; check before asking.

---

## 12. What could not be read or checked

- **No pictures are included**, on Marc's word. The walk-through describes the screens in words only.
- **Not played on an iPad.** Played in a desktop browser at iPad sideways size, with a touch screen switched on. The upright and phone sizes were looked at only for the Long Hall and the Matrix; the play test covers three sizes.
- **Reading cards** were on only for the landing. With them on, every line waits on a card with a "Read…" button.
- **Card pop-ups and music were off.** The card texts were read from the code.
- **`checks/brindaro_rename_test.js` was not run.** It loads the class copy of the game, which holds a server line; the main thread did not want a test to reach Marc's live server. `checks/help_after_miss_planets_test.js` was not run either.
- **Marc's Drive was not opened.** There is no `drive/` folder in this repository copy. The "Magnificent Measurements" draft is known only from the 19 November review. Zephyron's three map PDFs and "Original Map.png" have never been read by any thread.
- **The AERO document is not in the repository.** Its 3.MD.4 wording is quoted from the Common Core, as earlier notes record it.
- **Classmates on Brindaro's walking line** were not tested.
- **The v3 story's own new number rules** (the lamp holders and the sugar stick) are not in the game, so they were not rerun.
- **Marc's private design constraint architecture** was not looked for, as asked.
- **The game moved on while this was written.** The walk-through and the two Brindaro tests ran on 146.4. Version 147 (Chronosia's main road) was merged before the zip was made. Brindaro's code block is the same in both, and no line outside it that Brindaro uses changed. The tests were not run again on 147.
- **A help fault being looked at now.** On 12 December the main thread found that the game-wide help test fails two checks (misses kept after a reload; "Show me" reopens where it was left), on versions before 147 too. The carry-over in section 3, item 17, may be part of the same fault. It is a build matter, not a design one.
- **Not sure:** whether version 144 or 146.4 first made the strip's thanks say where the Long Hall is (both notes mention it).
