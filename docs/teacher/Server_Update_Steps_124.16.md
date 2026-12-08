# Server update: game 124.16, server 0.4.3 (6 December 2026)

**WAIT: do not use these steps yet. They are for an older version. New steps for game 124.21 (everything, with the +5 upgrade) will replace this page later today, 7 December, once the +5 upgrade is built and checked. The main thread will tell you when.**

The page with Copy buttons: https://christopherfi-dev.github.io/galaxy_math_quest/teacher/server-update.html


For Marc's test folder (/gmq-test/). Updated 6 December 2026: game 124.16, server 0.4.3 and card list v1.3. Battles end when a child leaves or their iPad goes off, so classmates are free to start a new one. A finished ship can battle a classmate who is not finished yet. Power Allocation is played by tapping blocks. Your new battle balance: AP halved in fives, the Main Shield 100, a shield from a card stops only its own number, the practice ship has 30 AP. The station shows the same part numbers as the battle, with four levels for every part. Seven steps, about 10 minutes. Do it between lessons, and write to the main thread straight after (step 7).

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

    ssh $S 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-1206 && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-1206 && ls /root'

You should see gmq-test-backup-1206 and gmq-test-data-backup-1206.

3. Download the new zip (about 80 MB; it downloads on the server, not on this computer).

    ssh $S 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/c3225288477f1a44004a408415197886addcebc5/engines/gmq-world/GMQ_Server_Test_Folder.zip'

4. Check its fingerprint.

    ssh $S 'sha256sum /var/www/html/gmq-test.zip'

It must print exactly:
01489d5655df623bb7e0b1c459022de488ba814ed0aced273f44a9ddd9b0832a

If it prints anything else, delete it and stop:

    ssh $S 'rm /var/www/html/gmq-test.zip'

5. Unpack it over the old folder. (The zip has no config.php and no saved games.)

    ssh $S 'cd /var/www/html && unzip -o -q gmq-test.zip && rm gmq-test.zip && ls gmq-test/rooms/img | wc -l'

The last number should be 646 or more (the room pictures).

6. Check the settings file is still there.

    ssh $S 'ls -la /var/www/html/gmq-test/api/config.php'

7. Check in the browser.

- Your site + /gmq-test/teacher.html: every line green; the version says 0.4.3.

- Your site + /gmq-test/: it says Sketch version 124.16.

- A battle on two iPads (about 5 minutes), on your site + /gmq-test/ (it already has 124.16). Log in as two cadets on two iPads, and start a live battle between them. On the first iPad, close the game in the middle of the battle. The second iPad goes on: the computer flies the first ship. Finish the battle. Then open the game again on the first iPad: it says once how the battle ended, and it can invite someone new straight away. Nobody is told "still in a battle".

- Then write to the main thread: "The server is done. Move the class link to 124.16." The class link moves to 124.16 within minutes, never before, so the new game never meets the old server. Until it moves, a live battle on the class link asks the children to reload, because the server has the new card list. Each iPad gets 124.16 the next time the page is opened, and a child keeps their game.

- If it still shows an old version after a minute, PHP may keep old code. Look first:

    ssh $S 'systemctl list-units --type=service | grep -i fpm'

Then reload the one it names, for example:

    ssh $S 'systemctl reload php-fpm'

Undo (only if something went wrong):

    ssh $S 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-1206 /var/www/html/gmq-test'

Only if the saved games look wrong too (the update never writes to them):

    ssh $S 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-1206 /var/www/gmq-test-data'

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
