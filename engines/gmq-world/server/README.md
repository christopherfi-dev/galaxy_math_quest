# GMQ world server • 0.4.6 development candidate

Test on a private address with fictional accounts. The Commander’s Desk is one administrator account for all classes on this installation. Keep its password with one coordinator. Use a different class code for every group and close enrolment after checking each roster.

In this candidate, new classes start in ship-only mode with the card board, saved-deck games, live games and map presence switched off. Existing classes retain their own settings, including the previous live default for legacy records. Review each class before using it. In ship-only mode a cadet needs a ship name to appear in a classmate list or send a live invitation. Tally scores pause in that mode. Changing visibility cannot recall messages, screenshots or records already delivered to devices.

The authenticated join, load and claim replies include `save_owner`, a random private identifier used to match queued work to that account. A PIN reset keeps it. Removing a cadet and reusing the name creates a new identifier. It grants no access on its own. Back up the data directory before any migration. Test an older save on a separate installation before wider use.

Version 0.1 was built on 17 November. What changed, and why: `proposals/GMQ_Server_Report_v1_2026-11-26.md`.

## What it is

A small PHP server, built like your Math Skills engine: one API, flat JSON files, a login, and any key in a settings file that stays on the server. PHP 7.4 or newer.

| It does | It does not do yet |
|---|---|
| Remembers each cadet's game, on any device | Mark the maths. The page still does that. |
| Keeps your codes for the real-life tasks, so they are not in the page | Hold the world's facts. The page sends the AI its "world slice". |
| Ship names picked from a list of about 3,600 kind space names, three at a time: nothing to approve (0.4) | |
| Shows classmates by the display setting for their own class | |
| Counts each cadet's battles by your rule: 3, then one more for 3 jobs or finds, a quest, or 2 belts (0.4) | |
| Live battles between two classmates on two iPads, with the practice deck: the room, invites, the order of choices, the clock, the result (0.4) | Play the battle: the iPads do (the battle thread's piece) |
| Friendly live battles (30 November): each child's own ship and cards, taken from the saved games the server holds; when at least one player has finished the 15 station tasks and the other can borrow a practice ship | Build the decks: the iPads do, from what the server sends |
| Shows you the whole class on one page, with older copies of a game to bring back | |
| Checks who won a challenge, on the Desk, by playing the battle's record again ("Check who won") | Check it by itself: you press the button |
| Lets only the newest device of a cadet save, so an older iPad cannot spoil a newer game | |
| A server check, and a first-time password setup with no command line | |
| (Off until you turn it on) a class card board, and battles against a classmate's saved deck | |
| Passes what a cadet types to the AI, inside the constraint file, and checks the reply first (off) | |

## The files

| File | What it is |
|---|---|
| `index.html` | the folder's front page: Play, or the Commander's Desk |
| `teacher.html` | the Commander's Desk: the server check, your classes, every cadet, the settings, older copies, battles |
| `api/gmq-world-api.php` | the server |
| `api/gmq-world-cards.php` | the card board and battles. The server loads it; it is never opened by itself. |
| `api/gmq-world-shipnames.php`, `api/shipnames.json` | (0.4) the ship name list and its rule: three names offered, a name picked, never a classmate's |
| `api/gmq-world-count.php` | (0.4) how many battles a cadet has, by your rule (decision 5). `battle-count.js` is the same rule for the game |
| `api/gmq-world-live.php` | (0.4) live battles: the battle room, invites, moves, the clock, away, the end (0.4.3: a battle is brought up to now wherever it is read, and ends when it cannot go on) |
| `api/gmq-world-near.php` | (0.4.4) seeing each other: where each classmate is now (a galaxy, a flight, or a place), for the space map. Only ids from fixed lists; names and part colours from the server's own records; `data/live/CLASS/near.json` under a lock. The Desk's switch "Seeing each other" is off until you turn it on. |
| `api/gmq-world-cardlist.php` | reads the card list, and makes the starter pack by the battle thread's rule (the same pack as `GMQBattleOwn.starter`, seed for seed) |
| `api/cards.json` | (in the zip only) a copy of the battle thread's `docs/battle/cards.json`. With it, the server, not the page, says which cards are rare or epic. |
| `cards-test.html`, `battle-piece.js` | (the page here; the piece in the zip only) a test page where pretend cadets try the card board and battles against each other's saved decks, with the battle thread's `GMQBattleOwn` (it shows the cards at stake, and the computer flies the classmate's own deck). Off until the teacher turns it on. |
| `api/config.sample.php` | settings. Copy it to `api/config.php` **on the server** and fill it in there. |
| `tools/set-teacher-password.php` | sets the teacher password from the command line, if you prefer that to the setup word |
| `../constraints/gmq-world.txt` | the constraint file the AI runs inside. In the zip it is in `api/constraints/`. |
| `../build_test_folder.sh` | builds the zip, with the class link's game as `play.html` |

`api/config.php` and the data folder are **never** in this repository or in a zip.

## How a cadet logs in [Proposal]

- You make a class on the Commander's Desk. It gets a 5-character class code.
- A cadet types the class code, their first name, and a 4-digit secret number they choose.
- The same three things open the same game on any device.
- **The newest log in saves.** When a cadet logs in on a second device, the first one can no longer save. Its game is not lost: if it held more than the server's, the server keeps it as an older copy you can bring back.
- A log in lasts a school day (10 hours) [pick], kept in the data folder. Version 0.1 lost log ins after 24 minutes without use.
- **(0.4.5) The game's calls use only its token.** A call that carries the token (the header `X-GMQ-Session`) reads and sends no log-in cookie. Before, in one browser, the game's calls replaced the Desk's cookie, and the Desk asked to log in again (Marc, 7 December). The Desk also clears its "not the teacher password" line after a good log-in. Checked by `checks/server_session_hours_check.js` and `checks/world_teacher_page_test.js` (both fail on 0.4.4). Marc's steps: `engines/gmq-world/steps_draft/Server_Update_Steps_0.4.5.md`.
- Five wrong secret numbers lock that name for ten minutes. You can give a cadet a new number.
- The server stores the number only as a hash, as your Math Skills engine stores passwords.
- Two cadets with the same first name in one class cannot both be "Mia". The second adds a letter: "Mia B".
- **(0.4) Ship names come from a list** [Source: Marc, 29 November]. The game offers three, "Show me three more", and a tap paints the name at once. Classmates see "Cadet Mia (Swift Comet)". The whole design: `proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md`.

## Older copies

The server keeps up to 5 older copies of each game, with why each was kept:
- **before the game went back:** a save that had less in it than the game before (a new game by mistake)
- **from another iPad, not kept:** an older device sent a game with more in it than the server's
- **before you cleared it**, **before you brought back an older copy**

On the Desk: "Older copies", then "Bring this back".

## Cards between classmates (off until you turn them on, for each class)

- **The class card board:** which cards classmates have found, and up to five finders, as "Cadet Mia (Swift Comet)" [Source: Marc, 29 November]. The Desk can show ship names only (for outside the class, later).
- **Battles against a classmate's deck:** the computer plays the deck on the challenger's iPad, so nobody has to be online together. Only a cadet who turns on "classmates may battle my deck" can be battled. [pick]
  - **friendly only:** nothing at stake
  - **challenge: winner takes both** (Marc's rule): each side puts up one rare or epic card, picked at random from its deck. The challenger sees both before agreeing.
  - **challenge: away cadet keeps card:** the challenger can lose their card; the classmate who is away never loses one. If the challenger wins, they get a copy.
- A cadet whose deck was battled is told at their next log in.
- The game has no buttons for these yet. The cards thread, the battle thread and the main thread add them: `proposals/GMQ_Server_Wiring_v1_2026-11-26.md`.

## The AI, and how it is kept inside the world

- The AI is **off** until you set `provider` and a key in `config.php`. Keep it off on a test folder.
- When it is on, the page sends only the lines the game does not understand.
- The server sends the AI your constraint file, the place the cadet is in, and the cadet's words.
- **The reply is checked before a child sees it.** It is stopped if it has a number the world did not give, marks or gives an answer, hands out a card or a reward, is longer than 4 sentences or has a sentence over 16 words, has unkind words, or steps out of the world ("as an AI...").
- A cadet can ask at most 12 times a minute.
- The server does not yet act on the AI's tags (`[TRY]`, `[MOVE]`, `[TRACE]`): it removes them. So the AI can describe, and cannot change anything.

## To try it on your own computer

```
cd engines/gmq-world/server
cp api/config.sample.php api/config.php        # then set 'setup_code' to a word of your own
cp ../../../docs/index.html play.html
cp ../../../docs/battle/cards.json api/cards.json                              # the card list (optional)
sh ../battle_piece.sh ../../../docs/battle/own.html > battle-piece.js          # the battle, for cards-test.html (optional)
php -S localhost:8080
```

Open `http://localhost:8080/teacher.html`. The server check says what is missing.

## How it was tested (all on this machine)

| Test | What it plays |
|---|---|
| `checks/world_server_test.js` | (from 0.1, unchanged) the API: a cadet, a second device, a stranger, the teacher, the AI reply check. 40 checks. |
| `checks/world_online_test.js` | (from 0.1, unchanged) the game against the server in a browser |
| `checks/server_class_test.js` | 14 pretend cadets, two devices each, all at once (PHP with 8 workers); then the card board and about 20 battles at once while every device keeps saving |
| `checks/server_game_test.js` | the game, before the wiring (105 to 107) or after it (108 on), against the server: two devices, leaving and coming back, the teacher clearing a game while an iPad is open, and bringing it back |
| `checks/server_desk_test.js` | the Commander's Desk in a browser, at three screen sizes, including a data folder anyone could read |
| `checks/server_zip_test.js` | the steps in `READ_ME_FIRST.md`, done on the zip itself |
| `checks/server_php_check.py` | every PHP file parses, and uses nothing newer than PHP 7.4 (a search; there is no PHP 7.4 here); every page's script parses, with no `?.` or `??` |
| `checks/server_cards_check.js` | (0.3) the server knows all 118 cards as the list has them, and its starter pack is the battle thread's on 20,000 seeds |
| `checks/server_catalogue_test.js` | (0.3) with the card list: a card by id or name is one card; the list, not the page, says the kind; ship parts stay out of decks; the test starter pack |
| `checks/server_review_test.js` | (0.3.1) the 14 faults an independent review found, each played again: `{}` kept as `{}`; real names (Pornthip, Siriporn, Poo...) allowed and curses refused; copies kept and never pushed out by smaller ones; no card in two books after a copy is brought back; the teacher lock under many tries at once; logs in any letters; codes starting with 0; late battles; and more |
| `checks/server_battle_check_test.js` | (0.3.1) "Check who won" on the Desk: an honest battle, a false claim and a weakened classmate deck, played by a made-up child with the battle thread's engine |
| `checks/server_wiring_test.js` | (0.3) the game's NET wiring (`../wiring/`), made in a copy of the game and played against the server |
| `checks/server_shipnames_check.py` | (0.4) the ship name list: every pair through the server's name checks, a stop list, 20,000 offers |
| `checks/server_battle_count_check.js` | (0.4) the battle count: the server's rule and the game's copy agree on 5,000 games |
| `checks/server_live_test.js` | (0.4) live battles with pretend iPads: the room, invites, an 18-step battle, the clock, away, leaving, every way a battle ends, the Desk, 5 battles at once |
| `checks/live_end_test.js` | (0.4.3) battles that end when they cannot go on: a child who finished or left is free at once; both iPads off: free after `live_gone` (default 120 s, optional in `config.php`); a 10-second Wi-Fi blip does not end a battle; the tiles never say "in a battle" for one that ended; a child whose iPad was off is told once |
| `checks/near_test.js` | (0.4.4) seeing each other, played on pretend iPads: the switch off (no calls), on (same class only; names from the server), flying, parked, landed (dim), tapped and typed words, a page that sends another name or an unknown place, reduce motion, a hidden page, a closed game, the preview with no server, crowds of 2, 6 and 16 at three screen sizes |
| `checks/near_load_check.js [minutes]` | (0.4.4) 16 pretend iPads every 2 seconds (10 minutes by default): answer times, no classmate lost or doubled, the file stays small |
| `checks/friendly_mixed_engine_test.js` | (0.4.3) a friendly battle where one child has no ship yet: that seat is `{ practice: true }` (five Standard parts, the practice deck); 3,000 battles mirrored on two iPads and replayed; and a measure of how often a finished ship beats the practice ship |
| `checks/server_live_piece_test.js` | (0.4) a live battle from end to end: the battle thread's piece in two browser pages, the server between them: a whole battle, a timeout, a child who leaves |
| `checks/friendly_live_server_test.js` | (friendly) a friendly live battle end to end with two made-up cadets who own different decks, parts and upgrades: who may, cards claimed in the request ignored, a Spy not owned dropped, mirrors, nothing moves, one battle used, the record replays |
| `checks/server_cards_page_test.js` | (0.3) the test page in a browser: two pretend cadets, a starter pack each, the board, a challenge backed out and then won, the battle over the whole screen, the news, three sizes |

**Not tested:** your host, a real iPad on school wifi, PHP 7.4 itself, a real AI model, and real children.
