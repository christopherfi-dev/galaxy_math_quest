# The class board for ships: a draft (11 December)

The help-after-a-miss builder, on the main thread's ask. The page is `docs/board/draft.html`.

It is a page to look at only. It is not in the game, and it talks to no server. Every cadet, ship and battle on it is made up.

## What Marc asked for [Source: Marc, 11 December, night; `INFO_FROM_MARC.md`]

- "A class board level board for ships", like the rankings in Ender's Game. "A very detailed something that is engaging to look at."
- Each cadet's ship parts, "whether they got the lucky draw or something else".
- "The level of their thing", the total attack, the total hit points, the wins and the losses.
- "Each student could see a record of their own battles."

## What the page shows

- **14 made-up cadets.** They have space names only: Nova, Orbit, Lyra, Vega, Altair, Sirius, Rigel, Deneb, Juno, Cosmo, Astra, Kepler, Polaris and Mira. No real child's name is used.
- **Ship names** are two words from the game's own ship-name lists (`SHIPNAMES`). For example: Silver Zenith, Peaceful Rocket, Noble Heron. None is on the list's "never" list.
- **Each cadet's five parts**, drawn with the game's own part pictures in the part's colour.
  - Four dots show the part's level: red 1, green 2, light blue 3, gold 4.
  - Under each part, "Draw" (gold) means it came from the Lucky Draw. "Sure part" means the cadet took the green Standard part.
  - "Up" means the cadet has that part's upgrade card.
- **Total HP and total AP**, each with a bar.
- **A ship level** [Proposal] (see below).
- **Wins, losses and ties.**
- **Ultra cards** [Source: Marc, 11 December, night]: each row shows how many ultra cards the cadet has (a purple gem, "Three ultra cards."). Everyone can see the count. Each quest finished gives one ultra card, the same card for everyone who finishes it.
  - The cadet's own record shows which ones, by quest: a bright card for each quest finished, and a faded one for each quest still to finish.
  - The cards have no names or pictures yet, so each says "A placeholder. The card has no name or picture yet."
  - Marc's reason: cadets want to level up their ship and win battles. The ultra count shows the quests they have finished, so it rewards exploring as well as battling.
- **A record** that opens for a cadet: their ultra cards, then their battles: who, when, friendly or challenge, who started it, the result, and any card that moved. A challenge that did not happen (not taken, or backed out of) is listed at the end.
- **"See the ship's parts and sums"** under each name opens the five parts in words, and writes each total out as a sum (for example, "Total HP: 24 + 15 + 40 + 15 + 25 = 119."). A child can check the adding.
- **Two views Marc can switch between,** with "Whose iPad is this?" to see the board as one child sees it:
  - **A: ranked by wins.** Everyone sees every place. The viewer's own row has an orange edge.
  - **C: in order of names.** No place is shown, except the viewer's own ("Your place: 1st of 14.").
- The page says plainly that A and C are for Marc to choose from.

## Where each number comes from

- **Ultra cards:** made up. Which quests give one is a proposal (see the open picks). A real board would read each cadet's ultra cards from their saved cards, once the cards exist.

- **HP and AP of each part:** the game's `PVER` table (`prototypes/kis_station_sketch.html`, about line 2817), copied into the page. The battle flies these same numbers, and the server's `STATION_PVER` is the same table. [Source]
- **Which part a cadet has:** in a real save, `S.pv[part] = { i, how, n }`. `i` is the level, from 0 (red) to 3 (gold); `how` is `'draw'` for the Lucky Draw. Only `i` is stored, never the numbers. The draft's cadets are stored the same way. [Source]
- **Upgrade cards:** the battle's five upgrade cards (U-EC to U-PM) say "Level 2 in every battle. HP +4 and AP +5". The board adds them in, as the battle does. [Source: `docs/battle/index.html`]
- **The totals are worked out on the page,** from the table, every time. None is stored.
- **Not in the totals:** the battle gives every ship a Main Shield of 100 HP. It is the same for everyone, so the board leaves it out. [Proposal]
- **Wins, losses and ties** are counted from the battle log. The log's result is from the side of the cadet who started the battle (`a`), so the other cadet's result is the opposite. Only finished battles count. [Source: `battle_end` in `gmq-world-cards.php`]
- **The draws follow the game's rules** (`pvBag`): a sure part is always green; no cadet has more than two gold parts; a cadet who drew for all five parts has at least one gold. [Source]

**Checked** by `checks/class_board_check.js`, 23 checks, all PASS:
- The page's table is the game's, all 20 parts.
- Every total and every ship level is worked out again from the game's table.
- Every written-out sum adds up.
- Wins, losses and ties are counted again from the log. Across the class, wins equal losses: 49 and 49.
- A card moves only in a challenge that someone won, and always then.
- The draw rules hold. The names are made up, and the ship names come from the lists.
- The order of view A, and what view C hides.
- Whose record opens. Every line of the record ends as a sentence.
- Each row's ultra count is the cadet's own list, with no quest twice. The record shows the same quests, each marked a placeholder.
- Nothing runs off the screen at three sizes. No page errors. No host is asked but the game's fonts.

The data is made by `checks/class_board_data.py` (the same seed gives the same class).

## Pictures

In `proposals/pictures_board_2026-12-11/`, at pixel ratio 2:
- view A and view C, at iPad sideways (1180×745), iPad upright (820×1180) and a phone (390×844);
- a row opened, at each size;
- a cadet's own record (`board_record_1180.png`).

## What a real board would need from the server

The server already keeps most of it. Nothing reads it back yet.
- **The battle log:** `battleLog()` writes one line per battle to `battles/<class>/log-YYYY-MM.jsonl`. The draft uses its fields exactly:
  - `bid`, `kind` (friendly or challenge), `rule`, `started`, `accepted`, `ended`;
  - `status` (`done`, `not taken`, `backed out`, `not finished`, `classmate removed`);
  - `a` and `b`, each with `id`, `name` and `stake`;
  - `result` (won, lost or tie, from `a`'s side) and `moved` (the card that moved).
- **Each cadet's ship:** the saved game's `state.pv`, as `stationShip()` in `gmq-world-live.php` already reads it for friendly battles.
- **Each cadet's upgrade cards:** the saved game's cards (group "upgrade").
- **Each cadet's ultra cards (new):** the cards do not exist yet. Each will need its rarity (`ultra`) and its quest stored on the card, so the board can count them and name the quest. The count is public; the list goes in the cadet's own record.
- **New, for a real board:** one small read action, for example `board`. It would add up wins, losses and ties from the log files, and send each cadet's five part levels.
  - It should send another cadet's battle record only to the teacher; a child gets only their own.
  - In view C, it should send a child no other cadet's place.
- **Names:** the log already writes "Cadet Nova (Silver Zenith)" or the ship name, by the class setting (`shown()`). Marc's pick: within the class, cadet names; to other classes, ship names only.

## Open picks for Marc

- **A or C** (or B, ranked by ship level, which is not drawn). View A always shows one child in last place in front of the class. [The main thread's pick: draw both, then Marc chooses.]
- **In view C, other cadets' wins and losses.** On the draft they still show, so a child could work out the places from them. [Proposal: show them only on the child's own row.]
- **Which quests give an ultra card** [Proposal]. On the draft, the eight quests a cadet can finish now: Planet Voltara, Galactic Trade, Planet Xylophora, Planet Brindaro, Operation Stardust, Tamber, Orrindell and Ossaline. Chronosia (on hold) and the 20 small worlds are left out.
  - Open: does each small world give one, or none?
  - Open: does the KIS Station (the first 15 tasks) give one?
- **The ship level** [Proposal]. The game has no level for a whole ship yet. Here it is the five part levels added together, plus 1 for each upgrade card, so it goes from 5 to 25.
  - Another way: the total of HP and AP.
- **[Conflict] two meanings of "level".** The four colours are called levels (Marc: "four levels"). But the battle calls a part with an upgrade card "Level 2", even when the part is gold, which is level 4. The board calls the colours levels 1 to 4, and marks an upgrade "Up". One of the two words may need to change.
- **Whose record opens** [Proposal]. On a child's iPad, only their own. On the teacher's screen, all.
- **Ties in view A** [Proposal]. More wins comes first. With the same wins, fewer losses comes first. The same wins and losses share a place.
- **The Main Shield** is left out of total HP [Proposal]. It is the same for every ship.

## What I could not check

- How it looks on a real iPad with Safari. It was checked in Chromium only.
- Real battle logs: none exist on this machine. Marc's server was not contacted.
