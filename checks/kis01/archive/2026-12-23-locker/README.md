# Pip’s moon locker

[Original locker trial](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/locker/?v=aeda1248) · 23 December 2026 · [What Marc asked for](../../direction/README.md#the-moon-locker--23-december-2026) · [Marc approved Pip](../../ROADMAP.md#marcs-try-list)

Start in Engine Bay. Talk to Pip or walk past him. Both routes work. This experiment has its own local cadet and no class connection. The [original KIS](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) and [previous trial](../2026-12-23-samples/README.md) keep their own saves.

## Pip’s reminder · 23 December 2026

Marc approved the original trial and requested the following wording in the [development copy](Locker.html). The Pages link above still has the original note.

> Hi Pip!
> Forgotten the code again? Look at the photo of the first ship I fixed.
> From Pip!
> P.S. We need to stop forgetting things.

A fresh AI player without hints, code or answers asked Pip about the code, used the map and spotted the moon. They enjoyed the joke and wanted to turn the paper over to find out where to look for the photo. This was the first wording pass. [On the phone](reminder/phone-note.jpg), the signature split across lines. [Landscape](reminder/landscape.log), [portrait](reminder/portrait.log) and [phone](reminder/phone.log) completed the existing routes on that pass.

The final layout preserves the line breaks. Run `python3 -B check.py reminder` to reproduce the [focused check](reminder.log) on the exported file. [iPad landscape](reminder-1024.jpg) · [iPad portrait](reminder-768.jpg) · [Phone](reminder-390.jpg) · [Narrow phone](reminder-375.jpg). All sizes simulated. No changes to crates or story state.

## What the child can discover

Pip has to watch the engines and needs his key card to open the tool cupboard. In the original trial, the folded paper under the Dining Hall mugs read “Need the number? Look at the photo of the first ship I fixed.” The other side carries a tiny camera and the words “Launch Bay”. The [framed photo](phone-photo.jpg) on a stand shows Pip and a ship with a three-digit number on its hull.

The keypad at the Arrival Dock accepts that number even before the child meets Pip or finds the clues. The number stays the same for this test cadet. There is no penalty for trying a different number. A child can take either item, both or neither. Pip needs only his pass. He opens the tool cupboard and gives one battle card. He lets the child keep the magnet. The game leaves its uses for the child to discover.

| What happened before talking to Pip | What Pip notices |
| --- | --- |
| Passed through a room | He still asks for help as usual. |
| [Found the paper](phone-found-note.jpg) | He recognises his note and explains what the number opens. |
| [Saw only the picture](photo-first.jpg) | He recognises the picture. Ask him about the code and he remembers leaving a note. |
| [Found both](phone-found-both.jpg) | He connects the ship number to the moon locker. |
| [Opened the locker](shelf-recognition.jpg) | He knows the key card is still on the shelf. |
| [Took the key card](early-recognition.jpg) | He asks for it back straight away. Giving it from the Bag works too. |

Inspecting a clue adds its name to the room’s existing record. Visiting the room alone adds nothing. The new pass uses the same Bag and handover records as the rest of the guest. It cannot replace the key card with the steel clip or the steel key. The handover records the recipient before granting the reward. If saving stops in between, reopening the trial checks the existing card record before awarding the missing card. KIS’s usual card reveal handles an interrupted acknowledgement.

## Checks and changes

[Fresh AI player](player/README.md) · [First build](first/build.log) · [First landscape](first/landscape.log) · [First portrait](first/portrait.log) · [First phone](first/phone.log)

The first visitor found the number and finished the errand without help. The old station prompt sent them to [unrelated tasks](first/landscape-launch.jpg). The trial now keeps [Pip’s request](landscape-launch.jpg) in view until handover or training. The room name follows the slide through the doorway. Marc then asked for the [new reminder](phone-note.jpg) and recognition of earlier discoveries.

These are automated Chromium touch checks with synthetic saves. They simulate device sizes. Physical iPad, phone and pupil checks remain with the owner.

- [iPad landscape](landscape.log) · Pip first, toast, rare sample card, number after reload, a wrong guess, individual pickups and interrupted card reveal.
- [iPad portrait](portrait.log) · Picture and note before Pip, typed words and keyboard, wrong drawer, old key card, Bag handover and both pages of thanks.
- [Phone](phone.log) · Note first, reload, both clues, [keypad](phone-keypad.jpg), [shelf](phone-open.jpg), [thanks](phone-thanks.jpg) and [card](phone-card.jpg).
- [Photo alone](photo.log) · [Early unlock](shelf.log) · [Early pickup](early.log) · [Shared world tests](mechanics.log) · [Two-room movement checks](movement.log).

## Reproduce

Run `python -B build.py` in this folder. It checks the hash of the preserved sample guest, applies [these changes](build.py), [story and art](locker.js) and [layout](locker.css) to produce [Locker.html](Locker.html). Compare the [build hash](build.log).

Run `python -B check.py landscape` and repeat for `portrait`, `phone`, `photo`, `shelf` and `early`. [The checks](check.py) load the single file offline. At revision aedfce97, run `python -B check.py link aeda1248` to repeat the [versioned phone check](link.log) against the GitHub Pages file and verify the changed path. The first portrait assertion looked for the magnet on the first reading page. The direct handover has two pages. The corrected check reads both and checks the reward waits for the child.

[Pages commit](https://github.com/christopherfi-dev/galaxy_math_quest/commit/aeda12482c0567cfdeb6c2f4cec5abc237299e08) · [Publication check](publish.log) · [Compare both Git trees](verify.py) · [Publish only the separate page](publish.sh)
