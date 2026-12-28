# Finishing the ship, leaving, and coming home · 28 December 2026

Marc read the four new lines and said, “Ok. One at a time. Do the first one”. This is the first of six things from [the whole journey, played once](../2026-12-28-whole-journey/README.md). `Station.html` `72444f3f6288…`, save layout 16. Private version only. Not published.

![Jo at the finished ship, Pip in Launch Bay, the take-off, and Jo when the child comes home](pictures/goodbye.jpg)

| When | Now |
|---|---|
| The fifth part is on | Jo taps the ship twice. “All five parts! Sunny Comet is ready to fly.” A button walks the child to Launch Bay |
| Launch Bay, before the first flight | Pip is there. “That’s the first ship I ever fixed. Look after her!” |
| Before lift-off | “Space rocks are in the way! Each right answer gets you past some. Be quick!” |
| Lift-off | 3, 2, 1. The child's own ship leaves along the runway while the crew watch from the window. “Tap to skip” is there |
| Home again | Jo is in Launch Bay. She taps twice. “You came back safe!” The child can knock back, or ask why two taps |

The code is in `checks/kis01/revision/farewell.py`.

## Only the station

Marc, the same day: “Don't fix voltara. Or space. We are only doing KIS station now. Do not touch anything outside from here on as we will be updating all of that anyways”. Changes that kept the child's ship in space and hid the maths report were taken out again. `flight.html` is the same file as before.

## Tried

By touch on a sideways iPad (1180×745) and an upright phone (390×760). The full saved checks were not run. Three of them still expect the old docking words: `verify.py`, `play-tests/play/verify_page.py` and `play-tests/play/vp2.py`. Update those lines before the next full run. Giving Pip his key card in Launch Bay was built but not tried.

## Number 2: the ship parts that hid

Marc said “Yes” the same day. `Station.html` `a09a8416830a…`. The code is in `checks/kis01/revision/partsfirst.py`.

With the Power Module or the Navigator fitted, touching the ship only talked about that part. Any others still waiting were behind “Other ship parts”. Now the waiting parts come first, up to four at once, with the words each part already had. Parts already fitted can still be tested under “Other ship parts”.

![Two parts waiting on an iPad, and five waiting on a phone](pictures/parts.jpg)

Tried by touch to the end: two waiting parts on the iPad, and all five on the phone. Each time Jo then tapped the finished ship.
