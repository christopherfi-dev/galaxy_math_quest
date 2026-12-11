# More cards: the draft at any size (v3)

11 December. The battles-end builder, for the main thread.

**Everything here is [Proposal].** No card is in `cards.json` or the game. The battle rules do not change.

Marc, 11 December: "I think we need more cards. More than just 100 or so." [Source] He has not chosen the size yet: 200, 250 or 300 (the plan of 29 November, `GMQ_Card_Set_Plan_v2_2026-11-29.md`). This draft is the work needed at any size. It fills size A (200): 100 common, 70 rare, 30 epic.

The files:
- `GMQ_Card_Set_Draft_v3_2026-12-11.csv`: every draft card (id, name, kind, badge, words, ops, what the child works out, picture words, status, where it comes from).
- `GMQ_Card_Set_Draft_v3_cards.json`: the same cards, in the card list's own form.
- `GMQ_Card_Set_Draft_v3_build.py`: makes both. The words on each card come from its numbers, in the same sentences today's cards use.
- `GMQ_Card_Set_Draft_v3_measure.js`: the balance battles, on the real battle engine.

## 1. What I found first

1. **Today's number rule leaves room for only 7 more common cards** that do something no other card does. Today there are 45 commons. A common has one small number in a set range (attack 4 to 14, block 6 to 15, and so on). Each range is almost full.
   - So 100 commons cannot all be different. **55 new commons means 48 "twins":** the same effect as a card we have, with a new name and picture.
   - Marc has said: "the kids like different names of cards" [Source, plan section 5]. But today's set check says "no two battle cards do the same thing". **[Conflict]** Marc must choose (section 5).
2. **Most epics from the plan reuse an op that commons use.** For example, Quantum Overload is "add 80", and "add" is a common's op. Today's set check says an epic must use an op no other card uses. So these epics need no new battle code, but they do need Marc to OK a change to the set's own rule. Only 1 new epic passes today's rules.
3. **Size A needs 20 new epics.** This draft has 8. **The other 12 need new steps** (new battle code), which wait on Marc.
   - Phoenix Crew (every lost part back with 10 HP) is one of them. The set check showed it would bring back a red Navigation part (5 HP when full) at 10, above its full HP. Today's battle cannot say "10, or full if less", so that is a new step.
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

## 3. The draft: 93 cards

| | Today | New in the draft | Size A | Short |
|---|---|---|---|---|
| Common | 45 | 55 (7 new effects, 48 twins) | 100 | 0 |
| Rare | 40 | 30 (all new effects: 16 with one job, 14 with two) | 70 | 0 |
| Epic | 10 | 8 (1 within today's rules, 7 that need a set rule) | 30 | **12 (new steps; Marc)** |

**Every card:**
- An original name. No name is used twice, none is over 22 letters, and none uses a borrowed word (the set check's list). Many names carry the maths: Fortnight Fort (block 14), Quarter-Hour Wall (block 15), Three-Week Blast (+21), Thirteen Doubled (+26), Four-Week Flare (+28), Lucky Sevens (+7 and repair 7).
- Its words are made from its numbers, in today's sentences. So the set check's "words agree with the numbers" passes for every card.
- No card's words are longer than today's longest card (4 lines of 25 letters).

**The commons:**
- 7 new effects: block 7 (Bubble Wall), Main Shield +9, +11, +13, +14, repair 11 (Sticky Stars), and Spy 1 on each of four parts (Mosquito Cloud).
- 48 twins, spread over the kinds as today's commons are: 14 attack, 12 block, 6 Main Shield, 12 repair, 4 Spy.
- The twins use **middle numbers** (attack 6 to 14, repair 7 to 12). The first measure showed a twin plays exactly like the card it copies. Twins of today's smallest cards (+4, +5, repair 5 and 6, move 5) were among the weakest, and a twin of Wormhole Zip was among the strongest, so I moved those six to middle numbers.

**The rares:**
- 16 with one job: attack +17, +19, +21, +22, +23, +26, +28; block 19, 22, 24, 27; Main Shield +22, +24, +28; Spy 2 on four parts; Spy 8 on one part.
- 14 with two jobs, each half no bigger than a common: attack with block, repair, or repair on every part; block or Main Shield with repair. A card that adds to the Main Shield is a shield card (Marc, 22 November), so Shoot and Shine and Dome and Dart are defence cards. Each names the two parts it needs, as today's two-job cards do (for example "Needs Weapons and Power Module").

**The epics:**
- **Within today's rules:** Meteor Shower (Spy 5 on four parts: 20 in all, as the rule asks).
- **No new step, but they need a set rule** (an epic may use a common's op at a size no common or rare reaches):
  - Quantum Overload (+80)
  - Black Hole Blast (+50; Marc's 2023 Black Hole Bomb without its card throw)
  - Galaxy Grater (Spy 8 on three parts; Marc's 2023 card had 10)
  - Auto-Repair System (15 on every part)
  - Cosmic Barrier (Main Shield +40)
  - Subtraction Sovereign (block 50)
  - Starburst Swarm (Spy 6 on every part)
- **The other 12 epics for size A need new steps.** The plan's list (Triple Drive, Comet Volley, Shield Swap, Exponential Energy, Turnabout, Ten-or-Less, Mirror Moon, Countdown Cannon, Multiverse Swap, Card Grab and the ideas waiting since 26 November) waits on Marc.

## 4. Checked

**The set check:** the real `checks/battle_cards_set_check.py`, run on a scratch copy of today's list with the draft added (nothing written to `cards.json`).
- **The first run stopped at its section 4.** The check has no words for a Spy on four parts, because no card has one today. Three draft cards do (Mosquito Cloud, Shadow Sparrows, Meteor Shower). In the scratch copy I added the words "four enemy parts". **If Marc takes these cards, the real check needs that line too.**
- Running to its end, it found three faults in my draft, now fixed:
  - two attack cards added to the Main Shield (now defence cards)
  - the two-job cards did not name the parts they need (now they do)
  - Phoenix Crew could bring a part back above its full HP (now out of the draft; see section 1)
- **Now 92 rules pass**, including:
  - the words and badges against the numbers
  - the number rules played on 20,000 random ships
  - the lost-part cards never return a part above its full HP
  - the starter pack on 10,000 seeds, with the draft in the bag: 15 cards, 1 Spy, 1 Guard, 1 epic, 1 rare
  - names, ids, pictures, and "a card that adds to the Main Shield is a shield card"
- It fails only where expected:
  - the counts it pins (95 cards, and so on), and the cards page not carrying the scratch list
  - "no two battle cards do the same thing" (the 48 twins)
  - the number rule and "an epic does something no other card does" (the 7 epics that need a set rule)
- **Spy cards against Weapons:** the biggest hit any draft Spy makes on one part is 8 (Silent Comet, Galaxy Grater). The red Weapons part a child flies has 9 HP (the station's table since 124.16), so no Spy card destroys it in one go. (The check's own table uses the old part cards, where it has 5 HP; no child flies those.)

**The balance battles:** 10,000 battles for each way of play, as in section 2.

| | Rounds, gentle | Rounds, clever | Stalled at 60 | Nobody won (gentle, clever) |
|---|---|---|---|---|
| Today's set (95) | 13.1 | 13.8 | 0 and 1 in 10,000 | 7.4%, 6.2% |
| With the draft, without the 7 set-rule epics (181) | 12.8 | 13.4 | 0 and 1 in 10,000 | 8.1%, 6.5% |
| With the whole draft (188) | 12.7 | 13.1 | 1 in 10,000 and 0 | 8.9%, 7.4% |

- Battles stay the same length, and almost none stalls (the same as today).
- **78 of the 93 draft cards** win within 5 points of their kind, in both ways of play. I ran the whole set twice: once with 94 cards (the first draft), once with the final 93. The draws change between runs, and a card seen in only 150 to 250 battles (the Spies and epics) moves by about 4 points. So below I give only what **both runs** show.
- **Strong; watch:**
  - **Starburst Swarm** (Spy 6 on every part): 4 to 14 points over its kind in both runs. 6 destroys a red Navigation part (5 HP) on every ship at once. [pick: drop it, or make it 5]
  - **Mosquito Cloud** (Spy 1 on four parts): 5 to 7 points over in both runs. Many small hits finish weak parts.
  - **Shadow Sparrows** (Spy 2 on four parts): 4 to 11 points over. Few battles, so uncertain.
- **Weak; watch:**
  - **Cosmic Barrier** (+40) and **Subtraction Sovereign** (block 50): 51 to 59, against the defence epics' 66 to 68, in both runs. They are good cards, but today's defence epics (Shield Reborn, Star Harbour, Trap Net) are much stronger. Fine as "big number" epics.
- **Galaxy Grater:** at 9 on three parts, 64 against its kind's 50 to 57. At 8, 53 to 56, in line. [pick: 8]
- Twins of small cards show a gap in clever play only (for example Sparkle Dart, +6: 36 against 43). The card they copy does the same today: clever play keeps small cards to the end.

## 5. Decisions for Marc

1. **Twins:** may two cards do the same thing with different names? [pick: yes, for commons only] Without twins, size A has 52 commons, not 100. The other ways are wider ranges for commons (the smallest numbers measured weakest) or fewer commons and more rares.
2. **Big-number epics** (7 cards): may an epic use a common's op at a size no common or rare reaches? [pick: yes] They need no new battle code.
3. **Galaxy Grater** (the card he remembers): 8 on three parts? His 2023 card had 10; 9 and 10 destroy a red Weapons part in one go. [pick: 8]
4. **The 12 epics with new steps:** which may be built? (The plan of 29 November, section 9, question 3.)
5. **The size** (the main thread is asking him): at 250 or 300, twins grow from 48 to 73 or 98. Each needs a name and a picture.

## What could prove this wrong

- "Won when played" mixes the card's strength with when the computer plays it. Clever play keeps small cards to the end, so they look weaker than they are. Gentle play shows them near their kind.
- The children here are made up. They each own about 30 cards, fly a Lucky Draw ship and have no upgrades. Real decks are often bigger.
- The Spy and epic results rest on 130 to 1,400 battles each. A gap under 5 points may be chance.
- Children may notice twins ("it is just another +7"). The plan of 29 November said so too. Only class play will show it.

**Not done:**
- whether the side that plays first has an edge
- friends' overlap, measured again with the draft
- the cards drawn on the battle page (faces checked by letter count only)
- pictures for the 93 cards (the visual design thread, later)
