# Server update: game 124.21, server 0.4.4 (the one update)

The page with Copy buttons: https://christopherfi-dev.github.io/galaxy_math_quest/teacher/server-update.html


For Marc's test folder (/gmq-test/). Updated 7 December 2026: game 124.21, server 0.4.4 and card list v1.5. This is the one update you asked for ("when all is ready"). It brings everything since 124.7:

- Your battle balance: AP halved in fives, the Main Shield 100, a card's shield stops only its own number, the practice ship has 30 AP.
- Four levels for every ship part, with the same numbers on the station and in the battle.
- Two new battle cards: Trap Net and Shadow Cloak.
- Upgrade cards give +4 HP and +5 AP (your choice, 7 December).
- New part lines, and one line about "My ship" shown once.
- Battles end when a child leaves or their iPad goes off. A finished ship can battle a classmate who is not finished yet.
- Seeing each other: classmates' ships in space, classmates in the same place, and a battle in space. It stays off until you switch it on at the Desk (step 7).
- The music, off until a child switches it on.

Seven steps, about 20 minutes with the two-iPad check. **Do it between lessons, and write to the main thread straight after (step 7).**

Type one command at a time. Tap Copy, paste into Terminal (Cmd + V), press Enter, and check what it prints before the next one.

0. Open Terminal (Mac): press Cmd + Space, type Terminal, press Enter. (On the Windows PC: open PowerShell.)

Then tell Terminal your server, once. Type this yourself, with your own ssh address after root@, no spaces. It is never written on this page.

On the Mac (Terminal):

    S=root@YOUR-SERVER-ADDRESS

On the Windows PC (PowerShell):

    $S = 'root@YOUR-SERVER-ADDRESS'

If you gave the Mac the short name gmq on 2 December (the Mac's own key), type this instead. It is all you need:

    S=gmq

If you close the Terminal window, type this line again in the new one.

Test the login.

    ssh $S 'echo ok'

- "Are you sure you want to continue connecting?" (the first time from a new computer): type yes, Enter.

- It asks for a password: type the server's root password. Nothing shows as you type. Enter.

- It prints ok: go on to step 1.

- "Permission denied (publickey)": this computer has no key for your server. Use the Windows PC, or see "Give the Mac its own key" at the bottom.

- It waits, then "Operation timed out" or "Connection refused": the school network may block ssh. Try your phone's hotspot, or do it from home.

The update
----------------------------------------

1. Look first. (File names only.)

    ssh $S 'ls -la /var/www/html/gmq-test/api'

You should see config.php. If not, stop.

2. Back up the folder and the saved games.

    ssh $S 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-before-124-21 && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-before-124-21 && ls /root'

You should see gmq-test-backup-before-124-21 and gmq-test-data-backup-before-124-21.

3. Download the new zip (about 80 MB; it downloads on the server, not on this computer).

    ssh $S 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/09321b47b0822e065edafe741af309630f45e13f/engines/gmq-world/GMQ_Server_Test_Folder.zip'

4. Check its fingerprint.

    ssh $S 'sha256sum /var/www/html/gmq-test.zip'

It must print exactly:
295f3c17eedf12c772b832b7a3ddfc4d23912fcf8f41f413c0634c182baeda24

If it prints anything else, delete it and stop:

    ssh $S 'rm /var/www/html/gmq-test.zip'

5. Unpack it over the old folder. (The zip has no config.php and no saved games.)

    ssh $S 'cd /var/www/html && unzip -o -q gmq-test.zip && rm gmq-test.zip && ls gmq-test/rooms/img | wc -l'

The last number should be 646 or more (the room pictures).

6. Check the settings file is still there.

    ssh $S 'ls -la /var/www/html/gmq-test/api/config.php'

7. Check in the browser.

- Your site + /gmq-test/teacher.html: every line green; the version says 0.4.4.

- Your site + /gmq-test/: it says Sketch version 124.21.

- On the Desk (teacher.html), under "Names and sharing": look at "Classmates are shown by". It decides the name each child sees on a classmate. Then set "Seeing each other (in space and in places)" to on, and tap "Save these settings". It reaches each iPad within about a minute. A battle in space also needs "Live battles in the battle room" on (it is on now).

- **Two iPads** (about 10 minutes). Use two test cadets, never a child's: the shortcut below changes that cadet's game.
  - On each iPad, open your site + /gmq-test/?teacher (the ?teacher shows a Teacher button) and log in as one test cadet.
  - On both, tap Teacher (in the More row), then "Go to space". Both are now at Galaxy Numerix. Each iPad shows the other's ship, with its name.
  - On one iPad, tap the other ship: it asks "Battle ...?". Tap "Practice battle" (it works for any cadet). On the other iPad, tap "Yes, battle!". Play a few turns, then close the game on the first iPad. The second iPad goes on: the computer flies the first ship. Finish the battle. Open the game again on the first iPad: it says once how the battle ended. Both cadets are back in space.
  - On both, tap the planet Voltara to land. Each iPad shows the other cadet standing there, with a name. Tap the classmate: the game says who it is.
  - On the oldest iPad, tap "Music: off" to switch the music on. It plays. Tap it again to switch it off.

- **Then choose:** leave "Seeing each other" on for the class, or set it to off and Save. Nothing else changes when it is off.

- **Then write to the main thread: "The server is done. Move the class link to 124.21."** The class link moves to 124.21 within minutes, never before, so the new game never meets the old server. Until it moves, a live battle on the class link asks the children to reload, because the server has the new card list. Each iPad gets 124.21 the next time the page is opened, and a child keeps their game.

- If it still shows an old version after a minute, PHP may keep old code. Look first:

    ssh $S 'systemctl list-units --type=service | grep -i fpm'

Then reload the one it names, for example:

    ssh $S 'systemctl reload php-fpm'

Undo (only if something went wrong):

    ssh $S 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-before-124-21 /var/www/html/gmq-test'

Only if the saved games look wrong too (the update never writes to them):

    ssh $S 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-before-124-21 /var/www/gmq-test-data'

Give the Mac its own key (optional, about 5 minutes)
----------------------------------------

On the Mac: make a key. Press Enter for the place to save it; then a passphrase is a good idea on a school laptop.

    ssh-keygen -t ed25519 -C school-mac

Show its public half (one line starting with ssh-ed25519; it is safe to email to yourself):

    cat ~/.ssh/id_ed25519.pub

On the Windows PC (where the login already works), add that line to the server. Replace the capital words with the whole line you emailed:

    ssh $S 'echo PASTE-THE-WHOLE-LINE-HERE >> /root/.ssh/authorized_keys'

After that, the Mac logs in like the PC.

Never type your server address, a password or a key into a chat. This page holds none of them.
