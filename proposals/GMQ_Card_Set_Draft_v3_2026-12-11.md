# More cards: the draft for 250 (v3)

11 December. The battles-end builder, for the main thread.

**Everything here is [Proposal].** No card is in `cards.json` or the game. The battle rules do not change.

- Marc, 11 December: "I think we need more cards. More than just 100 or so." [Source]
- Marc, 11 December, on the size: "Your pick is fine." [Source] So the set is **250 battle cards: 125 common, 88 rare, 37 epic** (the plan of 29 November, `GMQ_Card_Set_Plan_v2_2026-11-29.md`, size B).
- Today there are 95 battle cards (45, 40, 10), so **155 are new: 80 common, 48 rare, 27 epic.** (The plan said 157; it counted from 93, before Trap Net and Shadow Cloak.)

The files:
- `GMQ_Card_Set_Draft_v3_2026-12-11.csv`: every draft card (id, name, kind, badge, words, ops, what the child works out, the two parts a two-job card needs, picture words, status, where it comes from). The new-step epics are at the end.
- `GMQ_Card_Set_Draft_v3_cards.json`: the 138 cards with no new step, in the card list's own form.
- `GMQ_Card_Set_Draft_v3_new_steps.json`: the 17 epics that need a new step, kept apart so they can go in or out.
- `GMQ_Card_Set_Draft_v3_build.py`: makes all three. The words on each card come from its numbers, in the same sentences today's cards use.
- `GMQ_Card_Set_Draft_v3_measure.js`: the balance battles, on the real battle engine.
- `GMQ_Card_Set_Draft_v3_overlap.js`: friends' overlap, with the game's own card code.

## 1. What I found first

1. **Today's number rule leaves room for only 7 more common cards** that do something no other card does. Today there are 45 commons. A common has one small number in a set range (attack 4 to 14, block 6 to 15, and so on). Each range is almost full.
   - So 125 commons cannot all be different. **80 new commons means 73 "twins":** the same effect as another card, with a new name and picture.
   - Marc has said: "the kids like different names of cards" [Source, plan section 5]. But today's set check says "no two battle cards do the same thing". **[Conflict]** Marc must choose (section 6).
2. **Most no-new-step epics reuse an op that commons use.** For example, Quantum Overload is "add 80", and "add" is a common's op. Today's set check says an epic must use an op no other card uses. These epics need no new battle code, but they need Marc to OK a change to the set's own rule. Only 1 new epic passes today's rules.
3. **27 new epics: 10 with no new step, 17 with a new step** (section 4). The 17 wait on Marc's word.
   - Phoenix Crew (every lost part back with 10 HP) is a new step. The set check showed that, as today's battle does it, it would bring back a red Navigation part (5 HP when full) at 10, above its full HP. "10, or full if less" needs new code.
4. **The sample's ids clash.** The sample of 29 November used D28 and D29. Today those are Trap Net and Shadow Cloak. The draft numbers every card again, after today's last id.

## 2. The sample of 29 November, against today's battle

Since 29 November, the battle changed. On 5 December, a Standard ship's attack went from 55 to 30, and the Main Shield became 100. Rule (c) came in: a shield a card puts back stops only its own number. Children now fly Lucky Draw ships. A red Weapons part (the Pulsar Phaser) has 9 HP, and turn cards arrived.

How I measured: 10,000 computer battles for each way the computer plays (gentle and clever). Each made-up child owns a starter pack plus 15 cards drawn by the game's odds (70 common, 25 rare, 5 epic in a hundred), about 30 cards. Their deck is built by the battle's own rules. Each flies a Lucky Draw ship. No upgrades. The 21 sample cards the battle can play were added to today's set.

"Won" means: of the battles where a side played this card, how many it won. Each card is compared with its kind (today's cards of the same type and rarity).

| Sample card | Today's number rule | Won, gentle (its kind) | Won, clever (its kind) | Today |
|---|---|---|---|---|
| Meteor Pebble, +3 | below the range (4 to 14) | 40.6 (41.2) | 36.0 (42.6) | **too weak.** Dropped. |
| Rocket Hiccup, +7 | the same as Odd Rocket | 40.9 (41.2) | 40.7 (42.6) | fine; now a twin |
| Starling Swoop, +9 | the same as Nine-Star Burst | 41.3 (41.2) | 42.7 (42.6) | fine; now a twin |
| Moon Marble, +11 | the same as Eleven Sparks | 41.9 (41.2) | 42.5 (42.6) | fine; now a twin |
| Pillow Planet, block 5 | below the range (6 to 15) | 43.4 (46.0) | 43.3 (44.8) | a little weak. Now block 6 (a twin) |
| Bubble Wall, block 7 | fits; a new number | 45.1 (46.0) | 43.6 (44.8) | **fine. Kept.** |
| Puff Cloud, shield +5 | below the range (8 to 15) | 43.0 (46.0) | 41.9 (44.8) | a little weak. Now +9 |
| Sticky Stars, repair 4 | below the range (5 to 12) | 47.2 (47.2) | 28.9 (51.5) | **too weak** (clever play keeps it to last). Now repair 11 |
| Fix-It Fireflies, 1 on every part | below the range (2 or 3) | 46.7 (47.2) | 31.6 (51.5) | **too weak.** Now 2 on every part (a twin) |
| Space Mosquito, Spy 2 | below the range (3 or 4 in all) | 40.6 (46.2) | 43.5 (45.6) | **too weak.** Now 1 on each of four parts ("Mosquito Cloud") |
| Supernova Sneeze, +19 | fits | 44.0 (43.2) | 45.0 (46.8) | fine. Kept |
| Comet Cannonball, +22 | fits | 45.1 (43.2) | 44.9 (46.8) | fine. Kept |
| Zap and Patch, +15 and repair 3 | fits | 38.3 (43.2) | 42.6 (46.8) | **too weak.** Now +15 and repair 5 |
| Iceberg Wall, block 24 | fits | 51.4 (50.4) | 49.1 (49.2) | fine. Kept |
| Aurora Curtain, shield +18 | below the rare range (20 to 30) | 50.6 (50.4) | 49.0 (49.2) | fine in battle. Now +22, to fit the rule |
| Gear Garden, share 16 | outside its step (20 or 25) | 51.5 (51.5) | 55.6 (51.5) | a little strong in clever play. Dropped (both steps are taken) |
| Comet Doctor, repair 18 | outside its step (15 or 20) | 48.9 (51.5) | 48.7 (51.5) | a little weak. Dropped (both steps are taken) |
| Shadow Sparrows, Spy 5 on two parts | 10 in all, over the rare range (6 to 9) | 49.4 (46.7) | 51.1 (47.1) | a little strong. Now 2 on each of four parts (8 in all) |
| **Galaxy Grater, Spy 9 on three parts** | 27; the epic Spy rule is 20 | **70.4** (55.1) | **67.5** (58.3) | **too strong today.** 9 destroys a red Weapons part (9 HP) in one go, and then that ship cannot attack. Now 8 on three parts |
| Quantum Overload, +80 | needs a set rule | 48.4 (46.8) | 52.0 (49.5) | **fine today.** On 29 November it was a little strong; with today's smaller attacks, it is in line |
| Auto-Repair System, 15 on every part | needs a set rule | 60.0 (58.2) | 51.4 (55.6) | fine |

- **Too weak today:** the small cards. A +3 was a small part of an attack of 55. Against today's attacks it still does almost nothing, and clever play keeps such cards to the end.
- **Too strong today:** Galaxy Grater at 9. That is because of a new fact, not the old card: the red Weapons part has exactly 9 HP since 124.16.
- **Not checked in battle:** the 4 sample epics that need a new step (Triple Drive, Comet Volley, Shield Swap, Exponential Energy). The battle cannot play them.
- Battle length with the sample: 12.7 rounds (gentle) and 13.3 (clever); today's set alone: 13.1 and 13.8. No battle stalled.

## 3. The draft: 138 cards with no new step

| | Today | New, no new step | New-step epics | Size B | Short |
|---|---|---|---|---|---|
| Common | 45 | 80 (7 new effects, 73 twins) | | 125 | 0 |
| Rare | 40 | 48 (all new effects: 24 with one job, 24 with two) | | 88 | 0 |
| Epic | 10 | 10 (1 within today's rules, 9 that need a set rule) | 17 | 37 | 0, if Marc takes all 17 |

**Every card:**
- An original name. No name is used twice, none is over 22 letters, and none uses a borrowed word (the set check's list). Many names carry the maths: Fortnight Fort (block 14), Quarter-Hour Wall (block 15), Egg-Box Wall (block 12), Three-Week Blast (+21), Dice Dome (shield +21: the dots on a dice), Alphabet Wall (block 26), February Fort (block 28), Leap-Day Blast (+29), Double and Half (+14 and block 7).
- Its words are made from its numbers, in today's sentences, so words and numbers cannot disagree.
- No card's words are longer than today's longest card (4 lines of 25 letters).

**The commons:**
- **7 new effects:** block 7 (Bubble Wall), Main Shield +9, +11, +13, +14, repair 11 (Sticky Stars), and Spy 1 on each of four parts (Mosquito Cloud).
- **73 twins,** spread over the kinds as today's commons are. They use **middle numbers** (attack 6 to 14, repair 7 to 12). The first measure showed a twin plays exactly like the card it copies. Twins of today's smallest cards (+4, +5, repair 5 and 6, move 5) were among the weakest, and a twin of Wormhole Zip was among the strongest, so none is copied.

**The rares (48), all new effects:**
- **24 with one job:** attack +17 to +29, block 19 to 28, Main Shield +21 to +28, Spy 2 on four parts, Spy 8 on one part.
- **24 with two jobs,** each half no bigger than a common: attack with block, repair, or repair on every part; block or Main Shield with repair. A card that adds to the Main Shield is a shield card (Marc, 22 November), so Shoot and Shine and Dome and Dart are defence cards. Each names the two parts it needs, as today's two-job cards do.

**The epics with no new step (10):**
- **Within today's rules:** Meteor Shower (Spy 5 on four parts: 20 in all, as the rule asks).
- **They need a set rule** (an epic may use a common's op at a size no common or rare reaches):
  - Quantum Overload (+80)
  - Black Hole Blast (+50; Marc's 2023 Black Hole Bomb without its card throw)
  - Fleet Barrage (10 for each working part: up to 50)
  - Galaxy Grater (Spy 8 on three parts; Marc's 2023 card had 10)
  - Starburst Swarm (Spy 6 on every part)
  - Auto-Repair System (15 on every part)
  - Star Surgeon (repair 50 on one part)
  - Cosmic Barrier (Main Shield +40)
  - Subtraction Sovereign (block 50)

## 4. The 17 epics with a new step (they go in or out on Marc's word)

Each needs new battle code. The plan's list, less Neutron Nuke (the plan's pick: too strong), plus the waiting ideas that are epics, plus four new ones that keep Marc's rules (no extra turns, one card a round, nothing that lasts three turns).

| Card | Words | The new step |
|---|---|---|
| Triple Drive (idea X08) | Triple your ship's AP for this attack. | multiply the AP by 3 |
| Comet Volley | You attack. Then 2 more hits of 5 go past the enemy shield. | extra hits that go past the Main Shield |
| Turnabout | Add the enemy ship's AP to your attack. | read the other ship's AP |
| Shield Swap | Your Main Shield and the enemy Main Shield change places. | swap the two shields |
| Ten-or-Less | Spy! Every enemy part with 10 HP or less goes to 0. | a Spy that compares |
| Mirror Moon (idea X06) | Half of the attack on you turns round and hits the attacker. | an attack that turns round |
| Countdown Cannon | Add 10 for each round played so far. | read the round number |
| Exponential Energy | Double the HP of each working part. Never past full. | double, never past full |
| Multiverse Swap | Swap one of your parts with the same part of the enemy ship. | trade a part |
| Card Grab (idea X05) | Add 10 to your attack. The enemy loses one card from their hand. | take a card (Marc: once, or a smaller hand for good?) |
| Phoenix Crew | Bring back every lost part. Each one returns with 10 HP, or its full HP if that is less. | never past full |
| Signal Jammer (idea X03) | The enemy's card does nothing this round. | one card stops another |
| Power Cut (idea X04) | Spy! Choose one enemy part. For one round it counts as lost. | a part switched off for a round |
| **Space Dice** (new) | Roll a dice. Add 10 times the number to your attack. | a dice roll (the same on both iPads): the 10 times table |
| **Rounding Ray** (new) | Spy! Round every enemy part down to its ten (17 becomes 10, 9 becomes 0). | rounding down to tens |
| **Half-Life Beam** (new) | Spy! Every enemy part loses half its HP (the smaller half). | halving |
| **Gravity Well** (new) | The enemy's attack this round becomes 10. | set the other ship's attack |

- The ideas that are rares (Fraction Field, Patternox Pulse, Guard Captain, Echo Shot) are not in this list. Size B does not need them.
- These cards are not in the set check or the balance battles: the battle cannot play them yet.

## 5. Checked

**The set check:** the real `checks/battle_cards_set_check.py`, run on a scratch copy of today's list with the 138 cards added (nothing written to `cards.json`).
- **The first run stopped at its section 4.** The check has no words for a Spy on four parts, because no card has one today. Three draft cards do (Mosquito Cloud, Shadow Sparrows, Meteor Shower). In the scratch copy I added the words "four enemy parts". **If Marc takes these cards, the real check needs that line too.**
- Running to its end, it found three faults in my first draft, now fixed:
  - two attack cards added to the Main Shield (now defence cards)
  - the two-job cards did not name the parts they need (now they do)
  - Phoenix Crew could bring a part back above its full HP (now a new-step epic)
- **Now 92 rules pass**, including:
  - the words and badges against the numbers
  - the number rules played on 20,000 random ships
  - the lost-part cards never return a part above its full HP
  - the starter pack on 10,000 seeds, with the draft in the bag: 15 cards, 1 Spy, 1 Guard, 1 epic, 1 rare
  - names, ids, pictures, and "a card that adds to the Main Shield is a shield card"
- It fails only where expected:
  - the counts it pins (95 cards, and so on), and the cards page not carrying the scratch list
  - "no two battle cards do the same thing" (the 73 twins)
  - the number rule and "an epic does something no other card does": exactly the 9 epics that need a set rule
- **Spy cards against Weapons:** the biggest hit any draft Spy makes on one part is 8 (Silent Comet, Galaxy Grater). The red Weapons part a child flies has 9 HP (the station's table since 124.16), so no Spy card destroys it in one go. (The check's own table uses the old part cards, where it has 5 HP; no child flies those.)

**Friends' overlap, on the real list:** the game's own card code (`GMQCards`: its starter pack and its reward draw, with its odds and its "a card you do not have yet first" rule). 2,000 pairs of made-up friends. Each gets the starter pack, then 70 rewards (about one play-through of today's game).

| | Starter cards two friends share (of 15) | Friends who share 5 or more | End of the game: of a friend's cards, how many you also have | Doubles a child gets | Different cards a child holds |
|---|---|---|---|---|---|
| Today (95) | 4.6 | 1 pair in 2 | 82% | 18 | 67 |
| 233 (the 138 with no new step) | 2.3 | 1 pair in 34 | 41% | 3 | 82 |
| **250 (all of them)** | **2.3** | **1 pair in 37** | **40%** | **3** | **82** |
| The plan's model for 250 | 2.2 | 1 pair in 50 | 36% | 3 | 82 |

- It matches the plan's model closely. At 250, a friend's deck is mostly new to you, and starter packs rarely look alike.
- Twins count as different cards here, because each has its own id and name. In battle, a twin plays like the card it copies.

**The balance battles:** 10,000 battles for each way of play, as in section 2.

| | Rounds, gentle | Rounds, clever | Stalled at 60 | Nobody won (gentle, clever) |
|---|---|---|---|---|
| Today's set (95) | 13.1 | 13.8 | 0 and 1 in 10,000 | 7.4%, 6.2% |
| With the 129 cards that keep today's rules (224) | 12.8 | 13.4 | 0 | 8.1%, 6.2% |
| With all 138 (233) | 12.6 | 13.1 | 0 and 1 in 10,000 | 8.8%, 7.5% |

- Battles stay the same length, and almost none stalls (the same as today).
- **119 of the 138 cards** win within 5 points of their kind, in both ways of play.
- I ran the whole set three times as it grew (94, 93 and 138 draft cards). The draws change between runs, and a card seen in only 150 to 250 battles (the Spies and epics) moves by about 4 points. So I give only what **every run** shows:
  - **Weaker than their kind:** Cosmic Barrier (+40) and Subtraction Sovereign (block 50): 51 to 59 against the defence epics' 66 to 69. They are good cards (they win more than half), but today's defence epics (Shield Reborn, Star Harbour, Trap Net) are much stronger. Fine as "big number" epics.
  - **Star Surgeon** (repair 50 on one part, measured once): 45 to 50 against 59 to 62. A part never goes past its full HP, so most of the 50 is lost. [pick: drop it, or make it "repair 25 on two parts" (a new step)]
  - **A little strong:** Mosquito Cloud (Spy 1 on four parts), 1 to 8 points over. Many small hits finish weak parts.
  - **Starburst Swarm** (Spy 6 on every part): 3 to 14 points over in the first two runs, within 5 in the third. [pick: watch it; or make it 5]
  - **Galaxy Grater:** at 9 on three parts, 64 against its kind's 50 to 57 (first run). At 8, it moves from 8 under to 7 over its kind across the three runs (only 110 to 170 battles each), so it sits near its kind. [pick: 8]
- Twins of small cards show a gap in clever play only (for example Star Pinball, +7: 35 against 42). The card they copy does the same today: clever play keeps small cards to the end.

## 6. Decisions for Marc

1. **Twins:** may two cards do the same thing with different names? [pick: yes, for commons only] Without twins, size B has 52 commons, not 125. The other ways are wider ranges for commons (the smallest numbers measured weakest), or fewer commons and more rares.
2. **Big-number epics** (9 cards): may an epic use a common's op at a size no common or rare reaches? [pick: yes] They need no new battle code.
3. **Galaxy Grater** (the card he remembers): 8 on three parts? His 2023 card had 10; 9 and 10 destroy a red Weapons part in one go. [pick: 8]
4. **The 17 new-step epics:** which may be built? (The main thread is asking him.) Card Grab also needs his ruling on "lose a card".
5. **The starter pack's epic and rare only from cards with no new step?** (The plan's pick, yes.) Today a new-step epic would be drawn into a first deck like any other.

## What could prove this wrong

- "Won when played" mixes the card's strength with when the computer plays it. Clever play keeps small cards to the end, so they look weaker than they are. Gentle play shows them near their kind.
- The children here are made up. In the battles each owns about 30 cards, flies a Lucky Draw ship and has no upgrades. Real decks are often bigger.
- The Spy and epic results rest on 130 to 1,400 battles each. A gap under 5 points may be chance.
- Children may notice twins ("it is just another +7"). The plan of 29 November said so too. Only class play will show it.

**Not done:**
- whether the side that plays first has an edge
- the cards drawn on the battle page (faces checked by letter count only)
- pictures for the 155 cards (the visual design thread, later)
- the 17 new-step epics in battle (they cannot be played yet)
