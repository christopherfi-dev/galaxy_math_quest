# Battles on your server: the class guide (1 December 2026)

**For:** Marc. **From:** the server thread. **Your class:** 16 children. [Conflict: CLAUDE.md says 14.]
Everything here is **[Proposal]**, unless it says **[Source]** or **[Tested]**.
Nothing changes on your site until you type it yourself.

---

## 0. In one minute

- **Children battle each other on your server, not on the class link.** The class link has computer battles only.
- **The server and the class link keep separate games.** A child's class-link progress does not move to the server. [Tested]
- **Two kinds of battle with a classmate:**
  - **Practice battle:** the practice deck, the same 20 cards for both. Open from the start.
  - **Friendly battle:** each child's own ship and own cards. Opens only when **both** children have done **all 15 station tasks on the server**. [Source: server code, `gmq-world-live.php`]
  - Nothing is won or lost in either.
- **3 battles each** to start. More come from doing maths on the server (section 5).
- **Updated 2 December:** the zip now has **game 120.1** (the same game as the class link today: Tally Station with every job, the Greenhouse, the end of Stardust, Brindaro) and **server 0.4.1** (unchanged). Earlier zip: game 114.

---

## 1. Upgrade your test folder (to server 0.4.1 with game 120.1)

**What stays:** your saved games (`/var/www/gmq-test-data`), `config.php`, your teacher password, your class and its code.

**How to type these:** in PowerShell, one line at a time. Paste back what each line prints.
- `SERVER` is the ssh address in your deploy note. Type your own. Never paste it into a chat.
- The zip is bigger than before (about **76 MB**), because it carries the room pictures.

**1. Look first.** (File names only, never what is inside.)
```
ssh root@SERVER 'ls -la /var/www/html/gmq-test/api'
```
You should see `config.php`. If not, stop and tell the main thread.

**2. Keep a copy of the old folder and the saved games** (in `/root`, which the web cannot reach).
```
ssh root@SERVER 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-1202 && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-1202 && ls /root'
```
You should see the two new folders.

**3. Download the zip.**
```
ssh root@SERVER 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/fcee521a70c2184c69136f5f09702366a91c73ca/engines/gmq-world/GMQ_Server_Test_Folder.zip'
```

**4. Check its fingerprint.**
```
ssh root@SERVER 'sha256sum /var/www/html/gmq-test.zip'
```
It must print exactly `8e6a40255eb06d5d541652b820b5a09a7fde2190697ce237a88ea062d1f16934`. If not, delete it and stop:
```
ssh root@SERVER 'rm /var/www/html/gmq-test.zip'
```

**5. Unpack it over the old folder.** (`-o` replaces old files without asking. The zip has no `config.php` and no saved games.)
```
ssh root@SERVER 'cd /var/www/html && unzip -o -q gmq-test.zip && rm gmq-test.zip && ls gmq-test/rooms/img | wc -l'
```
The last number should be **576** (the room pictures).

**6. Check the settings file is still there.**
```
ssh root@SERVER 'ls -la /var/www/html/gmq-test/api/config.php'
```

**7. Check on the Desk.** Open `https://` + your site + `/gmq-test/teacher.html`.
- Every line green. The version says **0.4.1**.
- If it still says an older version after a minute, PHP may keep old code in memory. Look first: `ssh root@SERVER 'systemctl list-units --type=service | grep -i fpm'`, then reload the one it names, for example `ssh root@SERVER 'systemctl reload php-fpm'`.
- Open `https://` + your site + `/gmq-test/`. It says **Sketch version 120.1**.

**Undo** (if something went wrong):
```
ssh root@SERVER 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-1202 /var/www/html/gmq-test'
```
Only if saved games look wrong too (the upgrade never writes to them):
```
ssh root@SERVER 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-1202 /var/www/gmq-test-data'
```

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

1. **Open the server link:** your site + `/gmq-test/play.html`. **Not the class link.**
2. **Log in:** the class code, their first name (the same way every time, English letters), and a 4-digit secret number they choose and keep.
3. **Pick a cadet:** eight pictures. Tap one. (It can be changed later from My ship.) [Tested: this comes first, right after the log-in.]
4. **The story:** press **Skip** if they have seen it.
5. **Pick a ship name:** three names, or "Show me three more". Tap one.
6. **Go to the battle:** type `battle`, or walk north to the **Launch Bay** and tap the **training screen**.
7. **Tap "Battle a classmate".** The battle room shows the classmates who are there.
8. **Tap a classmate.** The game asks "Which kind?". Tap **Practice battle** (open to all), or **Friendly battle** (open only when both have finished the 15 station tasks on the server; before that, the room says so). That tap sends the invite. [Tested: the practice battle]
9. **The classmate taps Yes.** The battle opens on both iPads. Each has 1 minute per choice. If a child leaves, the computer flies their ship.

**Words for the class:** "Today we battle each other on the server. Your quests stay on the class link; your class-link game is safe. Tap **Battle a classmate**, not The practice deck: the practice deck is the computer, and it uses one of your 3 battles too."

---

## 4. The class link and the server: what each gives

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
| The cadet pictures or the painted Tally Station rooms are empty or slow | They load the first time. Wait. If they never come, check that section 1, step 5 printed 576. |
| "A friendly battle needs your own ship" | That child has not finished the 15 station tasks on the server. Choose Practice battle. |
| "You have no battles left." | Earned by maths on the server (section 5). |
| "Your game is open on another iPad." | The child logged in elsewhere. Tap **Bring it here**. |
| A battle stops, or a child leaves | The computer flies the away ship. Nothing is lost. |
| The battle room shows nobody | Both children must be in the battle room at the same time. |
| Anything else | **Fall back:** the class link, as on any day. |

**Never paste your password, setup word, class code or a key into a chat.**

---

## 8. What was tested, and what was not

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
