# Private playtest of KIS Station · 28 December 2026

**The game is frozen at commit `16a67021`.** `Station.html` `5bdc781c9f0c…`, `flight.html` `21ee52fd2b7b…`. Marc will watch children play it before anything else changes. The class game and the public site are not changed.

- [The player screen](index.html) asks who is playing: Player 1 to 6. Each one starts at “Pick your cadet” and has their own game.
- [make.py](make.py) builds the play copy: `python3 -B make.py OUT`. It puts one small script in front of the frozen game and checks that nothing else differs.
- Each game is saved on the device, with a second copy in the private store of the page. The newer copy wins.
- The copy is hosted privately on Marc's Claude account. Marc has the link.

Tried in a browser with touch, at iPad size both ways: the opening, a reload, closing and reopening, two players open side by side, a wiped browser getting its game back, and a finished ship lifting off. **Not tried:** a real iPad.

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
