# Server update: server 0.4.5 (the Desk stays logged in)

DRAFT, for the main thread to check and to put on the steps page with Copy buttons. The two download links were tried on 10 December: they give exactly the fingerprints below.

For Marc's test folder (/gmq-test/). Server 0.4.5. The game does not change, and the class link does not change.

## What it fixes

- **The Desk stays logged in while the game is open in another tab.** On 7 December the Desk showed your classes, then flipped back to its log-in box. The game and the Desk shared one log-in cookie, and the game's calls replaced the Desk's. Now the game's calls use only the game's own log-in token. They no longer touch the Desk's cookie.
- **The Desk clears its "not the teacher password" line** after a good log-in. Before, an old line could stay and show again later.

## What changes on your site

Two files, nothing else:

- `/var/www/html/gmq-test/api/gmq-world-api.php` (the server)
- `/var/www/html/gmq-test/teacher.html` (the Desk)

Your settings file (`config.php`), your saved games, the game and the pictures do not change.

## The steps

Four steps, about 5 minutes. Do it between lessons. Type one command at a time, and check what it prints before the next one.

0. Open Terminal, and tell it your server, as in the last update (`S=root@YOUR-SERVER-ADDRESS`, or `S=gmq` on the Mac). Your address is never written on this page.

1. Back up the two files.

       ssh $S 'cp -a /var/www/html/gmq-test/api/gmq-world-api.php /root/gmq-world-api-before-0-4-5.php && cp -a /var/www/html/gmq-test/teacher.html /root/teacher-before-0-4-5.html && ls /root'

   You should see `gmq-world-api-before-0-4-5.php` and `teacher-before-0-4-5.html`.

2. Download the two new files onto the server.

       ssh $S 'cd /root && curl -L -o new-api.php https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/17fac485db794178b520d2192426756b9ac40118/engines/gmq-world/server/api/gmq-world-api.php && curl -L -o new-teacher.html https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/17fac485db794178b520d2192426756b9ac40118/engines/gmq-world/server/teacher.html'

3. Check their fingerprints.

       ssh $S 'sha256sum /root/new-api.php /root/new-teacher.html'

   It must print exactly these two lines:

       add563a023dde7252e74b20b212259820dcdc7cda850a4471f39da906d60e4c2  /root/new-api.php
       dbf3416ed6e2e05a2552791e718508209995e7db421151a2d29b6a803f8681c0  /root/new-teacher.html

   If anything is different, stop, and delete them:

       ssh $S 'rm /root/new-api.php /root/new-teacher.html'

4. Put them in place.

       ssh $S 'cp /root/new-api.php /var/www/html/gmq-test/api/gmq-world-api.php && cp /root/new-teacher.html /var/www/html/gmq-test/teacher.html && rm /root/new-api.php /root/new-teacher.html && echo done'

   It prints `done`.

## How you check it worked

1. Open your site + `/gmq-test/teacher.html`. Every line is green, and the version says **0.4.5**.
2. Log in on the Desk with a wrong password first. It says "not the teacher password". Then log in with the right one. The classes show, and the line is gone.
3. In the same browser, open the game in another tab: your site + `/gmq-test/`. Log in as a test cadet (not a real child). Play for a minute.
4. Go back to the Desk tab. Open a class, and tap Refresh. It still shows the class. It does not ask you to log in again.
5. Reload the Desk tab. It is still logged in.

Write to the main thread straight after, with what each check showed.

## One case still left [not tested; found by reading the code]

The very first time the game logs a cadet in, in a browser that has never had a cadet logged in, the game has no token yet. That one log-in still gets a cookie, and the Desk asks you to log in once more. Every call after it uses the token. Children log in on their iPads, so this happens only when you log in a test cadet on the Mac. Log in on the Desk again, and it stays.

## If something goes wrong

Put the old two files back:

    ssh $S 'cp /root/gmq-world-api-before-0-4-5.php /var/www/html/gmq-test/api/gmq-world-api.php && cp /root/teacher-before-0-4-5.html /var/www/html/gmq-test/teacher.html && echo back'

Then the Desk works as before 0.4.5. Use a private window for the Desk (that worked on 7 December).
