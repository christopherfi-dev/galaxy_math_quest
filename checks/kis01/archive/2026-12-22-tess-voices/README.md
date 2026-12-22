# How Tess sounds in conversation

**Discussion only.** Marc played the [Tess guest](../2026-12-22-tess/README.md) and asked for separate readers before changing the dialogue. “This is for third grade. Not first grade.” He singled out the mouse ship, the chairs, the laughter, who can hear the flight and the repeated countdown. “Don’t revise until you share their feedback and discuss with me.”

Three independent AI readers each received only their topic in plain text. They assessed each choice with its reply, then read uninterrupted examples to check pacing and correct first impressions. These were readings of the existing dialogue, not pupil observations or a new build. The excerpts group repeated choices. The continuous examples include revisits and loops, without trying to enumerate infinitely repeated walks.

## Countdown

[Exchanges](before/flight.txt) · [Continuous conversations](before/flight-runs.txt)

- Captain Mouse returning at the cheese moon, the shaky knees, the private flight, the whale and the bath were highlights. The flight itself moves quickly.
- “Who laughed?” leaves the group unnamed. “I’ll listen” gets an answer about hiding. A question about still being scared offers no way to answer it.
- The chairs and box sound like a list. One route skips them entirely, so the real radio and chairs arrive without explanation.
- One path uses seven turns on listeners, cues and readiness. The first signal question works. Changing the audience loses that signal. The audience question repeats after privacy was settled.
- Waiting once can build suspense. Identical countdowns and repeated practice make Tess seem stuck. Joint practice can still yield the same solo whisper. The final solo and duet lines themselves matched the chosen action.
- Going home to see the paper ship skips who made it. Flying the whale home skips the rescue. Repeating the last destination by name felt mechanical.

## Paper ship

[Exchanges](before/paper.txt) · [Continuous conversations](before/paper-runs.txt)

- The tiny drawing of home, ships under bedroom doors, the trip round a thumb, the flag on a flag, the nose landing and the hair-washing joke had personality. The short lines landed when they painted a picture.
- “The captain gets the big chair” works after “He can steer.” It loses the joke after “Show her the duck.” Elsewhere the homework changes owners, a nose light becomes a helmet, and a promised duck joke turns into a question about food.
- Some paths mention a brother before introducing him. The bedtime detail is especially effective after meeting him through the paper letters. A question about what Tess would write now gets his old answer instead.
- An offer to make a gift becomes a ship for the player. A request to write a joke becomes a naming question. The naming prompt sometimes repeats and the handover can leave it unclear who keeps the ship.
- One long path repeats the torn wing and then blames the child for asking about a name the game just offered. Another repeats the lunch bag and boot. The note and missing boot exchanges leave the timeline unclear.
- The ladder discovery changes the meaning of “I’ll go and look.” The follow-up still assumes there’s a mystery to investigate.

## Knocks and Lou

[Exchanges](before/sound.txt) · [Continuous conversations](before/sound-runs.txt)

- The tiny monster, two Pips at lunch, mooing, the laugh from the pipe and the private three taps felt like two children playing. The longer stories were easy to follow.
- The wall becomes a pipe without a discovery. The crumb, whisper and slow knock choices skip their actions. “That’s no echo” fits the echo route but sounds borrowed on the monster route.
- The first Dining Hall deduction works. “Was it Lou?” returns to the plates quiz even after contact. Returning to the code repeats the request whether it was kept private or the child promised to tell Lou.
- Each reaction matches its code in the continuous readings. Tess could hear a roar or a crunch. Nobody tells her about the heart Lou drew before she mentions it.
- Switching topics repeatedly sounds like a reunion or goes straight back to the last topic. The same problem occurs in all three readings.

## Reproduce the reading packets

Run `node read.cjs before` and `node continuous.cjs` here. These read [the trial source](https://github.com/christopherfi-dev/galaxy_math_quest/blob/3c554e0d/checks/kis01/connected/tess.js) at the recorded commit. The extra text files contain the related Lou and return exchanges. Only the resulting plain text went to readers. No changes to Tess, game state or deployment.
