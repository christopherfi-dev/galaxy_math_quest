# A paper first, then the range

Independent adult AI screen visit to the candidate beside this folder. I had an earlier editorial assignment on Power Bay and knew the station had a locker. I was asked to start with the paper and look for Nia’s test in Launch. This cannot measure whether a child would notice either. I used screenshots and taps in offline Chromium at 1024 × 768, then keyboard digits in a second disposable profile. No candidate internals, other reviews or tests informed the route.

## Arrival Dock

I skipped the introduction and deferred naming. The [paper and locker](arrival.jpg) shared a yellow moon. [“For the next cadet”](paper.jpg) made the note feel left for me. “I left you a surprise” gave me a reason to cross the room before I considered a number. “Stacked by the wall” excluded the big single box. I saw two fours and expected 8. The note tells me which quantity matters and leaves the method open. The challenge is spotting the match and counting, with little mystery about how to use the answer. I would keep that trade.

“Back to the room” returned me to the picture. “What’s the secret code?” with a moon was enough. Empty Open gave a useful one or two digit limit. No touch keyboard appeared in this emulator. I used Leave, then Map, walked right through Navigation and up to Launch without opening the locker. That made the surprise feel voluntary.

In the [second visit](second.jpg) I again chose paper first. Four rows of three. I deliberately included the loose box and [entered 13](thirteen.jpg). The moon reminder is fair if I missed the paper but offers little new if I have already read it. Try again cleared the field. Typing 12 opened the [magnet](locker.jpg). The small loop was a good detail to wonder about. Leave let me come back to it. **After two refusals the open locker still sat above “The door stays shut.”** [See the room](stale.jpg). Replace the old failure when the door opens, for example “The locker clicked open.”

## Launch Bay

The lock and twin targets drew me to the correct board without meeting Nia. [Nia’s safety test](nia.jpg) started immediately. “Tap the odd numbers to fire” is quick to act on. I understood that even numbers represent our ships. I still wondered what I was firing at. I’d try “Our ships have even numbers. Let them pass. Tap the odd numbers to hit the practice targets.” Group 1 of 6 and “Take your time” reassured me that nothing would time out. Back to Launch Bay, Help and Read to me looked optional. I did not test audio.

The numbers stayed legible on separate horizontal tracks across sampled frames, but the positions changed between seeing and tapping. I chose Pause motion. It stayed paused through retries and new groups. Move targets could sound like dragging them yourself. “Resume motion” would be clearer. I cannot judge live finger tracking or frame smoothness from stills.

- Tapping [6](mistake.jpg) stopped the shot. The safety switch made sense and reduced the worry of hurting a friendly pilot. Tapping 75 then did nothing until “Try this group again”. The same numbers moved to different places.
- Using “Let them pass” immediately gave [403 flew past](miss.jpg). Its final 3 explained the error. The circle stayed visible, so I read this as a review of the attempt. [Help](help.jpg) paired six dots and left one of seven alone, then gave the last-digit rule and 127. Good sequence. I had that rule before my successful attempt. “Back to flight” felt grand for returning to a test. “Back to the test” fits.
- Green ticks and “Hit! 899 is odd.” confirmed a tap. “Let the rest pass” made sense once I had fired. Across six groups I fired at 4, 3, 2, 0, 3 and 4 targets. No fixed count to rely on. Group four challenged me to trust doing nothing except “Let them pass”. “Our ships got through safely” gave a reason to check again. [“All six were even”](none.jpg) sat beside the next mix, including 31 and 9. Say “You let all six ships in the last group pass safely!”
- “Passed” and “Both practice cannons are ready” left the test shot optional. “Test cannons” produced [two beams and two stars](blast.jpg). “Both shots hit their targets” matched the picture. “Test again” could sound like repeating all six groups. I would use “Fire again”. I did not check whether stars persist elsewhere.

## Repeating the route

Run `python3 visit.py --live` with Playwright and Chromium. Enter space-separated x,y taps, waits in milliseconds, type-12 for keyboard digits and a screenshot name. Files go under replay. The two text files record actions from the two sessions. Pauses to examine screenshots are additional. Without --live the script plays both coordinate logs in fresh contexts. Numbers, positions and walking times vary, so use the live version to choose each answer from the screen. The logs document the two visits. They cannot certify another run.
