# Turn cards: cards that win when you choose the moment

6 December. By the battles-end builder, for the main thread and Marc.
Everything here is a **[Proposal]**. No card went into `cards.json`. Marc picks.

## 1. What Marc asked

[Source: Marc, 6 December] "We should have a few wormhole zips or even cards that do something similar. Like... cloaking. Or things like that... So a card like that, played in the right moment, could turn the game, which is part of the strategy I want for these kids."

The goal [Proposal, the main thread's]:
- A card whose value comes from **when** it is played.
- The child who answers sees the enemy's order first. A card can wait in the hand.
- The child weighs a number to choose the moment. So the maths is inside the choice, never a separate job.

## 2. How it was measured

- **The battle:** a scratch copy of today's engine (124.14: the practice ship at 30 AP, the Main Shield at 100, rule (c)), with the new cards added only in that copy.
- **The battle set-up:** practice v practice, 1,000 battles a row. Both sides fly the practice ship and the practice deck, and the computer plays both sides. Side 0 holds the new card. It takes the place of Ten-Tile Wall (block 10) for a defence card, or of one common attack card (A04) for an attack card.
- **Three ways to play the new card:**
  - **The computer's own pick:** the computer does not know the card, so it almost never plays it. This is the same as a dead card in the hand.
  - **Played at once:** the card is played the first time it can be.
  - **Played at its moment:** the card waits until a clear rule says now (for example: "I answer, and the enemy's order is an attack card"). The rule stands for a child who reads the enemy's order and does the sum.
- **The base:** the same battles with no new card. Side 0 wins **40.7**, loses 44.6, ties 14.7. Side 0 is not 50% because of who leads first.
- **Noise:** with 1,000 battles a row, a difference under about 4 points could be chance.
- Every row ran 14 to 15 rounds on average. No battle hit the round limit (stalls 0.0%).
- The script is `proposals/GMQ_Turn_Cards_v1_measure.js` (section 7). Each new card was first checked on one round against the words on the card (for example: Trap Net against Twin Tens: the enemy's 50 misses, and 50 goes back at them).

## 3. First finding: Wormhole Zip is not a turn card today

| Wormhole Zip (common), in place of Ten-Tile Wall | Side 0 wins / loses / ties |
|---|---|
| no Zip (the base) | 40.7 / 44.6 / 14.7 |
| played at once | **60.5** / 26.4 / 13.1 |
| the computer's own pick | 58.8 / 28.0 / 13.2 |
| played only on a hit of 40 or more | 47.4 / 36.9 / 15.7 |

- One Zip is worth about **+20** wins in 100 (the main thread's estimate was +15).
- Waiting for a big hit makes it **worse**. Under rule (c), any whole attack is worth dodging, and a card that waits in the hand is a card not played.
- So Zip is strong, but its moment is "any time". It does not teach timing.

**What makes a real turn card:** played at the wrong time it must cost something, and played at the right time it must gain a lot. Cards with only an upside (Zip, Bounce Ring below) are simply played at once.

## 4. The ideas

Each card below has a name, kind, words, the sum the child does, the right moment, and the measures (W/L/T for side 0, then how many times it was played in a battle).

### Idea A. Trap Net (epic, defence) — the strongest turn card

- **Words (version 1):** "If the enemy plays an attack card, it misses you, and its whole hit turns round and hits them. You still fire too. If not, you do not fire this round."
- **Words (version 2, gentler):** "If the enemy plays an attack card, it misses you, and you fire its hit back at them instead of your own attack. If not, you do not fire this round."
- **The child's thinking:** "Is the enemy's order an attack card? Their hit is their ship's AP plus the card: 30 + 20 = 50. That 50 comes back at them." In version 2: "Is 50 more than my own 30?"
- **The right moment:** you answer, and the enemy's order is an attack card. As the leader you cannot see their order, so it is a guess.
- **Picture:** a net of light strung between two small drones, with an enemy bolt caught in it and turning back.

| Trap Net | v1 (hit back, and you still fire) | v2 (hit back instead of your fire) |
|---|---|---|
| the computer's own pick (a dead card) | 39.2 / 43.4 / 17.4 | 38.9 / 43.7 / 17.4 |
| played at once | 39.5 / 53.7 / 6.8 | 37.8 / 55.1 / 7.1 |
| **played at its moment** | **66.5** / 24.0 / 9.5 (0.65 a battle) | **64.1** / 25.7 / 10.2 (0.65 a battle) |

- Timing is worth **+27** (v1) or **+26** (v2) wins in 100: the biggest gap of any idea.
- Played at once, it is no better than a dead card, and it loses more.
- It is stronger than Wormhole Zip when timed well (66 against 60). Version 2 is a little gentler and easier to say. **[Proposal: version 2.]**
- Kind and number rule: an epic "does something no other card does". Nothing else turns a hit round. Vanishing Act (the epic dodge) is better on a wrong guess, and Trap Net is better on a right one.

### Idea B. Shadow Cloak (common, dodge) — the cloaking card

- **Words:** "If the enemy's hit is 40 or more, it misses you, and you add 10 to your attack. If it is less, you do not fire this round."
- **The child's thinking:** "Their ship has 30 AP, and their card adds 20: 30 + 20 = 50. Is 50 at least 40? Yes: play it." Or: "30 + 4 = 34. Less than 40: keep it."
- **The right moment:** you answer, and the enemy's hit (their AP + their card) is 40 or more. A rare or epic card's extra still hits, as with Wormhole Zip.
- **Picture:** a ship fading into a dark cloud, with only its outline left.

| Shadow Cloak | W / L / T (played a battle) |
|---|---|
| the computer's own pick (a dead card) | 38.3 / 44.4 / 17.3 |
| played at once | 25.8 / 64.1 / 10.1 |
| **played at its moment** | **50.5** / 34.9 / 14.6 (0.42) |

- Timing is worth **+25** wins in 100. Played at once, it is a bad card (−15 against the base).
- An earlier version without the +10 was a rare card. It did the same: once 23.8, moment 48.9. But Triple Illusion beats it in every case, so it broke the number rule ("no two cards do the same thing"; rare beats common). The +10 gives the common card a reason of its own: Wormhole Zip is better when the hit is small, and Shadow Cloak is better when it is big.
- The sum is a real comparison with 40, made on a two-step addition.
- **Two catches.** (1) Against a rare or epic attack card, the card's extra still hits you (the kind rule, as with Wormhole Zip): against Twin Tens (+20), the ship's 30 misses but 20 still hits. That is one more thing for a child to work out. (2) The number rule says a common card has "one small number"; this card has two (40 and 10). [Conflict] Marc's call: make it rare, or drop the +10 and accept that Triple Illusion beats it.

### Idea C. Bounce Ring (epic, defence) — good, but not a turn card

- **Words:** "Half of the enemy's hit bounces back and hits them. You still take the other half."
- **The child's thinking:** "Their hit is 50. Half of 50 is 25: 25 goes back, and 25 still comes at me." (Half of an odd number: the smaller half, rounded down.)

| Bounce Ring | W / L / T |
|---|---|
| a dead card | 39.6 / 43.2 / 17.2 |
| played at once | **54.5** / 30.9 / 14.6 |
| played on a hit of 40 or more | 50.6 / 34.5 / 14.9 |

- It is a good card (+14), but best played at once, like Zip. Halving is good maths, but this card does not teach timing.

### Ideas tried that do not work (kept so nobody tries them again)

| Card | Words | Dead card | At once | At its moment | Why it fails |
|---|---|---|---|---|---|
| Cloak Field (rare) | "If the hit is 40 or more, it misses you. Then you do not fire." | 38.6 | 32.5 | 38.1 | the cost (no fire) eats the gain |
| Echo Cannon (rare) | "If the enemy plays an attack card, add its number to your attack too. If not, add 4." | 42.9 | 34.5 | 41.6 | timing matters (+7), but the gain is too small |
| Crack Shot (rare) | "Add 5. If the enemy's Main Shield is 30 or less, your whole hit goes past it." | 42.8 | 34.6 | 41.5 | a low shield is rare and short |
| Last Stand (rare) | "If you have 2 working parts or fewer, add 30. If not, add 4." | 42.8 | 33.7 | 40.3 | most battles end before the moment |
| Last Stand, 3 parts | the same with 3 parts | 42.8 | 34.3 | 41.4 | the same |
| Mirror Match (rare) | "Your attack becomes the same as the enemy's hit this round." (moment: their hit is 15 or more above mine) | 42.9 | 34.3 | 42.5 | timing matters (+8), but at its moment it is only as good as a dead card |
| Big Catch (rare) | "If the hit is 45 or more, block 35. If not, block 5." | 39.1 | 37.6 | 41.7 | the big hits are epic cards, and an epic goes past a rare block |

## 5. One turn card in the practice deck

So that children with no ship of their own meet the idea. The card takes the place of Ten-Tile Wall (D02) in the practice deck.

| Practice deck with… | Practice v practice (W/L/T, rounds) | Just-finished child v the practice side (child wins) |
|---|---|---|
| today's deck (Ten-Tile Wall) | 40.7 / 44.6 / 14.7, 14.3 rounds | 84.5 |
| Wormhole Zip, the computer's own pick | 43.3 / 41.6 / 15.1, 15.0 rounds | 75.3 |
| Wormhole Zip, played at once | 44.7 / 41.0 / 14.3, 15.1 rounds | — |
| Trap Net v2, both sides at its moment | 47.1 / 43.1 / **9.8**, 14.6 rounds | 72.3 |
| Trap Net v1, both sides at its moment | 46.7 / 43.5 / **9.8**, 14.2 rounds | 70.8 |
| Shadow Cloak (common, +10), both at its moment | 45.4 / 39.8 / 14.8, 14.2 rounds | 74.4 |
| Shadow Cloak (rare, no +10), both at its moment | 44.8 / 41.1 / 14.1, 14.4 rounds | 79.6 |
| Shadow Cloak (rare, no +10), played at once | 47.4 / 42.7 / 9.9, 14.9 rounds | — |

- Practice v practice stays even, and battles stay about 14 to 15 rounds. Trap Net cuts ties from 15 to 10 in 100.
- A just-finished child wins less against a practice side holding Zip or Trap Net (84 down to 70 to 75). That is still about 3 wins in 4.
- **A caution:** in the real game, the practice side alone against the computer is played by `cpuPick`. It knows Wormhole Zip, but it does not know a new card. A new card would need its moment written into the computer's choice (the same rule as here), or the computer side will hold it as a dead card.

## 6. What could prove this wrong (check before trusting it)

- **The "moment" player is perfect.** It reads the enemy's order and does the sum every time. A Grade 3 child may play a turn card at the wrong time, especially early on. The "played at once" row is the floor: Trap Net and Shadow Cloak are **worse than nothing** if played carelessly. That is the strategy Marc asked for, but a few children may feel punished. Watch the first battles.
- **The practice ship only.** Every row is 30 AP against 30 AP. With finished ships (20 to 55 AP), hits of 40 or more come more often, so Shadow Cloak's moment comes more often. Not measured.
- **The computer plays the other side.** It does not play around the turn card (a child might learn not to lead with an attack card against a classmate who holds Trap Net). That kind of second-guessing is good strategy too, and it is not measured.
- **One card in the deck.** Two or three turn cards in one deck were not measured.

## 7. The scripts

- `proposals/GMQ_Turn_Cards_v1_measure.js`: the measure (a scratch copy of the engine with the new cards patched in). Run: `node proposals/GMQ_Turn_Cards_v1_measure.js 1000 base,D11,T07,T10,T11` (rows: a card id; or `pd:<id>:<cpu|once|clever>` and `child:<id>:<...>` for the practice deck). About 2 to 4 minutes a card at 1,000 battles.
- The card ids in the script: T01 Cloak Field, T02 Bounce Ring, T03 Echo Cannon, T04 Crack Shot, T05 Last Stand, T06 Big Catch, T07 Trap Net v1, T08 Shadow Cloak (rare, no +10), T09 Last Stand (3 parts), T10 Trap Net v2, T11 Shadow Cloak (common, +10), T12 Mirror Match. These ids are for the measure only: they are not catalogue ids.

## 8. For Marc to choose

1. Which ideas, if any, become cards: Trap Net (v1 or v2), Shadow Cloak (common, +10), Bounce Ring. The builder's pick for "turn the game" [Proposal]: Trap Net v2 and Shadow Cloak, because only these two gain a lot when timed and lose when played carelessly.
2. Whether one goes into the practice deck, and in place of which card.
3. For Shadow Cloak: is 40 the right number? (With the practice ship, 40 means "an attack card of 10 or more".) And its kind: common with two numbers, or rare (see Idea B, "Two catches").
4. Rarity: Trap Net is proposed as epic. Should a child find it in the Lucky Draw or the planets' cards at the same rate as other epics?
