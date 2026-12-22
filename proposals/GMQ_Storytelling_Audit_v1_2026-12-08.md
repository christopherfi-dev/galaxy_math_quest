# How good is our storytelling? An honest check

**Date:** 8 December 2026. **From:** the main thread. **For:** Marc.
**Asked:** "How piss poor is our actual storytelling... Tamber has a story. Are we already ruining it?"
Marked **[Source]** (Marc's own material or words), **[Proposal]** (mine), **[Conflict]** (two things Marc wants pull apart), and **measured** (counted in the game file, version 124.21).

---

## 1. The short answer

- **In most worlds it is poor.** You are right. The places are described like lists, the worlds are introduced by their maths topic, and the jobs are asked for like a worksheet.
- **It is not poor everywhere.** Tally Station's characters have real voices, and some room lines tell a story through things. The good parts show the problem is fixable.
- **Tamber is not ruined yet.** Nothing a child reads has been written for it. But if its lines are written the way the rest of the game's lines are, it will be. Section 5 says how to stop that.
- **The research agrees with you, with one warning** (section 6). Maths built into what the child does helps children learn and keeps them playing. But a thicker story is not the fix: rich stories can distract. The fix is a story told lightly, in people's voices, with the maths as the thing the child does to move it on.
- **The cause is how we work, not one bad writer** (section 4). Nobody owns the voice. Builders write the lines while they code. Reviews (mine included) check numbers, giveaways and layout. Nobody reads the lines aloud as a story.

---

## 2. What I measured (every line a child can read, 4,964 of them, in 124.21)

| What | Found |
|---|---|
| Words per sentence | 5 to 8 on average in every world. Good early chapter books vary between short and longer sentences; ours are almost all short. |
| A character speaking (lines with someone's quoted words) | Voltara 1 in 25; Chronosia, Xylophora and Brindaro about 1 in 11; space and the small worlds none. The narrator says almost everything. Tally Station and the Stardust ship are better: 1 in 7 to 1 in 5. |
| "You earn a card." | 54 times, word for word. |
| "Not yet." | 33 times. |
| "Maths word: ..." boxes | 43, at the top of task screens. |
| Lines that start with "Tap" | 195. |

---

## 3. What it reads like: examples, worst first

### 3a. Worlds introduced by their maths

- **Brindaro** (now switched off, but still in the file): "On Brindaro, everything is built to an exact length... The Measuronians who live here measure everything."
- **Xylophora:** "This whole planet is made of shapes."
- **The galaxy names** carry the strand: Numerix, Metrica, Databa.
- [Source] Much of this came from the 2023 quest documents: the Measuronians and the "Measurement Galaxy" (Magnificent Measurements, D6), Xylophora's "patchwork of perfect squares", the role names "Resource Innovator" and "Space Architect". We copied them word for word. We should have turned each one into a people with needs, as the Tamber thread did.

### 3b. Jobs asked for, and helped with, like a worksheet

- **Chief Nok's food charts (the class plays this):** the help says "Read the [rice] bar on the first chart, then on the second. Take the second away from the first." And: "Write each kind on both charts, with its first number and its last. Take away. Which fell the most?"
  - The story reason is there (Nok packs a welcome crate of what the crew will miss most). But the lines a stuck child reads name the operation, in a teacher's voice, not Nok's.
- **Stardust:** "Maths word: fraction. A fraction is a number of equal parts of one whole." Then the job.
- **Voltara:** "The tower holds 1,650 energy. You write it down. Now: what does the city need? You earn a card."

### 3c. Clipped lines, the same phrases again and again

- "A thick cable. It hums. A thin wire is clipped to it and runs east."
- "The Observatory. A glass dome full of stars."
- "Not yet. The hundreds make [N]. Now add the rest: [N]."
- Each line alone is fine. Hundreds in a row read like a list, not a story.

### 3d. People as job titles

- "Zara, the Quantum Physics Director. She looks at things that are not there yet."
- The Site Chief calls the child "Resource Innovator" (Marc's 2023 role name [Source], used as a form of address).

### 3e. What works (keep and learn from it)

- **Chief Nok has a voice:** "I am not a ladder, Cadet." "Cocoa! I've eaten dried peas for two days." "My hat! It's for Teo: his ears get cold in the shuttle."
- **Story told by things:** "A table with four places. Three are cleared. One cup is left out." The Chief's diary: "Day 1. Door shut. Tapped on the pipes. Nobody came."
- **A hook:** Tally Station's crew gone, a strange signal, the station gone quiet.
- **Small pictures:** "Tiny clocks hang like fruit." "You lie down for a moment. The bunk is hard. Space is not a hotel."
- **Help in a character's voice:** Mission Control: "That's a tricky one. Want to go through one room with me?"

### 3f. To check

- Some lines in the painted-rooms engine say "(Not in this test.)" or "(Launching is not in this test.)". In the game, the station answers those taps itself, so a child most likely never sees them. Not yet proven by play; the rewrite pass checks it.

---

## 4. Why it happened (our process)

1. **Nobody owns the voice.** Each builder writes the lines it needs while it builds. A builder writes like a builder: clear, short, correct, and flat.
2. **"Short sentences" was read as "only short sentences".** `CLAUDE.md` asks for plain English with short sentences in documents for Marc. The same style went into the story. A story needs rhythm: short lines, and some longer ones that carry a picture or a feeling.
3. **The maths was planned first.** We placed the standards (which skill, which place), then wrote just enough story to hold them. Tamber was made the other way round: the people, their needs, their things, then the maths inside what they built.
4. **Reviews never read the lines as a story.** My reviews checked numbers, answer giveaways, layout and tests. I never read a world's lines aloud, start to finish, as a child would hear them.
5. **Help lines were written as teaching, not as talk.** When a child is stuck, the game switches to a teacher's voice and names the operation.
6. **The 2023 premises were copied, not rebuilt** (3a).

---

## 5. Tamber: are we already ruining it?

**Not yet.** What exists:
- **Marc's drafts** (`design/tamber/.../sources/`): this is the voice to protect. "At the bottom of the spiral ramp, the stone under your foot sinks with a click. Behind you, a round slab as tall as a house rolls across the entrance and settles with a deep thoom." Second person, sounds, history told through things ("the last Oshari down the ramp stepped on this stone and sealed the warmth in for weeks").
- **The package's design files and the Tamber thread's review:** planning documents, with screen codes and puzzle cases. They are not lines for children, and they keep the world's reasons. Its in-world inventions fit the culture (a stepping game worn into the ledge floor, a keepers' model of the bridge).

**Where it would go wrong:** at the build. If a builder writes Tamber's lines in the game's current voice, "Tap Hum to brighten the niches. Not yet. You earn a card." replaces "Hum low and steady. The nearest dark lanterns flicker." That is the risk to stop now.

---

## 6. What the research says (other games, writers for children)

A research helper read studies of maths games for children, interviews with the writers of well-loved games, and guides to writing room descriptions. What it could not read is listed at the end. **The short version:** building the maths into what the child does works. A thick story laid on top does not help, and can get in the way. Good games tell their story in small pieces, in people's voices, and let the world react.

### 6a. Maths inside the game, or bolted on

- **Zombie Division** (Habgood and Ainsworth, 2011; children aged 7 to 11). Division was the way you fought the skeletons, not a quiz between fights. 58 children learned more with it. Given a free choice, 16 children played it about 7 times longer than the quiz version. (Only the summary could be read.)
- **The same authors (2005):** the story's fantasy matters less than you would think. What matters is that the maths *is* the action the player takes.
- **Cordova and Lepper (1996), primary children:** a context that means something to the child, their own name in it, and choices, "all produced dramatic increases" in motivation and learning.
- **Bruckman (1999)** called fun painted over a lesson "chocolate-dipped broccoli". (Quoted from others; her paper is a scan the helper could not read.)
- **The evidence the other way (it matters):**
  - Clark and others (2016), a review of many studies: games with *richer* story and pictures did slightly *worse* for learning. A thick story can distract. They also write: "Some thin narratives are incredibly engaging."
  - Adams and others (2012, adults): taking the story out of a game changed nothing.
  - Vandercruysse and others (2017, 64 older students): the bolted-on version did better.
  - Richey and others (2025, 481 students in Grades 5 and 6): two different stories for the same decimal game taught equally well. The gentle story lowered maths worry; the battle story did not.
- **What this means for us:** Marc's rule is right ("the math is embedded within the story"). But a longer story is not the goal. The goal is a story the child cares about, told lightly, with the maths as the thing they do to move it on. At the moment of the maths, the story should step back.

### 6b. How good games write short text

- **Zoombinis** (a maths game, TERC): trolls won't let you pass until they are fed pizza. They say only "I want more toppings!" The makers: "there are no instructions: just a challenging obstacle." A wrong pizza is the clue.
- **Professor Layton:** a person hands you each puzzle, but critics call the links "jarring, tenuous": a shopkeeper "demands you solve a puzzle about sorting pies". **A warning for us:** a character asking for the maths is not enough if any other sum would fit just as well.
- **A Short Hike:** the writer "broke sentences up into little snippets". He gave the hero a voice too, because "conversations flow much more naturally when two people are talking."
- **Animal Crossing:** each villager has one personality and one catchphrase, and they are "meant to talk and act like people you know". They are friendly by default, and they ask you for things.
- **Night in the Woods:** "You don't want to put up too much for people to read." Short, but funny and in character.
- **80 Days:** "you say something, the game says something back", so players feel "listened to". This is Marc's talking choices (7c-bis).
- **Monument Valley 2:** the play carries the meaning first; words were added late, and few.

### 6c. Writing for 7 to 9 year olds

- **Reading level:** typical Grade 3 readers measure 415L to 760L (Lexile); Grade 3 books, 520L to 820L. The measure is mostly word frequency and sentence length. Children read above their level when they care about the topic.
- **Magic Tree House** (books 1 to 28) sits at 490L to 590L. Mary Pope Osborne: "There's just not that many words." Her readers say they were "filling in all the blanks". Short text leaves room for the child's own pictures.
- **Talk to the child.** Text with "I" and "you" beat third person in five experiments, one of them a game (Moreno and Mayer, 2000). A review of many studies found a medium-sized gain in using what was learned (Ginns and others, 2013; read in a summary). Its example of polite wording: "Why don't we save the factory now?"
- **Words you can picture** were "overwhelmingly" the most understood and remembered (Sadoski and others, 1993; the helper did not check the ages tested).
- **Humour:** by 6 or 7, children discover that one word can mean two things, and they love it. Small jokes and wordplay are within reach.
- **Not found:** any published target for words per sentence in early chapter books. My "6 to 12 words" in 7b is a judgement, not a research figure. Marc’s [22 December direction](../checks/kis01/direction/README.md#writing-for-grade-3-readers) sets the reading level at Grade 3. The Lexile ranges above are background information.

### 6d. Describing a place

- **Graham Nelson** (Inform, the tool many text adventures are written in): a room usually has "one to three essentials to get across". Use senses other than sight. Use specific nouns ("lopsided wooden dresser"). Avoid jokes in rooms the player sees again and again.
- **Granade, "Descriptions Constructed":**
  - Players examine whatever you mention. ("Avoid describing unimplemented objects": this is Marc's rule of 2 December, found independently.)
  - Readers remember the first sentence best.
  - Name only what the player knows so far.
  - Keep the room sketchy; give the detail when the player looks at a thing.
  - Players skim a description after one or two reads.
- **Wheeler:** the minimum is where you are and where you can go. Then sound, smell, texture and a narrator's voice. Descriptions get shorter as the pace rises.
- **Ingold:** a puzzle is any moment where the next step is not obvious. After solving one, players read more closely.
- **Zork:** "There is a small mailbox here." One place, one thing to touch.

### 6e. Ten writing rules from the research [Proposal]

These would go into the voice guide (7b, change 1).
1. A person who wants something asks for every job, and says what happens next ("The gate won't open until...").
2. The maths is the action that gets them what they want. If any other sum would fit just as well, rewrite it (the Layton warning).
3. Keep the story thin at the moment the maths happens.
4. Talk to the child with "you", "we" and questions ("Shall we try the blue crate?"), not commands.
5. Write for children who read at Grade 3 level. Use full sentences, longer stories, jokes and interesting words. Vary sentence length to suit the speaker and the moment. A joke can be quick. Give a character room to explain an idea or tell a story.
6. Each person has one personality and one way of speaking, and is friendly by default.
7. Places: one to three essentials, the key thing first, one sense other than sight, one odd detail.
8. Name only what the child knows. Detail waits until they look at a thing.
9. Never name a thing that cannot be looked at, under and in.
10. A wrong answer gets a reaction in the world that works as a clue, never just "Incorrect" or "Not yet."

**How we could be wrong:** most of these studies are short, small, or with older students. None tested a typed text world on iPads. The real test is Marc's class: whether children read the lines, ask for more, and come back. The sample in 7d.3 (A) is where to watch for that.

**What the helper could not read or check:** Habgood's full paper (blocked; summary only), Bruckman's paper (a scan), Ginns's paper (paywalled; a summary only), the "Iwata Asks" interviews (a server error), and a piece by Emily Short on room descriptions (not found). Sources, with links, are below.

**Sources:**
- Habgood and Ainsworth 2011: https://doi.org/10.1080/10508406.2010.508029
- Habgood, Ainsworth and Benford 2005: https://doi.org/10.1177/1046878105282276
- Cordova and Lepper 1996: https://doi.org/10.1037/0022-0663.88.4.715
- Bruckman 1999: https://faculty.cc.gatech.edu/~asb/papers/conference/bruckman-gdc99.pdf
- Clark and others 2016: https://pmc.ncbi.nlm.nih.gov/articles/PMC4748544
- Adams and others 2012: https://doi.org/10.1037/a0025595
- Vandercruysse and others 2017: https://research.utwente.nl/en/publications/content-integration-as-a-factor-in-math-game-effectiveness-3/
- Richey and others 2025: https://www.cs.cmu.edu/afs/cs.cmu.edu/Web/People/bmclaren/pubs/RicheyEtAl-ImpactOfDLGNarratives-ICCE2025.pdf
- Zoombinis: https://www.terc.edu/edge/wp-content/uploads/sites/30/2021/03/zoombinisandmathplay-1.pdf
- Professor Layton: https://www.gamedeveloper.com/game-platforms/opinion-professor-layton-and-the-unrelated-story-
- A Short Hike: https://gamepilgrim.com/2020/02/26/developer-interview-adam-robinson-yu/
- Animal Crossing: https://www.siliconera.com/?p=320029 and https://gamedeveloper.com/design/an-inviting-mini-world-how-nintendo-made-i-animal-crossing-i-
- Night in the Woods: https://www.engadget.com/2014/06/17/night-in-the-woods-snappy-dialogue-inspired-by-twitter/
- 80 Days: https://gamedeveloper.com/business/-i-80-days-i-building-the-perfect-text-adventure-for-mobile
- Monument Valley 2: https://gamedeveloper.com/design/telling-an-emotional-tale-through-mechanics-in-i-monument-valley-2-i-
- Lexile and grade levels: https://lexile.com/wp-content/uploads/2017/08/T1.4.FAQ_LM-and-Grade-Levels.pdf
- Magic Tree House levels: https://www.mthclassroomadventures.org/reading-levels-guide ; Osborne interview: https://www.readingrockets.org/books/interviews/osborne/transcript/
- Moreno and Mayer 2000: https://doi.org/10.1037/0022-0663.92.4.724
- Ginns and others 2013 (summary): https://www.teachermagazine.com/au_en/articles/engaging-students-through-a-conversational-writing-style
- Sadoski and others 1993: https://doi.org/10.1037/0022-0663.85.2.291
- McGhee on humour: https://www.laughterremedy.com/2011/02/childrens-riddles-first-sign-of-an-adult-sense-of-humor/
- Nelson, Inform manual section 51: https://inform-fiction.org/manual/html/s51.html
- Granade, Wheeler, Ingold (IF Theory Reader): https://www.inform-fiction.org/manual/if_theory_reader.pdf

---

## 7. What I propose [Proposal]

### 7a. Before and after: four real lines

These are samples to judge the voice, not final lines.

1. **Chief Nok's help, the food charts** (Tally Station, the class plays it).
   - Now: "Read the rice bar on the first chart, then on the second. Take the second away from the first."
   - Could be: Nok taps the first chart. "Rice, at the start. See where the bar stops? Now find rice on the second chart. How much less of it did they eat by the end?"
   - Why: it is Nok talking, she points at the picture, and the child still does the subtracting; the game does not name it.
2. **A card.**
   - Now: "You earn a card." (54 times.)
   - Could be: Nok holds out a card. "For you, Cadet. Ravi would trade his boots for this one."
   - Why: the card arrives as a thing in the story, from someone, and each one is different.
3. **A world's first lines, Xylophora** (the facts are Marc's 2023 quest [Source]: the tiled ground, the sleeping giant, the camp).
   - Now: "This whole planet is made of shapes. The ground is a patchwork of perfect squares."
   - Could be: "The ground under your boots is cut into tiles, square after square, as far as you can see. Far off, something huge breathes, slow as wind in a tunnel. Smoke rises from a camp to the east."
   - Why: the child sees the squares and wonders about the breathing. Nobody says "shapes".
4. **A wrong answer, shown in the world** (Tamber's bridge, the package's own idea).
   - Generic: "Not yet. Try again."
   - Could be: "At minute 12 the near arm clicks home. The far arm is still swinging, halfway round. The gate stays shut."
   - Why: the child sees what their answer did, and that is the hint.

### 7b. Five changes to how we work

1. **A one-page voice guide** for every line a child reads (`design/GMQ_Story_Voice_v1.md`):
   - The narrator speaks to "you", in the present, about what you see, hear and touch.
   - Every place: the first thing you notice, one sound or smell, one sign of who lives (or lived) here, and one thing that is wrong.
   - People ask for help because they need something, in their own voice. Never "Your job". Never a title instead of a name.
   - Help comes from the person who asked, points at the picture, and never names the operation ("take away", "add them up").
   - Feedback says what happened in the world.
   - Rhythm: mostly 6 to 12 words, some longer; 2 to 4 sentences on a screen ("Read to me" reads it aloud). The 6 to 12 is my judgement; the research gives a reading level to check against instead (6c).
   - The ten writing rules in 6e.
   - Test: read the whole place aloud, start to finish. If it sounds like a worksheet, rewrite it.
2. **One story editor owns the voice:** a writing thread that writes or rewrites every line a child reads, for every world. Builders leave their lines marked as drafts. My reviews add the read-aloud check.
3. **Culture first, for every world that lacks one.** One page per world before its lines are rewritten: who lives there, what they need, what they made, what broke, what a child can find. The maths stays where it is, inside things those people built. This is how Tamber was made.
4. **A rewrite pass, in this order:**
   - Tally Station's job asks and help lines (the class plays them now);
   - every world's first lines;
   - feedback and cards;
   - then each world in turn.
   - Brindaro already has a new story waiting on you (`GMQ_Lengthar_Story_v3_2026-12-01.md`); it would be checked against the voice guide first.
5. **A check** that flags, in lines a child reads: a world named by its maths, "Your job", operation words in help lines, and any line repeated word for word more than a few times.

### 7c. Tamber, now

- The Tamber thread is making pictures, not lines. That is safe.
- When Tamber is built, its lines come from your drafts, adapted by the story editor, never written fresh by the builder.
- I'll tell the Tamber thread this now: its prompt book keeps the drafts' words for things (glowsap, sunpines, the thoom of the slab, the tunk of the bowl).

### 7c-bis. Marc's own example: the warmth job on Tally Station

[Source: Marc, 8 December] "That's a good task, but I don't understand why we're doing it." His version: someone says we can't start the launch, something is messing with the power; go to the Power Room and tell me what you see; you report back by radio; then she says one of the rooms is using too much power, draining it and overheating; figure out which room; go to the rooms and find the temperatures; "if you're not sure where to go, ask me". And talking to people with choices to tap.

**What the game does now** (124.21), in one speech from Mission Control: "Now, Cadet, the station itself. The sensors are dead. Something is pulling too much power. Read the five thermometers, in the Control Room, the Living Quarters, the Greenhouse, Food Storage and the Engine Room. Make a chart on the Control Room wall. Then find the room outside its safe range, and by how much. That is where the stuck heater is."
- The reason is there, but buried. The rest is a procedure, five rooms to remember, and the answer's place given away ("That is where the stuck heater is").
- The story around it already exists and is never connected: Chief Nok is shut in "until the power is back", and fixing the hot room lets you pull the big lever ("The lights come up... Two doors open... the radio crackles").

**Marc's version, step by step** [Proposal for the words; the order is his]:
1. **The reason.** Mission Control, on the radio: "Cadet, the Stardust won't start. Something is eating the station's power. Can you get to the Power Room? Tell me what you see." (If Nok has been found, she adds through her door: "And the sooner the power's back, the sooner I'm out of here.")
2. **Look, then report.** In the Power Room the board shows it: the main needle sinking, one line glowing hot. The child taps the radio and picks what to report, from three things they could have seen: "The needle keeps dropping." / "One line on the board is glowing red." / "The big lever won't stay up." Each gets its own answer from Mission Control. If the child reports something that is not there, Mission Control says so and asks them to look again.
3. **The puzzle, as a problem, not a procedure.** Mission Control: "That's it. One room is pulling too much power. It's running hot, and it's draining everything else. Every room has a thermometer, with a sign that says what's safe. Find the room that's too hot. If you're not sure where to go, call me."
4. **The chart gets a reason.** Mission Control: "Our camera can only see the Control Room wall. Put the temperatures on the chart there, and I'll see them too." [Proposal]
5. **The fix shows in the world:** the dial turned back, the needle climbs, the child pulls the big lever, the lights come up, Nok's door opens.

**Talking with choices** (Marc: "multiple-choice options to talk to people"). A "Talk" button on any person (and "Call" on the radio) opens 2 to 4 things to say, tapped, changing as the story moves on: what happened here, what do you need, where should I go, a joke or a memory, goodbye.
- Why it fits Grade 3 on iPads: tapping is easier than typing; the child chooses what to ask (they lead, the game follows); help comes when the child asks, in the person's voice (it fits "try first, help when needed"); a child who wants the story can ask for more of it, and a child who doesn't can skip.
- Rules: no option ever gives an answer away; every option is answered in the person's voice; nothing a child taps reaches another child.
- It suits Tamber well: Ilvo speaks in ripples and words, Fessk as a colony ("we").

### 7c-ter. Touching things (Marc, 8 December)

[Source: Marc] "2023 is not the gospel. We're just trying to make it better."
[Source: Marc] On the KIS station: "you touch something then afterwards you have to go use it as well and that isn't really user-friendly... it should pop up a button: do you want to use this now?" On Tally Station: "we touch a bed and it gives two or three options... look under the bed: nothing's there. Look behind the bed: nothing's there... It looks almost too obvious and still not very fun."

**What the game does now:**
- **KIS station:** a tap only looks. To use a thing, the child must remember to pick or type "use", then tap again.
- **Tally Station:** a tap shows the thing and the same kind of buttons on almost everything (Look under, Look behind, Take), and most answer "nothing there". Marc chose to keep these buttons on 2 December; he has now played with them and finds them a chore.

**Why both feel wrong:** they hand the child a text adventure's bookkeeping (remember the verb; search every side of every thing). On an iPad, for an 8-year-old, that is a chore, not curiosity. A row of "Look under" buttons tells the child where to look before anything makes them wonder; and "nothing there" ten times teaches them to stop looking.

**[Proposal] One tap does the natural thing; the world shows where to look:**
1. **A tap on a thing** describes it and offers **at most two buttons**, only for what makes sense for that thing now, in its own words:
   - something you can carry: "Take it";
   - something that a thing you carry fits: "Use the wrench on it?" (Marc's "do you want to use this now?"); when the choice of thing is itself the puzzle: "Use something from your bag..." and the child picks;
   - something with a find hidden in or under it: one button in that thing's own verb ("Lift the pillow", "Open the drawer", "Peek behind the poster").
   - A person: "Talk" (choices, 7c-bis). A door: tap goes through, or says why it won't.
2. **The picture and the words hint first.** A corner of paper under the mattress; a glint behind the vent; a sock poking out; Mop bumping something in the next room. The hint makes the child wonder; the button lets them act on it; the find is still theirs (Marc's rule of 2 December: looking at the bed never looks under it for the child).
3. **No button where nothing is hidden.** A child who types "look under the bed" anyway still gets an answer (everything seen is really there), and it is a small story, not "nothing": "Dust, and one sock with rockets on it. There's a name tag: TEO."
4. **"Nothing there" becomes rare.** Most things answer with something about the people who used them.

**How to test it:** one room on Tally Station and the KIS station's wrench and vent, done this way, on the preview. Marc plays them; then two or three children, watching whether they poke at the hints without being told.

**Cost:** the KIS station's change is moderate (each thing already knows what it can be used with). Tally Station's 302 things need sorting (which have a hint and a button) and their "nothing" answers rewritten: a job for the story editor, not the builder.

### 7c-quater. A story slip Marc found

[Source: Marc] "She isn't shut in when you go through the vent. The door is open then." Checked: the door stays sealed until the power is back, and the pictures show it shut. But if a child gets the power back *before* finding Nok, her door stands open, and she still says "The door shut me in two days ago, when the power failed." Her first words must depend on the power. (My own draft line in 7c-bis, "the sooner I'm out of here", is only right while the power is off.)

### 7d. Decisions for Marc

1. **The maths words** [Conflict]. You asked on 16 November: "Be very explicit about maths vocabulary." A box at the top of a task screen names the maths before the story does.
   - A. Keep the boxes.
   - B. The words said by the characters, at the moment they are used ("Nok calls that the difference"), and collected in a word book the child can open. My pick.
   - C. Drop them.
2. **Who writes the lines.**
   - A. One story editor thread for the whole game. My pick: one voice.
   - B. A writer for each world.
   - C. The builders, with the voice guide.
3. **Where to start.**
   - A. The warmth job, rebuilt your way (7c-bis), with talking choices, as one sample on the preview. You play it and judge the voice before we change everything else. Then the rest of Tally Station. My pick: the class plays Tally Station now, and one finished sample shows whether the voice is right.
   - B. Tamber first.
   - C. Every world's first lines first.
4. **Touching things** (7c-ter).
   - A. One tap does the natural thing; at most two buttons, only where the thing invites it; "Use the wrench on it?" when you carry what fits; hints in the picture and the words. My pick.
   - B. Keep the buttons as they are (your choice of 2 December).
   - C. No buttons: a tap only describes; looking under or using only by typing.
