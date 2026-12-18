**Why** [Source: Marc, 13 December, playing Tamber, about the whole game]: "every things i see... I WANT TO TAKE IT! ... where i can take anything.. samples of anything.. why does everything say 'you don't see that here'? I just said there was frost!" CLAUDE.md has had the same rule since 2 December: every thing a description names answers look, look under, look behind and look in.

## How a named thing answers [Proposal, built the way Tamber's 148 did it]

- **A thing of its own** (a row in `design/chronosia/chronosia_visible_things.json`) answers look, look under, look behind and look in with its own lines, as before.
- **A thing named only inside a line** (the climber's boots, the log book's pages, the roots under the trees) is there too:
  - look at it gives the sentence that named it;
  - look under, behind or in gives the line of the thing it belongs to;
  - if that line is the one that named it, a plain line answers ("Underneath, only earth and a little grass." "Nothing is hidden behind it.");
  - a person's own line stays theirs ("You can't look under a person!");
  - far things say so ("It is too far away to look under.").
- **Finds and the places' own things** (the tin box, the Long Spring, the tower's board) keep the answers they had. Nothing here changes a quest.

## Take [Proposal]

- **What can be carried whole** is taken, as before (the finds).
- **What cannot be carried whole gives a sample** in the Bag. Each sample has its own look line. Tap it in the Bag to read the line, or to put it down.

| Typed | Sample | Look line in the Bag |
|---|---|---|
| pebble, pebbles, gravel | a grey pebble | A small grey pebble, smooth on one side and rough on the other. It is cool in your hand. |
| stone, rock, boulder, chip, cliff, slab | a chip of stone | A chip of grey stone. One side is rough. The other side is worn smooth by years of weather. |
| chips, blocks, pillars (at the White Arch) | a chip of white stone | A little chip of white stone, from the broken arch. It is smooth, and it shines a little. |
| moss | a tuft of moss | A tuft of soft green moss. It is damp, and springy like a sponge. |
| root, roots | a sliver of root | A sliver of root, brown and knobbly. It smells of earth. |
| leaf, leaves | a green leaf | A green leaf. Its veins look like tiny rivers. Now and then it tugs gently upward, as if it wants to go back to its branch. |
| twig, branch; tree, bush, pine, birch, willow (a fallen twig from under it) | a small twig | A small dry twig. It would snap if you bent it too far. |
| bark | a curl of bark | A curl of bark, rough on the outside and smooth on the inside. |
| earth, dirt, soil, dust, mud | a pinch of earth | A pinch of dry brown earth, folded in cloth. It crumbles between your fingers. |
| sand | a pinch of sand | A pinch of fine pale sand. It trickles between your fingers, like the sand in a timer. |
| grass, tuft, blade, meadow | a blade of grass | A long blade of grass. If you hold it tight between your thumbs and blow, it whistles. |
| flower, flowers, daisies, petal | a fallen petal | A soft fallen petal. It still smells sweet. |
| clover | a clover leaf | A small clover leaf, with three round parts. It is a bright, fresh green. |
| reed, reeds | a strip of reed | A strip of dry reed, light and tough. |
| fern, ferns | a fern frond | A small fern frond. Each side has a row of tiny leaves, curled at the tip. |
| needles | a few pine needles | A few long pine needles. They smell sharp and fresh. |

- **One of each.** A second take says "You already have a grey pebble in your Bag."
- **Water** cannot be carried: "You cup some water in your hands. It runs out between your fingers. You would need something to carry it in."
- **People are not things:** "You cannot carry the climber! She is someone, not a thing." Animals: "You cannot carry the cat. You leave it be."
- **People's clothes stay on them:** "That is the climber's coat. She is still wearing it." "Those are Sara's spectacles. She is still wearing them."
- **What people hold stays theirs:** "That is the climber's rope. She is still holding it." This covers the climber's rope and stick, the Keeper's rope, the Watcher's pencil and the baker's loaf.
- **Body parts:** "That is the climber's tail. It stays with her." Your own: "That is your own thumb."
- **The nest's eggs** are the nest find's own: "The eggs are safest in their nest. You leave them there."
- **Far things:** "They are too far away to reach." Everything else: "You cannot carry the wall. It stays where it is."

**Samples never change a quest.**
- They live in their own pouch (`C().samp`), not in the Bag list that quests read (`S.inv`).
- So no answer, count, lock or "Try something from your Bag" menu sees them.
- They show in the Bag row only on Chronosia, as Tamber's do on Tamber.

## The check, and the 846

`checks/named_things_check.js` now fails if painted Chronosia names anything that is not there, as Tamber must. Two changes make it read Chronosia as a child meets it:
- it walks into the indoor places (the Quake Station, the tower, the lamp room...);
- it reads each screen again in the evening, with only what is there then.

It reports 0 for Chronosia now. On 13 December it reported 846. How they divide [Proposal: by the method below, which you can rerun]:

| What | How many | How I told |
|---|---|---|
| Not things at all: doing words, where words and likenesses ("drifts", "together", "floats", "upward", "inside", "them") | 222 | The check finds nouns by rule: the word after "a", "the", "its"... up to the end of its group. In "A leaf drifts UP", it takes "drifts". I listed each such word by reading its sentence. The list is `CNOTTHING` in the game. Look still gives the sentence; take says plainly "You cannot carry that." |
| The check's own fault: indoor screens read without walking in, so the game sent the cadet back outside before each look | 45 | Each of these words is a thing of its own in an indoor place (the Quake Station's desk, the lamp room's lamp). Each answered when the check walked in. |
| A word of a thing of its own that did not answer (an evening thing read by day; "the tree" when the thing's words were "trees") | 32 | The word is in a visible thing's words, outside a place. |
| Real: named in a line, with nothing behind it (the roots, pebbles, moss, the climber's boots and coat, the log book's pages) | 547 | Everything else. |

The table below lists every word the check reads, the noise words too, so each one can be checked by hand.

## What is not done

- **Not checked:** the answer when a find and a named word share a word. The find answers, as before.
- **Every line is DRAFT,** for the story editor.
- Pictures: `proposals/pictures_150/`.
