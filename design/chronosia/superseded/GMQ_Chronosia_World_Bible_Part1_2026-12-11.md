# Chronosia, made to make sense: Part 1, the world bible

**Date:** 11 December 2026. **For:** Marc. **From:** the Chronosia world-author thread (architecture v0.4).
**Stage:** Part 1 of 5. This is a design note. Nothing in the game has changed.
**Read from:**
- the facts page (`design/chronosia/CHRONOSIA_Facts_To_Keep.md`);
- "Chronosia: everything we know" (11 December);
- the story note of 23 November, with its task verdicts;
- Marc's 2023 sheets (`reference/gmq-site-2023/linked_docs/chronosia_*`);
- every line the game holds for Chronosia today (version 142, the newest build in the repo; the class link is 135);
- Tamber's five world files, as the model.

**Tags:**
- **[Source]** Marc's material.
- **[Decided]** Marc, or the main thread on his word.
- **[Found]** seen in the game or the files today.
- **[Proposal]** mine, for Marc to accept or change.
- **[Conflict]** two sources disagree.

---

## 0. In short

- **Chronosia is about shared time.** Quick folk and slow folk live side by side. The great clock lets them agree when things happen. The quakes broke it. The cadet gives them their shared time back. Every person, task and line in this note comes from that meaning.
- **Why it does not work today** [Found]:
  - the tasks came first, the story second and the people last, so the maths could not come from anyone's life;
  - the people talk like signposts. They explain the world, give game instructions ("Ask each of us why. Then use the round table again."), and quick folk and slow folk sound the same;
  - 10 maths moments have no reason, and several payoffs are told ("You earn a card", 12 times).
- **What this note does:**
  - names the meaning, and the one story of the afternoon;
  - gives every person a life, a need and a voice;
  - writes a **reason ledger**: 12 maths moments, each with a reason the cadet sees first;
  - lists what loses its maths and becomes just part of the world;
  - plans the other four parts, and what "coherent" means at the end.
- **Seven decisions are yours** (section 9). The rest can go ahead on your word.

---

## 1. The plan in five parts [Proposal]

Each part ends with something you can read or play. Nothing is merged or put on a link until stage two has passed it.

| Part | What it delivers | What you do |
|---|---|---|
| **1. The world bible** (this note) | The meaning, the story, the people and their voices, the reason ledger | Read it. Answer section 9. |
| **2. The script** | Every line a cadet reads from people and tasks, place by place: first meetings, later lines, miss lines, help after a miss, and the evening. Written to the reading budget. The ledger moves into the facts page. | Read the lines aloud. Mark what sounds wrong. |
| **3. The build** | The game changed on its own branch: the new tasks, the lines, reason records in the code, the checks the architecture asks for, and the painted screens answering "talk", "open" and "take". | Nothing yet. |
| **4. The audit** | A fresh session with none of this context plays Chronosia as a cadet. At every maths moment it answers: "Why would I want to know this number?" | Nothing. Its report comes to you. |
| **5. Fixes and the coherence pass** | Every audit fail fixed and audited again. Then one read-through of the whole world, line by line, against the facts page. | Try it on the preview. Say "go" for the class link. |

**What "coherent by the end" means, so it can be checked:**
- no line breaks the facts page (counted in Part 5);
- every maths moment has a reason the cadet has met first (the code checks it, and the auditor answers the question);
- every person you can see can be talked to, and says something from their own life;
- every change in the world is caused by something the cadet did, and the cadet sees it happen;
- one story, start to end, with no thread that leads nowhere.

---

## 2. What is broken today, with the evidence [Found]

### 2a. The story

1. **No one meets the cadet.** The landing is five sentences of narration: "Chronosia called for help. Six Time Quakes came this afternoon. …" The reason is told, not shown.
2. **The finds are a password chain.** The sundial asks "how long my shadow slept", then points to a boat. The boat's knots are counted, a tin box drops out, and a number pattern opens it. But the Clockmaker's note in the pond already says where the key is. The chain has no reason to exist.
3. **The tortoise's two needs don't join up.** It asks for a woken-up time ("Help me work out when I woke up"), then says it is cold. Its eggs sit in a separate find, shared out "for no reason" (the story note's verdict).
4. **The evening is stated, not earned.** The runners, the valleys' lamps, the baby's clock and the bakery all change when the quake is held. That part is good. But nothing the cadet does reaches the people themselves.
5. **Two causes for one result could appear.** The case's "tell" already locks the portal by night. The story note's "count stone" would add a second way to the same result. Decision 3.

### 2b. The dialogue

| Fault | Example in the game today |
|---|---|
| A person speaks the game's instructions | Sara: "Ask each of us why. Then use the round table again." The Watcher and the Keeper: "If you are stuck, ask me for a hint." |
| A person explains the world on first meeting | The Keeper's second line is about valleys, quick folk and the great clock: six sentences. |
| A reading wall before the first act | The Watcher's opening is ten sentences, ending with "If you are stuck, ask me for a hint." |
| Everyone sounds the same | Quick Tim and slow Sara speak in the same rhythm. Their limits read like a form: "But I may not go on a risky mission without a chaperone. Risky means something big is about to hit the place." |
| "says:" in front of every line | "The keeper says: …", "The Watcher says: …", "${n} says: …". No gesture, no voice. |
| The payoff is told | "You earn a card" (8 times), "You earn an epic card" (3), "You earn an EPIC card" (1). |
| The maths is named before the try | "Maths word: minute", "Maths word: mission", "Maths word: timetable"; and "A stretch … a step beyond a cadet's clocks". |
| A thing speaks a password | The sundial: "Tell me how long my shadow slept." The stone: "You scratch {n} below the others. The stone hums." |
| People who cannot be talked to | On the painted screens, "talk family", "talk parent", "open door" and "take cat" all say "You do not see that here." |

### 2c. The maths

| Moment today | Verdict | What happens to it |
|---|---|---|
| The eight clocks, the seventh quake, who goes where, the week, the portal case | a real need | **Kept.** Lines rewritten. |
| The passage's dry minute, the gear door | the cadet's own way on | **Kept** (the gear door is watched: §5, R7). |
| The Backward Mountain | thin: "nobody asks you" | **Made real:** Sara asks. |
| The sleepy tortoise, the big nest | no need | **One task:** the tortoise's eggs. |
| The Clockwork Cougar (read three clocks) | no need | **New reason:** set its clock so it knows when night comes. |
| The burrow | no need ("pointless") | **New reason:** the digger's winter store. |
| The broken arch, the hollow tree | no need | **No maths.** The arch becomes evidence for Sara's wall. The hollow tree is the family's place. |
| The carved stone, the old sundial, the little boat, the tin box | no need, and locks | **No maths.** Decision 3 says what the carved stone becomes. |
| Time wisps | practice by your design | Decision 5. |

---

## 3. What Chronosia means [Proposal, built from Decided facts]

**The meaning in one line:** *a people who live at different speeds, and the clock that lets them meet.*

- Quick folk live fast. To them, the stuck afternoon has felt like days. The Watcher has been awake for all of it, and it shows. [Proposal: this follows from "a body keeps the time of its valley".]
- Slow folk live calmly. To them, the stuck afternoon is a short pause. They are not worried yet, but they are waiting.
- **What the great clock gave them was not the hour.** It was the shared moment: when the bakery opens, when the runners leave, when a baby's first sunset comes. [Decided: Marc's one change]
- **What the quakes took** is every shared moment at once. The runners cannot carry the evening home. The baby's clock cannot be wound. Nobody knows when the bakery opens. Quick and slow folk arrive for the same thing at different moments.
- **What the cadet gives back** is shared time. The test of every task: does it help someone here share time again, or get on with a life the stuck afternoon has stopped?
- **The standing temptation of this world:** a clock-reading worksheet with a story line in front. Most of Chronosia's maths is time, so this temptation is always close. Section 6 holds the rule that stops it.

**The world's laws that the tasks use** (all [Source] or [Decided] unless marked):
- **L1.** Time runs at different speeds in different places. The river rushes in the west and crawls in the east. The grove's pond is slow water.
- **L2.** A body keeps the time of the valley it was born in. [Decided] **There is no number for quick against slow.** [Proposal: decision 6]
- **L3.** While the great clock is stopped, the day cannot turn. Minutes still pass in each place. Shadows do not move. [Decided]
- **L4.** The Backward Mountain grows younger, and smaller, as you climb. [Source]
- **L5.** In quick places, things grow and ripen fast. Saplings and ancient trees stand side by side. [Source: the grove. Proposal: the seed trees use it.]
- **L6.** Slow water stretches a breath. A diver in the slow pond can stay down a long time. [Built: the pond's secret]
- **L7.** Every trip through the portal tears the sky. Eight a year, the sky can mend. [Decided]

---

## 4. The story of the afternoon, in order [Proposal on Decided facts]

**Before the cadet comes:** last night, someone slipped through the portal: a ninth trip. This afternoon six Time Quakes came, each longer than the last. At 5:04 the clocks slipped and stopped. The day stopped with them.

**1. Landing.** The sun does not move. A leaf hangs in the air above the field. A small, quick runner in peach is waiting by the ship, hopping from foot to foot. The Council sent the runner to meet you. [Proposal: who meets the cadet, decision 2]

**2. The day (the main road).**
- **The Clock Tower.** The Keeper holds the great clock's rope. The eight small clocks show times that cannot be. The cadet sets them true. The great clock is ready, but the Keeper will not let go yet: start the day, and the seventh quake comes with it.
- **The Quake Station.** The Watcher has been awake all afternoon. The log holds six quakes. The cadet works out the seventh and sets the Stabilizer. The quake comes, it is held, and the chain breaks.
- **The evening.** The great clock strikes. The sun moves at last. Everyone can see the payoff of the main road:
  - the runners leave the square, each in the colour of their stripe;
  - from the tower top, eight valleys light their lamps together [or, with decision 4, after the cadet sets the runners' bells];
  - at the hollow tree, the family winds the baby's birth clock at her first sunset, and it begins to tick;
  - the bakery sign shows an opening time, and quick and slow folk arrive at the same moment;
  - the children run out to play shadow tag, because shadows move again.

**3. The sky (the Council's road).** The ground is safe, but the crack in the sky is still there. Zara knows why: trips tear the sky. The mission week is ahead, with all eight trips the sky can mend. The cadet helps the Council choose a leader for each mission, then finds the missions some members cannot finish. With no mission flown twice, the Council gives the Engine Core. [Source]

**4. The night trips (two ways, both the cadet's choice).**
- **The case:** who made the night trip? The cadet can tell the Council, and the portal is locked by night, or keep the secret. [Built]
- **The guard:** the Clockmaker's brass cougar, never woken. Its key is in the Clockmaker's old boat. To find that out, the cadet must earn the tortoise's secret. [Built chain, made sense of: §5]
- The crack fades only after a whole night with no trip. If the cadet does neither, it stays. [Decided]

**5. The past (off the road, for whoever explores).**
- **The Clockmaker's workshop,** behind the black cave: the plans, the empty chair, the Long Spring. [Built]
- **Sara's wall:** what the Council's records never held, from the Shadow Age to the portal. [Decided: the wall]
- **Sara's capsule** on the Backward Mountain, for the Unveiling. [Source]

**6. The lives along the way,** each with its own size:
- the tortoise and her cold eggs;
- the digger and its family's winter store [Source: Marc, 11 December].

---

## 5. The reason ledger [Proposal]

Each row has the parts the architecture asks for. For a need, it also gives **Cannot** and **Asks**. The numbers are rules, made per cadet in Part 3 and checked on thousands of seeds. "Help" is what comes after a miss, never before.

**Count by source and act:**

| Source | Rows |
|---|---|
| The world in the way | R1, R2, R7 |
| Someone's need | R3, R8, R9, R11 |
| The cadet's own way on | R6 |
| A job whose purpose is there to see | R4 |
| Finding out | R5, R12 |
| Making something work | R10 |

| Act | Rows |
|---|---|
| set | R1, R2, R10 |
| choose | R3, R4 |
| name | R5 |
| go at a time | R6 |
| turn | R7 |
| climb | R8 |
| carry and share | R9 |
| gather and carry | R11 |
| pin | R12 |

The biggest group sharing both a source and an act is two rows (R1 and R2) of twelve, so no one shape is the world's pattern. Sizes: quick (R6, R7, R10), middle (R1, R3, R4, R9, R11), long and crossing the world (R2, R5, R8, R12).

### R1. The eight clocks (the Clock Tower) — kept

- **Source:** the world in the way. **Whose:** everyone. The Keeper speaks for them.
- **Stands now:** eight small clocks, one per valley, stopped at 5:04. Their wheels slipped. Some show times a clock cannot show (3:67); some are true. [Source: Marc's clock sheet]
- **Wants:** all eight true, so the great clock can take one time from them.
- **Act:** set each clock (or leave it, if it is already true), then pull the lever.
- **Misses:** a clock set wrong: the lever grinds, and the gears under the wrong clocks stay still. The cadet sees which. [Built]
- **Therefore:** eight gears turn, the eight clocks tick, and the Keeper takes the rope in both hands. The great clock is ready, but held.
- **Help:** after a miss, the line says what the cadet's time did ("That clock now reads 3:67 still."). After two, or "Show me": one slipped clock of a different time, done together (we take 60 minutes out first; you finish the hour). [Built: 131]
- **Changes:** the "Maths word: minute" box and the "A stretch" note go. "minute" goes into the word book after the cadet's first try.

### R2. The seventh quake (the Quake Station) — kept

- **Source:** the world in the way. **Whose:** everyone. The Watcher has watched alone all afternoon.
- **Stands now:** six quakes in the log, 12:49 to 5:04, each 5 minutes longer, with 30 minutes of calm between. [Source]
- **Wants:** the Stabilizer on at the seventh quake's first minute and off at its last (5:34 and 6:09).
- **Act:** set ON and OFF on the Stabilizer's two dials, then let the day start.
- **Misses:** too early, too late, too soon, too long. Each burns out the Stabilizer in a different way, and the cadet sees it. The Watcher winds time back to 5:04. [Built]
- **Therefore:** the needle draws a flat line, the great clock strikes, and the evening begins (§4).
- **Help:** [Built: Q7 nudges] stays after a miss only, and the lines are rewritten in the Watcher's voice.

### R3. Who goes where (the Council Hall) — kept

- **Source:** someone's need. **Whose:** the Council.
- **Stands now:** eight missions in the book, and four members. Each leads two. [Source]
- **Wants:** each mission led by the member it fits. One leader for each.
- **Cannot:** each member wants their own favourites, and they argue. Zara: "We need someone who is not one of us."
- **Asks:** Sara, slowly: "You choose. You have no favourites."
- **Act:** lay each member's name card on two mission pages on the round table (the table fills the picture).
- **Misses:** a page with two cards: both members reach for it. A card on the wrong page: that member frowns and says what they love instead, in their own words.
- **Therefore:** the cards stay on the table. Each member picks up their two pages.
- **Change:** "Maths word: mission" goes.

### R4. The week (the Council Hall) — kept

- **Source:** a job whose purpose is there to see: a mission not finished must be flown again, and that is a ninth trip. The crack is in the window.
- **Whose:** the Council, and the sky.
- **Stands now:** the timetable on the wall, and each member's limit [Source]: Sara must stay for a meeting; Tim cannot go to other dimensions; Alex needs a chaperone for risky missions and there are none; Zara cannot be away more than 45 minutes.
- **Wants:** for each member, the mission they cannot finish found and given away.
- **Act:** for each member, take one mission page off their pile, or leave both.
- **Misses:** the member reads the page and says why it does fit, in their own words. A mission left in that fails is shown on the danger meter as a ninth trip.
- **Therefore:** no mission will be flown twice. The Council gives the Engine Core, in the cadet's hands. [Source]
- **Change:** "Maths word: timetable" goes. The win line keeps Zara's "You think like a Timekeeper", because that is about what the cadet did.

### R5. The night trip (the portal and the case board) — kept

- **Source:** finding out. **Whose:** the Council, and the cadet, who saw the crack.
- **Stands now:** a trip last night with no name, three clues (the portal log, the chart house map, the danger meter), and a different member for each cadet. [Built]
- **Wants:** the name.
- **Act:** name the member at the case board.
- **Misses:** a wrong name gets an alibi that points back to a clue. [Built]
- **Therefore:** the cadet chooses to tell (the portal is locked by night) or keep the secret. [Built]
- **Changes:** lines only, in Part 2.

### R6. The dry minute (the black cave) — kept

- **Source:** the cadet's own way on, to the Clockmaker's workshop.
- **Stands now:** a passage the river floods and drains by a table cut in the wall. [Built]
- **Wants:** a walk that starts and ends while the passage is dry.
- **Act:** set the time to step in.
- **Misses:** half-way, the water rises to the knees and you wade back; or the passage is full. [Built]
- **Therefore:** dry feet at the bottom, and the round door.
- **Change:** "You earn a card" goes. The card hangs in the workshop and the cadet takes it.

### R7. The gear door (the black cave) — kept, watched

- **Source:** the world in the way. **Whose:** the cadet.
- **Stands now:** a small wheel with a handle, a big wheel, and a bolt that slides back when the big wheel's mark reaches the latch. [Built]
- **Act:** turn the handle.
- **Misses:** short, and the bolt stops; past the mark, and the bolt springs back. [Built]
- **Watch:** this is a mechanism, not a code. But the auditor must check that a cadet who simply turns and watches cannot open it, and that the door shows why the mark matters. If it reads as a count lock, it goes on your list.

### R8. Sara's capsule (the Backward Mountain) — made real

- **Source:** someone's need. **Whose:** Sara.
- **Stands now:** Sara buried a capsule on the mountain top some years ago. The mountain grows younger as you climb, so the top is in an earlier year. The Unveiling is on 6 October. [Source: the Unveiling; Sara loves capsules]
- **Wants:** the capsule down, still sealed.
- **Cannot:** Sara must stay for an important meeting all week. [Source: her limit]
- **Asks:** "My capsule is on the mountain. I cannot leave the hall. Will you bring it to the Unveiling? Sealed, please." (She holds out her old map.)
- **Act:** plan the climb with the climber's log and the hut, then climb. [Built: 129.4]
- **Misses:** too short, and the top is still above you; too long, and the top is bare: the capsule is not buried yet. [Built] Break the seal, and Sara is sad but kind. [Built]
- **Therefore:** Sara holds the sealed capsule. It stands on the Council table, ready for the Unveiling.
- **Change:** the climber no longer guards the climb ("Tell me your plan. Then you may climb."). She gives her log because she wants the cadet to come back safe.

### R9. The tortoise's eggs (the Tortoise Grove) — new, replaces the sleepy tortoise and the big nest

- **Source:** someone's need. **Whose:** the Temporal Tortoise.
- **Stands now:** her nest by the slow pond, in a few sand pits. The quakes cracked the bank, and cold water seeps under it. The eggs are pale with cold.
- **Wants:** every pit warmed **equally**. Warm eggs hatch sooner. Tortoise babies must hatch together, so they can walk to the pond as one.
- **Cannot:** "Nobody hurries a tortoise." [Decided: custom] By the time she brings one warm stone from Cougar Rock, it is cold.
- **Asks:** "My eggs are cold. Bring warm stones from the rock, please. The same in every pit."
- **Act:** carry the warm stones from Cougar Rock (there are a set number, enough for all), and share them among the pits.
- **Misses:** a pit with too few stays pale and cold (the tortoise noses it); a pit with too many steams, and the tortoise pushes a stone out. Nothing is lost.
- **Therefore:** the sand steams evenly, and the tortoise settles down. She tells the pond's secret. At sunset, the shells crack together, and a line of tiny tortoises walks backward to the pond.
- **Help:** a smaller sharing about a different thing (the tortoise's three slow snails and their six leaves), done together.
- **Note:** this is the story note's merge of tasks 5 and 7, built at last.

### R10. The cougar's clock (Cougar Rock) — new reason

- **Source:** making something work. **Whose:** the Clockmaker's plan, and the cadet, who wants the night trips stopped.
- **Stands now:** the plan in the workshop: "First wind its clock. Then turn my guard key. It will guard the time portal by night." [Built] Its chest clock is stopped.
- **Wants:** its clock showing the great clock's time, so it knows when night comes.
- **Act:** read the great clock (seen from the rock), and set the cougar's clock to match.
- **Misses:** set it ahead, and the cougar thinks night has come: it leaps off and sits by the portal in daylight. Set it behind, and at nightfall it stays asleep on the rock. Either way, the cadet can set it again.
- **Therefore:** at dusk, its eyes glow, and it pads to the portal and sits. No one slips through by night.
- **Order:** this can only happen after the day turns. Before that, the great clock has no time to share. That is the world's point, so it is right.

### R11. The digger's store (the burrow) — new, Marc's own example

- **Source:** someone's need. **Whose:** the digger and its family. [Source: Marc, 11 December]
- **Stands now:** the quakes shook the store, and most of it spilled into the river. It holds 377 seeds (per cadet: a number from 210 to 590).
- **Wants:** 780 for the winter, the store full to the top (per cadet: from 600 to 950).
- **Cannot:** its babies are sick. It cannot leave them.
- **Asks:** "My store is nearly empty. My little ones are sick, and I can't leave them. Could you fetch seeds? I found this card. You can have it."
- **Act:** walk to the seed trees on the quick side of the river, where seeds ripen in minutes (law L5). Gather whole seed heads (100), pods (10) and loose seeds (1). Carry them back and pour them in.
- **Misses:** too few, and the store is not full: the digger counts and asks again. Too many, and the store overflows: the extra seeds spill out at the door and can be picked up.
- **Therefore:** the store is full. The digger's family will last the winter. The cadet takes the card from its paw.
- **Help:** a neighbour's tiny store with fewer seeds, done together with pods and loose seeds.
- **Note:** the architecture's illustration uses this same example. This row keeps Marc's need and numbers, but writes new words. [Conflict: the architecture says not to reuse the illustration; the "everything" note says it is Chronosia's own. I followed the "everything" note.]

### R12. Sara's wall (the Council Hall, the arch, the workshop) — new, long

- **Source:** finding out. **Whose:** Sara, the Senior Historian. [Source: she loves ancient civilizations]
- **Stands now:** her wall is a long line of years, from Year 1 to Year 267, marked every ten years. Only the Portal Age is filled. The Council's records begin with the portal. [Decided: the wall; Story: records begin with the portal]
- **Wants:** the ages placed true, so that at the Unveiling she can tell everyone where they came from.
- **Cannot:** she must stay for her meeting, and nobody on the Council has looked at the old places for years.
- **Asks:** "Our books start with the portal. But the old places are older. Bring me what they say."
- **Act:** two finds, each pinned on her wall:
  - **the arch's notches:** one per longest day of the Shadow Age, cut in rows of ten. The cadet counts them, and Sara paints the Shadow Age that many years long, before Year 1. (94; never written anywhere.)
  - **the makers' marks:** five Clockmakers, each with a tally of years served (41, 38, 52, 35, 39). The cadet works out how long the five kept the clock, all together. Sara pins the last Clockmaker's start after that year (205).
- **Misses:** a pin that does not fit something she knows. She says what: "But the clock was built in Year 1. That would be before it."
- **Therefore:** the wall shows three ages. Sara: "You have walked further into our past than I have."
- **Help:** a short row of notches, done together by tens and ones.

### Practice: time wisps — your call (decision 5)

- **Source:** none in the world. They are practice by your design. [Source: 18 November]
- **Pick:** keep them, plainly as practice the cadet chooses, outside the story. They should not say they are part of anyone's need.

---

## 6. What becomes just part of the world (no maths) [Proposal]

A thing may hold no task. These are there for the world's own reasons.

| Thing | Its own reason | What the cadet can do |
|---|---|---|
| **The hollow tree** | The birth clocks hang here. The family waits for the baby's first sunset. | Look in, read the names, talk to the family. At sunset, see the clock wound. |
| **The broken arch** | The Shadow Age cut a notch on every longest day. A quake threw some blocks down. | Its notches are R12's evidence. No sum. |
| **The carved stone** | Decision 3. | — |
| **The old sundial (Quake Hill)** | A Shadow Age sundial. Its shadow is stuck, like every shadow. [Decided: 129.5] | See the shadow move after the day turns. **129.6's new "how many minutes" lock is never merged.** |
| **The little boat and the tin box** | The Clockmaker's boat, tied at the old dock. The note in the pond says the key is in it. | Untie the boat, open the tin box, take the key. No count, no lock. |
| **The bakery** | The baker opens "when the great clock strikes". | Before: a blank sign, a worried baker. After: "Everyone came at once!" No bread as the payoff (Ossaline already ends with golden bread). |
| **The runners** | They carry the evening home. | Talk to them. Watch them run. (Decision 4 could give them a task.) |
| **TimeTweak fruit** | Eaten before a long wait. [Story] | Eat one to pass a wait, such as the passage's flood. |
| **The still pool, the stump** | A free secret; a dead end. | As they are. |

### The rule against this world's temptation

Before any time task is written in Part 2, its row must name what the time is **for** in someone's life: a meeting, a sunset, a dry walk, a quake held, a night guarded. If the only answer is "to read the clock", the task does not exist.

---

## 7. The people and their voices [Proposal, on Decided bodies and speeds]

### 7a. Rules for every line a person speaks

1. **They speak from their own life**, not from the quest. A person never gives game instructions, never says "hint", "question", "correct" or "points", and never names the maths.
2. **First meeting: at most four short sentences,** with one action between them. Never "X says:". The action shows who speaks.
3. **Quick folk** speak in short bursts. They talk about now, already and soon. They move while they talk (a tail flick, a hop). To them, the stuck afternoon has felt like days.
4. **Slow folk** speak in one or two calm sentences. They talk about waiting, in time and one day. Before they speak, something slow happens (moss stirs, a long breath). To them, the stuck afternoon is a short pause.
5. **Between folk** (Alex, Zara) speak at an ordinary pace. Their own worries show.
6. **A person answers what the cadet carries and has done.** "talk" with the capsule in the Bag is not the same as talk with an empty one.
7. **Praise is only about what the cadet did.** "You set the third clock first. That was the hard one."
8. **The Keeper, the Watcher and the Clockmaker** never have a pronoun. [Decided]
9. **Every person you can see can be talked to,** on the painted screens too. Each has a first line, a later line, and an evening line.

### 7b. The people, with sample lines (drafts for Part 2)

**The peach runner** (quick) [Proposal: meets the ship]
- *Hops from foot to foot.* "You came! The Council sent me. Our clocks stopped, and the day is stuck. The Keeper is at the tower. Come on!"

**The Keeper** (slow, holds the great clock's rope) [Decided: body, coat]
- *Moss stirs on one shoulder. The Keeper's hand stays on the rope.* "Welcome, cadet. The quakes made my eight clocks slip. Until they are true, the great clock cannot run."
- Later, the clocks true: "Now I must hold it. If it runs, the day starts, and the seventh quake comes with it. Go to the Watcher first."
- Evening: "Listen. Everyone hears the same bell."

**The Watcher** (quick, very tired, tail drooping) [Decided]
- *The tail droops to the floor.* "Six quakes. I watched every one. When the day starts again, the seventh comes. I need it held from start to end."
- After a miss, winding the crank back to 5:04: "Again. I can do this all day. I have done it all day."
- After the hold: "A flat line. Look at it. I am going to sleep for a week."

**Sara** (slow, Senior Historian) [Source]
- *She folds her old map, slowly.* "A cadet from the stars. How old is your station? Never mind. Tell me later. We have time now."

**Tim** (quick, Astro-Tech) [Source]
- *Pats his star charts, one pocket after another.* "The sun's drifting. I need help from aliens to stop it. Can't go to other dimensions, though. Not allowed."

**Alex** (between, Prehistoric and Robotic Studies) [Source]
- *The robot dog tilts its head at you.* "Hello! He's watching you. He watches everything. I think he's getting too clever."

**Zara** (between, Quantum Physics; must sleep every 46 minutes) [Source]
- *She looks up at the crack.* "Every trip tears the sky a little. It can mend eight in a year. Last night someone made one too many."
- At about 40 minutes of play since she was last asleep [Proposal]: *a yawn.* "Soon I must sleep. Be quick."

**The family at the hollow tree** (one quick parent, one slow, a newborn) [Decided]
- Quick parent: *bounces the baby.* "Her clock is ready. Her name is on it! But her first sunset won't come."
- Slow parent: *a long breath.* "We will wait. Slow folk are good at waiting."
- Evening: the slow parent winds the clock once. Quick parent: "Listen. She's ticking."

**The baker** (quick) [Decided]
- Before: *flour on the tail.* "Open? When? Nobody knows when anything is anymore!"
- Evening: "I opened when the great clock struck, and everyone came at once!" [Built]

**The old climber** (slow) [Built]
- Her lines stay. Only the gate line changes (R8).

**The Temporal Tortoise** (very slow, walks backward)
- *She turns her head, one long moment.* "My eggs are cold. I am a tortoise. By the time I bring one warm stone, it is cold."

**The digger** (small, quick, worried)
- *Its nose twitches.* "My store! The quakes knocked it flat. My little ones are sick. I can't leave them."

**The Clockwork Cougar** (no words)
- It purrs like a ticking watch.

**The Clockmaker** (only in notes and plans)
- Plain and practical, and a little sad. Short notes, signed "The Clockmaker".

**The children** (after the day turns)
- *A child jumps on your shadow.* "It moved! Tag! You're it!"

---

## 8. How the threads tie together [Proposal]

Like Tamber's "threads that connect the places", each thread runs through several places, so that what the cadet finds in one makes sense of another.

| Thread | Where it runs | What ties it |
|---|---|---|
| **Shared time** | Tower → Quake Station → the square → the hollow tree → the bakery → the tower top | One bell, heard by all, starts every shared moment of the evening. |
| **The tear** | The portal → the crack → the Council → the case → the cougar | Every trip tears the sky. The cadet decides how the night trips stop. |
| **The Clockmaker** | The workshop → the pond's note → the boat → the cougar → the Long Spring → the Engine Core | The Clockmaker saw it coming and left a guard for whoever came. |
| **The past** | The arch → the stone ring → the birth clocks → the makers' marks → Sara's wall → the capsule | Sara knows only what the Council wrote down. The places know more. |
| **Quick and slow** | Every pair of people, Tick Lane's two doors, the river, the grove | Two speeds of life, one clock. |

**What is reachable before what** (the SEEN latches Part 3 will code):
- R1 before R2. R2 before the evening. The evening before R10.
- R3 before R4. R4 gives the Engine Core.
- R9 before the pond's secret. The pond's note before the boat. The boat before the key. The workshop's plan and the key before R10.
- The lantern (three planets) before R6, and R6 before R7.
- R8, R11 and R12 at any time after landing.

---

## 9. Your decisions

1. **The plan.** Go ahead with the five parts and the meaning in section 3?
2. **Who meets the cadet at landing?**
   - **A** [pick]: the peach runner, sent by the Council. It shows the stuck day, and a person, from the first screen.
   - **B:** the narration, rewritten shorter.
3. **The carved stone.**
   - **A** [pick]: the Keeper's tally of night trips each year (no maths). The cadet sees the trips growing, and that is why the case matters.
   - **B:** Zara's evidence. The cadet predicts next year's count, and Zara takes it to the Council. Cost: the case's "tell" already locks the portal, so one of the two must change.
   - **C:** scenery only.
4. **The runners' bells** (a quick task about shared time itself).
   - **A** [pick]: no task. The evening comes when the quake is held.
   - **B:** the quakes shook the pegs loose on the great clock's bell drum. Each runner's route time is on their badge. The cadet sets each runner's start bell so all eight valleys light their lamps together. Cost: one more time task in a world that is already mostly time, and the evening waits on it.
5. **Time wisps.**
   - **A** [pick]: keep them, as practice the cadet chooses, outside the story.
   - **B:** give them a need.
   - **C:** remove them.
6. **Quick against slow: a number?**
   - **A** [pick]: no number. Speed shows in bodies, voices and feelings only.
   - **B:** a fixed rate (for example, a quick hour passes in a third of a slow hour). This would open multiplication tasks, but every time line in the world would have to respect it.
7. **The class link, until Part 5 is done.**
   - **A:** keep today's Chronosia (version 135, moved there today on your "Yes").
   - **B:** hide the 10 moments with no reason now (the finds only answer looking; the tortoise and the cougar wait).

---

## 10. What was checked, and what was not

**Checked:**
- every number in this note: 780 − 377 = 403; 41 + 38 + 52 + 35 + 39 = 205; 5:04 + 30 minutes = 5:34; 30 + 5 = 35 minutes, so 5:34 to 6:09; 267 − 184 = 83;
- every [Decided] fact against the facts page;
- the count of "You earn … card" lines (12) and "Maths word" boxes (3), in the Chronosia part of the game file (lines 7880 to 8600 of version 142).

**Not checked yet:**
- the case's lines, the cave's lines, and the 838 look, under, behind and in lines of the painted screens (Part 2 reads every one);
- whether "talk" fails on every painted screen, or only on some (Part 3);
- the per-cadet number rules for R9, R11 and R12 (Part 3 tests them on thousands of seeds).

**What could prove this note wrong:**
- **R10:** a child may find setting one clock to match another as empty as reading three. The auditor's question will show it. If it fails, the guard key alone wakes the cougar, and R10 is cut.
- **R12:** the off-by-one between Year 1 and "after 205 years" could confuse a Grade 3 reader. Sara does that step, not the cadet. The auditor should still check it.
- **R9:** "the same in every pit" must come from the tortoise's reason (hatching together), not from a rule. If a reader cannot say why the pits must match, the line has failed.
