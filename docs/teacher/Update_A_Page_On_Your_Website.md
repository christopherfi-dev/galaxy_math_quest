# Put an HTML page on your tools website, from the MacBook

**For:** Marc, or another Claude or ChatGPT thread helping him. **Written:** 9 December 2026, by the GMQ main thread.
**What it does:** replaces one HTML file on your website (or adds a new one), with a backup first. About 5 minutes.

## What you need to know first

- **`gmq` is the MacBook's short name for your whole server,** not only for Galaxy Math Quest. You set it up on 2 December (the Mac's own key, no password). Every website on that server is reached through it, so it works for your other games too.
- Your websites live in the folder **`/var/www/html`** on the server. Galaxy Math Quest is the folder `/var/www/html/gmq-test`. **Leave that folder alone** with these steps; it has its own steps page.
- **Never touch any file called `config.php`.** Never paste your server's address, a password or a key into a chat or a document.
- Backups go in **`/root/lesson-backups`** on the server, the same place your Windows steps use.

## The steps

Type one command at a time. Paste it into Terminal (Cmd + V), press Enter, and check what it prints before the next one.

**0. Open Terminal** on the MacBook: press Cmd + Space, type Terminal, press Enter. Then:

    S=gmq

    ssh $S 'echo ok'

It should print **ok**. (If you close the Terminal window, type `S=gmq` again in the new one.)

**1. Put the new file in your Downloads folder** on the Mac. Give it a name with no spaces, for example `fraction-game.html`. Then tell Terminal its name (change the name to yours):

    F=fraction-game.html

    ls -la ~/Downloads/$F

It should show the file. If it says "No such file", check the name.

**2. Find where the old page is on your website.** This lists your website's folders (names only):

    ssh $S 'ls /var/www/html'

To find the old file by its name, anywhere on your websites:

    ssh $S "find /var/www/html -name '$F' -not -path '*/gmq-test/*'"

It prints where it is, for example `/var/www/html/games/fraction-game.html`. Tell Terminal that folder (the part before the file name):

    D=/var/www/html/games

(A **new** page, not a replacement: pick the folder from the list, for example `D=/var/www/html/games`, and skip step 3.)

**3. Back up the old page.**

    ssh $S "mkdir -p /root/lesson-backups && cp -a $D/$F /root/lesson-backups/$F.$(date +%Y%m%d-%H%M) && ls /root/lesson-backups | tail -3"

It should list the backup, with today's date in its name.

**4. Upload the new page.**

    scp ~/Downloads/$F ${S}:${D}/$F

**5. Make sure the website can read it.**

    ssh $S "chmod 644 $D/$F && ls -la $D/$F"

It should show `-rw-r--r--` and today's time.

**6. Check it in Safari.** Open the page's web address (your tools website, then the folder after `/var/www/html`, then the file name; for `/var/www/html/games/fraction-game.html` it is `https://` your tools website `/games/fraction-game.html`). If you still see the old page, open it in a Private window (Shift + Cmd + N): Safari may be showing a saved copy.

## If something goes wrong

- **Put the old page back** (the newest backup):

      ssh $S "ls -t /root/lesson-backups/$F.* | head -1"

  It prints the backup's full name. Then put it back (paste that name in place of BACKUP):

      ssh $S "cp -a BACKUP $D/$F"

- **"Permission denied (publickey)"** at step 0: this Mac has no key for the server. Use the Windows PC (your PowerShell steps), or ask the GMQ main thread.
- **"Operation timed out"** at step 0: the school network may block it. Try your phone's hotspot, or do it from home.
- **"No such file or directory"** at step 3 or 4: the folder in `D=` is wrong. Do step 2 again.

## For a thread helping Marc

- The server is Linux. Marc logs in as root with an ssh key, through the Mac's `~/.ssh/config` short name `gmq` (or, on Windows, his PowerShell setup). Don't ask him for the server's address; use `gmq`.
- Web root: `/var/www/html`. GMQ's folder `/var/www/html/gmq-test` and its data folder are managed by the GMQ steps pages; don't change them from here. Never open or edit `config.php`.
- Give Marc one command at a time, each with what it should print. Back up before replacing.
