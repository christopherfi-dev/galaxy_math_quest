# Pip's first ship, the jar that remembers, and the bar graph

**28 December 2026.** Marc read Pip's new words, saw a picture of each fault, and said “Ok. I agree with your three fixes. Do those”. Game commit `4a3acce4`, `Station.html` `fe0726a43e9f…`, save layout 16. Not published.

[A player who went through from the beginning](../2026-12-28-from-the-beginning/README.md) found the gaps.

## 1. Pip and your ship

A child who has looked at the photo in the Launch Bay can now ask Pip, “Is that my ship in your photo?” It's offered in all his talks.

| The child asks | Pip says |
|---|---|
| Is that my ship in your photo? | “You noticed! Yes, that’s the first ship I ever fixed.” |
| What was wrong with it? | “Everything! It had no lights and a hole in one wing. Everyone said it would never fly again.” |
| But it did! | “It did! I was so excited, I forgot to put the ladder away. It’s still bent.” |
| How did I get it? | “It flew for years, until its parts wore out. Then Jo asked me which ship could look for Earth’s new home. I picked this one, and she picked you.” |
| Where did the number go? Only once his locker is open, because the number was its code | “I painted over it, so you could choose a name. Golden Starling. I like it!” He says the child's own ship name. If the ship has no name yet, he stops after “name.” |

- When he asks for help, he now says “Your ship needs an engine. This one needs plugs to start and water to stay cool. Can you help me get it running?” It was “The engine needs plugs to start and water to stay cool.”
- He doesn't greet the photo a second time in the same visit. The ship question goes once a child has heard the whole story, and it's back on the next visit.
- Six buttons hid half the room on a phone. So once the ship question is there, “What are the pipes for?” is one touch further in, after “What lights up the engine panel?”

![Pip's new talk on a phone.](pictures/pip.jpg)

## 2. The jar

The dots answer in two patterns. A child who woke them and came back before both were solved was asked, “What happens when you tilt it?” Now the game says **“The dots in Sal’s jar are blinking again. They’re waiting for you!”** and **Watch the dots** goes straight to the blinking. The jar in the room blinks too, so the words are true, and its dots stay a brighter green than sleeping ones. Before the dots wake, and after both patterns, nothing has changed. Neither has Sal's story.

![The jar on an iPad and the answer screen on a phone.](pictures/jar.jpg)

## 3. The bar graph

A touch on the 3 line made the bar 4. Now the bar goes to the line nearest the finger. A second touch in the same place keeps it there, where before it took one off. The 0 line empties the bar.

| Old words | New words |
|---|---|
| Tap just below the line you want. | Tap the line you want. |
| Help: Tap inside a step to fill it. Tap the top step again to go down one. | Help: The bar goes to the line you tap. Tap a lower line to make it shorter. |

![A touch on the 3 line, on an upright iPad and a phone.](pictures/bars.jpg)

## Players

Three AI players, one for each screen size, about 90 touches each, by touch and without seeing the code. They started on day two with the dots awake. They weren't told what had changed. They played game commit `86f5171b`.

- **The graph:** none of their touches made the wrong bar, not even up to 14 pixels off the line.
- **The jar:** it took all three straight back to the dots, and it kept the harder pattern for the two who had solved the first. Nobody was asked to tilt it.
- **The ship:** all three put the story together. “Finding out the ship in the photo is my ship was the best part.” “Jo picked me. I feel special about that.”

They also found these, now fixed in `4a3acce4`. **No player has tried those fixes.**

| What they met | Now |
|---|---|
| All three: Pip said “You found my old photo!” again after they had talked it all through | He says it once in a visit |
| One: “She picked you” came on a new card, away from Jo's name. “I first thought ‘she’ was the ship.” | Jo and “she” are on the same card |
| One: the jar in the room blinked, but its dots went back to their sleeping green in between | Awake dots stay bright |

**Noticed, not changed.** Marc decides these.

- **Pip doesn't mention the cooled pipes.** All three cooled them, and he still opened with his key card. He says “The pipes are cool now” only after **Engine training**.
- **Sal says nothing about the dots talking** until both patterns are solved. Two players had just had an answer.
- **“Tell me a story”** gives “You should have seen me on my first day here”, and then no story about it. Two players.
- **The big pipe on the left still steams** after “All four pipes are cool!” All three.
- **“There’s writing on the frame”**, but the writing is under the picture. Two players.
- “How did I get it?” comes right after the bent ladder, so “it” can sound like the ladder.
- On the graph's sum, a wrong answer stays in the box. The next number joins on to it, so 6 and then 2 makes 62. Two players.
- A touch just below the middle of a square goes to the line under it. That's the nearest line. A child who thinks of filling squares might expect the one above.
- “What’s the code?” has no Back button.
- “A small door is under the wing”, but it's drawn beside the wing.

## Checks

All 323 saved checks were run on the final version, `fe0726a43e9f…`. 322 passed. The other one, `d-join`, still expected Untie to go back to the Bag without a word. It passed once it expected the new words. KIS still walks, opens doors and takes taps the way Tally Station does (`tally-tests/same.py`).

The faults on this page were found by playing, not by a check, so passing them doesn't show that the game is good.

The code is in [threefixes.py](../../revision/threefixes.py) and the touch tests in [play/threefixes.py](../../revision/play-tests/play/threefixes.py).

## Not checked

Real iPads and phones, Safari, and pupils.
