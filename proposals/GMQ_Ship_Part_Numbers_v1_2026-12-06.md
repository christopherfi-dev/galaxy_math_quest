# The ship parts' numbers (version 124.14) — for Marc, 6 December 2026

## What changed

- You agreed on 6 December: one set of numbers everywhere. [Source: Marc, "I agree with your suggested proposals"]
- So the station now shows the numbers the battle flies. Before, the station showed the 2023 numbers and the battle flew others.
- The station shows them in five places: "My ship", the Lucky Draw's sure part, the Lucky Draw table, the reveal card, and "Your … is fitted".
- How they were worked out (once, by the builder; the main thread recomputed all 20):
  - HP = the Standard part card's HP + (this part's 2023 HP − the green part's 2023 HP), at least 5.
  - AP: your table of 5 December, in fives (red, green, light blue, gold).
- Only the colour a child drew is saved. No save changes. A child keeps their parts.
- Children will see new numbers. 18 of the 20 parts change (for example, the Stellar Reactor was 30 HP / 10 AP, now 40 / 5).

## The table as built (HP / AP)

| Part | Red | Green (Standard) | Light blue | Gold |
|---|---|---|---|---|
| Engine Core | Neutron Reactor 25 / 0 | Standard Reactor 20 / 5 | Quantum Reactor 15 / 10 | Stellar Reactor 40 / 5 |
| Navigation | Astrolabe Navigator 5 / 5 | Standard Navigator 15 / 5 | Celestial Cartographer 25 / 0 | Cosmic Navigator 20 / 10 |
| Shield | Quantum Deflector 25 / 5 | Standard Shield 30 / 5 | Neutron Wall 40 / 5 | Nova Shield 50 / 10 |
| Weapons | Pulsar Phaser 5 / 15 | Standard Arsenal 10 / 10 | Proton Launcher 15 / 10 | Supernova Arsenal 15 / 20 |
| Power | Proton Generator 30 / 0 | Standard Battery 25 / 5 | Quantum Dynamo 30 / 10 | Galaxy Battery 40 / 10 |

A whole ship of one colour: red 90 / 25, green 100 / 30, light blue 125 / 35, gold 165 / 55.

## Decision 1 (now): your four-level rule

Your rule of 21 November: "There should be four levels." For every part, red < green < light blue < gold, counting HP + AP. [Source: Marc]

With AP in fives, three parts tie (HP + AP):

| Part | Red | Green | Light blue | Gold | Four levels? |
|---|---|---|---|---|---|
| Engine Core | 25 | 25 | 25 | 45 | No: three tie |
| Navigation | 10 | 20 | 25 | 30 | Yes |
| Shield | 30 | 35 | 45 | 60 | Yes |
| Weapons | 20 | 20 | 25 | 35 | No: red = green |
| Power | 30 | 30 | 40 | 50 | No: red = green |

**Option (a), as built: accept the ties.**
- No more work.
- Costs: your rule breaks for three parts. The reveal card calls those red parts "Below the middle", which is no longer true. For the Engine Core, a light blue draw is no better than a green one.

**Option (d) [Proposal, the main thread's]: move four HP numbers a little.**
- Neutron Reactor 25 → **23** HP (0 AP)
- Quantum Reactor 15 → **18** HP (10 AP)
- Pulsar Phaser 5 → **3** HP (15 AP)
- Proton Generator 30 → **28** HP (0 AP)
- AP stays in fives. Only these four HP numbers change.
- With (d), all five parts have four levels: Engine Core 23, 25, 28, 45; Weapons 18, 20, 25, 35; Power 28, 30, 40, 50.
- Each of these red parts still has more of one thing than green (the Neutron Reactor more HP, the Pulsar Phaser more AP, the Proton Generator more HP). So its 2023 words stay true, and "Below the middle" becomes true again.
- Why not in fives: it can't be done in fives. For example, a red Engine Core with more HP than green (20) but less in all than green (25) must have 21 to 24 HP.
- Costs:
  - Four HP numbers are not in fives (23, 18, 3, 28). A child adds and takes away slightly harder numbers in battle.
  - The Pulsar Phaser at 3 HP is under the battle's 5 HP floor. So the floor would become 1 HP (it is only there so that no part starts at 0). Otherwise the station would show 3 and the battle would fly 5.
  - About an hour of builder work and the checks. No new card list is needed. It goes out with the same server update as 124.14.
  - The battle balance hardly moves (red Engine and Power parts lose 2 HP; light blue Engine gains 3). The builder would measure it.

## Found while checking (no decision needed now)

- **The Astrolabe Navigator lost its trade.** In 2023 it had more AP than green (10 against 5). Your halving makes both 5, so it is now simply weaker than green (5 / 5 against 15 / 5). The Quantum Deflector was already like that in 2023. Its words ("Designed for complex navigational calculations") promise nothing about attack. [Proposal] Leave it; your halving rule holds. If you want its trade back: 5 HP / 10 AP (still the lowest Navigation part).
- **Three of your 2023 descriptions don't fit the numbers.** [Source: the 2023 website, `reference/gmq-site-2023/pages/`]
  - Proton Launcher, "The perfect balance between firepower and durability": now 15 HP / 10 AP. New with these numbers.
  - Neutron Reactor, "The most resilient core": 25 HP, but the Stellar Reactor has 40. Already so in 2023 (15 against 30).
  - Proton Generator, "The top choice for durability": 30 HP, the same as the Quantum Dynamo, less than the Galaxy Battery (40). Already so in 2023.
  - They are your words, so they are not changed. Later, if you like: keep them, or I propose new lines.
- **The new numbers have no story reason yet.** A child who remembers "my Stellar Reactor has 30 HP" will see 40. [Proposal, later] One line on "My ship" the first time after the update, for example: "The station's engineers tuned every part for battle. Your parts' new numbers are below."
- **Upgrade cards** still add +4 HP and +3 AP. 3 is not in fives. (Noted 6 December; low priority.)

## How this was checked

- The main thread recomputed all 20 parts from the 2023 table and your AP table: every number matches the build.
- The four-level rule for (a) and (d): computed part by part.
- In the build, `checks/friendly_ship_table_check.js` compares the game's table with the server's for all 20 parts. `checks/lucky_draw_test.js` lists exactly the three ties and fails on any new one.
- What could prove this wrong: a place in the game that still shows the 2023 numbers. The main thread searched the game for every use of the table (five places) and found none left. The pictures are checked at three screen sizes before the preview.

## Decision 2 (now): the red Weapons and the Spies (added later on 6 December)

You chose (d) [Source: Marc, 6 December: "I agree with your first 2"]. Building it, the battle builder found a fault with the Pulsar Phaser at 3 HP.

**The fault.**
- A Spy card goes past the shield and hits one part. The enemy chooses the part, so the child cannot protect it.
- If a Spy takes the Weapons, the child cannot attack for the rest of the battle. They lose about 90 to 95 battles in 100.
- The Spies: Probe Drone 3, Sneak Circuit 4 (both common, about 1 child in 4 owns each after the station); Databa Hacker 6, Night Owl 7 (rare, from the planets).
- A Station Guard helps only in the round it is played. Only two epic cards bring back a lost part.

**The measures** (the battle builder, 1,000 battles a row; wins / losses / ties for the child with the red Weapons):

| Pulsar Phaser (HP / AP) | Against the practice side (its Spy: 3) | Against a classmate with a Sneak Circuit (4) | Against a classmate with a Night Owl (7) |
|---|---|---|---|
| 3 / 15 (as built) | 24 / 72 / 4 | 5 / 88 / 7 | 5 / 86 / 9 |
| 4 / 15 | 91 / 5 / 4 | 5 / 91 / 5 | 4 / 91 / 5 |
| 5 / 15 (as before; ties with green) | 91 / 5 / 4 | 53 / 42 / 6 | 3 / 95 / 2 |
| 9 / 10 | 83 / 13 / 4 | 47 / 48 / 5 | 39 / 55 / 5 |
| Yardstick: a green Weapons (10 / 10) | 87 (all children) | 49 / 46 / 5 | 43 / 52 / 5 |

How many children own a Spy that takes the Weapons in one hit (20,000 children, the game's odds; after the station / +10 / +20 / +40 planet cards):
- at 3 HP: 50% / 79% / 93% / 100%
- at 4 HP: 25% / 55% / 75% / 96%
- at 5 HP: about 0% / 18% / 34% / 60%
- at 9 HP: none. No single Spy does more than 7.

**The choices:**
- **9 HP / 10 AP [Proposal, the main thread's].** Your four levels hold (19 < 20). No single Spy can ever take a fitted Weapons, of any colour. In every case it is within 2 to 4 points of a green Weapons, a little weaker, as a red part should be. Costs: it loses its extra attack, so it is simply weaker than green (like the Astrolabe Navigator). Your 2023 words for it, "The best defense is a strong offense", no longer fit.
- **5 HP / 15 AP (as in 124.14).** Keeps its extra attack and survives every common Spy. Costs: it ties with green (20 = 20), the one exception to your four levels. A rare Spy still takes it in one hit, and about 1 child in 3 owns one after 20 planet cards.
- **4 HP or 3 HP: not recommended.** A common Spy takes it in one hit.

Note: in these battles the computer always aims its Spy at a Weapons it can take. Children will learn to do the same.

## Decision 3: new part lines (Marc, 6 December: "Make new lines. 2023 is not the gospel.")

[Proposal, the main thread's] New lines for all 20 parts. Each one is true of its numbers, compared with the other three of its kind. Grade 3 words (the 2023 lines used "resilient", "stalwart", "durability"). Five 2023 lines were no longer true (marked *); the other 15 are rewritten for reading level and one voice. "Tough" means more HP; "attack" means AP.

| Part | HP / AP | New line | 2023 line |
|---|---|---|---|
| Neutron Reactor (red) * | 23 / 0 | Tough, but it adds no attack. | The most resilient core, though lacking in offensive capability. |
| Standard Reactor (green) | 20 / 5 | Steady and strong. A good engine for any ship. | The workhorse of the bunch. Reliable, sturdy, and balanced. |
| Quantum Reactor (light blue) | 18 / 10 | Not as tough, but it adds more attack. | Sacrifices durability for a significant boost in power output. |
| Stellar Reactor (gold) | 40 / 5 | A rare find! The toughest engine of all. | The dream draw. A rare jewel among Engine Cores. |
| Astrolabe Navigator (red) | 5 / 5 | An old, small map-reader. It breaks easily. | Designed for complex navigational calculations. |
| Standard Navigator (green) | 15 / 5 | A good, steady guide for any trip. | The stalwart option for the practical captain. |
| Celestial Cartographer (light blue) | 25 / 0 | The toughest navigator, but it adds no attack. | Ideal for explorers venturing into dangerous territories. |
| Cosmic Navigator (gold) | 20 / 10 | Tough, and it adds the most attack. | The best of both worlds. |
| Quantum Deflector (red) * | 25 / 5 | A thin shield. It breaks more easily. | Greater energy absorption, at the cost of slight durability. |
| Standard Shield (green) | 30 / 5 | A good, simple shield you can trust. | A balanced shielding option. Simple and reliable. |
| Neutron Wall (light blue) | 40 / 5 | A thick, heavy wall. Hard to break. | A heavy-duty option, for resilience. |
| Nova Shield (gold) | 50 / 10 | The strongest shield, with extra attack too. | The best in both durability and absorption. |
| Pulsar Phaser (red) * | 9 / 10 | Hits as hard as the Standard Arsenal, but breaks a bit sooner. | The best defense is a strong offense. |
| Standard Arsenal (green) | 10 / 10 | A good, steady weapon. | The balanced choice. Reliable and versatile. |
| Proton Launcher (light blue) * | 15 / 10 | Hits as hard as the Standard Arsenal, and it is tougher. | The perfect balance between firepower and durability. |
| Supernova Arsenal (gold) | 15 / 20 | A rare find! It hits twice as hard as the Standard Arsenal. | Exceptional firepower and excellent durability. |
| Proton Generator (red) * | 28 / 0 | Tougher than the Standard Battery, but it adds no attack. | The top choice for durability over power output. |
| Standard Battery (green) | 25 / 5 | A good battery that keeps your ship going. | A reliable and balanced power source. |
| Quantum Dynamo (light blue) | 30 / 10 | Tougher than the Standard Battery, with extra attack. | Cutting-edge power output and durability. |
| Galaxy Battery (gold) | 40 / 10 | A rare find! The toughest battery, with extra attack. | Exceptional durability and high power output. |

Checked: every "toughest", "most", "tougher", "twice" and "as hard as" against the four numbers of its kind. A child can check them too, on the Lucky Draw table.

**"My ship", once after the update [Source: Marc, "your proposals work"]:** "The station's engineers tuned every part for battle. Your parts' new numbers are below." Shown once, only to a child who had a part fitted before the update.
