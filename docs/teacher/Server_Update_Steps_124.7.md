# Server update: game 124.7, server 0.4.2 (3 December 2026, afternoon)

The page with Copy buttons: https://christopherfi-dev.github.io/galaxy_math_quest/teacher/server-update.html


For Marc's test folder (/gmq-test/). Updated 3 December 2026, afternoon: game 124.7 (typing sideways on the iPad, and the first move of a live battle). The server stays 0.4.2. Did step 7 this morning? Skip it.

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

    ssh $S 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-1203b && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-1203b && ls /root'

You should see gmq-test-backup-1203b and gmq-test-data-backup-1203b.

3. Download the new zip (about 80 MB; it downloads on the server, not on this computer).

    ssh $S 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/e1b73b3a9441aa86ea5cff50bb87cd50ab61a342/engines/gmq-world/GMQ_Server_Test_Folder.zip'

4. Check its fingerprint.

    ssh $S 'sha256sum /var/www/html/gmq-test.zip'

It must print exactly:
789290dfad6611936b8a80c2d766689f2f32a4cba80aeb7eed918654189c1625

If it prints anything else, delete it and stop:

    ssh $S 'rm /var/www/html/gmq-test.zip'

5. Unpack it over the old folder. (The zip has no config.php and no saved games.)

    ssh $S 'cd /var/www/html && unzip -o -q gmq-test.zip && rm gmq-test.zip && ls gmq-test/rooms/img | wc -l'

The last number should be 646 or more (the room pictures).

6. Check the settings file is still there.

    ssh $S 'ls -la /var/www/html/gmq-test/api/config.php'

7. Let the class link use your server.

Done this morning (3 December)? Skip step 7 and go to step 8. This adds one line to your settings file. It backs the file up first, and prints nothing secret.

    ssh $S 'cd /var/www/html/gmq-test/api && cp config.php /root/config-backup-1203.php && sed -i "s|^\( *\)// *\(.allow_origin.\)|\1\2|" config.php && grep -c "^ *.allow_origin" config.php && php -l config.php'

It should print 1, then "No syntax errors detected".

It printed 1? Step 7 is done. Go on to step 8.

Only if it printed 0 (your file has no such line yet), use this one instead, once:

    ssh $S 'cd /var/www/html/gmq-test/api && sed -i "0,/return \[/s//return [ \x27allow_origin\x27 => \x27https:\/\/christopherfi-dev.github.io\x27,/" config.php && grep -c "allow_origin" config.php && php -l config.php'

It should print 1, then "No syntax errors detected". (If it prints 2, the line is in twice, with the same address. That is fine.)

- It says "Parse error": run the undo line just below at once, then tell the main thread.
- It says "php: command not found": that is fine. Step 8 checks it instead.

From this moment, children who open the class link are asked to log in. Do it between lessons. To undo this step only:

    ssh $S 'cp /root/config-backup-1203.php /var/www/html/gmq-test/api/config.php'

8. Check in the browser.

- Your site + /gmq-test/teacher.html: every line green; the version says 0.4.2.

- Your site + /gmq-test/: it says Sketch version 124.7.

- The class link on an iPad: it asks "Who is flying today?" Log in as a child would. Their game on that iPad comes along.

- If it still shows an old version after a minute, PHP may keep old code. Look first:

    ssh $S 'systemctl list-units --type=service | grep -i fpm'

Then reload the one it names, for example:

    ssh $S 'systemctl reload php-fpm'

Undo (only if something went wrong):

    ssh $S 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-1203b /var/www/html/gmq-test'

Only if the saved games look wrong too (the update never writes to them):

    ssh $S 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-1203b /var/www/gmq-test-data'

After step 7: the class link logs children in to your server. A child's first log-in brings the game already on that iPad. If your server does not answer within about 8 seconds, the game plays on the iPad, as before.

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
