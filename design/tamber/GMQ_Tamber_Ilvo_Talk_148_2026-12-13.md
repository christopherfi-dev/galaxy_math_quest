# Tamber: Ilvo's talk, as a tree (148) [Proposal]

**From:** the Tamber builder, 13 December 2026. **For:** Marc, to read and change. Drawn from the game's own table (`TMTALK.ilvo` in `prototypes/kis_station_sketch.html`) by `checks/talk_tree_check.js --write`, so it always matches the game.

[Marc, 13 December: "in skyrim and fallout.. you have choices of what to ask.... some could be nice.. funny.. curious.... the conversation can last 4-5 turns and go different ways?"]

**How it works:**
- Each turn, Ilvo says one or two sentences. The child picks one of three things to say: one kind, one funny, one curious. "Goodbye" is always there too.
- A talk is at most five turns: four turns of choices, then Ilvo's last line.
- It ends in one of three ways: a warm parting, a laugh, or a small secret of the builders. "Goodbye" at any turn is a fourth, plain ending.
- Ilvo remembers how the last talk ended, and greets the child to match the next time.
- At the first turn, "Try something from your Bag" is offered too, so the lantern can always be given.
- The facts come only from `design/tamber/TAMBER_Facts_To_Keep.md`. Ilvo never sees noon or dawn. The builders' fate stays a mystery. Their walk into the hill stays Ilvo's thanks for the lantern. The secret (a low, steady hum makes the lanterns bright) is a story fact, not a puzzle's answer.
- Every word is DRAFT.

Paths: 81. Longest: 5 turns.

## How Ilvo greets the child

- The first time: Ilvo's own line: "I am Ilvo. I have crossed this valley at every dusk since these hills were sharp, and never once at noon. Tell me, small one, is noon very loud?"
- After a talk that ended with the warm ending: "Small one, you came back," Ilvo ripples warmly. "Tell me again: is noon very loud?"
- After a talk that ended with the laugh ending: Ilvo's ripples bubble when it sees you. "My funny small one! Tell me: is noon very loud?"
- After a talk that ended with the secret ending: "Small one," Ilvo ripples softly. "Did you hum to a lantern, as the builders did? Tell me: is noon very loud?"
- After a talk that ended with a plain goodbye: "Small one, again," Ilvo says slowly. "Tell me: is noon very loud?"
- After the lantern is given: "Small one, you brought me a little of noon," Ilvo ripples. "It was not loud at all. Will you talk with me?"

## The tree

### n1 (turn 1)

Ilvo: (the greeting above)

- (kind) "I don't know. I have never heard noon here. Have you?" [after the gift: "Was the noon in my lantern like real noon?"] → k2
- (funny) "Only when the sun sneezes!" → f2
- (curious) "Why do you only walk at dusk?" → c2
- "Goodbye" → ending: bye

### k2 (turn 2)

Ilvo: "Never. I walk only at dusk. I would like to see a little of noon, just once."

After the lantern is given: "Not loud at all. Your lantern showed me a little of noon. It was warm, and quiet."

- (kind) "I wish I could show you some noon." → k3
- (funny) "Noon is just dusk with the lights turned up!" → f3
- (curious) "What does dusk feel like to you?" → c3d
- "Goodbye" → ending: bye

### f2 (turn 2)

Ilvo: "Ha! A sneezing sun!" Ilvo's water wobbles with giggles.

- (funny) "Do Dusk Striders ever sneeze?" → f3s
- (kind) "I like the way your ripples giggle." → k3l
- (curious) "How can you laugh with no mouth?" → c3m
- "Goodbye" → ending: bye

### c2 (turn 2)

Ilvo: "At dusk, the sun and the frost meet. One side of me steams, and the other side freezes."

- (curious) "Where does your steam go?" → c3
- (kind) "That sounds like a cosy way to walk." → k3
- (funny) "So you are half kettle and half ice cube!" → f3k
- "Goodbye" → ending: bye

### k3 (turn 3)

Ilvo: "You are kind, small one. Walking at dusk is lonely sometimes."

- (kind) "I can walk with you for a while." → k4
- (funny) "I can be your walking buddy. I'm small, but fast!" → f4
- (curious) "Did anyone else walk here at dusk?" → c4
- "Goodbye" → ending: bye

### f3 (turn 3)

Ilvo: "Lights turned up! Then noon must be very bright. Bright, I can almost picture."

- (funny) "Bright enough to make the frost wear sunglasses!" → f4
- (kind) "I hope you see it one day." → k4
- (curious) "What do you see at dusk instead?" → c4
- "Goodbye" → ending: bye

### c3d (turn 3)

Ilvo: "Dusk feels cool on one side and warm on the other. It feels just right."

- (curious) "Did anyone else like the dusk?" → c4
- (kind) "I like the dusk too." → k4
- (funny) "Like a bath that is hot and cold at once!" → f4
- "Goodbye" → ending: bye

### f3s (turn 3)

Ilvo: "Only once. A frost flake landed in my dish. Ah... ah... ripple!"

- (funny) "Bless you!" → f4
- (kind) "I hope it didn't tickle too much." → k4
- (curious) "Does the frost always land on you?" → c4
- "Goodbye" → ending: bye

### k3l (turn 3)

Ilvo: "Thank you. Not many travellers stop to listen to a Dusk Strider."

- (kind) "I'm glad I stopped." → k4
- (funny) "I'll stop again if you tell me another joke." → f4
- (curious) "Who else used to stop here?" → c4
- "Goodbye" → ending: bye

### c3m (turn 3)

Ilvo: "My voice is in the water. You hear my ripples as words. A giggle is just a bumpy ripple."

- (curious) "Who else talked to you here?" → c4
- (kind) "Your ripples sound nice." → k4
- (funny) "Then a big laugh must be a splash!" → f4
- "Goodbye" → ending: bye

### c3 (turn 3)

Ilvo: "My steam rises and turns to frost. The frost combs catch it, and it melts into the builders' water."

- (curious) "Who were the builders?" → c4
- (kind) "So you help the frost combs!" → k4
- (funny) "So the frost combs drink your breath!" → f4
- "Goodbye" → ending: bye

### f3k (turn 3)

Ilvo: "A kettle and an ice cube! Yes, small one. That is me."

- (funny) "Can I warm my hands on your kettle side?" → f4
- (kind) "You are a very nice kettle." → k4
- (curious) "Does your cold side hurt?" → c4
- "Goodbye" → ending: bye

### k4 (turn 4)

Ilvo: "Then walk beside me a little, small one. Slowly. Like this."

- (kind) "Thank you, Ilvo. I liked our walk." → **ending: warm**
- (funny) "Slow and steady, like a tortoise on stilts!" → **ending: laugh**
- (curious) "Ilvo, can you tell me a secret?" → **ending: secret**
- "Goodbye" → ending: bye

### f4 (turn 4)

Ilvo: "Ha! You make my whole dish wobble, small one. Careful, or I will spill."

- (funny) "I'll stop before you spill. Maybe." → **ending: laugh**
- (kind) "Sorry! I didn't mean to make you spill." → **ending: warm**
- (curious) "Did the builders laugh like you do?" → **ending: secret**
- "Goodbye" → ending: bye

### c4 (turn 4)

Ilvo: "Long ago, the small builders walked here. They talked in low hums, as much as in words."

- (curious) "What did their humming do?" → **ending: secret**
- (kind) "They sound like good neighbours." → **ending: warm**
- (funny) "Did they hum the frost combs to sleep?" → **ending: laugh**
- "Goodbye" → ending: bye

## The endings

- **warm**: "Walk slowly, small one," Ilvo says. "The dusk is long, and you are good company."
- **laugh**: "Ha! Off you go, small one. My ripples will giggle all the way across the valley."
- **secret**: Ilvo's ripples go very quiet. "Here is a secret. The builders hummed to their lanterns, low and steady, and the lanterns grew bright."
- **bye**: "Walk slowly, small one," Ilvo says.
