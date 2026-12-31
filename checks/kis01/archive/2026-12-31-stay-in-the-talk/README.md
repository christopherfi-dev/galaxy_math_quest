# Talks stay open

31 December 2026 · **on the children's play link** since the same day (website commit `fde9d28e`). Codex checked it and Marc passed on its approval.

Marc: “Cadet sam. Same chat problems. Her responses are small text at bottom. We don't stay in the chat. We need to check every person we talk to and make sure that does not happen”.

**What was wrong.** When an answer had nothing to tap, the talk ended. The second time, the answer was only small text at the bottom. Sam, Lou, Rae, Jo, Bea, Leo, Pip, Sal, Tess and the robot all had it somewhere, and so did giving a thing to anyone. Nia and Lamp Bot didn't.

**Now.** Every answer comes up on the card, every time. The questions the child hasn't asked stay there, and so does a goodbye. No tasks, sums or rewards changed. The code is [staytalk.py](../../revision/staytalk.py), with small changes in [tess.js](../../revision/tess.js) and [myship.js](../../revision/myship.js).

## Words that changed

A question can now come after a different answer, so some questions have to say what they're about.

| Who | Before | Now |
|---|---|---|
| Sam | “Why?” | “Why do you feel like you’re flying?” |
| Lou | “Where did you leave it?” | “Where did you leave your boot?” |
| Lou | “What happened?” | “What happened to your boot?” |
| Lou | “Where was it?” | “Where was your boot?” |
| Tess | “Why didn’t you give it to me?” | “Why didn’t you give me the key?” |
| Tess | “Did you go inside?” | “Did you go inside my ship?” |
| Tess, away from the Trophy Room | “Why do you hide in here?” | “Why do you hide in the Trophy Room?” |
| Robot, when you Use the wrong thing on it | “That didn’t work here.” | “No thanks. You keep it.” (the same as everyone else) |
| Rae, when your shield is chosen | (small text only) | “Your Standard Shield is ready. Tap your ship at the Arrival Dock to add it.” |
| Bea, later in the same talk | “Bea waves as you come in.” | “I can always tell which mug is yours now!” or “What would you like to know?” |
| Jo, after “Maybe later” or “Not now” | (the talk ended) | “What would you like to know?” |

New buttons: “Can I ask you something?” after a gift, “Thanks, Bea!”, “No, thanks”, “See my shield”, “Let’s go!” and “How does it feel?” (robot). “How can I help?” now stays with Jo until the child helps the Firefly.

## How it was tried

By touch in a Chromium browser, at iPad and phone size: every person above, asking everything, giving them things and coming back. Every one of the 15 jobs opens. No real iPad was used.

## Seen, not changed

Codex played all 15 jobs and talked to all 12 characters. It said to leave these alone for now.

- **Lamp Bot gives the wrong instructions.** He asks for help with the runway lights. “How do I help?” then answers about the batteries.
- **Sal, Nia and Bea** sometimes need one more tap before the other questions show.
- **Pip and Leo:** when they explain a job step by step, one question can still take the place of another. There is always a way back.
- **Things** (not people) can still leave their words in small text the second time.
