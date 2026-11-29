# Class day 1 on your server: your morning steps (30 November 2026)

**For:** Marc. **From:** the server day-1 thread. **Time:** about 30 minutes before class.
Everything here is **[Proposal]**, unless it says **[Source]** or **[Tested]**.
Nothing changes on your site until you type it yourself.

---

## 0. Read this first: what your class can do tomorrow

You asked: "Can I get my students onto the server tomorrow? To battle?" [Source: you, 29 November]

**The short answer:**
- **Live battles between classmates need game 112.** It is being built tonight. It has a battle room and the practice deck from the start.
- **Game 111 on the server has no battles for your class.** In 111 the training screen sleeps until all 15 station tasks are done. On the server, every child starts a new game (see below). So nobody could battle. [Tested: the game's code, and server 0.4.0 here]
- **The children's class-link games do not come to the server.** The class link (GitHub Pages) and your server are two different websites. An iPad keeps a separate save for each. So on the server every child starts at the beginning of the station. Their class-link game is not touched. It is still there on the class link. [Tested]

### Your call: how to use the server tomorrow

| Option | What children do | What it costs |
|---|---|---|
| **1. A fresh start on the server** | Everyone logs in on the server and plays there from now on. | Every child starts the station again. Their class-link progress stays on the class link only. |
| **2. The server for battles only** (my pick for tomorrow, with the main thread) | They keep playing the class link for their quests. They open your server's link to battle a classmate with the practice deck. Everyone has the same 20 cards, so it is fair. | Two links. Each child has 3 battles at first. More battles come only from jobs done on the server. |
| **3. "Move my game" to the server, later** | The class-link game comes to the server once, then they play on the server. | Not ready tomorrow: a game change, built this week. See below. |

- **If 112 is not ready, or the two-iPad check (section 4) fails:** keep the class link, as on any day. Computer battles work there for children who finished the station.
- **More battles on day 1:** the Desk cannot give a child or a class more battles. Every new cadet has 3. [Source: the server's rule, `gmq-world-count.php`; tested: a new cadet's battle room says 3 left.] If 3 are too few for one lesson, that is a server change for another day: tell the server thread.

### Option 3 in more detail: what "move my game" needs [Proposal]

The server can already take a game from the class link's own site (server 0.3.3, the "cross-site" option, tested in `checks/server_cross_site_test.js`). Two things are missing:
1. **In your `config.php`:** one line, `'allow_origin' => 'https://christopherfi-dev.github.io'`. It lets the class link talk to your server.
2. **In the game:** the class link must know your server's web address.
   - **The simple way puts your address in the public game file.** The game would carry a line like `<meta name="gmq-api" content="https://[your site]/gmq-test/api/...">`. The repository and the class link are public, so anyone could read your site's address there.
   - **A way that keeps it out:** the builder adds a small step. You give the children a link with your address in it (for example, in Google Classroom). The game reads it from that link once and remembers it on that iPad. The address is then in your link, not in the repository.
   - **Either way:** a child presses "Move my game to the server" once, logs in, and their class-link game becomes their server game, with their cards. The rule "one game, one cadet" still holds.
- **Your call:** whether your address may be public (my pick: no; use the link way).

---

## 1. Upgrade the test folder (server 0.3.4 to 0.4.0, with the new game)

**What stays:** your saved games (`/var/www/gmq-test-data`), your `config.php`, your teacher password, your class and its code. [Tested here: a 0.3.4 folder with a saved game, upgraded with these exact steps. The game, the password and the log-in all stayed.]

**How to type these:** in PowerShell, one line at a time. Paste back what each line prints.
- `SERVER` means the ssh address in your deploy note ("PowerShell_Deploy_Info"). Type your own; never paste it into a chat.
- `COMMIT` and `SHA` are given at the end of this section, and by the main thread.

**1. Look first.** Is the folder there, with its settings file? (This prints file names only, never what is inside.)
```
ssh root@SERVER 'ls -la /var/www/html/gmq-test/api'
```
You should see `config.php` in the list. If you do not, stop and tell the main thread.

**2. Keep a copy of the old folder and the saved games** (in `/root`, which the web cannot reach).
```
ssh root@SERVER 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-034 && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-034 && ls /root'
```
You should see the two new backup folders in the list.

**3. Download the zip.**
```
ssh root@SERVER 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/COMMIT/engines/gmq-world/ZIPNAME'
```
- `ZIPNAME` is `GMQ_Server_Test_Folder.zip` (with game 112) or `GMQ_Server_Test_Folder_game111.zip` (with game 111).

**4. Check its fingerprint.**
```
ssh root@SERVER 'sha256sum /var/www/html/gmq-test.zip'
```
The long number must be exactly `SHA`. If it is not, delete it and stop:
```
ssh root@SERVER 'rm /var/www/html/gmq-test.zip'
```

**5. Unpack it over the old folder.** `-o` means "replace the old files without asking". The zip has no `config.php` and no saved games, so yours stay.
```
ssh root@SERVER 'cd /var/www/html && unzip -o gmq-test.zip && rm gmq-test.zip'
```

**6. Check the settings file is still there.**
```
ssh root@SERVER 'ls -la /var/www/html/gmq-test/api/config.php'
```

**7. The server check.** Open `https://` + your site + `/gmq-test/teacher.html` and log in.
- Every line should be green. The version should say **0.4.0**.
- **If it still says 0.3.4 after a minute:** PHP may be keeping the old code in memory. Look first: `ssh root@SERVER 'systemctl list-units --type=service | grep -i fpm'`. Then reload the one it names, for example: `ssh root@SERVER 'systemctl reload php-fpm'`. Reload the Desk.
- Open `https://` + your site + `/gmq-test/`. The front page says which game is inside: **Sketch version 112** (or 111).

**If something went wrong: put the old folder back.**
```
ssh root@SERVER 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-034 /var/www/html/gmq-test'
```
Only if saved games look wrong too (unlikely: the upgrade never writes to them):
```
ssh root@SERVER 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-034 /var/www/gmq-test-data'
```

### The zips

| Zip | Game | Server | Commit | sha256 |
|---|---|---|---|---|
| `GMQ_Server_Test_Folder_game111.zip` | 111 | 0.4.0 | `5cd66a3cb71dfaeb4e89fa4bf3d898e828fd15d7` | `97bf4f20671e8a444b09355093038967c8fb728cd149f8f909a77601646421af` |
| `GMQ_Server_Test_Folder.zip` | 112 | 0.4.0 | `e2a03cebd89e3b80434b0facdf9f74aa7edeb23b` | `c2f802acac6b82644fd8cd91d1ee8469b0079bd69d458ab7dfa00fe0594f2017` |

Both zips were downloaded back from GitHub here, and their fingerprints matched. The 112 zip holds the builder's final game (its commit 095b76c).

**For 112, step 3 is exactly** (one line):
```
ssh root@SERVER 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/e2a03cebd89e3b80434b0facdf9f74aa7edeb23b/engines/gmq-world/GMQ_Server_Test_Folder.zip'
```
and step 4 must print `c2f802acac6b82644fd8cd91d1ee8469b0079bd69d458ab7dfa00fe0594f2017`.

---

## 2. The Desk, before class

Open the Desk (`/gmq-test/teacher.html`), log in, and open your class.

**1. Remove the test cadets.**
- Press **Remove** beside every made-up cadet (Nova, Orbit, and any other).
- **Remove the cadet you made with a real first name** (your own test log-in on 29 November). Otherwise a child in your class with that name would meet "That is not the secret number for this name." [Source: the main thread's note, 29 November]
- **Remove** deletes that cadet's saved game and its copies. The name is then free. [Tested: a new cadet with the same name then starts a fresh game.]

**2. Check these settings, then press Save these settings.**
- **New cadets:** "may join". (After every child has logged in once, you can set it to "closed", so no stranger can join with your code.)
- **Classmates are shown by:** "Cadet and first name, with the ship name". A class made on the test folder starts with "ship name only", which hides a child who has no ship name yet. [Tested]
- **Live battles in the battle room:** "on: practice deck".
- **Ship names:** it has one choice, "picked from the list (no typing)". Leave it.

**3. Write the class code on the board.** Five letters. (It is never written in the repository.)

**Two children with the same first name?** Decide their names before class, such as "Mia B" and "Mia S", and tell them. Why:
- The server knows a child by their first name. The second "Mia" would be told the number is wrong.
- **After 5 wrong tries, the first Mia is locked out for 10 minutes.** [Tested]
- "Mia B" and "MiaB" are two different cadets. The child must type the same way each time. Capital letters do not matter.
- Names must be typed in English letters. A name the kind-words check refuses by mistake can be allowed on the Desk ("Real names to allow").

---

## 3. What to tell the children

### What a new cadet sees first [Tested, game 111 on server 0.4.0]
- After the log-in, the top of the screen says "Flying as Mia", with **Log out**. [Tested again on the final 112, from the zip.]
- Then the story opens: "Earth Needs Your Help!", 7 short screens, with **Next**, **Read to me** and **Skip**.
- After the story (or **Skip**), game 112 shows "Pick a name for your ship." Tapping a name paints it. Then the game says: "To battle a classmate, go to the Launch Bay and tap the training screen. Or type: battle."
- The child stands in the **Arrival Dock** of the station, at the start of the game. A message box must be closed with **OK** before typing works.
- **Where the battle room is (game 112)** [the builder's words; checked here when 112 is final]: walk north to the **Launch Bay** (north of the Navigation Bay, which is right of the Arrival Dock). Tap the **training screen**. Tap **Battle a classmate**. Typing `battle` also walks the child there.
  - In 112 the Launch Bay door is open from the start. (In 110 and 111 it stayed locked until the ship's Navigation part was fitted.) Launching the ship still needs all five parts.

### If you chose option 2 (battles only), say:
"Today on the server we only battle. Your quests stay on the class link. On the server you will see the story again from the start: press **Skip**. Walk to the Launch Bay, tap the training screen, then **Battle a classmate**. Your class link game is safe. Nothing there changes."

### If you chose option 1 (a fresh start), say:
"From today we play on the server. Your game starts again at the beginning, on the station. Your old game is still on the class link, but from now on we use this one. Your game will follow you to any iPad."

### One count of battles [Source: your decision 1, 29 November: a live battle uses one battle from the same count]
- Each child has **3 battles** at the start. A battle against the computer ("The practice deck") and a live battle with a classmate both use one.
- **If the plan is live battles, say:** "Today we battle each other. Tap **Battle a classmate**, not The practice deck." Otherwise a child may spend all 3 on the computer first.

### For both: how to log in
Say it, and put the steps on the board:

1. "Open the link: [your site]/gmq-test/play.html."
2. "Type the class code from the board."
3. "Type your first name, the same way every time."
4. "Choose a secret number with 4 digits. It is your key. Do not tell a friend."
5. "Next time, type the same name and the same number. Your game is there, on any iPad."
6. "When you finish on an iPad that is not yours, press **Log out**."

**Good numbers** [Proposal]: not 1234, not 0000, not four of the same digit. Why: a classmate who types your name and guesses 1234 opens your game.

### Your call: where the children keep their number

| Option | Good | Not so good |
|---|---|---|
| **A. On your class list, kept by you** (my pick) | A child who forgets asks you. Nothing for them to lose. | You write 14 numbers. |
| **B. On a card in their pencil case or planner** | Their own job. | Cards get lost or seen. |
| **C. In their head only** | Nothing written. | Some will forget. |

- **Whatever you choose:** if a child forgets, press **New secret number** on the Desk, type a new 4-digit number, and tell the child. Their game stays. This also undoes a lock. [Tested]
- You cannot read a child's number on the Desk. The server keeps only a scrambled form of it.

### Ship names
- **With game 112** [tested on a test copy of 112]: "Pick a name for your ship." Three big buttons with names from the list, "Show me three more", and "Later". A tap paints the name. Nothing for you to approve. It also opens from **My ship**.
- **With game 111:** there is no picker. If a child types a name that is not on the list, the game says "The paint will not stick. Pick a kind name.", even for a kind name. Tell the children: "Ship names come later. You are Cadet [your name] for now."

---

## 4. A 5-minute check with two iPads, before class

Use two iPads (or an iPad and a phone). Made-up names only.

1. On iPad 1, open `.../gmq-test/play.html`. Log in as **Nova**, with any good 4-digit number.
2. On iPad 2, log in as **Orbit**.
3. Check the version: the small words at the end of the row of buttons marked "More" say **Sketch version 112**. If they show an older number, reload the page.
4. Both: pick a ship name from the three offered.
5. Both: walk to the Launch Bay, tap the training screen, then **Battle a classmate** (or type `battle`).
6. On iPad 1, press **Invite** beside Orbit. On iPad 2, press **Yes**.
7. Play to the end. Both iPads should show the same winner.
8. On the Desk, press Refresh. The "Live battles" list shows it.
9. **Press Remove for Nova and Orbit.**

If steps 1 to 8 work, the battles are ready for your class.

---

## 5. If something fails

| What you see | Try this |
|---|---|
| "That class code is not known." | Check the code on the Desk. Letters only, no spaces. |
| "That is not the secret number for this name." | Another child may have the same name: add a letter ("Mia B"). If it is really their game: **New secret number** on the Desk. |
| "Too many wrong tries." | **New secret number** on the Desk, or wait 10 minutes. |
| "This class is not taking new cadets." | On the Desk, set New cadets to "may join". |
| "Your game is open on another iPad." | The child logged in somewhere else. Press **Bring it here**. |
| "not saved yet: no connection" | The school wifi dropped. The game keeps trying. Do not close the page. |
| A live battle stops, or one child leaves | The computer flies the away child's ship. No cards are at stake: it is the practice deck. It still uses one battle each. |
| The battle room shows no classmates | Both children must be in the battle room at the same time. |
| You brought back a child's older game, and the ship-name picker opens | The child picks a name, and the game is there. In game 112 the line "Your Commander changed your game." may not show on the screen then, so tell the child yourself. (Fixed in the next version.) |
| The Desk has a red line | Read the words under it. Stop and tell the main thread. |
| Anything else | **Fall back:** the children play the class link as usual. Computer battles work there for children who finished the station. |

**Never paste your password, your setup word, your class code or a key into a chat.**

---

## 6. The garbled symbols ("âŒ«" for the delete key)

- **Fixed in game 111 and later** [Tested: 111 names its letters itself, `<meta charset="utf-8">`]. The upgrade in section 1 brings the fix. Nothing more is needed.
- **Optional** [Proposal]: your nginx can say the same for every page, with one line, `charset utf-8;`. My pick: **not tomorrow**. One change at a time on a class morning. If you want it another day:
  1. Find the file (look first): `ssh root@SERVER 'grep -rn gzip /etc/nginx/'`. The file is the one where you turned on compression.
  2. Keep a copy: `ssh root@SERVER 'cp FILE /root/nginx-site-backup.conf'` (FILE is the name step 1 printed).
  3. Open it: `ssh -t root@SERVER 'nano FILE'`. Under the line `gzip on;`, add `charset utf-8;`. Save (Ctrl+O, Enter, Ctrl+X).
  4. Check, then reload: `ssh root@SERVER 'nginx -t && systemctl reload nginx'`. It must say "syntax is ok".
  - **Undo:** `ssh root@SERVER 'cp /root/nginx-site-backup.conf FILE && nginx -t && systemctl reload nginx'`.

---

## 7. What was tested, and what was not

**Tested here (server 0.4.0 on PHP's small server, 29 November):**
- **the 112 zip, installed under `/gmq-test/` as on your server:** the builder's two-iPad live battle test, all 28 checks pass (the room; invite, no thanks, yes; a battle to the end; a reload in the middle; a child who leaves; no battles left); a new cadet's first minutes (story, Skip, ship picker, the battle line, `battle`); the upgrade from 0.3.4 again
- `checks/server_zip_test.js` on the 112 zip: every step passes but two. One is expected (the class link still has 110). The other is small: after you bring back an older copy for a child with no ship name, the ship-name picker covers "Your Commander changed your game." (sent to the builder; it matters only if you clear or bring back a game)
- the upgrade from 0.3.4 to 0.4.0 with the steps of section 1 (saved game, settings file, teacher log-in and a cadet's log-in all kept)
- Remove; "closed: no new cadets"; a second child with the same name; the lock after 5 wrong tries; "Mia B" and "MiaB" as two cadets
- a typed ship name on the list (painted) and one not on the list (refused, with three offers)
- the battle room with no ship names ("Cadet Mia"; 3 battles left for a new cadet)
- `checks/server_zip_test.js` on the 111 zip: every step of the install note passes. Its one failure is expected: the zip's game (111) is newer than the class link's (110).

**Not tested:**
- (Done since: the main thread reviewed 112 on 29 November: `parse_check`, `class_update_test` 110 to 112, `ship_picker_test`, `battle_way_test` and `live_room_test` pass, and the picker and the battle room were looked at as pictures at three sizes.)
- your server itself, your school wifi, a real iPad's browser
- 14 children logging in at the same moment on your server (here, `server_class_test.js` and `server_grade_measure.js` passed with 14 and 60 made-up cadets on 26 November)

**What could prove this wrong:**
- School wifi that drops for 20 seconds makes a child "away" in a live battle, and the computer plays for them. If it happens often, tell the server thread: that time can be longer.
- An iPad that keeps the old game page in its memory. The version number in the "More" row tells you.
