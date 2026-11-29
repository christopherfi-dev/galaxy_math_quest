# Names, earning battles, and live battles: the server's part (server 0.4.0, 29 November 2026)

**For:** Marc, the main thread (it wires the game), the battle thread (it builds the battle's live side).
**From:** the server thread. Everything here is **[Proposal]** unless it says **[Source]**.
**Built and tested on this machine only.** Nothing has run on your server yet. The test folder zip will carry it when the main thread asks.

---

## 1. What you decided [Source: Marc, 29 November, `INFO_FROM_MARC.md`]

- **Names:** "in class students use their name so it's like cadet [a child's first name] ... We can give the random choices for their ship name. And if they ever leave the in class server ... they only see people ship names." And: a generator "that give them a TON of names to choose from".
- **Live battles:** go, with the practice deck first. 1 minute to choose. A child who leaves: the computer flies their ship. A live battle uses one battle from the same count.
- **Earning battles after the first 3:** the server thread's rule: 3 tasks or finds, or a quest, or 2 asteroid belts.

## 2. Names

### What the server does now

- **In class, classmates see "Cadet Mia (Swift Comet)".** On the card board, in the list of decks to battle, in the battle room, and in a live battle. A child with no ship name yet shows as "Cadet Mia".
  - The Desk keeps two other settings: "ship name only" (for outside the class, later) and "first name only".
- **Ship names come from a list.** `engines/gmq-world/server/api/shipnames.json`: 60 first words and 60 second words.
  - About 3,600 names (3,586): "Swift Comet", "Brave Nebula", "Wise Owl", "Golden Phoenix".
  - **Left out:** 8 pairs that read badly or belong to someone else (for example "Silver Fox", "Lunar Lander", "Super Galaxy"), and pairs whose two words start alike ("Cosmic Cosmos").
  - **How the words were chosen:** original, kind, easy to read, about space, flight and animals. No colours that could be read as skin colours, no people words, no titles from films, series or games, nothing about bodies, nothing scary.
  - **Checked:** every pair, as two words and joined, passes the server's own name checks. A stop list of others' titles and unkind words finds nothing. (`checks/server_shipnames_check.py`)
- **No typing, so you approve nothing.** A name from the list is painted on the ship at once.
- **Two cadets in one class never have the same ship name.** A name a classmate flies is never offered. If two children tap the same name at the same moment, the second is offered three others.
- **A child may pick again later** [pick]. The old name is then free for a classmate.

### What the game must show (the main thread wires it)

- **Where:** at the first log-in, before play starts, and later from the menu ("Name my ship").
- **The picker:**
  - The words: "Pick a name for your ship."
  - Three big buttons, one name each.
  - A button: "Show me three more."
  - A tap paints the name. The game says: "You paint the name on the hull: Swift Comet."
- **The server's part:**
  - `ship_offer` gives `{ names: [three] }`.
  - `ship_pick { name }` gives `{ ok, ship: { name } }`.
  - If a classmate took the name a moment ago: 409, with `offers` (three more).
- **The typed command** `name ship …` still works when the name is on the list. Otherwise the server answers `status: 'refused'`, with `offers` and `say`: "Ship names come from the list. Pick one: A, B, C." **Today's game (110) shows its own words instead** ("The paint will not stick"). The game should show `say`, or open the picker.
- **Without a server** (the class link on GitHub Pages): the game carries the same `shipnames.json` and the same rule (one word from each list, not in `never`, not two words that start alike). Three names at random, the same picker.
- **Words to check on an iPad:** the longest names ("Sparkling Satellite") must fit on one button.

### The Desk

- The setting "Ship names: wait for me to approve" is gone. It now reads "picked from the list (no typing)".
- "Classmates are shown by: Cadet and first name, with the ship name" is the default.

## 3. Earning battles: the exact rule

```
battles left = 3 + earned - used
earned       = floor((jobs + finds) / 3) + quests + floor(belts / 2)
```

- **Jobs:** the different entries in the game's learning log (`S.log`, the `what` text). The log gets one entry for each piece of maths a child finishes anywhere: a station task, a Voltara job, a skill star, a Chronosia case, a Xylophora or Stardust job.
  - The same job done again does not count again.
  - **Left out:** "Practice credits turned in", "Practice battle", and every "Ship part: …" (a choice, not maths).
- **Finds:** the different things found: `S.secrets` (the station), `S.c.finds` (Chronosia), `S.xy.finds` (Xylophora), `S.sd.finds` (Stardust), `S.w.finds` (the small worlds).
- **Quests:** log entries the game marks `quest: true` at the end of a quest.
  - **The game must add this mark** (the main thread knows which entries end a quest: Voltara's mission, the Galactic Trade trip, a Chronosia quest, the Stardust launch …).
  - Until it does, quests count 0. The jobs inside a quest still count as jobs.
  - A quest's own end entry is counted once, as a quest.
- **Belts:** asteroid belts cleared, at any level (the sum of `S.belt.pass`).
- **Used:** the game's own count (`S.bat.used`: practice battles and battles against a classmate's saved deck), plus live battles. The server counts live battles itself.
- **Practice credits no longer buy battles** [Proposal]. `S.bat.bought` is not read; credits still buy cards. Why: with the rule, battles come from doing maths, which is your decision. Two ways to get battles would be harder for a child to follow.
- **What the child is told:** "Another battle comes with 2 more jobs or finds, 1 more asteroid belt, or a finished quest." (the server's `next`).
- **One rule in two places, always equal:**
  - the server: `api/gmq-world-count.php`
  - the game: `engines/gmq-world/server/battle-count.js` (`gmqBattleCount(S, liveUsed)`), to copy as it is
  - `checks/server_battle_count_check.js` compares the two on 5,000 made-up games, and on one game counted by hand.
- **The server sends the count** with every log-in, load and save: `battles` (`left`, `earned`, `used`, `next` and the parts) and `live_used`. The game passes `live_used` to `gmqBattleCount`, so the number on the iPad and the number on the Desk are the same.
- **The Desk** shows, for each cadet: "3 battles left (2 used; 2 earned)". A tooltip lists the jobs, finds, quests and belts.

**A check before children use it:** count what a child who has done the whole station would have. 15 tasks and about 10 finds earn 8 more battles: 11 with the first 3. If that feels like too many or too few, the "3" in the rule is the number to change.

## 4. Live battles: the server's side

The battle itself runs on both iPads at once (lockstep). The server never plays it. It keeps the order of the choices, the clock, who is away, and the result. Seat 0 is the child who invites; seat 1 is the child who says yes.

### The battle room (the Launch Bay)

- The game polls `room` about every 2 seconds while the child is there (`here: false` when the child walks out).
- The child sees:
  - classmates in the room, as "Cadet Mia (Swift Comet)", with "busy" when they are in a battle
  - invites to them ("Cadet Nova invites you to a practice battle. Yes / No thanks")
  - the invite they sent
  - "Cadet Orbit said no thanks." or "… did not answer in time."
  - their battles left, and what earns the next one
- **An invite lasts 60 seconds.** One at a time; a new one replaces the old.
- **Refused, kindly:**
  - a classmate not in the room
  - a classmate in a battle
  - a classmate with no battles left: "Cadet Vega cannot battle now." (not why)
  - the child's own count at 0: "You have no battles left." and what earns the next one
- **A yes starts the battle** and uses one battle from each child at that moment.

### The battle

- **A move:** `{ n, round, seat, kind: 'card' | 'choice', value }`. Moves are numbered from the battle piece's first number, 0 or 1. The server takes it from the first step an iPad reports or sends, and keeps it for that battle. (The piece and the server once changed their count at the same moment; now either works.)
  - The server takes move n only from that seat, only when n is next, and only if the other iPad does not say it is the other seat's turn.
  - A move sent twice is refused.
- **The clock:** 60 seconds from the first report that step n is waited on. Then the server writes `{ n, round, seat, timeout: true }`, and both iPads let the computer make that one choice. Both iPads do it at the same step, because the computer rolls dice (the battle thread's point).
- **Away:** a seat that has not polled for 20 seconds, or that pressed Leave. Its choices time out at once, so the child who stays never waits a minute per choice. When the child comes back, the iPad gets every move and plays them from the start.
- **The end:**
  - both iPads report the same winner: **over**
  - two different winners: **disputed** (the Desk shows it)
  - only one iPad reports and the other is away for a minute: that report stands
  - not over in 30 minutes, or both children left: **unfinished**
- **Out of step** (two iPads report different steps): **broken**. Both are told it does not count, and both get their battle back. A safety valve; it should never happen.
- **What the iPad is told:** `status` is 'on', 'over' or 'broken', the three words the piece knows. A battle that ended any other way (disputed, unfinished) is 'over' to the iPad, and the piece says "This battle has ended before the last round. Nothing moves." `ended` keeps the exact word, and the Desk shows it.
- **Nothing is at stake:** the practice deck, always friendly.

### What the game and the piece need

- **The battle thread:** the piece's live mode (`opts.live`, `host.send`, `GMQBattleOwn.receive`), as in its note `GMQ_Card_Battle_Live_v1_2026-11-28.md` sections 10 and 12, with these field names. The API went to it on 29 November.
- **The main thread:** the battle room at the Launch Bay (the list, Invite, Yes / No thanks), the poll, and handing moves between the piece and the server.

### The Desk

- A switch: "Live battles in the battle room: on: practice deck / off". On unless you turn it off.
- A list, "Live battles": when, who (first names), and what happened ("over: Nova won · 18 choices, 3 made by the computer").

## 5. Tests (all on this machine, 29 November)

| Check | What it shows | Result |
|---|---|---|
| `checks/server_shipnames_check.py` | the list: 60 + 60 words; every pair through the server's name checks; the stop list; 20,000 offers | pass |
| `checks/server_battle_count_check.js` | the rule: server and game equal on 5,000 games; a game counted by hand | pass |
| `checks/server_live_test.js` | live battles with pretend iPads: the room and invites (no, ran out, cancelled, not here, no battles left); an 18-step battle in order; a move out of turn, twice, or for the other seat refused; the clock's timeout; an away child; leaving and coming back; over, disputed, broken (given back), one side, unfinished, both leave; the Desk's list and switch; 5 battles at once (10 iPads), every move once and in order on both iPads | pass |
| `checks/server_live_piece_test.js` | (added later on 29 November) the battle thread's real piece in two browser pages, with the real server between them: a whole battle (the two iPads stay exact mirrors, a choice runs out of time, both report the same winner), and a child who leaves (the computer finishes, the other's report stands) | pass |
| every server check that named ships | moved to names from the list | all pass |

**Not tested:**
- the game's picker and battle room (not wired yet)
- a real iPad on school wifi
- your server

## 6. What could prove this wrong

- **School wifi that drops often.** An iPad that misses polls for 20 seconds counts as away, and the computer plays for it. If that happens a lot in class, the 20 seconds should be longer. Test it on the school wifi before a class does.
- **A list that children find boring.** If many children want a name that is not there, add words. Each new word adds 60 names, and goes through the same check.
- **The count feeling like a wall.** If children stop doing quests when battles run out, make the rule softer: change the 3.

## 7. Picks, if you want to change them

- A child may change their ship name later (pick: yes).
- Practice credits no longer buy battles; they still buy cards (pick: yes).
- An invite lasts 60 seconds; an iPad is away after 20 seconds without a poll; a battle ends after 30 minutes.
