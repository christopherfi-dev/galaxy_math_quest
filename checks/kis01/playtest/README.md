# Private playtest of KIS Station · 28 December 2026

**The game was frozen at commit `16a67021`.** Now it is `8474215d`, `Station.html` `7f39a547cb81…`, `flight.html` `21ee52fd2b7b…`. That has four faults fixed on 29 and 30 December (below) and, since 31 December, [Tess and your ship](../archive/2026-12-30-tess-and-ship/README.md), the [star projector](../archive/2026-12-29-star-projector/README.md) and the [painted pictures](../archive/2026-12-30-gemini-26/README.md). The class game is not changed.

- [The player screen](index.html) asks who is playing: Player 1 to 6. Each one starts at “Pick your cadet” and has their own game.
- [make.py](make.py) builds the play copy, and only from the frozen version: `python3 -B make.py OUT`. For a new build, see [where things stand](../CONDUCTOR.md#working-on-it). It puts one small script in front of the frozen game and checks that nothing else differs.
- **Play:** https://christopherfi-dev.github.io/galaxy_math_quest/kis-play/ · since 29 December, because Marc's players don't all have Claude accounts. No account needed. The website has it in `docs/kis-play/` (commit `fde9d28e`).
- Each game is saved on that device and in that browser only. Its saves have their own names, apart from the class game's.
- An earlier copy sits privately on Marc's Claude account. It also keeps a second copy of each game there. The two links don't share games.

Tried in a browser with touch, at iPad size both ways: the opening, a reload, closing and reopening, two players open side by side, a wiped browser getting its game back, and a finished ship lifting off. The GitHub link was tried the same way on 29 December: pick a cadet, close, reopen, a second player. **Not tried:** a real iPad.

## What the playtest found

From Marc, 29 December:

1. **Target Practice** brought up the iPad's big keyboard. **Fixed:** a [number pad](../revision/targetpad.py) on the panel, for both questions.
2. **The dark steps.** Children pushed the crate, chose “Go down” and were told it's too dark. The second time, the words came up only as small text, so they kept trying. **Fixed:** [the pop-up comes back every time](../revision/blockedways.py), and now ends “There must be a light switch somewhere!”
3. **The weapons on the ship** look pasted on. [Request for painted ones](../archive/2026-12-29-ship-weapons/README.md).
4. **“Nia doesn't really notice when you get all 3 tasks.”** All five crew members waited for a tap, and Rae said nothing even then. **Fixed:** [each one hops and speaks first](../revision/proudcrew.py), once, when the child is in the room with all three jobs done. Marc approved Nia's words, then asked that “each person responds correctly and with excitement”. He saw the new words for Rae, Pip, Sal and Lamp Bot and said, “keep the new words for all four”.

5. **Jo didn't celebrate the finished ship.** The Conductor's own mistake: the crew cheers added in point 4 hid it. **Fixed on 30 December:** [jofinale.py](../revision/jofinale.py). Children who had already finished see it the next time they tap their ship.
6. **The target wall was dead.** From the 31 December update, “Try it”, “Play again” and “See my round” in Weapons Bay did nothing, so nobody could do Target Practice. The Conductor's own mistake: [Tess's secret wall](../revision/tess.js) had a function with the same name, so each tap opened that wall instead. **Fixed the same day.** The build now stops if two functions share a name, the wall shuts again for anyone who hasn't really found it, and a round that ran out before a single hit offers “Try again”.
7. **On an older iPad “it moves a bit slowish”.** It did hidden work on every frame. **Fixed:** [smoother.py](../revision/smoother.py). In a browser slowed four times, walking in the dock went from 38 to 56 frames a second. An older iPad has not been measured.
8. **The game took so long to load that a child thought it was stuck.** It is one big download. The [player screen](index.html) now has a loading bar.

9. **Cadet Sam's answers were “small text at bottom. We don't stay in the chat.”** Most of the crew had the same fault somewhere. **Fixed:** [talks stay open](../archive/2026-12-31-stay-in-the-talk/README.md).
10. **Chronosia, Tamber and Tally Station were black screens** on the play link, because the game looked for their paintings in a folder that isn't there. Found by the thread for the flight. **Fixed:** one line in [flight.py](../revision/flight.py). Nothing else after lift-off changed.

**Not changed:** things to tap, not people, can still leave their words in small text the second time.

**Help after two misses, not changed.** [Our rule](../../../AGENTS.md) asks for a smaller example together after a second miss. Codex played all 15 jobs on 31 December and none of them does it. In eight the help is useful anyway, four could be better and three need attention. It said to leave them alone for now:

1. **Target Practice.** After one hit of 9, the game asks the child to group numbers to make 10. There's only one number.
2. **Cargo Load.** Two different wrong totals get the same vague words about checking the weights.
3. **Heat Scan.** “Zero bars match” doesn't show a child how to make one.

## What the Conductor's play-through found

One AI player, from the opening to lift-off, 986 touches, all 15 jobs, both of Sal's extra routes. It did not read [Codex's list](https://github.com/christopherfi-dev/galaxy_math_quest/blob/52e1eabc37abaee3b09d7af60fdbc44e124fc8cd/checks/kis01/archive/2026-12-28-codex-from-start/README.md) of the same build. **Nothing here is fixed. It waits for the playtest.**

1. **Arrival Dock.** Testing a new part is flat. “The engine starts!”, but [only three small bars fill](pictures/402.jpg).
2. **Fuel and Star Map.** The number box keeps the wrong answer. 58, then 48, [reads 584](pictures/536.jpg). Star Map [does the same](pictures/362.jpg).
3. **Bag.** Good ideas get only “That didn’t work here.” [The key card on the flight desk's slot](pictures/803.jpg), [oil on the robot's stuck arm](pictures/385.jpg).
4. **Arrival Dock, ship finished.** Jo still says [“You need five parts to fly.”](pictures/742.jpg) The hint [sends the child to Jo about pilot training](pictures/738.jpg).
5. **The next-step box** [jumps to Weapons before the engine is done](pictures/295.jpg), and says [“Pack an EVEN number”](pictures/415.jpg) before the model can show why.
6. **Prize cards.** Every attack card has [the same orange gun](pictures/308.jpg), even for meeting aliens.
7. **Landing lights, iPad.** [Sockets cover parts of the numbers](pictures/651.jpg).
8. **Lamp Bot** [is already lit](pictures/644.jpg) before the child helps.

**To protect:** the lift-off, the two taps, the hidden key and moon card, Sal's extra routes, and the crew remembering what the child did.
