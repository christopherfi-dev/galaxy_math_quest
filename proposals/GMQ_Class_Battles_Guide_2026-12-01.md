# Battles on your server: the class guide (1 December 2026)

**For:** Marc. **From:** the server thread. **Your class:** 16 children. [Conflict: CLAUDE.md says 14.]
Everything here is **[Proposal]**, unless it says **[Source]** or **[Tested]**.
Nothing changes on your site until you type it yourself.

---

## 0. In one minute

- **Updated 3 December: children battle each other from the class link,** once step 7 of the server update is done (one line in your settings file). The class link then asks each child to log in to your server. [Source: your choice A, 3 December]
- **A child's first log-in on the class link brings the game already on that iPad.** [Tested here on copies; not yet on your server]
  - One exception: a child who already did a station task or earned a card on `play.html` (3 December) keeps that server game. The iPad's game is kept as a copy on the Desk, which you can bring back.
  - If your server does not answer within about 8 seconds, the game plays on the iPad, as before.
- **Two kinds of battle with a classmate:**
  - **Practice battle:** the practice deck, the same 20 cards for both. Open from the start.
  - **Friendly battle:** each child's own ship and own cards. Opens only when **both** children have done **all 15 station tasks on the server**. [Source: server code, `gmq-world-live.php`]
  - Nothing is won or lost in either.
- **3 battles each** to start. More come from doing maths on the server (section 5).
- **Updated 3 December, afternoon:** the zip now has **game 124.7** (the log-in first, the iPad sideways fixes, typing sideways, and the first move of a live battle) and **server 0.4.2**. Earlier zips today: game 124.4; before that 120.1 and 114.

---

## 1. Upgrade your test folder (to server 0.4.2 with game 124.4)

**What stays:** your saved games (`/var/www/gmq-test-data`), `config.php`, your teacher password, your class and its code.

**The steps, with a Copy button on every line:** https://christopherfi-dev.github.io/galaxy_math_quest/teacher/server-update.html
(The same steps as plain text: `docs/teacher/server-update.txt`. They are kept in one place, so they never disagree.)

- Mac (Terminal) or the Windows PC (PowerShell).
- Steps 1 to 6: the zip (about 80 MB). Step 7: one line in `config.php`, so the class link can use your server. Step 8: check in the browser.
- Do step 7 between lessons: from that moment the class link asks children to log in.

**Your choice, optional:** friendly battles use the ship each child fitted at the station. That is on [Source: your decision 10, 30 November]. To turn it off (then each child's part cards make the ship), add one line to `config.php`: `'friendly_ship' => false,`. My pick: leave it on.

---

## 2. The Desk, before class

Open the Desk, log in, open your class. Then:

1. **Remove any made-up cadets** (Nova, Orbit, and any test log-in that used a real first name). Press **Remove** beside each.
2. **Set these, then press Save these settings:**
   - **Classmates are shown by:** "Cadet and first name, with the ship name".
   - **New cadets:** "may join". (After all 16 have logged in once, you can set "closed".)
   - **Live battles in the battle room:** "on".
3. **Same first names:** decide them before class ("Mia B", "Mia S") and tell those children. A second "Mia" is told the number is wrong, and 5 wrong tries lock the first Mia out for 10 minutes. [Tested] **New secret number** on the Desk undoes a lock and keeps the game.
4. **Write the class code on the board.** (It is never in the repository.)

---

## 3. What a child does, step by step

Put the link and the steps on the board.

1. **Open the class link,** as on any day. It asks **Who is flying today?** (Your site + `/gmq-test/play.html` works too: the same server, the same game.)
2. **Log in:** the class code, their first name (the same way every time, English letters), and a 4-digit secret number they choose and keep.
3. **Pick a cadet:** eight pictures. Tap one. (It can be changed later from My ship.) [Tested: this comes first, right after the log-in.]
4. **The story:** press **Skip** if they have seen it.
5. **Pick a ship name:** three names, or "Show me three more". Tap one.
6. **Go to the battle:** type `battle`, or walk north to the **Launch Bay** and tap the **training screen**.
7. **Tap "Battle a classmate".** The battle room shows the classmates who are there.
8. **Tap a classmate.** The game asks "Which kind?". Tap **Practice battle** (open to all), or **Friendly battle** (open only when both have finished the 15 station tasks on the server; before that, the room says so). That tap sends the invite. [Tested: the practice battle]
9. **The classmate taps Yes.** The battle opens on both iPads. Each has 1 minute per choice. If a child leaves, the computer flies their ship.

**Words for the class:** "Today we log in, then battle each other. Your game on this iPad comes with you the first time you log in. Tap **Battle a classmate**, not The practice deck: the practice deck is the computer, and it uses one of your 3 battles too."

---

## 4. The class link and the server: what each gives

**Updated 3 December:** after step 7, the class link and `play.html` use the same server and the same game. The table below is how it was before.

| | Class link (GitHub Pages) | Your server (`/gmq-test/play.html`) |
|---|---|---|
| Game | 120.1 today (the preview link has 123.2, not yet on either) | 120.1 (installed by Marc, 2 December) |
| Saved where | on that iPad only | on your server: any iPad, with the name and number |
| Battles | the computer only (the practice deck from the start; their own cards after the 15 station tasks) | classmates: practice battles from the start; friendly battles after the 15 station tasks **on the server** |
| Progress | stays there | starts new; class-link progress does not come over |

---

## 5. Battles: 3 each, and how more are earned

- Every child has **3 battles** at the start. A practice battle, a friendly battle and a battle against the computer each use one. [Source: your decision 1, 29 November: one count]
- **More battles come from maths done on the server:**
  - 1 more for every 3 different jobs or finds
  - 1 more for every finished quest
  - 1 more for every 2 asteroid belts cleared
- The battle room says what earns the next one.
- The Desk cannot give extra battles. [Tested]
- Practice credits no longer buy battles; they still buy cards. [Source: your yes, 29 November]

---

## 6. A 5-minute check with two iPads, before class

Made-up names only (for example Nova and Orbit).

1. iPad 1: open the server link, log in as **Nova**. iPad 2: log in as **Orbit**.
2. Both: pick a cadet. **The eight cadet pictures must show** (not empty boxes): they come from the new `rooms/img` folder. [Tested]
3. Skip the story, pick a ship name.
4. Both: type `battle`, then tap **Battle a classmate**.
5. iPad 1: tap Orbit, then **Practice battle**. iPad 2: **Yes**.
6. Play to the end. Both iPads show the same winner.
7. Desk: Refresh. The "Live battles" list shows it.
8. **Remove Nova and Orbit** on the Desk.

---

## 7. If something fails

| What you see | Try this |
|---|---|
| "That class code is not known." | Check the code on the Desk. |
| "That is not the secret number for this name." | Another child has that name: add a letter. Or **New secret number** on the Desk. |
| "Too many wrong tries." | **New secret number** on the Desk, or wait 10 minutes. |
| "This class is not taking new cadets." | Desk: New cadets "may join". |
| The cadet pictures or the painted Tally Station rooms are empty or slow | They load the first time. Wait. If they never come, check that step 5 of the server update printed 646 or more. |
| "A friendly battle needs your own ship" | That child has not finished the 15 station tasks on the server. Choose Practice battle. |
| "You have no battles left." | Earned by maths on the server (section 5). |
| "Your game is open on another iPad." | The child logged in elsewhere. Tap **Bring it here**. |
| A battle stops, or a child leaves | The computer flies the away ship. Nothing is lost. |
| The battle room shows nobody | Both children must be in the battle room at the same time. |
| Anything else | **Fall back:** the class link, as on any day. |

**Never paste your password, setup word, class code or a key into a chat.**

---

## 8. What was tested, and what was not

**Tested here, 3 December, for the zip with game 124.4 and server 0.4.2** (the main thread; commit `b9a945b`, sha256 `8efd65a5…`, downloaded back from GitHub: the same fingerprint):
- **Battles from the class link, across two sites** (`live_room_cross_site_test`, new): the game on one site, as on GitHub Pages, and the server on another, with step 7's line. Two and three iPads: an invite, a no thanks, a yes, a battle to the end, a reload in the middle, a child who leaves, a child with no battles left: **pass**.
- `battle_live_server_test`, `friendly_live_server_test`, and the 40 other game checks on 124.4 (42 in all): **pass**.
- `server_zip_test`: every step passes except step 8.5. After you bring back a copy on the Desk, the line "Your Commander changed your game." comes after Mission Control's opening, not first. The game itself is right. Sent to the builder for 124.5.
- The step 7 settings lines: tested on copies of the sample settings file, with and without the line. Both printed 1 and "No syntax errors".
- Not tested: a real iPad; your server itself.

**Tested here, 2 December, for the zip with game 120.1** (the main thread; commit `fcee521`, sha256 `8e6a4025…`, downloaded back from GitHub: the same fingerprint):
- `server_zip_test`: every step of the install note, on the zip itself: **pass**.
- A game saved on game 114 (the earlier zip), opened in 120.1: the station, Voltara, space and Chronosia saves kept (`class_update_test`); six Tally Station saves kept, with the cadet on open floor and a cue toward the next job (`tally_update_test`). One Tally check could not run from 114 (the food packing did not exist yet in 114). **Pass.**
- `battle_live_server_test`, `friendly_live_server_test`: **pass**.
- Not tested: a real iPad; your server itself.


**Tested here, 30 November** (server 0.4.1 on PHP's small server; the zip unpacked under `/gmq-test/`, as on your server):
- The zip, commit `6f84513`: downloaded back from GitHub, the same fingerprint. It holds game 114 (the class link's copy, byte for byte), server 0.4.1, the card list "catalogue v1.1" (the same as the game's battle piece), and 570 room pictures.
- `live_room_test`: the battle room on two and three iPads (invite, no thanks, yes, a battle to the end, a reload in the middle, a child who leaves, no battles left): **pass**.
- `friendly_live_server_test`: friendly battles with each child's own ship and cards, nothing won or lost, one battle used each: **all OK**.
- `tally_test`: Tally Station, and its painted rooms loading from `rooms/img/` next to the game: **pass**.
- `server_zip_test`: every step of the install note, and the room pictures in the folder: **pass**.
- A new child's first minutes: log in, the eight cadet pictures, the story, the ship name, the battle line. No errors.
- The upgrade from a 0.4.0 folder with a saved game: the game, the settings file and the log-in all kept. For about 2 seconds after unpacking, the server still said 0.4.0 (PHP's memory). Then 0.4.1.

**Not tested:**
- your server, your school wifi, and 16 iPads at once on it (here: 14 and 60 made-up cadets passed on 26 November)
- a real iPad's browser. **One thing to watch:** the game asks the browser whether it can make webp pictures. If an iPad says no, it loads the larger jpg/png copies (the zip carries both). The rooms then take longer to appear the first time.
- the upgrade straight from 0.3.4 to this zip (tested from 0.3.4 to 0.4.0 on 29 November, and from 0.4.0 to this one now; the steps are the same).
