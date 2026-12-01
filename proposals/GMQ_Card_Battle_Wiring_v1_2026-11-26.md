# Wiring the battle with your own cards into the game

**Date:** 26 November 2026. **From:** the battle thread. **For:** the main thread.
**What:** how to put the practice battle, played with a child's own cards, into the game.
Everything here is **[Proposal]**. Choices made without Marc are marked **[pick]**.

---

## 1. What you are wiring in

- One piece of code, `GMQBattleOwn`, between two marked lines in `docs/battle/own.html` (the same file is `prototypes/card_battle_own.html`):
  - `/* ===== GMQ BATTLE: start =====`
  - `/* ===== GMQ BATTLE: end ===== */`
- Copy the whole block, as it is, into the game's script. Do not copy the page's second `<script>` (the made-up cadets): it is the stand-in for the game.
- **It is big: about 204 KB.** It carries the whole battle page inside it (`PAGE`), so the game stays one file. The game grows from about 1.27 MB to about 1.47 MB.
- It uses no optional chaining and no nullish operator. It never writes `</script` (the set check tests both). `node checks/parse_check.js` will confirm it inside the game.
- **How it shows:** it puts a `div#gmqbattle` over the whole screen, with the battle inside a frame (`iframe srcdoc`). The battle's words, styles and ids never touch the game's. The frame is the same origin as the game.

## 2. What the piece needs from the game

Only the child's cards, a seed, and what to do at the end.

```js
GMQBattleOwn.open(host, opts, done)
```
- `host.root`: where the battle goes. Leave it out: `document.body`.
- `host.over(result)`: optional. Called when a battle ends, before the child taps out. `result = { winner, rounds }`.
- `opts.cards`: what the child owns. Each may be a card id (`'A01'`), a name (`'Spark Shot'`), or an object with `id` or `n`. Unknown names are skipped (the 6 old cards, for now). Ship part cards are used for the ship; upgrade cards as section 5 says.
- `opts.seed`: the child's starter-pack seed, one that never changes (`S.packSeed`, section 9). It picks which starter cards are lent to a child with fewer than 15.
- `opts.upgrades`: `'card'` (as built) or `'lasting'`. The plan's decision 1, Marc's.
- `opts.back`: the words on the way out. For example `'Back to the station'`.
- `done(result)`: when the battle closes. `result.why` is `'finished'` or `'left'`; `result.winner` is `0` (the child), `1` (the computer), `-1` (nobody) or `null` (left in the middle; it is saved).

Also:
- `GMQBattleOwn.starter(seed)`: the 15 card ids of a child's starter pack (section 4).
- `GMQBattleOwn.cardList()`: the whole catalogue, the same as `docs/battle/cards.json`. The cards thread can read it here instead of carrying the list a second time.
- `GMQBattleOwn.isOpen()`, `GMQBattleOwn.close()`.

## 3. The changes, in order

1. **Copy the block** into the game's script.
2. **Open it** from wherever Marc chooses (section 6). For example:
   ```js
   function battleOpen() {
     widget = { kind: 'battle' };
     GMQBattleOwn.open(
       { over: r => { S.log.push({ what: 'Practice battle', skill: 'A battle with your own cards', result: r.winner === 0 ? 'won' : (r.winner === 1 ? 'lost' : 'nobody won') + ', ' + r.rounds + ' rounds' }); save(); } },
       { cards: S.cards, seed: S.packSeed, upgrades: 'card', back: 'Back to the station' },
       r => { widget = null; drawStatus(); say(r.why === 'finished' ? 'Back at the station after the practice battle.' : 'You leave the practice battle. It is saved, to finish later.'); });
     return 'The other crew is ready. The battle begins.';
   }
   ```
3. **Pause what runs under it** (optional, for the iPad's battery): in the draw loop, `if (widget && widget.kind === 'battle') return;`. Stop the game's music while it is open, and start it again in `done`: the battle has its own sounds and its own Sound button.
4. **The cards.** Today `S.cards` holds `{ r, n }` with the 6 old names; the piece skips those, so every child is lent the starter cards until the cards thread's new cards arrive. When they do, pass the new cards (ids or names both work).
5. **The starter pack** (when the cards thread wires its part): `GMQBattleOwn.starter(S.packSeed)` gives the 15 ids, in this order: the Spy, the Policeman, the epic, the rare, 4 attack, 4 shield, 3 repair.

## 4. The starter pack

- [Source: Marc, 23 November] 15 cards, always 1 Spy, 1 Policeman, 1 epic and 1 rare.
- The rule is data, `starter_pack` in `cards.json`. The code that reads it is the same in three places (the battle page, the cards page, this piece); the set check compares them.
- Checked on 10,000 seeds in Python and in JavaScript; both make the same pack.

## 5. What the battle does with the cards (cards.json, `deck_rules`)

- Every battle card the child owns goes in. A card owned twice is in twice.
- **One Spy** [Marc, 22 November]. If the child owns several, they choose which on the first screen (kept for next time); at first one is drawn at random.
- **At least as many Policemen as Spies** [Marc, 22 November]. If there are none, the station lends one.
- **Fewer than 15 battle cards:** the station lends cards from the child's own starter pack, until there are 15. **[pick]**
- **Upgrades:** `'card'`: in the deck; `'lasting'`: those parts start every battle at Level 2, and the cards stay out of the deck.
- **The computer's deck has the same shape**: for each of the child's cards, a card of the same type and kind, at random. **[pick]**
- **The rules are Marc's defaults.** A child cannot open the Rules switches.
- **Saving:** the battle saves itself under its own key, `gmq_battle_own_v1`. It never reads or writes the game's save (`gmq-station-sketch-v6`). A battle left in the middle goes on when opened again.

## 6. What the main thread must decide, or ask Marc

1. **Where the battle opens.** My suggestion only: at the station (a training room, or the Launch Bay), after the station's 15 tasks. Marc's choice.
2. **What a win gives.** **[pick]** Nothing yet: every card must still come from a task. The game is told the result (`host.over`), and can log it.
3. **The cards thread's part:** how the 15 starter cards arrive, and what the 6 old cards become. The battle works either way.
4. **Decision 1** (upgrades): pass `'lasting'` if Marc rules that an upgrade lasts.

## 7. Tests to run after wiring

| Test | Why |
|---|---|
| `node checks/parse_check.js` | the game still parses, with no `?.` and no `??` |
| `node checks/class_update_test.js docs/index.html prototypes/kis_station_sketch.html` | saved games still open |
| `node checks/battle_own_test.js` | the piece's own play test, on its page |
| `python3 checks/battle_piece_build.py --check` | the piece carries the current battle page |
| A play in the game, at the three sizes | open the battle, play a round, leave, close the game, open it again, finish |

**If the battle thread changes the battle page later,** it rebuilds the piece (`python3 checks/battle_piece_build.py`). Copy the block again. To see if the game's copy is current, compare the text between the markers in the game with the same text in `docs/battle/own.html`.

---

## 8. Added later on 26 November: a battle against a classmate's saved deck (section 6, job 5, the battle's side)

The server thread built the other side (`proposals/GMQ_Server_Wiring_v1_2026-11-26.md`, section 3). The piece now takes what the server's `battle_start` answers, as `opts.rival`. Marc's rules [Source: 23 November]: in a challenge each side puts up one rare or epic card, picked at random; the winner gets both; in a tie nobody does; the card put up may still be played; each player sees it before agreeing.

**How the server's calls meet the piece:**

| The server | The piece |
|---|---|
| `battle_start` answers `{ battle, kind, seed, minutes, you: { deck, stake }, rival: { name, deck, stake } }` | `GMQBattleOwn.open(host, { cards: S.cards, seed: S.packSeed, back: 'Back', rival: { name: r.rival.name, cards: r.rival.deck, kind: r.kind, stake: { mine: r.you.stake, theirs: r.rival.stake }, battle: r.battle, seed: r.seed, minutes: r.minutes } }, done)` |
| a challenge is `offered` | The first screen shows both cards at stake, the rule in words, "I agree: start the battle" and "Back out". Friendly: "Nothing is at stake". |
| `battle_accept` | `host.accept(battle)` is called when the child agrees. Call `battle_accept` then. If the server refuses, call `GMQBattleOwn.close()` and say the server's words. |
| `battle_cancel` | `done({ why: 'backed out' })`. Call `battle_cancel`. |
| `battle_end`, `result`, `log` | `done({ why: 'finished', result: 'won' / 'lost' / 'tie', log })`: the result is from the child's side, as the server wants; the log is what happened, in words, under 19,000 letters. `host.over(...)` gets the same when the battle ends, before the child taps out. |

**What the piece does:**
- The computer flies the classmate's own deck, by the same deck rules as the child's (one Spy, at least as many Policemen, lent cards up to 15). Their ship uses the part cards in their deck.
- The deal comes from the server's `seed`, so the server could play the battle again later and check who won (the server thread's known gap).
- The classmate's cards are not shown before the battle; only how many of each kind.
- A battle left in the middle is saved by its `battle` id. It goes on only when the same battle is opened again. A practice battle left open is kept apart, and goes on too. `done` says `saved: true`.
- After a classmate's battle there is no "Battle again": a new one starts on the server.
- A card at stake opens large when tapped. One that is not in the catalogue (one of the 6 old cards) shows as a plain box with its name and kind.
- **Not tested in Safari.** Only Chromium is in this workspace. The frame (`iframe srcdoc`) and its messages are standard and old (iOS 6 and later), but the first real iPad is the first real test.

**Still for Marc** (the battle thread's report): in a classmate's battle, the page still calls their ship "the enemy" (the story says so first). It could carry the classmate's ship name instead.

**Test:** `node checks/battle_own_test.js` now also plays a friendly battle and a challenge against a made-up classmate (Blue Fox) at the three sizes.


---

## 9. Added later on 26 November: two points from the cards thread

**The starter pack's seed** (the cards thread found it). `S.seed` changes every time the game picks a number, so a child's starter pack would change. Keep one seed that never changes in the save, `S.packSeed`, and give it to both pieces: `GMQBattleOwn.open(host, { cards: S.cards, seed: S.packSeed, ... })` and `GMQBattleOwn.starter(S.packSeed)`. The cards thread's wiring note says how to make it. Section 3's example should read `seed: S.packSeed`.

**The ship a child fitted at the station** (`opts.ship`). Optional: five parts, each `{ part, name, hp, ap, tier, colour }`, with the game's part names ('Engine Core', 'Navigation', 'Shield', 'Weapons', 'Power') or the battle's. From the game today: `PARTS.map(p => { const o = pvOf(p), v = o ? PVER[p][o.i] : null, t = o ? PTIER[o.i] : null; return v ? { part: p, name: v[0], hp: v[1], ap: v[2], tier: t[0], colour: t[1] } : null; })`, given only when all five are fitted. **Do not pass it until Marc chooses** (the catalogue note, decision 10): the station's numbers and the battle's part cards disagree, and the station's red Pulsar Phaser has 0 HP, which in a battle means no attack at all. A classmate's ship can come the same way, as `rival.ship`.


---

## 10. Added later on 26 November: checking who won (the server thread's known gap)

The server cannot tell who won a challenge: the page says so, and a child with the know-how could claim a win and take a classmate's card. The battle side now makes the result checkable.

- **The record.** `done(result)` and `host.over(result)` carry `result.record = { start, rec }`:
  - `start`: the battle's seed, rules, both ships, both decks as played (with any borrowed cards and the Spy chosen) and any lasting upgrades;
  - `rec`: for each finished round, the card the child played (its place in the hand) and each choice the child made (which parts a Spy hits, how a hit is shared, and so on).
  - It is small: a few thousand letters for a long battle with big decks.
- **Playing it again.** `GMQBattle.replay(record.start, record.rec)` plays the battle again. The computer's side plays exactly as it did, because its choices come from the seed. The answer's `over` says who won. A choice in the record that the rules do not allow is replaced, and counted in `bad`: a record with `bad` above 0 was changed.
- **Checked:** 1,500 battles played by a made-up child, then played again from their records, end exactly the same (winner, round, every HP and shield). A round played on the screen, played again, ends the same at the three sizes.
- **Where it could run:** `GMQBattle` is in the battle page, and inside the piece. The server is PHP, so it cannot run it. The teacher's Desk (a web page) could: for each challenge, check the record's seed and decks against what the server holds, play it again, and compare the winner with the one claimed. That is the server thread's to wire. [Proposal]
- **Limits:** only "one player leads" (Marc's rule, the default). A battle left in the middle and finished later still checks: the page saves at the start of each round, so a round left half-way is played again from its start.


---

## 11. Added 28 November: Marc's answers, and two things for rationed battles

[Source: Marc, 28 November, "Yes" to the main thread's picks: Station Guard; the battle at the Launch Bay. And: "you only get the battle like two or three times and then you have to go and do more quests."]

- **Station Guard, one name everywhere.** The card list, both battle pages and the piece now say Station Guard; the card's type label says GUARD (it was POLICE). **The drawing code changed** (`TYPE.guard.name`, inside the `DRAW` block), so the cards thread's copy of the drawing and the game's copy of `GMQCards` must take the new label too. Copy the piece again.
- **`again: false`.** Pass it in `opts`: the end of a battle then offers no "Battle again", so every battle starts from the game and the game can count it. Without it, the piece offers "Battle again" as before.
- **`GMQBattleOwn.inProgress()`**: is a practice battle saved half-way on this iPad? It answers `{ round, rounds }` or `null`. `GMQBattleOwn.inProgress(battleId)` asks the same about a classmate's battle. Use it in place of reading `gmq_battle_own_v1` yourself: the battle saves itself at the start of each round, and a finished battle answers `null`.
- **Counting a battle** (the main thread's pick: a battle counts only when it finishes): count it in `done` when `result.why === 'finished'`. A child who left half-way (`why: 'left'`, `saved: true`) started it while they still had a battle. [pick] Let them finish it even if none are left now; it counts when it finishes. `inProgress()` tells the game when to offer "Finish your battle".

---

## 12. Added 29 November: the deck is hidden

[Source: Marc, 29 November: "the students don't need to be able to see all their cards... It's like a drawing from a deck. Each student has her own deck, but they can't choose your order of the cards to come out." And: "Maybe they can say look at deck if they want to like choose a card to offer it up for a challenge or something."]

- **The start screen shows no deck.** In its place: "Your deck: 15 cards, shuffled. You hold 5. When you play a card, you draw the next one from your deck." Then, only when it applies, one line each: the borrowed cards ("You have 4 cards of your own, so you borrow 11 from the station for this battle."), lasting upgrades, two copies of one Spy.
- **"Look at my deck"**: a small button. It opens every card on a screen of its own, with Back. Tap a card to read it large. Nothing on the start screen depends on it.
- **The Spy for this battle** (the child chooses): a row with only the child's Spy cards, shown only when they have more than one. The one chosen is lit; tap another to choose it. [pick: this row, rather than inside "Look at my deck", because choosing a Spy is a decision a child makes before every battle]
- **In the battle:** the hand of 5 only. No list of the deck anywhere (the own-cards test checks it at the three sizes). The draw was already random: a seeded shuffle; nobody chooses the order.
- **Later, not now:** "look at deck to choose a card to offer for a challenge" belongs with the challenge screens, when live battles are built (they wait on Marc's decisions). Today a challenge's stake is picked at random by the server, as Marc ruled on 23 November.
- **For the main thread:** copy the GMQ BATTLE block again. No new option; nothing in the game's call changes.

---

## 13. Added 29 November: the practice deck

[Source: Marc, 29 November: "for the battle, can we have like a practice one with like 20 cards one spy, one station guard, two epic and four rare, the rest common cards. All engine parts are standard. They have the same card[s], [same] everything. The people could do to practice against each other or just practice before they have any cards?"]

**What it is.** One fixed list of 20 cards, the same for every child, in `cards.json` (`practice_deck`). Both ships fly it, with five Standard parts. The child's own cards, ship, part cards and upgrades are not used. Nothing is won or lost. The battle rules do not change.

**How the game opens it.**
- `GMQBattleOwn.open(host, { deck: 'practice', back: 'Back to the station', again: false }, done)`.
  - `cards`, `seed`, `ship`, `upgrades` may be passed as for the own-cards battle; the practice deck ignores them. So the game can offer both from one place.
  - `rival` is ignored with the practice deck: a live battle is not built (decision 10). Against a classmate's *saved* deck, the practice deck would only be a second computer battle, so it is not offered.
- Leave `deck` out (or pass `'own'`) for the battle with the child's own cards, exactly as before.

**What comes back.** `done(result)` and `host.over(result)` as before, with one more field: `result.deck` is `'practice'` or `'own'`. The game counts a practice-deck battle the same way as any battle (section 11), unless Marc says otherwise. `result.result` (won, lost, tie) is only for the screen and the teacher's log: nothing moves.

**Saved half-way.** The practice-deck battle is kept apart from the own-cards battle (its own place on the iPad, `gmq_battle_pdeck_v1`). One never wipes out the other. Ask with `GMQBattleOwn.inProgress({ deck: 'practice' })`; `inProgress()` still answers for the own-cards battle, and `inProgress(battleId)` for a classmate's.

**The child's own choices are safe.** The practice deck never reads or changes the Spy a child chose, or the part cards they fitted (`gmq_battle_prefs_v1`). The test checks it at three sizes.

**The 20 cards** (the counts are Marc's [Source]; which 20 is my pick [Proposal]):

| | Attack | Defence | Repair |
|---|---|---|---|
| Epic | Doubling Drive (AP + AP) | | Stellar Revival (a lost part comes back with 5 HP) |
| Rare | Voltara Bolt (+15) | Meteor Net (block 20), Quarter Dome (Main Shield +25) | Mega Mend (+15 on one part) |
| Common | Spark Shot (+5), Even Beam (+8), Tens Torpedo (+10), Dozen Darts (+12) | Dust Screen (block 8), Ten-Tile Wall (block 10), Subtraction Shield (block 15), Shield Spark (Main Shield +10) | Quick Patch (+6), Repair Bot (+10), Bolt Beetles (+2 on every part), Patch Pack (share 10) |

Plus the Spy (Probe Drone: 3 damage to one part the child chooses) and the Station Guard. The reasons are in `cards.json` and in the catalogue note, section 10.

**The game can read the list:** `GMQBattleOwn.practiceDeck()` gives the 20 ids (a copy).

**The start screen** says: "The practice deck: the same 20 cards for everyone. Your deck is shuffled. You hold 5. When you play a card, you draw the next one from your deck, and the card you played goes to the bottom. Nothing is won or lost: it is practice." The title is "A practice battle with the practice deck"; the ship's heading is "Your ship: five Standard parts, the same for everyone"; "The enemy" says it has the same 20 cards and the same five Standard parts. "Look at my deck" shows the 20.

**The open question the main thread put to Marc** (not the battle's to decide): the training screen wakes only after the 15 station tasks (version 105). Should the practice deck be playable from the start? The piece needs nothing from the child, so it works either way.

**For the main thread:** copy the GMQ BATTLE block again. The own-cards battle's call does not change.

---

## 14. Added 29 November: ship upgrades last (Marc's decision)

[Source: Marc, 29 November, decision 6 of `proposals/GMQ_Waiting_On_Marc_2026-11-29.md`: ship upgrades last (the plan's decision 1 of 22 November).]

**What changes in the piece.**
- **Lasting is the default.** An upgrade card a child owns makes that part Level 2 in every battle (HP +4, AP +3). Upgrade cards no longer go into the deck. The start screen says so: "Your upgrades make your Weapons and your Shield Gen Level 2."
- A second upgrade card for the same part adds nothing more: Level 2 is the top today.
- The battle against a classmate's saved deck builds their ship the same way.
- **The record says which:** `record.start.upgrades` is `'lasting'` (or `'none'` with the practice deck). A check builds the decks the same way.
- **The upgrade cards' words:** "Level 2 in every battle. HP +4 and AP +3 for your Engine Core." (and the same for each part). The card book shows the same words.
- **The old way** (`upgrades: 'card'`, an upgrade played as a card) is kept only so battles played before 29 November can still be checked.

**For the main thread:** the game's call passes `upgrades: 'card'` (`docs/index.html`, the line that opens `GMQBattleOwn`). Remove it when you copy the piece. Until then the piece keeps the old way.

**For the server thread:** the Desk's "Check who won" (`engines/gmq-world/server/teacher.html`) rebuilds decks with `ownDeck(..., 'card', ...)`. It should use `record.start.upgrades` (`'lasting'` when it says so; `'card'` for a record without it), and compare `start.lvl2` with the upgrades the child owns. Sent to the server thread on 29 November.

**Checked:** `battle_own_test.js` (228 checks, three sizes): lasting is the default; the record says so; the old way still gives 17 cards with the two upgrade cards. `battle_cards_page_test.js`: the new words fit on the card (a first wording did not: "Your Power Module gets HP" ran past the card's edge). `battle_page_test.js`, `battle_cards_set_check.py`, `server_battle_check_test.js`: pass.

---

## 15. Added 29 November: a live battle against a classmate (the practice deck)

[Source: Marc, 29 November: live battles go, the practice deck first.] Built to the server thread's API. The game moves the messages between the piece and the server; the piece never touches the network.

**Open it** when the server's `room` answer shows `battle: { id, seat }` and the first `live` answer has come:
```js
GMQBattleOwn.open({
    send: function (move) { /* post live_move { battle, move } */ },
    leave: function (battle) { /* post live_leave { battle } */ },
    over: function (r) { /* post live_end { battle, result: { winner: r.winner, rounds: r.rounds, rec: r.record } } */ }
  },
  { live: { battle: id, seat: seat, seed: a.seed, deck: 'practice', cards_version: a.cards_version, names: a.names, seconds: a.seconds, moves: a.moves },
    back: 'Back to the Launch Bay' },
  function (r) { /* closed: r.why is 'finished', 'left', 'reload' or 'broken' */ });
```
**Every second**, while it is open:
```js
var st = GMQBattleOwn.liveState();            // { seen, wait }
/* post { action: 'live', battle: id, seen: st.seen, wait: st.wait }, then: */
GMQBattleOwn.receive(answer);                 // the answer as it is
```
- A 409 from `live_move`: hand its missing moves to `receive` in the same shape (`{ moves: [...] }`). The piece sorts it out.
- `r.winner` is by seat (0, 1, or -1 for a tie). `r.result` is 'won', 'lost' or 'tie' for this child. `r.record` is `{ start, moves }`; `GMQBattle.replayLive` plays it again.
- `why: 'reload'`: the two iPads hold different cards. The piece has already called `leave`.
- One battle at a time; it counts as one of the child's battles (the server counts it).
- Tests: `checks/battle_live_engine_test.js` (3,000 battles, both ways at once) and `checks/battle_live_test.js` (two pages, a stand-in server).
- **29 November, later:** the piece counts moves from 0 (a move's n is how many moves came before it; `seen` is how many moves the iPad holds). The server follows whichever the piece uses (2ad2439). The card list is version "catalogue v1.1, 2026-11-29": copy the piece when the server thread rebuilds its copy of `cards.json`, so both say the same, or a live battle shows "Please reload the game". End-to-end test against the real server: `checks/battle_live_server_test.js` (it is the best example of the game's part).

---

## 16. Added 30 November: the friendly live battle (own ships, own cards)

[Source: Marc, 30 November: "After they have their own ship with their own battles, they can battle each other ... just the fun battles with each other ... they should have their upgrades in their ship with their own cards."] Built by the friendly battles builder. The build note is `proposals/GMQ_Friendly_Battles_Build_2026-12-01.md`.

**What it is.** A live battle in which each child flies their own ship with their own deck. The ship means their part cards and their lasting upgrades (Level 2). Nothing is won or lost. The first screen says so.

**How the game opens it.** The call is the same as in section 15, with two fields passed on from the server's `live` answer:
```js
{ live: { battle, seat, seed, deck: a.deck /* 'own' */, own: a.own /* [seat 0, seat 1] */, cards_version, names, seconds, moves }, back: 'Back to the Launch Bay' }
```
- `own[seat]` is `{ cards, pack, spy, kinds }`. `cards` is the child's whole card book as the server holds it (catalogue ids). `pack` is their `packSeed`. `spy` is the Spy they chose, or null. `kinds` is the part kind they chose for each of the five parts.
- Both iPads build both sides with `GMQBattle.liveOwn(own)`. That runs `ownDeck`: one Spy, borrowed cards up to 15 from the child's own starter pack, Station Guards, and lasting upgrades. A part flies as the kind the child chose, if they own that part card. If not, it flies as the first part card they own for that part (the same rule as a classmate's saved deck), or as Standard.
- `GMQBattleOwn.prefs()` gives `{ spy, kinds }`: the choices kept on this iPad from the training screen. The game sends them with `invite` and with the yes.
- The Spy row and the part taps are locked in a live battle. Both iPads must hold the same battle, so these choices are fixed when the battle is made.
- `record.start` now carries `kinds`, `decks` and `lvl2` by seat, for practice live battles too, so `GMQBattle.replayLive(record.start, the server's moves)` plays any live battle again.
- The classmate's deck is never shown: only how many cards it holds, and how many parts are at Level 2. Both iPads hold both decks in memory, as they already hold both hands. A deck is hidden on the screen only.

**Tests:** `checks/friendly_live_engine_test.js` (3,000 battles), `checks/friendly_live_server_test.js` (the real server, two made-up cadets), `checks/friendly_room_test.js` (the game).

**The station ship (added the same day, switched off).** The server's flag `'friendly_ship' => true` (in `api/config.php`) adds `ship` to each seat of a friendly battle. `ship` is the five parts the child fitted at the station, built by the server from `S.pv` and the game's PVER table. `GMQBattle.liveShipOf` turns it into battle parts. It replaces the part cards; upgrades still add Level 2. [Proposal] A fitted part has at least `SHIP_FLOOR` = 5 HP in a battle, because of the red Pulsar Phaser's 0 HP. The game needs no change for this: the piece reads `ship` from the server's answer.

**Marc said yes (30 November, decision 10).**
- The flag is now on by default. `'friendly_ship' => false` turns it off.
- The game's own-cards battle against the computer passes `ship: batShip()`: the five parts fitted at the station, or nothing until all five are fitted. The piece gives a fitted part at least 5 HP there too [Proposal].
- In a friendly battle, the classmate's ship is shown by its name, not as "the enemy": in the top bar, on the stage, on their order card, in the winner banner and on the first screen (`foeLabel()`).

---

## 17. Added 1 December: a named opponent in the story (Chief Nok's game of cards)

The Stardust builder asked for this for version 119: at the end of the crew's-game trail, Chief Nok offers a game of cards. The rules are Marc's, unchanged.

**The call:**
```js
GMQBattleOwn.open({ over: r => { /* the result, at the end */ } },
  { cards: S.cards, seed: S.packSeed, ship: batShip(),
    foe: { name: 'Chief Nok', deck: 'practice', story: 'Chief Nok sets out her old practice deck ...' },
    back: 'Back to the Chief', again: false }, done);
```
- **The child** flies their own cards, their fitted ship (with the 5 HP floor [Proposal]) and their lasting upgrades.
- **The opponent** flies `deck` with five Standard parts. `deck` is `'practice'` (the 20 cards of the practice deck) or a list of catalogue ids.
- **The first screen** reads "A game of cards with Chief Nok", then the story's words, then "You fly your own ship with your own cards. Nothing is won or lost." The opponent's cards stay hidden; the screen says only how many there are.
- **Names, not "the enemy":** in a friendly battle and in this game, every place that would say "the enemy" uses the opponent's name instead. That covers the top bar, the stage, both order boxes, the winner banner, the message line, the tray and "The battle so far". The game's card words, and the log sent to the teacher (`logText`), are unchanged.
- **The end:** `done(r)` and `host.over(r)` work as for every battle: `r.why` is 'finished' or 'left'; `r.winner` is 0 (the child), 1 (the opponent) or -1; `r.result` is 'won', 'lost' or 'tie'; `r.rounds`; and `r.saved` when the child left half-way.
- **Left half-way:** the game is kept in its own slot (`gmq_battle_foe_v1`), so it never wipes the own-cards battle. `GMQBattleOwn.inProgress({ foe: 'Chief Nok' })` says whether one is waiting. Opening the same call again goes on with it.
- **The count:** use your own `done`, not `batGo` or `batDone`. Those count the battle and talk about the Launch Bay. [Proposal] The first game with the Chief is free; a rematch uses a battle from the count (decision 5). This is Marc's call.
- **Test:** `checks/battle_foe_test.js`, at three sizes.
