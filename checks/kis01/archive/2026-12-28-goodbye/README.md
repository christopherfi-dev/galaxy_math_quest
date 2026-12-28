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

## Number 4: Pip notices the repair

Marc: “Yes. Fix that”. `Station.html` `4041eed36a16…`. The code is in `checks/kis01/revision/pipnotices.py`. No new words.

| The child comes back after | Pip starts with |
|---|---|
| The plugs | “The test light is on! But I can feel the heat from here. Can you cool those pipes?” |
| The pipes | “The pipes are cool now. I still need a hand with the plugs before we test the engine.” |
| Both | “The pipes are cool here. Let’s try five practice flights on the Star Map…” |

If he has already asked for his key card, “About your key card…” is a button. If he hasn't, he asks the next time the child talks to him. If the card is in the Bag, he asks for it straight away, as before.

![Pip after the plugs on an iPad, after the pipes on a phone, and his first request the next time](pictures/pip.jpg)

Tried by touch on both screens. Taking the card from the locker and giving it to Pip in Engine Bay were tried on the phone. The repairs themselves were marked as done, not played again.

## Number 5: Nia says hello, and fewer buttons

Marc read Nia's new words and said “Yes”. `Station.html` `dc12a3d55441…`. The code is in `checks/kis01/revision/niahello.py`.

- **First meeting:** “Hi, I’m Nia! I test the ship’s cannons. My model spun around when one cannon ran out of shots. Can you help me fix that?” If the child has already done one of her jobs, she says “Hi, I’m Nia!” and then talks about that job.
- **After that** she says what she always said.
- **Buttons:** Nia had seven at once. Now she has four: two that fit the job in hand, “Other questions”, and a goodbye. Sal also had seven. Now he has five, because “About the island” stays in view. Sal has no new words. The opening story already introduces him.

![Nia and Sal on an iPad and a phone](pictures/nia.jpg)

Tried by touch on both screens. For the later talks, jobs were marked as done, not played again.

## Number 6, first half: three fuel routes, and two for a child who wants to help

Marc: “We can do A. But have the option. ... after they succeed. There are 2 other possible routes we are considering. Do you want to help out and calculate if they are safe or not? It should be obvious that this is purely optional. But if they do choose to do it, they get a hidden card. A secret card as a thank you because the route that they do find..is always the best of the 5 options”. `Station.html` `153122845632…`. The code is in `checks/kis01/revision/threeroutes.py`.

![Sal asks, the two extra routes, the best route, and the card](pictures/routes.jpg)

| When | What happens |
|---|---|
| The task | Three routes. Two reach Voltara and one can't reach its pump. 10 sums, down from 18. About 40 touches, down from about 70 |
| After the battle card | Sal asks once: “Thank you, Cadet! We’re also thinking about two other routes. Do you want to help us check if they’re safe? You don’t have to!” |
| “No, thanks” | “That’s fine! They’ll be on the fuel gauge if you change your mind.” Sal keeps a button for it too |
| “Yes, I’ll help” | Two more routes, 8 sums. The child marks each one Safe or Not safe, then picks the best of all. They can stop and come back |
| Tell Sal | “Your Iris route is better than any of ours! That’s the one we’ll use. Thank you, Cadet. Here, this is for you!” Then a hidden card, “For finding Sal the best route to Voltara.” |

Nothing mentions a card before Sal gives it. The next-step box never sends a child to the extra routes.

**Number rule.** 20,000 random maps: one extra route is always safe and always beats the other four, by 3 to 6 units. The other extra always runs out on the last leg. This check found that a child who closed the game after the extra routes would have lost all five. That is fixed.

**Old saves.** A fuel plan saved with five routes starts again. A finished task and its card stay.

Tried by touch from start to finish on both screens: yes straight away, no and then yes, stopping halfway, a wrong pick, and walking off before telling Sal.

## Number 6, second half: Target Practice in easier words, and Sal's Rare card

Marc: “Rare is fine. For the target practice. If you can make it easier to understand. That's fine”, then “But you. Cannot change the task”. `Station.html` `5bdc781c9f0c…`. The words are in `checks/kis01/revision/targetwords.py`. Only words changed. The lights, numbers, clock, rules and buttons are the same.

| Where | Before | Now |
|---|---|---|
| Opening | “Tap any lit number. Add your hits as you go. Each cannon needs 16 to 20 points. Both need the same amount.” | “Tap the lit numbers and add them up. Stop on an even total from 32 to 40.” |
| Clock | “You have 6 seconds to hit or stop. You can let the lights change once. If time runs out again, the round ends.” | “In a quick round, you get 6 seconds for each tap.” |
| When the lights change | The usual line about tapping or stopping | “Time ran out! If it runs out again, the round ends.” |
| Above the wall | “1 wait left”, “No waits left” | “Lights can change once”, “Last chance” |
| After two misses | “You waited twice.” | “Time ran out twice.” |

The equal share is explained at the end, when the child makes it, as before. Nia still answers “Why 32 to 40 points?”.

Sal's secret card for the best route is now always Rare.

![Target Practice, and Sal's Rare card](pictures/target.jpg)

Tried by touch on both screens: letting the time run out twice, then a full round to the battle card.
