# Handoff: is the card battle a game of strategy? (from 3 December 2026)

**For:** a new thread, the battle strategy analyst. **Read first:** `CLAUDE.md`, then this file.
**Your branch:** make your own from `origin/claude/friendly-battles-2026-12-01` (it holds this file and the newest main branch, 3 December). Write your report in `proposals/`. **Do not change the game, the battle piece or the card list.** This is an analysis for Marc.

## 1. Marc's question, in his words (3 December)

"The strategy is pretty simple now: we just get shields and keep putting them up. I need to figure a way to make it more strategy based maybe."

**The battle rules are Marc's.** `CLAUDE.md` says other threads do not redesign them. This time Marc asks for the analysis himself. So:
- Measure first, then propose. Mark every change **[Proposal]** with what it costs. Marc decides.
- Remember who plays: Grade 3 children, on iPads, against a classmate or the computer. A deeper game must still be one a child of 8 can read and play in about 10 minutes, with the maths inside the cards.

## 2. Where the rules are

| What | Where |
|---|---|
| The rules sheet, in playing order, and Marc's rulings | `proposals/GMQ_Card_Battle_Rules_Sheet_v1_2026-11-21.md` |
| The blocking rule (a lower card cannot block a higher one) | `proposals/GMQ_Card_Battle_Kind_Rule_v1_2026-11-22.md` |
| Every card (93 battle cards, 20 ship parts, 5 upgrades), with its rule as data | `docs/battle/cards.json` (also `proposals/GMQ_Card_Battle_Catalogue_v1_2026-11-26.md`) |
| The practice deck (the 20 cards everyone has) | `cards.json`, `practice_deck`; the reasons are in the catalogue note, section 10 |
| How the cards reach a battle (own decks, lasting upgrades, live battles, the station ship) | `proposals/GMQ_Card_Battle_Wiring_v1_2026-11-26.md`, sections 12 to 17 |
| **The rules as code** (the real referee) | `prototypes/card_battle.html`, between `ENGINE-BEGIN` and `ENGINE-END` |
| The rule switches (each rule's options, and who decided it) | the same file, `SWITCHES` (search `key:'shieldRebuild'`) |
| Marc's words on the battle | the end of `INFO_FROM_MARC.md`; search it for "shield", "block", "dodge", "battle" |
| Earlier reports | `proposals/GMQ_Card_Battle_Report_v1_2026-11-26.md`, `GMQ_Card_Battle_Practice_v1_2026-11-22.md` |

The rules most likely behind "just put shields up" (check them; do not take my word):
- The ship has a **Main Shield of 100**. Attacks hit it before any part.
- **A broken shield comes back** with any block card, or any card that adds to the shield (`shieldRebuild: 'blocks'`, Marc, 22 November). So almost every defence card is also a repair for the shield.
- The shield sits in front of all five parts, so while it is up, the parts and their "if lost" rules never come into play.
- A dodge card (Wormhole Zip, Triple Illusion) makes the whole attack miss while the shield is up.

## 3. What you can run (the engine plays itself)

- The engine is plain JavaScript, with no drawing. `checks/battle_engine_test.js` and `checks/friendly_live_engine_test.js` show how to load it in Node and play thousands of battles in seconds.
- It already has two computer players: `cpu: 'gentle'` (random) and `'clever'` (its best card). You can write a third, a "shield-first" player, and pit them against each other.
- Suggested measurements, each on thousands of seeded battles with the practice deck and with random own decks:
  1. How often does each strategy win: shield-first against attack-first against clever against random?
  2. How long are the battles (rounds), and how many end at the round limit with no winner?
  3. How often is the shield broken, and how often does it come back in the same or the next round?
  4. Which cards are played most by the winner, and which are never worth playing?
  5. How often do the parts and their "if lost" rules matter at all?
- Then, for each change you propose, run the same measurements with the change switched on in a copy of the engine. Show the before and after. Do not edit `prototypes/card_battle.html` itself.

## 4. Done means

- A report in `proposals/` (plain English, short sentences), plus a zip:
  - what the numbers show, and what would prove your reading wrong;
  - three to five changes [Proposal], each with what it changes for a child, what it costs to build, and its before-and-after numbers;
  - what stays the same, so Marc's rules are kept wherever they work.
- Add a line at the end of `INFO_FROM_MARC.md` saying the report is ready. Tell the main thread.
