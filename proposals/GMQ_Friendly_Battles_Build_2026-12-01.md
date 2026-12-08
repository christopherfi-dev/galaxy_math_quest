# Friendly battles: the build (30 November 2026)

**From:** the friendly battles builder. **For:** the main thread, then Marc.
**Branch:** `claude/friendly-battles-2026-12-01`, made from `claude/trusting-edison-vl78nc` at 65dc481 (version 113).
**Handoff:** `HANDOFF_Friendly_Battles_2026-12-01.md`.

## 1. What Marc asked for

[Source: Marc, 30 November] "After they have their own ship with their own battles, they can battle each other. I don't mean the challenge battles where they could win the other person's cards, but just the fun battles with each other. And for that, yes, they should have their upgrades in their ship with their own cards."

Live battles now come in two kinds:
- **Practice battle:** both children fly the practice deck with five Standard parts. It works for every child, from the start. (This was built in 112.)
- **Friendly battle (new):** each child flies their own ship, with their own part cards, their own lasting upgrades and their own cards. Nothing is won or lost.

The challenge battle, with cards at stake, is not part of this build.

## 2. What a child sees

1. **The training screen** (Launch Bay). A child with their own ship reads: "Or battle a classmate, live: with the practice deck, or a friendly battle with your own ship and cards."
2. **The battle room.** The child taps a classmate in the picture. The desk then asks "Invite Cadet Orbit (Swift Comet) to a battle. Which kind?" and shows two buttons, each with one sentence:
   - **Practice battle**: "You both fly the practice deck: the same 20 cards and five Standard parts."
   - **Friendly battle**: "You each fly your own ship, with your own cards and upgrades. Nothing is won or lost."
   - Friendly shows only when both children have their own ship. Otherwise a plain note says why. To a child without a ship: "Friendly battles, with your own ship and cards, open when all 15 station tasks are done." To a child with a ship whose classmate has none: "A friendly battle needs both ships ready: all 15 station tasks done."
3. **The invite.** The classmate reads "Cadet Nova invites you to a friendly battle." with the same sentence, then Yes or No thanks.
4. **The first screen of the battle.** The title is "A friendly battle with Cadet Orbit". It says "Nothing is won or lost: no card moves, whoever wins. It is a friendly battle, for fun." The child sees:
   - their own five parts;
   - their deck size;
   - any borrowed cards;
   - their Level 2 parts;
   - their Spy;
   - "Nothing is won or lost: it is a friendly battle."
   - For the classmate, only how many cards they have and how many parts are at Level 2. Their cards stay hidden until they are played.
5. **The battle** is the same live battle as in 112: one minute to choose, and the computer flies the ship of a child who leaves. The ships show their own parts and Level 2 badges.
6. **Afterwards.** No card moves. One battle is used from each child's count. The learning log says "A friendly battle with your own ship, against Cadet Orbit".

## 3. What changed

### The battle piece (`prototypes/card_battle.html`, rebuilt into `docs/battle/own.html`; `docs/battle/index.html` copied)
- New engine function `GMQBattle.liveOwn(own)`. It builds both seats' ships and decks from the server's data. Both iPads run the same code on the same data, so they stay mirrors.
- Live mode with `deck: 'own'` and `own: [seat 0, seat 1]`.
- A new first screen, `drawFriend`. The Spy row and the part taps are locked there (see 5.2).
- `record.start` now holds the kinds, decks and Level 2 parts by seat, so the Desk can replay any live battle. That includes practice live battles: before this, their record could not be replayed.
- The wrapper (`prototypes/card_battle_own.html`) passes `own` through and cleans it. It also has a new `GMQBattleOwn.prefs()`.
- Wiring note: `proposals/GMQ_Card_Battle_Wiring_v1_2026-11-26.md`, section 16.

### The server (`engines/gmq-world/server/api/gmq-world-live.php`)
- `invite` takes `kind: 'practice' | 'friendly'` and `ship: { spy, kinds }`. A friendly invite is refused unless both cadets' saved games show all 15 station tasks done (`stationDone`).
- The yes (`invite_answer`, with its own `ship`) builds the battle. For a friendly battle, it builds each seat with `liveOwnSeat` from the server's own copy of the saved game:
  - the cards: every catalogue card in the book. Cards a child claims in the request are ignored.
  - `packSeed`;
  - the Spy, kept only if the child owns it;
  - the part kinds, from a fixed list of four.
- `live` answers carry `kind` and `own`. `room` marks each classmate, and the child themselves, with `own: true/false`. Invites carry their kind. The Desk's log carries the kind.
- The card-list version check is unchanged. A friendly battle uses one battle from the same count.
- Note: the handoff said "`battle_start` sends each side's ship and deck". But live battles never use `battle_start`, which serves the saved-deck battle. They are made in `invite_answer`, so the decks are built there.

### The game (`prototypes/kis_station_sketch.html`): small changes, each marked `[friendly]`
The line numbers below are in version 113 (65dc481), before this change.
- **4932–5102:** the GMQ BATTLE block is swapped for the new piece's block. The old block was byte for byte the old piece's.
- **5213** (`batPanel`): the training screen's line about live battles.
- **after 5288:** new `LIVEKIND`, the two sentences.
- **5292** (`liveRoom`): `netPush(true)` when the room opens, so the server holds the newest cards.
- **5305, 5322, 5328–5331, 5339, 5342** (`liveDraw`): the two kinds, the notes, the invite's kind, and the prefs sent with the invite and the yes.
- **5348, 5354–5355** (`liveOpen`): the kind, the log line, and `own` passed to the piece.

### Notes and tests
- `checks/RUN_ALL.md`: new lines. `engines/gmq-world/server/README.md`: two rows.
- `checks/live_room_test.js`: three checks now expect the room's new words.

## 4. Tests

**Ran, and passed:**
- `friendly_live_engine_test.js`: 3,000 friendly battles between made-up children with random own decks, parts, Spies (some junk) and upgrades. 572,560 checks. After every move, the two iPads are exact mirrors: HP, shields, hands, decks, leader, round and dice. A child flies only what they own, or borrows from their own starter pack. Each battle replays to the same end.
- `friendly_live_server_test.js`: the real PHP server, with two made-up cadets, Nova and Orbit, who own different decks, parts and upgrades. A third cadet, Luna, has no ship.
- `friendly_room_test.js`: the game itself with the same three cadets, at 1180 × 745, 820 × 1180 and 390 × 844.
- Existing tests: `battle_engine_test`, `battle_live_engine_test`, `battle_live_test`, `battle_live_server_test`, `battle_own_test`, `server_live_test`, `battle_cards_set_check.py`, `battle_piece_build.py --check`, `server_cards_check`, `server_battle_count_check`.
- `live_room_test`: before its update, the only failures were the three expected wording changes. After the update it passes.
- Also passed: `server_live_piece_test`, `battle_wired_test`, `practice_deck_wired_test`, `battle_count_wired_test`, `server_desk_test`, `server_battle_check_test`, `server_game_test`, `server_php_check.py`.
- New: `friendly_ship_table_check.js` (the server's copy of the station table equals the game's). `friendly_live_server_test.js` part 8: the flag on, with Nova's station ship (Pulsar Phaser lifted to 5 HP); Orbit, with four parts fitted, flies his part cards.
- Pictures: `reports/friendly_battles_2026-12-01/pictures/`. Zip: `reports/friendly_battles_2026-12-01/GMQ_Friendly_Battles_2026-12-01.zip`.

**Not run:** the full suite of about 190 tests (about 90 minutes). The main thread runs it when it builds the version.

**Pictures:** I looked at them myself at all three sizes: the room with the two kinds, the invite, the no-ship note on a phone, the first screen, the battle (own parts with Level 2 badges) and the end.

**Not tested on an iPad, or in Safari.** Only Chromium is in this workspace.

**Shortcuts I took:**
- The browser tests play each child's choices with the computer's "clever" pick, not with real taps on the choice screens. The card taps are real.
- The part cards on the first screen show their base HP and AP. The Level 2 numbers appear in the battle itself, as in the own-cards battle against the computer.

## 4b. Marc's answers (30 November, through the main thread), and what changed

- **Decision 10: yes.** [Source: Marc, 30 November: "Once they finish the KIS space station initial quests they should have their own ship that they battle with."]
  - **The server:** the station ship is on by default. `'friendly_ship' => false` in `api/config.php` turns it off; Marc never needs to edit the file.
  - **The game:** the own-cards battle against the computer passes the fitted ship too (`batShip()` in `batGo`, marked `[friendly]`).
  - **Who it applies to:** only a child with all five parts fitted. Until then, the part cards fly.
  - **The practice deck** keeps five Standard parts.
  - **The 5 HP floor** for a fitted part is my Proposal. It applies in both kinds of battle.
- **Picks 1 to 4: yes.**
- **Pick 6: yes.** In a friendly battle, the classmate's ship is called by its name, never "the enemy". This applies in the top bar ("THE KIND FOX ATTACK"), on the stage, on their order card, in the winner banner and on the first screen ("The Kind Fox, Cadet Orbit's ship"). A classmate with no ship name yet is called by their cadet name ("CADET NOVA").
  - The battle's log lines (the engine's words, such as "The enemy's Guard ...") still say "the enemy". [Shortcut, not changed]
- **Not done:** the saved-deck battle (`rival.ship`). The piece already takes it, but the server's `battle_start` does not send it, and the game does not open that battle yet.
- **Tests:**
  - New `friendly_own_ship_test.js`: the computer battle at three sizes. It checks the fitted ship, the floor line, the Pulsar Phaser at 5 HP, the practice deck staying Standard, and four parts fitted meaning no station ship.
  - `friendly_live_server_test.js`: parts 1 to 7 now run with the flag turned off, part 8 with the default (on), and there are new checks of the ship-name labels.

## 4c. Added 1 December: Chief Nok's game of cards (for the Stardust builder, version 119)

- **The `foe` option** in the battle piece, described in the wiring note §17. A named opponent in the story flies a fixed deck with five Standard parts; the child flies their own cards and fitted ship; nothing is won or lost.
- **The opponent's name replaces "the enemy"** in a friendly battle and in this game. That covers every label (the top bar, the stage, both order boxes, the banner) and the page's own words (the message line, the tray, "The battle so far"). It was a gap in pick 6: the message line and the stage's order box still said "the enemy". The game's card words and the log sent to the teacher are unchanged.
- **The Engine upgrade at Stardust's handover:** this needs no change on my side. `GMQCards.record('U-EC', ...)` goes into `S.cards`, and every battle with the child's own cards then makes the Engine Core Level 2, the fitted ship included.
- **For Marc [Proposals]:**
  - the Chief plays the practice deck;
  - the first game is free, and a rematch uses a battle from the count;
  - (the Stardust builder's pick) a child who already owns `U-EC` gets no second card; the story says it is a spare.

## 5. Open points for Marc (each a Proposal, with my pick)

1. **When friendly battles open.** My pick: when both children have finished the 15 station tasks (their own ship). Other option: from the first part card or upgrade a child owns. That would be sooner, but early ships are mostly Standard parts and borrowed cards.
2. **Where a child chooses their Spy and part cards.** Today they choose on the training screen, before a battle with their own cards against the computer. A friendly battle uses those choices, and they cannot change on its first screen. My pick: keep it that way. Other option: let the child choose on the friendly battle's first screen. That would need a step where both iPads agree before round 1, so it costs more work and more chances to go out of step.
3. **A child who never chose.** Each part flies as the first part card they own for it (as a classmate's saved deck flies). The Spy is picked by their own pack seed. My pick: keep it. The other option is Standard parts until the child chooses.
4. **The count.** My pick: a friendly battle uses one battle from the same count, as a live battle does today (decision 1 of 29 November). Other option: friendly battles are free. But they are live, so a free one could fill a lesson.
5. **The station ship (decision 10: Marc said yes; see 4b).** It is on by default. `'friendly_ship' => false` in the server's `api/config.php` turns it off.
   - With the flag on, the server reads the ship each child fitted at the station from their saved game (`S.pv`) and the game's table of part versions (copied into the server, and checked by `checks/friendly_ship_table_check.js`). A page cannot claim a better ship.
   - The station ship then replaces the child's part cards. Lasting upgrades still add Level 2 on top.
   - A child who has not fitted all five parts flies their part cards, as with the flag off.
   - **The 0 HP red Pulsar Phaser.** At the station it has 0 HP. A part at 0 HP is lost before round 1, so that ship could never attack. **My pick [Proposal]: in a battle, every fitted part has at least 5 HP** (`SHIP_FLOOR` in the engine, one number). Only the Pulsar Phaser is affected today; its 20 AP stay. The first screen tells the child in one line: "In a battle, every part you fitted has at least 5 HP."
   - Other options: (a) give the Pulsar Phaser its own HP of 5 in the station's table, which also changes the station's report; (b) keep 0 HP and let it count as lost, which punishes an unlucky draw in every battle; (c) keep the part cards for battles and use the station ship only for the picture.
   - Both settings are tested: the engine test plays 3,000 battles with station ships (`friendly_live_engine_test.js`) and 3,000 without (`--no-ship`). The server test plays battles with it turned off and with the default (on).
6. **The classmate is called by their ship's name** in a friendly battle, not "the enemy" (Marc: yes, see 4b).
7. **Privacy:** the room now shows whether a classmate has finished the station, by whether "Friendly battle" appears. Their cards reach the other iPad only as ids inside the battle, never on the screen.

## 6. Things to check that could prove this wrong
- On two real iPads: start a friendly battle right after a child wins a card. The room sends a save when it opens, but if a card arrives while the room is open, the battle uses the server's older copy. That is safe, because no card moves, but the child could miss that card in this battle.
- A class with an old `api/cards.json` on the server: a friendly invite is refused with "Friendly battles need the card list on the server". Practice still works.
- Two children whose games disagree on the card list (one reloaded, one did not): the piece says "Please reload the game", as for practice.
