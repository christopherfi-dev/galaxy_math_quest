# Server update: game 120.1 (2 December 2026)

For your test folder `/gmq-test/`. The server stays 0.4.1. Only the game changes, from 114 to 120.1.

Type one command at a time. Press Enter, check what it prints, then do the next one.

---

## 0. Open Terminal, and tell it your server once

- **Mac:** press Cmd + Space, type **Terminal**, press Enter.
- **Windows PC:** open PowerShell.

Type your own ssh address after `root@`, with no spaces.

On the Mac:
```
S=root@YOUR-SERVER-ADDRESS
```

On the Windows PC:
```
$S = 'root@YOUR-SERVER-ADDRESS'
```

If you close the window, type this line again in the new one. After this, every command below can be copied exactly as it is.

## Test the login

```
ssh $S 'echo ok'
```

- "Are you sure you want to continue connecting?" This is normal the first time on a new computer. Type `yes` and press Enter.
- It asks for a password: type the server's root password. Nothing shows as you type. Press Enter.
- **It prints `ok`:** go on to step 1.
- **"Permission denied (publickey)":** this computer has no key for your server. Use the Windows PC, or see "Give the Mac its own key" at the end.
- **It waits, then "Operation timed out" or "Connection refused":** the school network may block ssh. Try your phone's hotspot, or do it from home.

---

## 1. Look first

```
ssh $S 'ls -la /var/www/html/gmq-test/api'
```

You should see `config.php`. If not, stop.

## 2. Back up the folder and the saved games

```
ssh $S 'cp -a /var/www/html/gmq-test /root/gmq-test-backup-1202 && cp -a /var/www/gmq-test-data /root/gmq-test-data-backup-1202 && ls /root'
```

You should see `gmq-test-backup-1202` and `gmq-test-data-backup-1202`.

## 3. Download the new zip

It is about 76 MB, and it downloads on the server, not on your computer.

```
ssh $S 'cd /var/www/html && curl -L -o gmq-test.zip https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/fcee521a70c2184c69136f5f09702366a91c73ca/engines/gmq-world/GMQ_Server_Test_Folder.zip'
```

## 4. Check its fingerprint

```
ssh $S 'sha256sum /var/www/html/gmq-test.zip'
```

It must print exactly:

`8e6a40255eb06d5d541652b820b5a09a7fde2190697ce237a88ea062d1f16934`

If it prints anything else, delete it and stop:

```
ssh $S 'rm /var/www/html/gmq-test.zip'
```

## 5. Unpack it over the old folder

The zip has no `config.php` and no saved games.

```
ssh $S 'cd /var/www/html && unzip -o -q gmq-test.zip && rm gmq-test.zip && ls gmq-test/rooms/img | wc -l'
```

The last number should be **576** (the room pictures).

## 6. Check the settings file is still there

```
ssh $S 'ls -la /var/www/html/gmq-test/api/config.php'
```

## 7. Check in the browser

- Your site + `/gmq-test/teacher.html`: every line is green, and the version says **0.4.1**.
- Your site + `/gmq-test/`: it says **Sketch version 120.1**.

If it still shows an old version after a minute, PHP may be keeping old code. Look first:

```
ssh $S 'systemctl list-units --type=service | grep -i fpm'
```

Then reload the one it names, for example:

```
ssh $S 'systemctl reload php-fpm'
```

---

## Undo (only if something went wrong)

```
ssh $S 'rm -r /var/www/html/gmq-test && cp -a /root/gmq-test-backup-1202 /var/www/html/gmq-test'
```

Only if the saved games look wrong too (the update never writes to them):

```
ssh $S 'rm -r /var/www/gmq-test-data && cp -a /root/gmq-test-data-backup-1202 /var/www/gmq-test-data'
```

**Remember:** the server and the class link keep separate games. A child's progress on the class link does not move to the server.

---

## Give the Mac its own key (optional, about 5 minutes)

**1. On the Mac, make a key.** Press Enter to accept where it saves the key. A passphrase is a good idea on a school laptop.

```
ssh-keygen -t ed25519 -C school-mac
```

**2. Show the public half of the key.** It is one line starting with `ssh-ed25519`, and it is safe to email to yourself.

```
cat ~/.ssh/id_ed25519.pub
```

**3. On the Windows PC** (where the login already works), add that line to the server. Replace the capital words with the whole line:

```
ssh $S 'echo PASTE-THE-WHOLE-LINE-HERE >> /root/.ssh/authorized_keys'
```

After that, the Mac logs in the way the PC does.

---

Never type your server address, a password or a key into a chat. This file holds none of them.
