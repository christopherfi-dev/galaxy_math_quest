# Server update: classmates in four more rooms of the new KIS Station

For Marc's test folder (/gmq-test/), server 0.4.4 or later. One small file. About 2 minutes.

## What it does

Classmates can also see each other in the **Dining Hall**, the **Observatory**, the **Trophy Room** and **behind its wall**. The other nine rooms work without it. Nothing else changes: not your settings, the saved games, the Desk or the class game.

## The steps

0. Open Terminal and tell it your server, as in the last update (`S=gmq` on the Mac).

1. Paste this one line:

       ssh $S 'cd /root && curl -fsSL -o new-near.php https://raw.githubusercontent.com/christopherfi-dev/galaxy_math_quest/f665c251c68ef934a6808aaef3314d40d323bf7a/engines/gmq-world/server/api/gmq-world-near.php && sha256sum new-near.php | grep c86ab0cadfba96758c328f49f9b9a286d1558528ff301000e208bb364bb1cfd3 && cp -a /var/www/html/gmq-test/api/gmq-world-near.php near-before-kis-rooms.php && cp new-near.php /var/www/html/gmq-test/api/gmq-world-near.php && rm new-near.php && echo done'

   It prints one line that starts with `c86ab0`, then `done`. It keeps a copy of your old file first. If `done` isn't there, nothing was changed.

2. Open the game again on two iPads, and walk both children into the Dining Hall. They see each other. (On the Desk, "Seeing each other" has to be on.)

## To put the old file back

       ssh $S 'cp /root/near-before-kis-rooms.php /var/www/html/gmq-test/api/gmq-world-near.php && echo back'
