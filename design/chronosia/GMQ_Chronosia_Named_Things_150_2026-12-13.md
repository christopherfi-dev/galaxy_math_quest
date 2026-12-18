# Chronosia: every thing its words name, and what it answers (150)

**From:** the Chronosia builder, 13 December 2026. Generated from the game (`prototypes/kis_station_sketch.html`, Sketch version 150) by `checks/chronosia_named_list.js`, which reads every arrival line and every look line on each painted screen, as `checks/named_things_check.js` does.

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

Screens read: 50 (28 by day, 22 again in the evening). Named things listed: 2440.


## mountain: Mountain Foot

| Named | Kind | look | take |
|---|---|---|---|
| mountain | a thing of its own | The Backward Mountain. An old climber stands at its foot. | You cannot carry the mountain. It stays where it is. |
| rock | a thing of its own | The Backward Mountain. Its foot is old grey rock. Its top is green and young, with baby trees. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| roots | named in a line | Its roots are deep, old rock. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| peak | a thing of its own | The Backward Mountain. An old climber stands at its foot. | You cannot carry the peak. It stays where it is. |
| trees | a thing of its own | Old trees with thick brown trunks. A leaf drifts UP from the grass and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| dust | named in a line | Under the soft dust is hard grey stone. | You pinch up a little earth, and fold it in a scrap of cloth. |
| bend | named in a line | Big rocks sit beside each bend, like resting giants. | You cannot carry the bend. It stays where it is. |
| pebbles | named in a line | Little pebbles roll down it when you stamp your foot. | You pick up a small grey pebble, and put it in your Bag. |
| leaves | named in a line | Their leaves are bright, fresh green, like spring. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| grass | a thing of its own | Soft green grass, thick and springy. | You pick a single long blade of grass. |
| moss | named in a line | A little green moss grows in one crack. | You pick a small tuft of moss. |
| climber | a thing of its own | The Backward Mountain. An old climber stands at its foot. | You cannot carry the climber! She is someone, not a thing. |
| shoulders | named in a line | An old climber, slow and strong, with kind eyes and moss on her shoulders. | Those are the climber's shoulders. They stay with her. |
| coil | a thing of its own | A long climbing rope, coiled over her shoulder and across her coat. | That is the climber's coil. She is still holding it. |
| person | a thing of its own | An old climber, slow and strong, with kind eyes and moss on her shoulders. A coil of rope hangs over one shoulder, and she leans on a walking stick. | You cannot carry the climber! She is someone, not a thing. |
| boots | named in a line | Her boots are scuffed from many climbs, and her tail's heavy weight rests on the ground like an anchor. | Those are the climber's boots. She is still wearing them. |
| ground | a thing of its own | Soft green grass, thick and springy. | You cannot carry that. It stays where it is. |
| tail | named in a line | Her boots are scuffed from many climbs, and her tail's heavy weight rests on the ground like an anchor. | That is the climber's tail. It stays with her. |
| trail | a thing of its own | The Backward Mountain. An old climber stands at its foot. | You cannot carry the trail. It stays where it is. |
| stick | a thing of its own | A crooked wooden walking stick, smooth where her hand holds it. | That is the climber's stick. She is still holding it. |
| shoulder | named in a line | An old climber, slow and strong, with kind eyes and moss on her shoulders. | That is the climber's shoulder. It stays with her. |
| coat | named in a line | A long climbing rope, coiled over her shoulder and across her coat. | That is the climber's coat. She is still wearing it. |
| rope | a thing of its own | A long climbing rope, coiled over her shoulder and across her coat. | That is the climber's rope. She is still holding it. |
| knot | named in a line | It is solid wood, with a knot near the top. | You cannot carry the knot. It stays where it is. |
| hut | a thing of its own | The log book says: "I climbed for 10 minutes. The top came down 2 metres. The mountain grew 2 years younger. Every 10 minutes, the same." | You cannot carry the hut. It stays where it is. |
| door | a thing of its own | The hut's doorway is dark and wide open. Someone left it that way. | You cannot carry the door. It stays where it is. |
| boards | named in a line | Its boards sit right on the grass, snug and dry. | You cannot carry the boards. They stay where they are. |
| wall | named in a line | Tall old trees lean over its back wall. | You cannot carry the wall. It stays where it is. |
| book | a thing of its own | The log book says: "I climbed for 10 minutes. The top came down 2 metres. The mountain grew 2 years younger. Every 10 minutes, the same." | You cannot carry the book. It stays where it is. |
| wood | named in a line | It is solid wood, with a knot near the top. | You cannot carry the wood. It stays where it is. |
| doorway | a thing of its own | The hut's doorway is dark and wide open. Someone left it that way. | You cannot carry that. It stays where it is. |
| doorstep | named in a line | A worn board makes the doorstep. | You cannot carry the doorstep. It stays where it is. |
| page | named in a line | The climber's log book, open at the last page. | You cannot carry the page. It stays where it is. |
| pages | named in a line | The climber's log book, open at the last page. | You cannot carry the pages. They stay where they are. |
| notes | named in a line | Its pages are full of the climber's notes, written small. | You cannot carry the notes. They stay where they are. |
| sign | a thing of its own | A wooden sign on two posts. Chalk writing runs across it. | You cannot carry that. It stays where it is. |
| posts | named in a line | A wooden sign on two posts. | You cannot carry the posts. They stay where they are. |
| tuft | named in a line | Its posts stand in a tuft of grass. | You pick a single long blade of grass. |
| board | a thing of its own | A wooden sign on two posts. Chalk writing runs across it. | You cannot carry the board. It stays where it is. |
| thumb | named in a line | From here, they look no bigger than your thumb. | That is your own thumb. |
| grain | named in a line | Under the writing, the grain of the wood. | You cannot carry the grain. It stays where it is. |
| chalk | a thing of its own | White chalk writing, a little smudged at one end. | You cannot carry that. It stays where it is. |
| cracks | named in a line | Long cracks run down its sides. | You cannot carry the cracks. They stay where they are. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| tree | named in a line | Its top is green and young, with baby trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| together | named in a line | Behind it, the old trees crowd together. | You cannot carry that. |
| branches | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| floats | named in a line | A green leaf floats UP from the grass, slowly, and settles back on its branch. | You cannot carry that. |
| trunk | named in a line | Old trees with thick brown trunks. | You cannot carry the trunk. It stays where it is. |
| twig | named in a line | It sails past the trunk and back to its twig. | You pick up a small fallen twig from the grass. |
| veins | named in a line | Its veins look like tiny rivers. | You cannot carry the veins. They stay where they are. |
| curves | named in a line | A wide dirt path curves across the grass. | You cannot carry that. |
| stones | a thing of its own | Big grey boulders sit at the foot of the mountain, half in the grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| path | a thing of its own | A wide dirt path curves across the grass. Small pebbles are scattered on it. | You cannot carry that. It stays where it is. |
| corner | named in a line | It disappears round the corner of the trees. | You cannot carry the corner. It stays where it is. |
| splits | named in a line | A path splits off and runs south, between two grassy banks. | You cannot carry that. |
| banks | named in a line | A path splits off and runs south, between two grassy banks. | You cannot carry the banks. They stay where they are. |
| crack | named in a line | Long cracks run down its sides. | You cannot carry the crack. It stays where it is. |
| clump | named in a line | A clump of wildflowers: red, yellow, white and blue. | You cannot carry the clump. It stays where it is. |
| stems | named in a line | Their stems are thin and green, tangled together. | You cannot carry the stems. They stay where they are. |
| flower | a thing of its own | A clump of wildflowers: red, yellow, white and blue. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| hills | a thing of its own | Low brown hills, far away across the field. | They are too far away to reach. |
| valley | named in a line | Under the sky is the whole valley. | The valley is too far away to reach. |
| stripes | a thing of its own | A sky of coloured stripes: pink, lilac, blue, pale green. The light has not changed since you landed. | They are too far away to reach. |
| clouds | a thing of its own | Two puffy clouds hang in the stripes, white and gold. | They are too far away to reach. |
| field | a thing of its own | Soft green grass, thick and springy. | You cannot carry that. It stays where it is. |
| flaps | named in a line | A small bird flaps across the stripes. | That is too far away to reach. |

## quakehill: Quake Hill

| Named | Kind | look | take |
|---|---|---|---|
| station | a thing of its own | The Quake Station: a round stone hut with a pointed roof of brown tiles. Two little lamps hang by its tall door. | You cannot carry that. It stays where it is. |
| lamps | a thing of its own | Two little lamps on the wall, one on each side of the door. They are not lit. | You cannot carry that. It stays where it is. |
| door | a thing of its own | A tall wooden door with black iron hinges. It has a keyhole, but it is not locked. | You cannot carry the door. It stays where it is. |
| stones | named in a line | The Quake Station: a round stone hut with a pointed roof of brown tiles. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| hill | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| gaps | named in a line | Under the edge, little gaps run in a neat row. | You cannot carry the gaps. They stay where they are. |
| sticks | named in a line | The aerial sticks up from its far side. | You cannot carry the sticks. They stay where they are. |
| overlap | named in a line | The tiles overlap like the scales of a fish. | You cannot carry that. |
| fish | named in a line | The tiles overlap like the scales of a fish. | You cannot carry the fish. It stays where it is. |
| keyhole | named in a line | It has a keyhole, but it is not locked. | You cannot carry the keyhole. It stays where it is. |
| dim | named in a line | Through the keyhole: a dim round room, and a glint of brass. | You cannot carry that. |
| glint | named in a line | Through the keyhole: a dim round room, and a glint of brass. | You cannot carry the glint. It stays where it is. |
| stone | a thing of its own | A big grey boulder with green moss on top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| earth | named in a line | It is set firmly in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| dip | named in a line | A shallow dip is worn in the middle, from many feet. | You cannot carry the dip. It stays where it is. |
| wall | named in a line | Two little lamps on the wall, one on each side of the door. | You cannot carry the wall. It stays where it is. |
| glass | named in a line | Their glass is clean, and they are cold. | You cannot carry the glass. It stays where it is. |
| shade | named in a line | Under them, the shade is cool and damp. | You cannot carry the shade. It stays where it is. |
| aerial | a thing of its own | A thin aerial on the roof. It trembles a little, though there is no wind. | You cannot carry that. It stays where it is. |
| roof | a thing of its own | A pointed roof of brown tiles, like a wizard's hat. | You cannot carry that. It stays where it is. |
| tiles | a thing of its own | A pointed roof of brown tiles, like a wizard's hat. | You cannot carry that. It stays where it is. |
| sundial | a thing of its own | An old sundial. Its shadow lies still, stuck at 5:04. | You cannot carry the sundial. It stays where it is. |
| pillar | a thing of its own | An old stone sundial on a short pillar. Its shadow lies still, stuck at 5:04. | You cannot carry the pillar. It stays where it is. |
| base | named in a line | Its pillar stands on a square stone base, sunk in the grass. | You cannot carry the base. It stays where it is. |
| grass | a thing of its own | Short green grass covers the hilltop. | You pick a single long blade of grass. |
| sail | named in a line | A stone fin sticks up from the sundial, like a little sail. | You cannot carry the sail. It stays where it is. |
| stump | a thing of its own | An old tree stump. It has many rings. | You cannot carry the stump. It stays where it is. |
| ground | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| trees | a thing of its own | Old trees with leafy round tops, standing close together. | You leave them growing, but you pick up a small fallen twig from under them. |
| ring | named in a line | Rings and rings and rings. | You cannot carry the ring. It stays where it is. |
| oldest | named in a line | That wood is the oldest of all. | You cannot carry that. |
| boulder | a thing of its own | A big grey boulder with green moss on top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| chip | named in a line | A small chip of rock leans against its back. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| moss | named in a line | A big grey boulder with green moss on top. | You pick a small tuft of moss. |
| drifts | named in a line | A leaf drifts up from the grass under them. | You cannot carry that. |
| slopes | named in a line | Past them, the hilltop slopes down out of sight. | You cannot carry the slopes. They stay where they are. |
| tree | named in a line | Behind it, the hill runs down to far trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| leaf | a thing of its own | A leaf rises from the grass, floats up and up, and sticks back on its branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| branch | named in a line | Leaves and branches, thick and still. | You pick up a small fallen twig from the grass. |
| path | a thing of its own | A wide dirt path crosses the hill from side to side. | You cannot carry that. It stays where it is. |
| mountain | named in a line | The path runs off west, toward the mountain. | You cannot carry the mountain. It stays where it is. |
| dust | named in a line | A few small pebbles lie in the dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| east | a thing of its own | The path goes east, toward a wood of tall trees. | You cannot carry that. It stays where it is. |
| wood | named in a line | That wood is the oldest of all. | You cannot carry the wood. It stays where it is. |
| birch | a thing of its own | A slim birch tree with white bark and pale green leaves. | You leave it growing, but you pick up a small fallen twig from under it. |
| pebbles | named in a line | A few small pebbles lie in the dust. | You pick up a small grey pebble, and put it in your Bag. |
| crosses | named in a line | A wide dirt path crosses the hill from side to side. | You cannot carry that. |
| hilltop | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| shake | named in a line | Was that a tiny shake? | You cannot carry that. |
| walls | named in a line | Two little lamps on the wall, one on each side of the door. | You cannot carry the walls. They stay where they are. |
| specks | named in a line | Little white specks of clover hide in it. | You cannot carry the specks. They stay where they are. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| swoops | named in a line | A bird swoops over the station's roof, then is gone. | That is too far away to reach. |

## meterwood: The Meter Wood

| Named | Kind | look | take |
|---|---|---|---|
| wood | a thing of its own | Rows of trees stand close and quiet all along the back. | It is too far away to reach. |
| trees | a thing of its own | Rows of trees stand close and quiet all along the back. | You leave them growing, but you pick up a small fallen twig from under them. |
| post | a thing of its own | A wooden post, worn smooth where hands have leaned on it. | You cannot carry that. It stays where it is. |
| dial | a thing of its own | A round dial on a tall post, like a giant pocket watch. A red needle sits on its pale face. | You cannot carry the dial. It stays where it is. |
| glass | named in a line | Behind its glass, the needle trembles a tiny bit. | You cannot carry the glass. It stays where it is. |
| needle | a thing of its own | A dial on a post. A needle points along a line. | You cannot carry the needle. It stays where it is. |
| ground | a thing of its own | A clearing of soft green grass in the wood. | You cannot carry that. It stays where it is. |
| stone | named in a line | A small stone sits at its foot. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| grass | a thing of its own | A clearing of soft green grass in the wood. | You pick a single long blade of grass. |
| rain | named in a line | It smells of old rain. | You cannot carry the rain. It stays where it is. |
| gap | a thing of its own | A dark gap between the two old trees. A thin path runs into the shade. | You cannot carry that. It stays where it is. |
| bark | named in a line | The bark is deep and rough. | A curl of bark is hanging loose. You peel it off gently. |
| path | a thing of its own | A wide dirt path runs through the wood from side to side. | You cannot carry that. It stays where it is. |
| shade | named in a line | A thin path runs into the shade. | You cannot carry the shade. It stays where it is. |
| moves | named in a line | Not a branch moves. | That is too far away to reach. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | Not a branch moves. | You pick up a small fallen twig from the grass. |
| roots | named in a line | Roots as thick as your arm bump out of the ground. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| willow | a thing of its own | A willow tree with long, droopy branches, like green hair. | You leave it growing, but you pick up a small fallen twig from under it. |
| tree | named in a line | Behind it, the grass runs to the trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| branches | named in a line | Not a branch moves. | You pick up a small fallen twig from the grass. |
| tent | named in a line | Under its branches is a cool green tent. | You cannot carry the tent. It stays where it is. |
| heap | named in a line | Fallen leaves lie in a soft heap under them. | You cannot carry the heap. It stays where it is. |
| goes | named in a line | The wood goes on behind them. | You cannot carry that. |
| floats | named in a line | A leaf floats up past the trunks. | You cannot carry that. |
| trunks | a thing of its own | Two old trees with thick twisted trunks. Between them, a dark gap you could just walk into. | You cannot carry that. It stays where it is. |
| upward | named in a line | Here and there, a leaf drifts upward from the grass and hooks back onto a twig. | You cannot carry that. |
| twig | named in a line | Here and there, a leaf drifts upward from the grass and hooks back onto a twig. | You pick up a small fallen twig from the grass. |
| leaves | a thing of its own | Here and there, a leaf drifts upward from the grass and hooks back onto a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| leaf | a thing of its own | Here and there, a leaf drifts upward from the grass and hooks back onto a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| stems | named in a line | Their stems stand in damp ground. | You cannot carry the stems. They stay where they are. |
| meter | a thing of its own | A dial on a post. A needle points along a line. | You cannot carry the meter. It stays where it is. |
| hill | named in a line | The path leads west, toward a hill with a round stone hut. | You cannot carry the hill. It stays where it is. |
| east | a thing of its own | The path goes east, out of the trees. | You cannot carry that. It stays where it is. |
| crack | named in a line | Hard dry earth, with a crack in it. | You cannot carry the crack. It stays where it is. |
| glints | named in a line | A pale pebble glints in the dust. | You cannot carry that. |
| dust | named in a line | Dust and pebbles. | You pinch up a little earth, and fold it in a scrap of cloth. |
| south | a thing of its own | A path branches south, between two grassy banks. | You cannot carry that. It stays where it is. |
| banks | named in a line | A path branches south, between two grassy banks. | You cannot carry the banks. They stay where they are. |
| plants | named in a line | Two little clover plants in the grass. | You cannot carry the plants. They stay where they are. |
| clearing | a thing of its own | A clearing of soft green grass in the wood. | You cannot carry that. It stays where it is. |
| treetops | named in a line | The treetops reach up under it. | The treetops are too far away to reach. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| darts | named in a line | A bird darts over the treetops and away. | That is too far away to reach. |
| already | named in a line | It's gone behind the trees already. | That is too far away to reach. |

## arch: White Arch

| Named | Kind | look | take |
|---|---|---|---|
| arch | a thing of its own | A broken arch of white stone. A few big blocks lie in the grass. | You cannot carry the arch. It stays where it is. |
| grass | a thing of its own | A wide field of soft green grass. | You pick a single long blade of grass. |
| pillars | a thing of its own | A broken arch of white stone. Two pillars still stand, but the curve between them has fallen. | You pick up a little chip of white stone from the grass. |
| them | named in a line | Two pillars still stand, but the curve between them has fallen. | You cannot carry that. |
| gap | named in a line | Through the gap, you see far hills and a small green tree. | You cannot carry the gap. It stays where it is. |
| tree | a thing of its own | A small tree hung with round golden-orange fruit. It smells sweet, like honey and rain. | You leave it growing, but you pick up a small fallen twig from under it. |
| stone | named in a line | A broken arch of white stone. | You pick up a little chip of white stone from the grass. |
| chalky | named in a line | The stone is smooth and cool, a little chalky. | You cannot carry the chalky. It stays where it is. |
| pillar | named in a line | Two pillars still stand, but the curve between them has fallen. | You pick up a little chip of white stone from the grass. |
| curve | named in a line | Two pillars still stand, but the curve between them has fallen. | You cannot carry the curve. It stays where it is. |
| block | named in a line | A small white block leans against its foot. | You pick up a little chip of white stone from the grass. |
| field | a thing of its own | A wide field of soft green grass. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Low hills lie far away, past the arch. | They are too far away to reach. |
| base | named in a line | Its pillars sit on wide flat bases in the grass. | You cannot carry the base. It stays where it is. |
| hill | a thing of its own | A grey hill at the back of the field. A small door is set into its side. | It is too far away to reach. |
| crack | named in a line | A crack runs down from the broken top. | You cannot carry the crack. It stays where it is. |
| clock | named in a line | You have not found that place yet. Walk into the mist. | You cannot carry the clock. It stays where it is. |
| notch | named in a line | Rows of tiny notches are cut into its side. | You cannot carry the notch. It stays where it is. |
| fingertip | named in a line | Your fingertip just fits in one. | That is your own fingertip. |
| builders | named in a line | The Council's builders piled up the rest. | You cannot carry the builders. They stay where they are. |
| piles | a thing of its own | Big white blocks lie tumbled in the grass. They fell from the arch this afternoon. The Council's builders piled up the rest. The two piles are out of sight. | You cannot carry that. It stays where it is. |
| chips | a thing of its own | Little chips of white stone lie in the grass round the blocks. | You pick up a little chip of white stone from the grass. |
| blocks | a thing of its own | A broken arch of white stone. A few big blocks lie in the grass. | You pick up a little chip of white stone from the grass. |
| chip | named in a line | Small chips of white stone are scattered behind them. | You pick up a little chip of white stone from the grass. |
| door | a thing of its own | A stone door in the hillside. It has no handle. | You cannot carry the door. It stays where it is. |
| set | named in a line | A small door is set into its side. | You cannot carry that. |
| hung | named in a line | A small tree hung with round golden-orange fruit. | You cannot carry that. |
| branches | named in a line | Behind it, a big twisted tree spreads its branches. | You pick up a small fallen twig from the grass. |
| leaves | named in a line | Deep in the leaves, more fruit hides, small and still green. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| leaf | a thing of its own | A leaf lifts off the grass and drifts up, as if someone dropped it backward. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| fruit | a thing of its own | Round, golden-orange fruit, each with a tiny leaf on top. | You cannot carry that. It stays where it is. |
| stalk | named in a line | Under each fruit, a short green stalk. | You cannot carry the stalk. It stays where it is. |
| skin | named in a line | Its skin is too smooth to see through. | You cannot carry the skin. It stays where it is. |
| trunk | named in a line | A big old tree with a twisty trunk, like a rope wrung out. | You cannot carry the trunk. It stays where it is. |
| roots | named in a line | Its roots curl over the ground. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| ground | a thing of its own | A wide field of soft green grass. | You cannot carry that. It stays where it is. |
| trees | a thing of its own | Old trees, very still in the afternoon sun. | You leave them growing, but you pick up a small fallen twig from under them. |
| bark | named in a line | Its bark is twisted into deep grooves. | A curl of bark is hanging loose. You peel it off gently. |
| goes | named in a line | Behind it, the grass goes back to a grey hill. | You cannot carry that. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | Behind it, a big twisted tree spreads its branches. | You pick up a small fallen twig from the grass. |
| lifts | named in a line | It is far too heavy to lift. | You cannot carry that. |
| pile | a thing of its own | Big white blocks lie tumbled in the grass. They fell from the arch this afternoon. The Council's builders piled up the rest. The two piles are out of sight. | You cannot carry that. It stays where it is. |
| rock | named in a line | You have not found that place yet. Walk into the mist. | You pick up a little chip of white stone from the grass. |
| earth | named in a line | The bottom rock is wedged into the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| path | a thing of its own | A wide dirt path crosses the field. | You cannot carry that. It stays where it is. |
| crosses | named in a line | A wide dirt path crosses the field. | You cannot carry that. |
| dust | named in a line | A white chip of stone lies in the dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| east | a thing of its own | The path heads east, past the fruit tree. The wind feels cooler that way. | You cannot carry that. It stays where it is. |
| banks | named in a line | A path runs south, between two grassy banks. | You cannot carry the banks. They stay where they are. |
| tufts | named in a line | Little tufts and tiny clover leaves. | You pick a single long blade of grass. |
| melt | named in a line | The colours melt softly into each other. | That is too far away to reach. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| glides | named in a line | A bird glides past the arch and out of sight. | That is too far away to reach. |
| speck | named in a line | A quick dark speck, gone in a moment. | The speck is too far away to reach. |

## lookout: The Lookout

| Named | Kind | look | take |
|---|---|---|---|
| lookout | named in a line | The Lookout. | You cannot carry the lookout. It stays where it is. |
| gap | a thing of its own | A gap in the fence, right at the cliff edge. The ground just ends. | You cannot carry that. It stays where it is. |
| fence | a thing of its own | A low wooden fence along the cliff edge. It creaks when you lean on it. | You cannot carry that. It stays where it is. |
| ground | a thing of its own | Rough grass covers the clifftop, bent by the wind. | You cannot carry that. It stays where it is. |
| floor | named in a line | Under the edge, the cliff drops straight down to the valley floor. | You cannot carry the floor. It stays where it is. |
| cliff | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| stripe | named in a line | Far away, one more valley lies under its own stripe of sky. | The stripe is too far away to reach. |
| valley | a thing of its own | Far away, one more valley lies under its own stripe of sky. Tiny houses, tiny fields. | It is too far away to reach. |
| fields | a thing of its own | Little square fields in green and brown, like a patchwork blanket. | They are too far away to reach. |
| soil | named in a line | Far too far away to see the soil. | You pinch up a little earth, and fold it in a scrap of cloth. |
| rail | a thing of its own | A low wooden fence along the cliff edge. It creaks when you lean on it. | You cannot carry that. It stays where it is. |
| stops | named in a line | Under the bottom rail, the grass stops at the edge. | You cannot carry that. |
| cliffs | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| posts | named in a line | Its posts are grey and cracked. | You cannot carry the posts. They stay where they are. |
| splinter | named in a line | One has a splinter. | You cannot carry the splinter. It stays where it is. |
| tree | a thing of its own | One windswept tree, leaning out over the edge. Long strands of moss hang from it. | You leave it growing, but you pick up a small fallen twig from under it. |
| rock | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| rocks | a thing of its own | Grey rocks lie here and there in the grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| knot | named in a line | A knot in the trunk looks like a closed eye. | You cannot carry the knot. It stays where it is. |
| trunk | a thing of its own | One windswept tree, leaning out over the edge. Long strands of moss hang from it. | You cannot carry the trunk. It stays where it is. |
| branches | named in a line | Long green strands of moss hang down from the branches, swaying. | You pick up a small fallen twig from the grass. |
| grass | a thing of its own | Rough grass covers the clifftop, bent by the wind. | You pick a single long blade of grass. |
| biggest | named in a line | Under the biggest one, the earth is dark and damp. | You cannot carry that. |
| earth | named in a line | Under the biggest one, the earth is dark and damp. | You pinch up a little earth, and fold it in a scrap of cloth. |
| roots | named in a line | Its roots grip the rocks like a hand. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| stem | named in a line | Its stem is thin as a thread. | You cannot carry the stem. It stays where it is. |
| goes | named in a line | The path goes down a little, then stops at a steep drop. | You cannot carry that. |
| drop | a thing of its own | A gap in the fence, right at the cliff edge. The ground just ends. | You cannot carry that. It stays where it is. |
| dirt | named in a line | Under it, rock pokes through the dirt. | You pinch up a little earth, and fold it in a scrap of cloth. |
| west | a thing of its own | The path curves away west, back toward the white arch. | You cannot carry that. It stays where it is. |
| arch | named in a line | The path curves away west, back toward the white arch. | You cannot carry the arch. It stays where it is. |
| pebble | named in a line | A few loose pebbles, ready to roll. | You pick up a small grey pebble, and put it in your Bag. |
| clifftop | named in a line | Rough grass covers the clifftop, bent by the wind. | You cannot carry the clifftop. It stays where it is. |
| hiss | named in a line | The blades hiss softly in the wind. | You cannot carry that. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| swirl | named in a line | One has a swirl like a snail shell. | The swirl is too far away to reach. |
| flies | named in a line | A bird flies over the valley, tail first. | That is too far away to reach. |

## quake: The Quake Station

| Named | Kind | look | take |
|---|---|---|---|
| station | named in a line | The Quake Station. | You cannot carry the station. It stays where it is. |
| scratches | named in a line | A needle scratches softly on paper. | You cannot carry the scratches. They stay where they are. |
| watcher | a thing of its own | The Quake Watcher. Small and quick, but very tired: drooping eyes with dark rings under them. A thick log book is tucked under one arm. | You cannot carry the Watcher! They are someone, not a thing. |
| book | a thing of its own | A thick log book. It lists six quakes, with the time each began and ended. Nothing more. | It stays where it is. |
| tail | named in a line | Small bare feet, and a short tail that droops low. | That is the Watcher's tail. It stays with them. |
| person | a thing of its own | The Quake Watcher. Small and quick, but very tired: drooping eyes with dark rings under them. A thick log book is tucked under one arm. | You cannot carry the Watcher! They are someone, not a thing. |
| pencil | a thing of its own | A yellow pencil, tucked into the Watcher's red scarf. Its tip is worn short. | That is the Watcher's pencil. They are still holding it. |
| scarf | named in a line | A pencil is tucked into the scarf. | That is the Watcher's scarf. They are still wearing it. |
| knot | named in a line | Under it, the scarf's knot. | You cannot carry the knot. It stays where it is. |
| desk | a thing of its own | A thick log book. It lists six quakes, with the time each began and ended. Nothing more. | It stays where it is. |
| drawers | a thing of its own | Two small drawers, each with a round wooden knob. | You cannot carry the drawers. They stay where they are. |
| floor | a thing of its own | A floor of big flat flagstones, worn smooth. | You cannot carry the floor. It stays where it is. |
| window | a thing of its own | A round-topped window. Bright light pours in, warm on your face. | You cannot carry the window. It stays where it is. |
| legs | named in a line | Under them, the desk's legs. | You cannot carry the legs. They stay where they are. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| wood | named in a line | Just wood and a grey point, chewed a little at the end. | You cannot carry the wood. It stays where it is. |
| quakes | named in a line | The Quake Watcher. | That is part of the Watcher. You leave them be. |
| pages | named in a line | Its pages list the quakes in neat handwriting. | You cannot carry the pages. They stay where they are. |
| machine | a thing of its own | The Time Stabilizer. Brass coils, a big switch, two dials marked ON and OFF, and a crank on its side. | It stays where it is. |
| drum | a thing of its own | A small machine with a drum of paper and a thin arm on top. Brass gears sit beside it. | You cannot carry the drum. It stays where it is. |
| table | a thing of its own | A wooden desk with two small drawers. | You cannot carry the table. It stays where it is. |
| wall | a thing of its own | Round walls of pale stone blocks, curving all the way round. | You cannot carry the wall. It stays where it is. |
| gears | a thing of its own | A small machine with a drum of paper and a thin arm on top. Brass gears sit beside it. | You cannot carry the gears. They stay where they are. |
| paper | a thing of its own | A needle on a roll of paper. When time shakes, the line jumps. Six wild lines so far. | It stays where it is. |
| needle | a thing of its own | A needle on a roll of paper. When time shakes, the line jumps. Six wild lines so far. | It stays where it is. |
| gear | named in a line | Brass gears sit beside it. | You cannot carry the gear. It stays where it is. |
| calm | named in a line | Six wild lines, then calm. | You cannot carry that. |
| ink | named in a line | It smells of ink. | You cannot carry the ink. It stays where it is. |
| steady | named in a line | A small wooden table holds the machine steady. | You cannot carry that. |
| stabilizer | a thing of its own | The Time Stabilizer. Brass coils, a big switch, two dials marked ON and OFF, and a crank on its side. | It stays where it is. |
| switch | a thing of its own | The Time Stabilizer. Brass coils, a big switch, two dials marked ON and OFF, and a crank on its side. | It stays where it is. |
| dials | a thing of its own | Two round dials on the front: ON and OFF. Each has a face behind glass. | You cannot carry the dials. They stay where they are. |
| crank | a thing of its own | A brass crank on the Stabilizer's side. The Watcher keeps one hand near it. | The crank will not move for you. The Watcher keeps one hand near it, ready. |
| crack | named in a line | Through a crack, you see tiny wheels. | You cannot carry the crack. It stays where it is. |
| coils | a thing of its own | The Time Stabilizer. Brass coils, a big switch, two dials marked ON and OFF, and a crank on its side. | It stays where it is. |
| handle | a thing of its own | One big switch on the side of the machine, with a black handle. | You cannot carry the handle. It stays where it is. |
| box | named in a line | Under them, the Stabilizer's box. | You cannot carry the box. It stays where it is. |
| them | named in a line | The Time Stabilizer. Brass coils, a big switch, two dials marked ON and OFF, and a crank on its side. | That is part of the Watcher. You leave them be. |
| glass | named in a line | Each has a face behind glass. | You cannot carry the glass. It stays where it is. |
| plate | named in a line | Under it, a brass plate with bolts. | You cannot carry the plate. It stays where it is. |
| shiny | named in a line | Under them, the stone floor is a little shiny. | You cannot carry that. |
| hilltop | named in a line | Outside, the grassy hilltop. | You cannot carry the hilltop. It stays where it is. |
| hill | named in a line | Behind them, the hill. | You cannot carry the hill. It stays where it is. |
| stones | a thing of its own | Round walls of pale stone blocks, curving all the way round. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| door | a thing of its own | Behind you is the tall wooden door, open to the hilltop. | You cannot carry the door. It stays where it is. |
| sundial | named in a line | Past it, the sundial and the grass. | You cannot carry the sundial. It stays where it is. |
| grass | named in a line | Past it, the sundial and the grass. | You pick a single long blade of grass. |

## grove: Tortoise Grove

| Named | Kind | look | take |
|---|---|---|---|
| glade | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You cannot carry the glade. It stays where it is. |
| trees | a thing of its own | Trees all round, close together. The glade is hidden from the path. | You leave them growing, but you pick up a small fallen twig from under them. |
| leaf | a thing of its own | A leaf hangs in the air above the pond, falling so slowly it looks stuck. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| bank | a thing of its own | Mossy grey rocks sit round the edge of the pond. | You cannot carry the bank. It stays where it is. |
| water | a thing of its own | A pond from the slow river. A leaf has been falling into it since you arrived. It has not landed yet. Far down, something glints. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| pond | a thing of its own | A pond from the slow river. A leaf has been falling into it since you arrived. It has not landed yet. Far down, something glints. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| ferns | a thing of its own | Big curly ferns by the water. | You pick one small fern frond. |
| flash | named in a line | A tiny flash of light, deep down in the slow water. | You cannot carry the flash. It stays where it is. |
| tortoise | a thing of its own | A Temporal Tortoise. Its shell has rings, like a clock with no hands. It walks backward. | You cannot carry the tortoise. You leave it be. |
| shell | a thing of its own | Its shell is green and gold, with rings like a clock face. There are no hands. | That is the tortoise's shell. You leave it be. |
| peeks | named in a line | Only its wise old head peeks out. | That is part of the tortoise. You leave it be. |
| grass | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You pick a single long blade of grass. |
| tree | a thing of its own | A very old tree. Or a very young one. On Chronosia it is hard to tell. | You leave it growing, but you pick up a small fallen twig from under it. |
| goes | named in a line | Behind it, the wood goes on. | You cannot carry that. |
| hole | a thing of its own | A dark hole in the old tree's trunk. | You cannot carry the hole. It stays where it is. |
| trunk | a thing of its own | A very old tree. Or a very young one. On Chronosia it is hard to tell. | It stays where it is. |
| bark | named in a line | Under it, moss grows on the bark. | A curl of bark is hanging loose. You peel it off gently. |
| wood | named in a line | Behind it, the wood goes on. | You cannot carry the wood. It stays where it is. |
| ground | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You cannot carry the ground. It stays where it is. |
| tunnels | named in a line | Under them, little dark tunnels in the earth. | You cannot carry the tunnels. They stay where they are. |
| earth | named in a line | Under them, little dark tunnels in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| close | named in a line | Its scaly feet are tucked in close, as if it is cold. | That is part of the tortoise. You leave it be. |
| leaves | named in a line | A leaf has been falling into it since you arrived. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| laps | named in a line | Under them, the water laps very, very slowly. | You cannot carry that. |
| poke | named in a line | Two brown cattails poke up at the edge of the pond. | You cannot carry that. |
| stems | named in a line | Their stems stand in the slow water. | You cannot carry the stems. They stay where they are. |
| path | a thing of its own | A worn dirt path leads out of the glade, between the roots and the grass. | You cannot carry the path. It stays where it is. |
| patch | named in a line | A patch of striped sky peeks through the treetops. | The patch is too far away to reach. |
| treetops | named in a line | A patch of striped sky peeks through the treetops. | The treetops are too far away to reach. |
| roots | a thing of its own | Big twisty roots curl over the ground at the tree's foot. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| clover | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You pick one small clover leaf. It has three round parts. |
| hides | named in a line | Trees hide the rest of the sky. | You cannot carry that. |

## lamp: The Lamp Room

| Named | Kind | look | take |
|---|---|---|---|
| stair | a thing of its own | The stair goes down to a door. It is bolted from the other side. | It stays where it is. |
| lamp | a thing of its own | An old lamp, fixed to the wall. It lights this room, and no more. | It is fixed to the wall. |
| wall | a thing of its own | A stone rail curls round the top of the stair. | You cannot carry the wall. It stays where it is. |
| circle | named in a line | Under it, a warm circle of light on the wall. | You cannot carry the circle. It stays where it is. |
| bracket | named in a line | Behind it, an iron bracket holds it to the stone. | You cannot carry the bracket. It stays where it is. |
| stone | named in a line | The stone door. It opens from this side. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| glass | named in a line | A small flame burns inside the glass. | You cannot carry the glass. It stays where it is. |
| floor | a thing of its own | A floor of big, flat stones. Light from the doorway falls across it. | You cannot carry the floor. It stays where it is. |
| gap | named in a line | Between it and the wall, a thin dark gap. | You cannot carry the gap. It stays where it is. |
| plate | named in a line | It is one thick slab of stone, cracked like an old plate. | You cannot carry the plate. It stays where it is. |
| ring | a thing of its own | A black iron ring hangs on this side of the door. It is the only handle. | You cannot carry the ring. It stays where it is. |
| door | a thing of its own | The stone door. It opens from this side. | It stays where it is. |
| dent | named in a line | Under it, a small dent in the stone where it knocks. | You cannot carry the dent. It stays where it is. |
| hinges | a thing of its own | Two long iron hinges hold the round door to the wall. | You cannot carry the hinges. They stay where they are. |
| hill | named in a line | Outside, green grass and a hill under the striped sky. | You cannot carry the hill. It stays where it is. |
| sill | named in a line | Its stone sill is worn and dusty. | You cannot carry the sill. It stays where it is. |
| field | named in a line | Outside, the field with the white arch. | You cannot carry the field. It stays where it is. |
| arch | a thing of its own | A tall arched opening over the stair. It glows softly from below. | You cannot carry the arch. It stays where it is. |
| rail | a thing of its own | A stone rail curls round the top of the stair. | You cannot carry the rail. It stays where it is. |
| posts | named in a line | Under it, little stone posts in a row. | You cannot carry the posts. They stay where they are. |
| palm | named in a line | Smooth stone, cool under your palm. | That is your own palm. |
| walls | a thing of its own | Stone arches run round the top of the walls. | You cannot carry the walls. They stay where they are. |
| curves | named in a line | Shadows pool in their curves. | You cannot carry that. |
| doorway | a thing of its own | A round doorway in the wall. Outside, green grass and a hill under the striped sky. | You cannot carry the doorway. It stays where it is. |
| stones | named in a line | Behind it, an iron bracket holds it to the stone. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| grass | named in a line | Grass and sky lie beyond. | You pick a single long blade of grass. |

## hollow: Hollow Tree

| Named | Kind | look | take |
|---|---|---|---|
| tree | a thing of its own | A huge old tree, wider than a house. Somewhere inside it, something ticks. | You leave it growing, but you pick up a small fallen twig from under it. |
| ground | named in a line | Under the tree, great roots grip the ground like brown fingers. | You cannot carry the ground. It stays where it is. |
| trunk | a thing of its own | An old tree with a hole in it. Something ticks inside. | You cannot carry the trunk. It stays where it is. |
| grass | named in a line | Behind the trunk, more trees stand in the grass. | You pick a single long blade of grass. |
| hole | a thing of its own | A tall hole in the trunk, dark inside. You hear soft ticking, many ticks at once. | You cannot carry that. It stays where it is. |
| ticks | named in a line | Somewhere inside it, something ticks. | You cannot carry that. |
| hollow | a thing of its own | An old tree with a hole in it. Something ticks inside. | You cannot carry the hollow. It stays where it is. |
| bark | a thing of its own | A huge old tree, wider than a house. Somewhere inside it, something ticks. | A curl of bark is hanging loose. You peel it off gently. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| clocks | a thing of its own | Little round clocks on thin strings, each ticking at its own speed. Each one has a name on it. You see only a few: most hang higher up the trunk, out of sight. | You cannot carry that. It stays where it is. |
| floor | named in a line | Under the clocks, the floor of the hollow is soft with old leaves. | You cannot carry the floor. It stays where it is. |
| leaves | a thing of its own | Long branches reach out wide, heavy with green leaves. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| wood | named in a line | Behind the hanging clocks, the inside of the trunk is dark and smells of damp wood. | You cannot carry the wood. It stays where it is. |
| clock | a thing of its own | Little round clocks on thin strings, each ticking at its own speed. Each one has a name on it. You see only a few: most hang higher up the trunk, out of sight. | You cannot carry that. It stays where it is. |
| tick | named in a line | Somewhere inside it, something ticks. | You cannot carry that. |
| string | a thing of its own | Thin strings tied high inside the hollow. Each holds one little clock. | You cannot carry that. It stays where it is. |
| strings | a thing of its own | Thin strings tied high inside the hollow. Each holds one little clock. | You cannot carry that. It stays where it is. |
| roots | a thing of its own | Thick roots spread out over the ground and dig back into it. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| gap | a thing of its own | A tall hole in the trunk, dark inside. You hear soft ticking, many ticks at once. | You cannot carry that. It stays where it is. |
| moss | a thing of its own | Soft green moss grows in patches up the trunk. It feels like a cool carpet. | You pick a small tuft of moss. |
| branches | a thing of its own | Long branches reach out wide, heavy with green leaves. | They are too far away to reach. |
| trees | a thing of its own | Old trees at the edge of the grass, their trunks crooked and brown. | You leave them growing, but you pick up a small fallen twig from under them. |
| trunks | named in a line | Behind the trunk, more trees stand in the grass. | You cannot carry the trunks. They stay where they are. |
| hills | a thing of its own | Soft hills, far away across the grass. | They are too far away to reach. |
| nest | named in a line | A bird could nest up there, but none does. | You cannot carry the nest. It stays where it is. |
| bush | a thing of its own | A round bush with pink flowers. It smells sweet. | You leave it growing, but you pick up a small fallen twig from under it. |
| twigs | named in a line | Inside the bush, the twigs are thin and tangled. | You pick up a small fallen twig from the grass. |
| clump | named in a line | A little clump of wild flowers by the path. | You cannot carry the clump. It stays where it is. |
| path | named in a line | A little clump of wild flowers by the path. | You cannot carry the path. It stays where it is. |
| petals | named in a line | Under the petals, green stems and damp soil. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| flowers | a thing of its own | A round bush with pink flowers. It smells sweet. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| flower | a thing of its own | A little clump of wild flowers by the path. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| land | named in a line | The hills sit low on the edge of the land. | The land is too far away to reach. |
| valley | a thing of its own | Soft hills, far away across the grass. | It is too far away to reach. |
| clouds | a thing of its own | A sky of soft coloured stripes, pink and gold and blue. The sun has not moved since you landed. | They are too far away to reach. |
| floats | named in a line | A white cloud floats in it. | That is too far away to reach. |
| sand | named in a line | Small stones are pressed into the sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| pebbles | a thing of its own | Two flat grey pebbles on the path. | You pick up a small grey pebble, and put it in your Bag. |
| away | named in a line | Soft hills, far away across the grass. | You cannot carry that. |
| earth | named in a line | Under the roots, dry earth and a few curled leaves. | You pinch up a little earth, and fold it in a scrap of cloth. |
| patches | named in a line | Soft green moss grows in patches up the trunk. | You cannot carry the patches. They stay where they are. |
| bends | named in a line | Behind you, the path bends out of sight. | You cannot carry the bends. They stay where they are. |
| baby | a thing of its own | A tiny baby, fast asleep in a cream wrap. | You cannot carry the baby! They are someone, not a thing. |
| sunset | named in a line | They are waiting for the baby's first sunset. | That is part of the family. You leave them be. |
| tails | named in a line | Two tails rest on it, one long and one short. | Those are the family's tails. They stay with them. |
| coat | named in a line | The tall parent's coat has deep pockets. | That is the family's coat. They are still wearing it. |
| wrap | named in a line | A tiny baby, fast asleep in a cream wrap. | That is part of the baby. You leave them be. |
| sleeps | named in a line | The baby sleeps on. | That is part of the baby. You leave them be. |

## square: Tower Square

| Named | Kind | look | take |
|---|---|---|---|
| clock | a thing of its own | The great clock, round and pale, with a brass rim. Its hands stand still. | It is too far away to reach. |
| tower | a thing of its own | A tall tower of old stone with a red tile roof. The great clock sits near the top. | You cannot carry that. It stays where it is. |
| stone | named in a line | A tall tower of old stone with a red tile roof. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| bushes | a thing of its own | Round green bushes grow at the foot of the tower, on both sides. | You leave them growing, but you pick up a small fallen twig from under them. |
| away | named in a line | Behind the tower, a path winds away to the north. | You cannot carry that. |
| north | a thing of its own | A dirt path winds away north, through the green field. | You cannot carry that. It stays where it is. |
| door | a thing of its own | A tall arched door of dark wood, with black iron hinges and two iron rings. | You cannot carry the door. It stays where it is. |
| rim | named in a line | The great clock, round and pale, with a brass rim. | The rim is too far away to reach. |
| ledge | a thing of its own | A tall tower of old stone with a red tile roof. The great clock sits near the top. | You cannot carry that. It stays where it is. |
| glass | named in a line | Its glass shines in the sun. | The glass is too far away to reach. |
| roof | a thing of its own | A pointed roof of red-brown tiles at the very top. | It is too far away to reach. |
| rings | a thing of its own | A tall arched door of dark wood, with black iron hinges and two iron rings. | You cannot carry the rings. They stay where they are. |
| crack | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry the crack. It stays where it is. |
| slow | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry that. |
| corners | a thing of its own | Two little tiled roofs stick out from the tower's corners, like hats on its shoulders. | You cannot carry that. It stays where it is. |
| shoulders | named in a line | Two little tiled roofs stick out from the tower's corners, like hats on its shoulders. | Those are the runner's shoulders. They stay with them. |
| roofs | named in a line | A tall tower of old stone with a red tile roof. | You cannot carry the roofs. They stay where they are. |
| wall | named in a line | Behind them, the tower wall. | You cannot carry the wall. It stays where it is. |
| bench | a thing of its own | A wooden bench with iron legs. Nobody sits here today. | You cannot carry that. It stays where it is. |
| cobbles | a thing of its own | Round cobbles fill the square, grey and gold. Grass grows in some of the cracks. | You cannot carry that. It stays where it is. |
| grass | named in a line | Behind the bench, the grass and the trees. | You pick a single long blade of grass. |
| trees | a thing of its own | Tall trees with thick green crowns stand at the left of the square. | You leave them growing, but you pick up a small fallen twig from under them. |
| planks | named in a line | Between its planks you see the stones below. | You cannot carry the planks. They stay where they are. |
| below | named in a line | Between its planks you see the stones below. | You cannot carry that. |
| stones | a thing of its own | Round cobbles fill the square, grey and gold. Grass grows in some of the cracks. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| tree | named in a line | Behind the bench, the grass and the trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| leaves | named in a line | Under the bushes, dark soil and fallen leaves. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| cracks | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry the cracks. They stay where they are. |
| bark | named in a line | The bark is rough and whole. | A curl of bark is hanging loose. You peel it off gently. |
| field | named in a line | Behind them, a wide green field. | You cannot carry the field. It stays where it is. |
| clumps | named in a line | Little clumps of wild flowers grow at the edges of the cobbles. | You cannot carry the clumps. They stay where they are. |
| flowers | a thing of its own | Little clumps of wild flowers grow at the edges of the cobbles. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| hills | a thing of its own | Low green hills, far off beyond the trees. | They are too far away to reach. |
| valley | named in a line | The hills sit on the edge of the valley. | The valley is too far away to reach. |
| stripes | a thing of its own | The sky is striped pink, lilac, blue and pale green. The sun hangs in one place. | They are too far away to reach. |
| clouds | a thing of its own | The sky is striped pink, lilac, blue and pale green. The sun hangs in one place. | They are too far away to reach. |
| path | named in a line | Behind the tower, a path winds away to the north. | You cannot carry the path. It stays where it is. |
| goes | named in a line | Behind you, the square goes on. | You cannot carry that. |
| together | named in a line | The cobbles fit close together. | You cannot carry that. |
| runner | a thing of its own | A runner in peach, the smallest and quickest of all. They stretch one arm high. "We all start together when the great clock strikes. Not before!" | You cannot carry the runner! They are someone, not a thing. |
| smallest | named in a line | A runner in peach, the smallest and quickest of all. | That is part of the runner. You leave them be. |
| strikes | named in a line | "We all start together when the great clock strikes. | That is part of the runner. You leave them be. |
| tail | named in a line | Behind them, a short tail that flicks up. | That is the runner's tail. It stays with them. |
| person | named in a line | You can't look inside a person! | That is part of the runner. You leave them be. |
| plain | named in a line | A plain round badge is pinned on the peach tunic. | That is part of the runner. You leave them be. |
| tunic | named in a line | A plain round badge is pinned on the peach tunic. | That is the runner's tunic. They are still wearing it. |
| held | named in a line | A runner in rose pink, small and quick, with a short tail held up. | That is part of the runner. You leave them be. |
| clicks | named in a line | Under their tapping foot, a loose cobble clicks. | That is part of the runner. You leave them be. |
| west | a thing of its own | A wide cobbled path runs off west, between the trees. | You cannot carry that. It stays where it is. |
| taller | named in a line | A runner in lilac, a little taller than the quickest ones, looking up at the great clock. | That is part of the runner. You leave them be. |
| toes | named in a line | A runner in sky blue, slim and fairly quick, bouncing on their toes. | Those are the runner's toes. They stay with them. |
| ground | a thing of its own | Round cobbles fill the square, grey and gold. Grass grows in some of the cracks. | You cannot carry that. It stays where it is. |
| badge | named in a line | A plain round badge is pinned on the peach tunic. | That is part of the runner. You leave them be. |
| grin | named in a line | A runner in coral, tall and slow, with a wide grin. | That is the runner's grin. It stays with them. |
| tuft | named in a line | Under them, a tuft of grass pokes up between the stones. | That is on the runner. You leave it be. |
| east | a thing of its own | A wide cobbled path runs off east, past the right-hand bench. | You cannot carry that. It stays where it is. |
| tallest | named in a line | A runner in teal, the tallest and slowest of all, with moss on the shoulders. | That is part of the runner. You leave them be. |
| moss | named in a line | A runner in teal, the tallest and slowest of all, with moss on the shoulders. | That is on the runner. You leave it be. |

## chart: Chart House

| Named | Kind | look | take |
|---|---|---|---|
| house | a thing of its own | A small round house. Maps cover every wall. | You cannot carry the house. It stays where it is. |
| meet | named in a line | Four paths meet here. | You cannot carry that. |
| ring | named in a line | Under the house, a ring of big grey stones holds it up. | You cannot carry the ring. It stays where it is. |
| north | a thing of its own | A thin path curls round behind the house and away north. | You cannot carry that. It stays where it is. |
| wall | named in a line | Through the open door, you see maps on every wall. | You cannot carry the wall. It stays where it is. |
| door | a thing of its own | A wooden door with iron straps. It stands wide open. | You cannot carry the door. It stays where it is. |
| walls | named in a line | Through the open door, you see maps on every wall. | You cannot carry the walls. They stay where they are. |
| portal | named in a line | One big map shows every place the portal reaches. | You cannot carry the portal. It stays where it is. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| maps | a thing of its own | Maps hang on the walls inside. One is big and green, with blue lines like rivers. | You cannot carry that. It stays where it is. |
| stools | a thing of its own | Two small wooden stools stand inside, by the maps. | You cannot carry that. It stays where it is. |
| paper | named in a line | It smells of paper and ink. | You cannot carry the paper. It stays where it is. |
| floor | named in a line | Under the stools, a floor of brown boards. | You cannot carry the floor. It stays where it is. |
| window | a thing of its own | Two round windows with crossed wooden frames. | You cannot carry that. It stays where it is. |
| glass | named in a line | Behind the glass, the dim room full of maps. | You cannot carry the glass. It stays where it is. |
| map | a thing of its own | (nothing said) | You cannot carry that. It stays where it is. |
| stick | named in a line | Under the roof's edge, little wooden beams stick out. | You cannot carry the stick. It stays where it is. |
| roof | a thing of its own | A tall pointed roof of brown tiles, like a wizard's hat. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Gentle hills lie far away behind the house. | They are too far away to reach. |
| dust | named in a line | There is a little dust in the corners of the steps. | You pinch up a little earth, and fold it in a scrap of cloth. |
| corners | named in a line | There is a little dust in the corners of the steps. | You cannot carry the corners. They stay where they are. |
| bushes | a thing of its own | Round green bushes hug the bottom of the house. | You leave them growing, but you pick up a small fallen twig from under them. |
| trees | a thing of its own | Old trees with rough bark. Now and then a leaf lets go and drifts down very, very slowly. | You leave them growing, but you pick up a small fallen twig from under them. |
| grass | named in a line | Under the trees, the grass is cool and long. | You pick a single long blade of grass. |
| field | named in a line | Behind them, more trees and the edge of a field. | You cannot carry the field. It stays where it is. |
| trunks | named in a line | The trunks are solid all the way round. | You cannot carry the trunks. They stay where they are. |
| pine | a thing of its own | Old trees, very still in the afternoon sun. A tall pine stands among them. | You leave it growing, but you pick up a small fallen twig from under it. |
| heap | named in a line | A little heap of grey rocks beside the path. | You cannot carry the heap. It stays where it is. |
| path | named in a line | Behind the house, a path winds away north. | You cannot carry the path. It stays where it is. |
| rocks | a thing of its own | A little heap of grey rocks beside the path. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| soil | named in a line | Under the rocks, the soil is damp and cool. | You pinch up a little earth, and fold it in a scrap of cloth. |
| clouds | a thing of its own | Stripes of pink, lilac and blue fill the sky. The sun has not moved one bit. | They are too far away to reach. |
| cloud | named in a line | Behind the white clouds, more stripes. | The cloud is too far away to reach. |
| strip | named in a line | Behind the hills, the sky's stripes go on. | You cannot carry the strip. It stays where it is. |
| meadow | named in a line | Behind the path, a wide meadow. | You pick a single long blade of grass. |
| banks | named in a line | The path runs south between two green banks. | You cannot carry the banks. They stay where they are. |
| goes | named in a line | Behind you, the path goes out of sight. | You cannot carry that. |
| sand | named in a line | Under the path, soft sand and small stones. | You pinch up a little sand, and fold it in a scrap of cloth. |

## hall: Council Hall

| Named | Kind | look | take |
|---|---|---|---|
| hall | a thing of its own | The Council Hall: tall white pillars, wide steps, and a tall dark doorway. Thin cracks run across its stone. | You cannot carry that. It stays where it is. |
| doorway | a thing of its own | A tall dark doorway between the pillars. It has no door at all. | You cannot carry that. It stays where it is. |
| stone | named in a line | Thin cracks run across its stone. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| base | named in a line | Under the hall, a wide stone base. | You cannot carry the base. It stays where it is. |
| north | a thing of its own | A dirt path curves round the right side of the hall and away north. | You cannot carry that. It stays where it is. |
| pillar | a thing of its own | White stone pillars, tall and smooth, with grooves running up them. | You cannot carry the pillar. It stays where it is. |
| pillars | a thing of its own | White stone pillars, tall and smooth, with grooves running up them. | You cannot carry that. It stays where it is. |
| wall | named in a line | Behind the pillars, the hall's shady wall. | You cannot carry the wall. It stays where it is. |
| crack | a thing of its own | Thin cracks zig-zag across the stone, high and low. They look new. | You cannot carry that. It stays where it is. |
| cracks | a thing of its own | Thin cracks zig-zag across the stone, high and low. They look new. | You cannot carry that. It stays where it is. |
| triangle | a thing of its own | A wide stone triangle sits on top, under a red tile roof. | You cannot carry that. It stays where it is. |
| band | named in a line | Under it, a band of carved stone lines. | You cannot carry the band. It stays where it is. |
| between | named in a line | A tall dark doorway between the pillars. | You cannot carry that. |
| sill | named in a line | Under the doorway, a smooth stone sill. | You cannot carry the sill. It stays where it is. |
| roof | a thing of its own | A wide stone triangle sits on top, under a red tile roof. | You cannot carry that. It stays where it is. |
| echo | named in a line | Inside, it is shady, and your voice would echo. | You cannot carry the echo. It stays where it is. |
| board | a thing of its own | A board by the Council Hall. A note is pinned to it. | You cannot carry the board. It stays where it is. |
| posts | named in a line | A wooden board on two posts. | You cannot carry the posts. They stay where they are. |
| note | a thing of its own | A paper note, pinned to the board. Its writing is read up close. | You cannot carry that. It stays where it is. |
| nail | a thing of its own | Four round nail heads hold the planks together. | You cannot carry that. It stays where it is. |
| wood | named in a line | Behind the board, rough grey wood and two nail tips. | You cannot carry the wood. It stays where it is. |
| planks | named in a line | The board is made of planks. | You cannot carry the planks. They stay where they are. |
| together | named in a line | Four round nail heads hold the planks together. | You cannot carry that. |
| nails | a thing of its own | Four round nail heads hold the planks together. | You cannot carry that. It stays where it is. |
| darker | named in a line | Under the nails, the wood is a little darker. | You cannot carry that. |
| notice | a thing of its own | The notice says: "Time Capsule Unveiling, Oct 6. Sara buried the capsule 10 years ago. It lies on top of the Backward Mountain. Nobody has brought it down." | You cannot carry the notice. It stays where it is. |
| post | a thing of its own | A small notice on a post. It is from the Council. | You cannot carry that. It stays where it is. |
| council | named in a line | You have not found that place yet. Walk into the mist. | You cannot carry the council. It stays where it is. |
| stuck | named in a line | Under the notice, a thin wooden post stuck in the grass. | You cannot carry that. |
| grass | named in a line | Under the board, grass grows around the two posts. | You pick a single long blade of grass. |
| frame | named in a line | Behind the notice, the back of a little wooden frame. | You cannot carry the frame. It stays where it is. |
| paper | a thing of its own | A paper note, pinned to the board. Its writing is read up close. | You cannot carry that. It stays where it is. |
| path | named in a line | Behind the hall, a path winds off to the north. | You cannot carry the path. It stays where it is. |
| trees | a thing of its own | Old trees with crooked trunks. Now and then a leaf floats down, slow as a feather. | You leave them growing, but you pick up a small fallen twig from under them. |
| curves | named in a line | A dirt path curves round the right side of the hall and away north. | You cannot carry that. |
| earth | named in a line | Under the path, the earth is pale and hard. | You pinch up a little earth, and fold it in a scrap of cloth. |
| sand | named in a line | Under the path, soft yellow sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| ground | named in a line | Under the long grass, the ground is lumpy with roots. | You cannot carry the ground. It stays where it is. |
| trunks | named in a line | Between the trunks it is dim and green. | You cannot carry the trunks. They stay where they are. |
| floats | named in a line | Now and then a leaf floats down, slow as a feather. | You cannot carry that. |
| field | named in a line | Behind them, more trees and a pale field. | You cannot carry the field. It stays where it is. |
| even | named in a line | Their leaves don't even rustle. | You cannot carry that. |
| tree | named in a line | Behind it, grass and the left-hand trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| branches | named in a line | A willow tree, its long branches hanging down like green hair. | You pick up a small fallen twig from the grass. |
| willow | a thing of its own | A willow tree, its long branches hanging down like green hair. | You leave it growing, but you pick up a small fallen twig from under it. |
| curtain | named in a line | Inside the curtain of branches, it is green and quiet. | You cannot carry the curtain. It stays where it is. |
| boulder | a thing of its own | A big grey boulder, rounded and smooth. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| hill | a thing of its own | A low hill rises far behind the hall. | It is too far away to reach. |
| valley | named in a line | The hill rests on the edge of the valley. | The valley is too far away to reach. |
| clouds | a thing of its own | Rose, lilac and pale blue stripes cross the sky. The sun stays exactly where it was. | They are too far away to reach. |

## lane: Tick Lane

| Named | Kind | look | take |
|---|---|---|---|
| clock | a thing of its own | A round clock hangs over the door on a black iron arm. Its hands stand still. | You cannot carry that. It stays where it is. |
| door | a thing of its own | A big brown door with a round top and a brass handle. It is shut. | You cannot carry the door. It stays where it is. |
| handle | named in a line | A big brown door with a round top and a brass handle. | You cannot carry the handle. It stays where it is. |
| cat | a thing of its own | A fat orange cat, asleep on the step. It has been yawning all afternoon. | You cannot carry the cat. You leave it be. |
| arch | named in a line | Under the clock, the stone arch of the door. | You cannot carry the arch. It stays where it is. |
| wall | named in a line | Behind it, the iron arm is fixed to the wall. | You cannot carry the wall. It stays where it is. |
| glass | named in a line | The glass is cool. | You cannot carry the glass. It stays where it is. |
| window | a thing of its own | An arched window, high in the front house's wall. | You cannot carry that. It stays where it is. |
| sill | named in a line | Under the window, a little stone sill. | You cannot carry the sill. It stays where it is. |
| children | named in a line | Behind the children, a cosy room you can just see. | You cannot carry the children. They stay where they are. |
| grin | named in a line | Inside, the two children grin and fog the glass with their breath. | You cannot carry the grin. It stays where it is. |
| bracket | named in a line | Behind it, the bracket that holds it up. | You cannot carry the bracket. It stays where it is. |
| chest | a thing of its own | A small wooden barrel against the wall. | You cannot carry that. It stays where it is. |
| curtain | a thing of its own | A small arched window by the big brown door. | You cannot carry that. It stays where it is. |
| smile | named in a line | The children inside smile at you, then duck down. | You cannot carry the smile. It stays where it is. |
| against | named in a line | A small wooden barrel against the wall. | You cannot carry that. |
| cobbles | a thing of its own | Grey stepping stones make little paths up to each door. | You cannot carry that. It stays where it is. |
| lid | named in a line | Its lid is on tight. | You cannot carry the lid. It stays where it is. |
| house | a thing of its own | Little stone houses with red tile roofs. Each one has a big door and a small door, and a clock over the big one. | You cannot carry the house. It stays where it is. |
| tune | named in a line | Behind the door, someone hums a tune. | You cannot carry the tune. It stays where it is. |
| beside | named in a line | It is shut, and the window beside it is dark. | You cannot carry that. |
| move | named in a line | Its hands don't move. | You cannot carry that. |
| pair | named in a line | Washing on a line: blue trousers, a white pair and a pink top. | You cannot carry the pair. It stays where it is. |
| slit | named in a line | Each pair of trousers has a slit at the back, for a tail. | You cannot carry the slit. It stays where it is. |
| tail | named in a line | Each pair of trousers has a slit at the back, for a tail. | You cannot carry the tail. It stays where it is. |
| grass | named in a line | The grass under the line is damp. | You pick a single long blade of grass. |
| pockets | named in a line | The pockets are empty. | You cannot carry the pockets. They stay where they are. |
| bakery | a thing of its own | The bakery. Loaves sit on shelves in its big window. The sign over it is blank. Nobody knows when it opens now. | You cannot carry that. It stays where it is. |
| sign | a thing of its own | A wooden sign over the bakery. It is blank. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Hazy hills far away, where the lane goes. | They are too far away to reach. |
| loaves | a thing of its own | Round golden loaves sit in rows behind the glass. | You cannot carry that. It stays where it is. |
| shelf | named in a line | Under the loaves, a wooden shelf. | You cannot carry the shelf. It stays where it is. |
| shop | a thing of its own | The bakery. Loaves sit on shelves in its big window. The sign over it is blank. Nobody knows when it opens now. | You cannot carry that. It stays where it is. |
| roof | named in a line | Under the sign, the bakery roof. | You cannot carry the roof. It stays where it is. |
| paint | named in a line | Its paint is bright as butter. | You cannot carry the paint. It stays where it is. |
| stone | named in a line | Under the door, a flat stone step. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| footsteps | named in a line | Behind the door, quick little footsteps. | You cannot carry the footsteps. They stay where they are. |
| child | named in a line | The child at the window smiles at you. | You cannot carry the child. It stays where it is. |
| smiles | named in a line | The children inside smile at you, then duck down. | You cannot carry that. |
| waves | named in a line | The child waves one hand, very fast. | You cannot carry the waves. They stay where they are. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| close | named in a line | Two children press close to the glass to see you. | You cannot carry that. |
| houses | a thing of its own | Little stone houses with red tile roofs. Each one has a big door and a small door, and a clock over the big one. | You cannot carry that. It stays where it is. |
| windows | named in a line | An arched window, high in the front house's wall. | You cannot carry the windows. They stay where they are. |
| roofs | a thing of its own | Little stone houses with red tile roofs. Each one has a big door and a small door, and a clock over the big one. | You cannot carry that. It stays where it is. |
| walls | named in a line | Behind it, the iron arm is fixed to the wall. | You cannot carry the walls. They stay where they are. |
| lane | a thing of its own | A wide sandy lane winds between the houses. Nobody is out. | You cannot carry that. It stays where it is. |
| fades | named in a line | Behind the last house, the lane fades into the hills. | You cannot carry that. |
| toward | named in a line | The lane bends away toward you between grassy banks. | You cannot carry that. |
| sand | named in a line | Just sand and stones, and no footprints but yours. | You pinch up a little sand, and fold it in a scrap of cloth. |
| paths | named in a line | Under the houses, stone steps and cobble paths. | You cannot carry the paths. They stay where they are. |
| doorsteps | named in a line | Behind them, the doorsteps. | You cannot carry the doorsteps. They stay where they are. |
| fur | named in a line | Its fur rises and falls, very slowly. | That is the cat's fur. It stays with it. |
| closes | named in a line | Two children press close to the glass to see you. | You cannot carry that. |
| garden | named in a line | Behind the houses, gardens and trees. | You cannot carry the garden. It stays where it is. |
| fence | a thing of its own | A low wooden fence closes off a garden. | You cannot carry that. It stays where it is. |
| tree | a thing of its own | Odd trees rise behind the houses: flat-topped ones, a twisty green one, and tall thin ones. | You leave it growing, but you pick up a small fallen twig from under it. |
| boards | named in a line | Between the boards you see green leaves. | You cannot carry the boards. They stay where they are. |
| bushes | a thing of its own | Round green bushes grow by the walls. | You leave them growing, but you pick up a small fallen twig from under them. |
| trees | a thing of its own | Odd trees rise behind the houses: flat-topped ones, a twisty green one, and tall thin ones. | You leave them growing, but you pick up a small fallen twig from under them. |
| branches | named in a line | Too far away to see into the branches. | You pick up a small fallen twig from the grass. |
| goes | named in a line | Hazy hills far away, where the lane goes. | That is too far away to reach. |
| clouds | a thing of its own | The sky is in stripes of peach, lilac and blue. The sun hangs still above the lane. | They are too far away to reach. |
| quick | named in a line | Behind the door, quick little footsteps. | You cannot carry that. |
| knob | named in a line | A little brass knob sits low down. | You cannot carry the knob. It stays where it is. |
| plate | named in a line | The plate is solid stone, with little marks for the hours. | You cannot carry the plate. It stays where it is. |
| bench | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| halves | named in a line | Under it, flat stepping stones half sunk in the sand. | You cannot carry the halves. They stay where they are. |
| gap | named in a line | A wooden bench in two halves, with a gap in the middle. | You cannot carry the gap. It stays where it is. |
| hollow | a thing of its own | Round hollows worn into the grass behind the benches. Tails rest there while their owners sit. | You cannot carry the hollow. It stays where it is. |
| patch | named in a line | A worn patch of grass. | You cannot carry the patch. It stays where it is. |
| legs | named in a line | Its legs stand in the grass. | You cannot carry the legs. They stay where they are. |
| benches | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| owners | named in a line | Tails rest there while their owners sit. | You cannot carry the owners. They stay where they are. |
| seat | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| hollows | a thing of its own | Round hollows worn into the grass behind the benches. Tails rest there while their owners sit. | You cannot carry that. It stays where it is. |
| ditch | named in a line | Behind it, the grass and a muddy little ditch. | You cannot carry the ditch. It stays where it is. |
| cup | a thing of its own | A stone cup by the door, as high as your knee. A slow one rests the weight of their tail in it. | You cannot carry that. It stays where it is. |
| slow | named in a line | Its seat has two smooth hollows, worn by slow folk who sat there a long time. | You cannot carry that. |

## tower: The Clock Tower

| Named | Kind | look | take |
|---|---|---|---|
| tower | named in a line | A heavy door. It is held shut by eight still gears. | You cannot carry the tower. It stays where it is. |
| stone | a thing of its own | Round walls of old stone blocks. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| board | a thing of its own | A big wooden board of eight small clocks, with a brass valley plate under each one. Some show times that cannot be, like 15:96. | It stays where it is. |
| plate | a thing of its own | Under each small clock is a little brass plate. Each names a valley, and the seat of the Council that once kept that clock. | The little brass plates are fixed to the board. |
| clocks | a thing of its own | A big wooden board of eight small clocks, with a brass valley plate under each one. Some show times that cannot be, like 15:96. | It stays where it is. |
| window | a thing of its own | Tall narrow windows. Warm light falls through them onto the floor. | You cannot carry the window. It stays where it is. |
| clock | a thing of its own | A big wooden board of eight small clocks, with a brass valley plate under each one. Some show times that cannot be, like 15:96. | It stays where it is. |
| patch | named in a line | Under each clock, a little patch of bare wood. | You cannot carry the patch. It stays where it is. |
| gear | a thing of its own | A big wooden board of eight small clocks, with a brass valley plate under each one. Some show times that cannot be, like 15:96. | It stays where it is. |
| glass | named in a line | The glass is cool and a little dusty. | You cannot carry the glass. It stays where it is. |
| gears | a thing of its own | A big wooden board of eight small clocks, with a brass valley plate under each one. Some show times that cannot be, like 15:96. | It stays where it is. |
| wall | a thing of its own | Round walls of old stone blocks. | You cannot carry the wall. It stays where it is. |
| spokes | named in a line | Between the spokes, you see only stone. | You cannot carry the spokes. They stay where they are. |
| chains | a thing of its own | Two iron chains hold the board up from the ceiling. | You cannot carry the chains. They stay where they are. |
| ceiling | named in a line | Two iron chains hold the board up from the ceiling. | You cannot carry the ceiling. It stays where it is. |
| pendulum | a thing of its own | A long brass pendulum hangs from the gears. It does not swing. | You cannot carry the pendulum. It stays where it is. |
| door | a thing of its own | A heavy door. It is held shut by eight still gears. | It stays where it is. |
| ring | a thing of its own | A big iron ring for a handle. | You cannot carry the ring. It stays where it is. |
| finger | named in a line | Under the door, a gap too thin for a finger. | You cannot carry the finger. It stays where it is. |
| oak | named in a line | It smells of old oak. | You leave it growing, but you pick up a small fallen twig from under it. |
| stair | a thing of its own | A narrow stone stair winds up into the tower. | You cannot carry the stair. It stays where it is. |
| floor | a thing of its own | Big flat stones make the floor, cracked here and there. | You cannot carry the floor. It stays where it is. |
| handle | a thing of its own | A big iron ring for a handle. | You cannot carry the handle. It stays where it is. |
| wood | named in a line | Under each clock, a little patch of bare wood. | You cannot carry the wood. It stays where it is. |
| cupboard | a thing of its own | A tall wooden cupboard with two doors. | You cannot carry the cupboard. It stays where it is. |
| doors | named in a line | A heavy wooden door with long iron straps and an iron ring. | You cannot carry the doors. They stay where they are. |
| gap | named in a line | Under the door, a gap too thin for a finger. | You cannot carry the gap. It stays where it is. |
| lamp | a thing of its own | A lamp on an iron arm. It glows softly. | You cannot carry the lamp. It stays where it is. |
| pool | named in a line | Under the lamp, a pool of warm light on the wall. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| windows | a thing of its own | Tall narrow windows. Warm light falls through them onto the floor. | You cannot carry the windows. They stay where they are. |
| stones | a thing of its own | Big flat stones make the floor, cracked here and there. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| stool | a thing of its own | A wooden stool. Its seat is worn smooth. | You cannot carry the stool. It stays where it is. |
| seat | a thing of its own | A wooden stool. Its seat is worn smooth. | You cannot carry the seat. It stays where it is. |
| crossbars | named in a line | Under the stool, two crossbars and a little dust. | You cannot carry the crossbars. They stay where they are. |
| dust | named in a line | Under the stool, two crossbars and a little dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| base | named in a line | Under the stones, the tower's deep base. | You cannot carry the base. It stays where it is. |
| cracks | named in a line | The cracks are thin. | You cannot carry the cracks. They stay where they are. |
| blocks | named in a line | Round walls of old stone blocks. | You cannot carry the blocks. They stay where they are. |
| walls | a thing of its own | Round walls of old stone blocks. | You cannot carry the walls. They stay where they are. |
| close | named in a line | The blocks fit close. | You cannot carry that. |
| keeper | a thing of its own | The Tower Keeper. Slow and strong, very tall and broad, with kind, sleepy eyes. A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. A ring of tower keys hangs at the side. | You cannot carry the Keeper! They are someone, not a thing. |
| coat | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is the Keeper's coat. They are still wearing it. |
| cap | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is the Keeper's cap. They are still wearing it. |
| shoulders | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | Those are the Keeper's shoulders. They stay with them. |
| tail | named in a line | Big bare feet on the worn floor, and the round weight at the end of a long tail. | That is the Keeper's tail. It stays with them. |
| nest | named in a line | Behind the Keeper, a little empty nest sits in the moss on one shoulder. | That is part of the Keeper. You leave them be. |
| moss | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is on the Keeper. You leave it be. |
| person | a thing of its own | The Tower Keeper. Slow and strong, very tall and broad, with kind, sleepy eyes. A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. A ring of tower keys hangs at the side. | You cannot carry the Keeper! They are someone, not a thing. |
| keys | a thing of its own | A ring of old iron keys hangs at the Keeper's side. They clink softly. | You cannot carry the keys. They stay where they are. |
| buttons | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | Those are the Keeper's buttons. They are still wearing them. |
| key | a thing of its own | A ring of old iron keys hangs at the Keeper's side. They clink softly. | You cannot carry the key. It stays where it is. |
| rope | a thing of its own | There is no rope now. The great clock hangs free above you. | That is the Keeper's rope. They are still holding it. |
| doorway | named in a line | Behind you, the doorway and the bright day. | You cannot carry the doorway. It stays where it is. |
| valley | named in a line | A big wooden board of eight small clocks, with a brass valley plate under each one. | You cannot carry the valley. It stays where it is. |
| council | named in a line | Each names a valley, and the seat of the Council that once kept that clock. | You cannot carry the council. It stays where it is. |
| plates | a thing of its own | Under each small clock is a little brass plate. Each names a valley, and the seat of the Council that once kept that clock. | The little brass plates are fixed to the board. |
| letters | named in a line | The letters are cut small and deep into the brass. | You cannot carry the letters. They stay where they are. |
| brass | a thing of its own | Big brass gears behind the board, tooth to tooth. None of them turns. | You cannot carry the brass. It stays where it is. |
| wheels | a thing of its own | Big brass gears behind the board, tooth to tooth. None of them turns. | You cannot carry the wheels. They stay where they are. |
| wheel | a thing of its own | In each clock's little window, two number wheels: the hour wheel on the left, and the minute wheel on the right. | The number wheels are behind each clock's glass. The board sets them. |
| pair | named in a line | Behind each pair of wheels, a gear waits. | You cannot carry the pair. It stays where it is. |
| too | named in a line | Under the door, a gap too thin for a finger. | You cannot carry that. |

## council: The Council Hall

| Named | Kind | look | take |
|---|---|---|---|
| hall | named in a line | Under the stones, the ground of the hall. | You cannot carry the hall. It stays where it is. |
| echo | named in a line | Your steps echo on them. | You cannot carry the echo. It stays where it is. |
| chairs | a thing of its own | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the chairs. They stay where they are. |
| table | a thing of its own | A round table. Papers wait on it: a list of people, and a list of missions. | It stays where it is. |
| legs | named in a line | Under the table, four strong legs and a cool shadow. | You cannot carry the legs. They stay where they are. |
| wall | a thing of its own | The Annual Timetable. Eight missions, with their dates and times. | It stays where it is. |
| timetable | a thing of its own | The Annual Timetable. Eight missions, with their dates and times. | It stays where it is. |
| plain | named in a line | A plain round top. | You cannot carry that. |
| wood | named in a line | Its wood is scratched with years of use. | You cannot carry the wood. It stays where it is. |
| list | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the list. It stays where it is. |
| papers | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the papers. They stay where they are. |
| chair | a thing of its own | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the chair. It stays where it is. |
| member | named in a line | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the member. It stays where it is. |
| floor | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You cannot carry the floor. It stays where it is. |
| strip | named in a line | Behind each chair, a strip of shade. | You cannot carry the strip. It stays where it is. |
| base | named in a line | Under the stand, a flat wooden base on the floor. | You cannot carry the base. It stays where it is. |
| pillar | a thing of its own | Tall white pillars, smooth and cool to touch. | You cannot carry the pillar. It stays where it is. |
| window | a thing of its own | A tall arched window full of sunlight. | You cannot carry the window. It stays where it is. |
| book | a thing of its own | A big book on a stand: "Council of Timekeepers: Annual Timetable". It has ten pages. Each mission has a page. | It stays where it is. |
| mission | named in a line | Papers on the table: a list of people, and a list of missions. | You cannot carry the mission. It stays where it is. |
| frame | named in a line | The Annual Timetable hangs on the wall in a wooden frame. | You cannot carry the frame. It stays where it is. |
| board | a thing of its own | A very long board on the wall. It is nearly empty: two marks, far apart. | You cannot carry the board. It stays where it is. |
| goes | named in a line | Under the board, the stone wall goes down to the floor. | You cannot carry that. |
| sill | named in a line | Under the window, a broad stone sill. | You cannot carry the sill. It stays where it is. |
| glass | named in a line | Behind the glass, a bright white glow. | You cannot carry the glass. It stays where it is. |
| pillars | a thing of its own | Tall white pillars, smooth and cool to touch. | You cannot carry the pillars. They stay where they are. |
| above | named in a line | Wooden beams curve over the stone arches high above. | That is too far away to reach. |
| arches | a thing of its own | Wooden beams curve over the stone arches high above. | They are too far away to reach. |
| roof | a thing of its own | Wooden beams curve over the stone arches high above. | It is too far away to reach. |
| patch | named in a line | Sunlight lies across it in a long bright patch. | You cannot carry the patch. It stays where it is. |
| stones | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| ground | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You cannot carry the ground. It stays where it is. |
| door | a thing of its own | The tall doorway you came in by is at your back. Bright day shines through it. | You cannot carry the door. It stays where it is. |
| close | named in a line | The writing is read up close. | You cannot carry that. |
| doorway | a thing of its own | The tall doorway you came in by is at your back. Bright day shines through it. | You cannot carry the doorway. It stays where it is. |
| outside | a thing of its own | The tall doorway you came in by is at your back. Bright day shines through it. | You cannot carry the outside. It stays where it is. |
| historian | a thing of its own | Sara, the Senior Historian. Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. She carries a very old map. | You cannot carry Sara! She is someone, not a thing. |
| shawl | named in a line | Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. | That is Sara's shawl. She is still wearing it. |
| shoulders | named in a line | Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. | Those are Sara's shoulders. They stay with her. |
| map | a thing of its own | (nothing said) | You cannot carry the map. It stays where it is. |
| tail | named in a line | Under Sara, big bare feet and the heavy weight of her tail on the bright floor. | That is Sara's tail. It stays with her. |
| person | a thing of its own | Sara, the Senior Historian. Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. She carries a very old map. | You cannot carry Sara! She is someone, not a thing. |
| paper | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the paper. It stays where it is. |
| pocket | named in a line | Small and quick, in blue overalls, with brass goggles pushed up on his head and star charts in every pocket. | That is Tim's pocket. He is still wearing it. |
| pockets | a thing of its own | Rolled-up star charts poke out of Tim's pockets. | You cannot carry the pockets. They stay where they are. |
| chief | a thing of its own | Alex, the Chief of Prehistoric and Robotic Studies. Sturdy and cheerful, with small tools in the loops of a field vest. A small brass robot dog sits at his feet. It is watching you. | You cannot carry Alex! He is someone, not a thing. |
| loops | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is part of Alex. You leave him be. |
| vest | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is Alex's vest. He is still wearing it. |
| dog | a thing of its own | A small robot dog made of brass. Its round eyes follow you. | You cannot carry the robot dog. You leave it be. |
| tools | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is part of Alex. You leave him be. |
| paws | named in a line | Under the robot dog, four little metal paws. | Those are the robot dog's paws. They stay with it. |
| director | a thing of its own | Zara, the Quantum Physics Director. Tall and thin, in a long white coat and a lilac scarf. She looks at things that are not there yet. | You cannot carry Zara! She is someone, not a thing. |
| coat | named in a line | Tall and thin, in a long white coat and a lilac scarf. | That is Zara's coat. She is still wearing it. |
| scarf | named in a line | Tall and thin, in a long white coat and a lilac scarf. | That is Zara's scarf. She is still wearing it. |
| hem | named in a line | Under Zara, the hem of the long white coat, and a tail curled on the floor. | That is Zara's hem. She is still wearing it. |

## towertop: The Tower Top

| Named | Kind | look | take |
|---|---|---|---|
| tower | named in a line | A heavy door. It is held shut by eight still gears. | You cannot carry the tower. It stays where it is. |
| pulls | named in a line | The wind pulls at your sleeves. | You cannot carry that. |
| sleeves | named in a line | You feel it tug at your sleeves. | You cannot carry the sleeves. They stay where they are. |
| stripe | named in a line | The sky is in tall stripes, each one a different colour. | The stripe is too far away to reach. |
| valley | a thing of its own | Beyond the hills, more valleys, each under its own stripe of sky. | It is too far away to reach. |
| stripes | a thing of its own | The sky is in tall stripes, each one a different colour. | They are too far away to reach. |
| swirl | a thing of its own | A pale swirl of wind curls through the green stripe. | It is too far away to reach. |
| hills | a thing of its own | Beyond the hills, more valleys, each under its own stripe of sky. | They are too far away to reach. |
| forests | named in a line | Under the far hills, little forests and fields. | The forests are too far away to reach. |
| valleys | a thing of its own | Beyond the hills, more valleys, each under its own stripe of sky. | They are too far away to reach. |
| hall | a thing of its own | Far below, the Council Hall: a little white building with pillars. | It is too far away to reach. |
| building | a thing of its own | Far below, the Council Hall: a little white building with pillars. | It is too far away to reach. |
| patch | named in a line | Under the hall, a patch of green lawn. | The patch is too far away to reach. |
| doorway | named in a line | From up here, its doorway is just a dark dot. | The doorway is too far away to reach. |
| dot | named in a line | From up here, its doorway is just a dark dot. | The dot is too far away to reach. |
| bridge | a thing of its own | The old bridge, small as a toy from up here. | It is too far away to reach. |
| slides | named in a line | Under the bridge, the river slides through the arch. | That is too far away to reach. |
| arch | named in a line | Under the bridge, the river slides through the arch. | The arch is too far away to reach. |
| half-moon | named in a line | Its arch is a tiny dark half-moon. | The half-moon is too far away to reach. |
| water | a thing of its own | The river winds through the valley, fast at one end and slow at the other. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| riverbed | named in a line | Under the water, the riverbed is too far to see. | The riverbed is too far away to reach. |
| river | a thing of its own | The river winds through the valley, fast at one end and slow at the other. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| glints | named in a line | From up here, the water glints and wriggles like a silver ribbon. | That is too far away to reach. |
| path | a thing of its own | A thin brown path runs from the bridge toward the hall. | It is too far away to reach. |
| fields | named in a line | Under the far hills, little forests and fields. | The fields are too far away to reach. |
| grass | named in a line | Just a line in the grass from here. | It is too far away to reach. |
| trees | a thing of its own | Trees of every shape fill the valley: round ones, tall thin ones, and willows that droop. | They are too far away to reach. |
| woods | a thing of its own | Trees of every shape fill the valley: round ones, tall thin ones, and willows that droop. | They are too far away to reach. |
| wall | a thing of its own | A low stone wall runs along the edge of the tower top. Moss grows on it. | You cannot carry the wall. It stays where it is. |
| drop | named in a line | Under the wall, carved stone and a long drop. | You cannot carry the drop. It stays where it is. |
| stones | a thing of its own | A low stone wall runs along the edge of the tower top. Moss grows on it. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| stair | a thing of its own | The stone stair goes back down, behind you. | You cannot carry the stair. It stays where it is. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| clouds | a thing of its own | The sky is in tall stripes, each one a different colour. | They are too far away to reach. |
| wheel | a thing of its own | A brass wheel on a short post, with three number wheels in a window. It reads 267. It clicks once a year, and has done since the great clock first ran. | You cannot carry the wheel. It stays where it is. |
| post | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the post. It stays where it is. |
| wheels | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the wheels. They stay where they are. |
| window | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the window. It stays where it is. |
| ran | named in a line | It clicks once a year, and has done since the great clock first ran. | You cannot carry that. |
| stone | named in a line | A low stone wall runs along the edge of the tower top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| catch | named in a line | Inside, a little catch waits for next year's click. | You cannot carry that. |

## bridge: The Bridge

| Named | Kind | look | take |
|---|---|---|---|
| north | a thing of its own | A thin path winds north through the meadow, between the trees. | You cannot carry that. It stays where it is. |
| bridge | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | It is far too big and heavy to lift. |
| below | named in a line | The river rushes below. | You cannot carry that. |
| stones | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| river | a thing of its own | The river runs wide and blue under the bridge. On this side it is calm. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| walls | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | You cannot carry that. It stays where it is. |
| path | a thing of its own | A sandy path runs along the bank, from one side of the picture to the other. | You cannot carry that. It stays where it is. |
| bank | a thing of its own | Tufts of tall grass grow along the near bank. | You cannot carry that. It stays where it is. |
| arch | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the arch. It stays where it is. |
| swirls | named in a line | Under the arch, the water swirls in little circles. | You cannot carry that. |
| circles | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the circles. They stay where they are. |
| stone | named in a line | An old stone bridge with low walls. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| dip | named in a line | Each stone has a worn dip in the middle, where feet have stepped for years. | You cannot carry the dip. It stays where it is. |
| crashes | named in a line | On the left the river crashes down over rocks, white and loud. | You cannot carry that. |
| foam | a thing of its own | On the left the river crashes down over rocks, white and loud. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rocks | a thing of its own | Round grey rocks stick up out of the foam. The water piles up against them. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| water | a thing of its own | The river runs wide and blue under the bridge. On this side it is calm. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| spreads | named in a line | Behind the white water, the river spreads out flat again. | You cannot carry that. |
| roar | named in a line | The roar fills your ears. | You cannot carry the roar. It stays where it is. |
| ears | named in a line | The roar fills your ears. | You cannot carry the ears. They stay where they are. |
| piles | named in a line | The water piles up against them. | You cannot carry the piles. They stay where they are. |
| swirl | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the swirl. It stays where it is. |
| rock | a thing of its own | A big grey rock on the bank, dark with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| slides | named in a line | The river slides round them. | You cannot carry that. |
| riverbed | named in a line | The rocks sit deep in the riverbed. | You cannot carry the riverbed. It stays where it is. |
| never | named in a line | A thin dry line shows on top, where the water never reaches. | You cannot carry that. |
| fingers | named in a line | It tugs gently at your fingers. | Those are your own fingers. |
| thunders | named in a line | Behind it, the white water thunders past. | You cannot carry that. |
| puddle | named in a line | A little dip on top holds a puddle of spray. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| picture | named in a line | A sandy path runs along the bank, from one side of the picture to the other. | You cannot carry the picture. It stays where it is. |
| meadow | a thing of its own | A wide meadow of soft green grass, very still. | You pick a single long blade of grass. |
| hills | a thing of its own | Soft brown hills, far away at the back. | They are too far away to reach. |
| close | named in a line | Past the edge, the trees crowd close to the river. | You cannot carry that. |
| sand | named in a line | Wet sand is packed round its edge. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bends | named in a line | The path bends behind the trees and out of sight. | You cannot carry the bends. They stay where they are. |
| trees | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| ripples | named in a line | Little ripples in the sand, like the river drew them. | You cannot carry the ripples. They stay where they are. |
| tracks | named in a line | Pale dust, and the tiny tracks of something small. | You cannot carry the tracks. They stay where they are. |
| grass | a thing of its own | A wide meadow of soft green grass, very still. | You pick a single long blade of grass. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Roots twist into the ground like knuckles. | You cannot carry the ground. It stays where it is. |
| trunks | named in a line | Old trees with thick trunks. | You cannot carry the trunks. They stay where they are. |
| leaves | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| roof | named in a line | High up, the branches make a green roof. | You cannot carry the roof. It stays where it is. |
| tree | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| branches | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| cones | named in a line | Its branches are full of little cones. | You cannot carry the cones. They stay where they are. |
| upward | named in a line | A leaf floats upward, slowly, and settles on a branch. | You cannot carry that. |
| string | named in a line | It hangs as if on a string. | You cannot carry the string. It stays where it is. |
| trunk | named in a line | Old trees with thick trunks. | You cannot carry the trunk. It stays where it is. |
| stripe | named in a line | Past the hills is another valley, under its own stripe of sky. | The stripe is too far away to reach. |
| valley | named in a line | Past the hills is another valley, under its own stripe of sky. | The valley is too far away to reach. |
| stripes | a thing of its own | A sky in stripes of pink, purple, blue and pale green. The light has not changed since you landed. | They are too far away to reach. |
| flaps | named in a line | A bird flaps across the sky and is gone. | That is too far away to reach. |
| bird | a thing of its own | A bird flaps across the sky and is gone. | You cannot carry the bird. You leave it be. |
| wings | named in a line | You can hear its wings, though. | Those are the bird's wings. They stay with it. |
| blades | named in a line | The blades are thin and sharp at the edges. | You pick a single long blade of grass. |

## riverwalk: River Walk

| Named | Kind | look | take |
|---|---|---|---|
| walk | named in a line | They are a long walk away. | You cannot carry that. |
| slides | named in a line | The river slides by, slow and wide. | You cannot carry that. |
| water | a thing of its own | The river slides by, slow and wide. It hardly makes a sound. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| brighter | named in a line | Under each light, the water shines a little brighter. | You cannot carry that. |
| reeds | a thing of its own | Tall reeds with brown tops stand in the shallow water. | You pull a loose strip from the end of a reed. |
| sink | named in a line | Their roots sink into soft mud. | You cannot carry that. |
| glints | named in a line | Behind them, the river glints. | You cannot carry that. |
| vanish | named in a line | Their stems vanish into the mud. | You cannot carry that. |
| mud | named in a line | Their roots sink into soft mud. | You pinch up a little earth, and fold it in a scrap of cloth. |
| river | a thing of its own | The river slides by, slow and wide. It hardly makes a sound. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| clump | named in a line | A clump of reeds pokes up from the shallows in front of you. | You cannot carry the clump. It stays where it is. |
| shallows | named in a line | Tall reeds with brown tops stand in the shallow water. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| spreads | named in a line | Behind them, the water spreads out flat. | You cannot carry that. |
| slopes | named in a line | Behind it, the grass slopes up to the trees. | You cannot carry the slopes. They stay where they are. |
| trees | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| path | a thing of its own | A sandy path follows the river, east and west. | You cannot carry that. It stays where it is. |
| bridge | named in a line | The path runs west, toward the old bridge. | You cannot carry the bridge. It stays where it is. |
| heap | named in a line | A small heap of blown leaves sits in a dip. | You cannot carry the heap. It stays where it is. |
| dip | named in a line | A small heap of blown leaves sits in a dip. | You cannot carry the dip. It stays where it is. |
| sand | named in a line | Hard sand and tiny round pebbles. | You pinch up a little sand, and fold it in a scrap of cloth. |
| meadow | a thing of its own | A wide green meadow between the trees. | You pick a single long blade of grass. |
| gentle | named in a line | It disappears over a gentle rise. | You cannot carry that. |
| rock | a thing of its own | A grey rock sits in the shade of the trees. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| shade | named in a line | A grey rock sits in the shade of the trees. | You cannot carry the shade. It stays where it is. |
| crack | named in a line | A crack across the top holds a little dust. | You cannot carry the crack. It stays where it is. |
| dust | named in a line | Pale dust, soft as flour. | You pinch up a little earth, and fold it in a scrap of cloth. |
| grass | a thing of its own | A wide green meadow between the trees. | You pick a single long blade of grass. |
| trunk | named in a line | The trunk of an old tree stands behind it. | You cannot carry the trunk. It stays where it is. |
| tree | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| flower | a thing of its own | Little yellow flowers dot the grass. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| between | named in a line | A wide green meadow between the trees. | You cannot carry that. |
| hills | a thing of its own | Gentle brown hills, far off. | They are too far away to reach. |
| ankles | named in a line | Grass up to your ankles, soft and dry. | You cannot carry the ankles. They stay where they are. |
| bank | named in a line | Old trees lean over the bank. | You cannot carry the bank. It stays where it is. |
| drifts | named in a line | Little lights drift low over the water. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP and settles on a branch. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Twisted roots poke out of the ground. | You cannot carry the ground. It stays where it is. |
| rustle | named in a line | Thin green stems, tight together, rustle when you part them. | You cannot carry that. |
| bed | named in a line | A soft bed of old leaves. | You cannot carry the bed. It stays where it is. |
| leaves | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| space | named in a line | Bushes and more trees fill the space behind. | You cannot carry the space. It stays where it is. |
| peels | named in a line | The bark peels in thin curls. | You cannot carry that. |
| begin | named in a line | Behind it, the trees begin. | You cannot carry that. |
| blossom | named in a line | A round bush covered in pink blossom. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| leaf | a thing of its own | A green leaf rises from the grass and floats up to a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| away | named in a line | It curves away behind the trees on the right. | You cannot carry that. |
| valley | named in a line | Beyond them, the valley ends. | The valley is too far away to reach. |
| stripes | a thing of its own | Stripes of colour fill the sky, one above the other. The afternoon light stays just the same. | They are too far away to reach. |
| stripe | named in a line | Stripes of colour fill the sky, one above the other. | The stripe is too far away to reach. |
| peep | named in a line | The stripes peep out from behind them. | That is too far away to reach. |
| flits | named in a line | A small bird flits across the sky. | That is too far away to reach. |
| chirp | named in a line | You hear a quick chirp as it passes. | That is too far away to reach. |

## tinbank: Tin Box Bank

| Named | Kind | look | take |
|---|---|---|---|
| bank | named in a line | Across the water, the far bank is lined with long grass. | You cannot carry the bank. It stays where it is. |
| river | a thing of its own | The river, slow and smooth as glass here. The trees shine upside down in it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees on the left. A leaf drifts UP from the grass and catches on a twig. | You leave them growing, but you pick up a small fallen twig from under them. |
| water | a thing of its own | The river, slow and smooth as glass here. The trees shine upside down in it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rocks | a thing of its own | Two grey rocks, warm from the still sun. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| earth | named in a line | The earth round them is dry. | You pinch up a little earth, and fold it in a scrap of cloth. |
| trunk | named in a line | A tree trunk stands right behind them. | You cannot carry the trunk. It stays where it is. |
| hollow | named in a line | A little hollow on top holds a few dry leaves. | You cannot carry the hollow. It stays where it is. |
| moss | a thing of its own | Grey rocks under the trees. Moss grows on the shady side. | You pick a small tuft of moss. |
| crack | named in a line | A crack runs down the middle, packed with moss. | You cannot carry the crack. It stays where it is. |
| grass | a thing of its own | A sunny patch of short grass in the middle of the bank. | You pick a single long blade of grass. |
| lock | a thing of its own | A tin box with a number lock. | You cannot carry the lock. It stays where it is. |
| tight | named in a line | A lock on its front holds the lid tight shut. | You cannot carry the tight. It stays where it is. |
| box | a thing of its own | A tin box with a number lock. | You cannot carry the box. It stays where it is. |
| trail | named in a line | A wet trail in the grass leads back to the river. | You cannot carry the trail. It stays where it is. |
| lift | named in a line | The lid will not lift. | You cannot carry that. |
| patch | a thing of its own | A sunny patch of short grass in the middle of the bank. | You cannot carry that. It stays where it is. |
| west | a thing of its own | A path curves away west along the river, under the trees. | You cannot carry that. It stays where it is. |
| hide | named in a line | The trees hide where it goes. | You cannot carry that. |
| scrape | named in a line | Two long scrape marks run along it, side by side. | You cannot carry the scrape. It stays where it is. |
| east | a thing of its own | A path curves away east, past the grey rocks. | You cannot carry that. It stays where it is. |
| north | a thing of its own | A narrow path winds north toward the hills. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Brown hills roll along the back of the valley. | They are too far away to reach. |
| meet | named in a line | Three sandy paths meet on this bank, from the west, the north and the east. | You cannot carry that. |
| path | a thing of its own | Three sandy paths meet on this bank, from the west, the north and the east. | You cannot carry that. It stays where it is. |
| sand | named in a line | Sand and small stones. | You pinch up a little sand, and fold it in a scrap of cloth. |
| footprints | named in a line | Tiny bird footprints dot its edge. | You cannot carry the footprints. They stay where they are. |
| lay | named in a line | A pale mark in the grass where a pebble lay. | You cannot carry that. |
| drifts | named in a line | A leaf drifts UP from the grass and catches on a twig. | You cannot carry that. |
| twig | named in a line | A leaf drifts UP from the grass and catches on a twig. | You pick up a small fallen twig from the grass. |
| carpet | named in a line | Thick roots, and a carpet of old leaves. | You cannot carry the carpet. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. A leaf drifts UP from the grass and catches on a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| whisper | named in a line | The leaves whisper softly. | You cannot carry that. |
| roots | named in a line | Tiny roots hold it together. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| gaps | named in a line | Deep shade fills the gaps behind them. | You cannot carry the gaps. They stay where they are. |
| roof | named in a line | A green roof of leaves, thick and quiet. | You cannot carry the roof. It stays where it is. |
| branches | a thing of its own | A weeping tree, its long branches hanging down like a curtain. | You pick up a small fallen twig from the grass. |
| curtain | named in a line | A weeping tree, its long branches hanging down like a curtain. | You cannot carry the curtain. It stays where it is. |
| clump | named in a line | A clump of tall reeds stands at the river's edge. | You cannot carry the clump. It stays where it is. |
| reeds | a thing of its own | A clump of tall reeds stands at the river's edge. | You pull a loose strip from the end of a reed. |
| stems | named in a line | The stems are packed so tight you can barely part them. | You cannot carry the stems. They stay where they are. |
| valley | named in a line | Brown hills roll along the back of the valley. | The valley is too far away to reach. |
| stripes | a thing of its own | The sky is painted in stripes, pink at the top and green near the hills. The light stays as it was. | They are too far away to reach. |
| swoops | named in a line | A bird swoops over the river and away. | That is too far away to reach. |
| flutter | named in a line | You hear the flutter of its wings. | That is too far away to reach. |
| wings | named in a line | You hear the flutter of its wings. | Those are the bird's wings. They stay with it. |
| lifts | named in a line | The lid will not lift. | You cannot carry that. |
| veins | named in a line | Its veins glow when the light shines through it. | You cannot carry the veins. They stay where they are. |

## portal: The Portal Terrace

| Named | Kind | look | take |
|---|---|---|---|
| terrace | named in a line | The Portal Terrace. | You cannot carry the terrace. It stays where it is. |
| ring | a thing of its own | A tall ring of carved stone. Inside it, the air shimmers and hums. | You cannot carry that. It stays where it is. |
| shimmers | named in a line | Inside it, the air shimmers and hums. | You cannot carry that. |
| base | a thing of its own | Wide stone steps lead up to the portal. | You cannot carry that. It stays where it is. |
| shimmer | a thing of its own | The air inside the ring ripples like water standing up. It makes your skin tingle. | You cannot carry that. It stays where it is. |
| ripples | named in a line | The air inside the ring ripples like water standing up. | You cannot carry the ripples. They stay where they are. |
| tingle | named in a line | It makes your skin tingle. | You cannot carry that. |
| trees | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| portal | a thing of its own | A tall ring of stone. It hums. A log book hangs beside it. | You cannot carry the portal. It stays where it is. |
| grass | named in a line | The bottom step sits flat on the grass. | You pick a single long blade of grass. |
| stone | a thing of its own | A tall stone. Numbers are carved down one side. | You cannot carry the stone. It stays where it is. |
| earth | named in a line | It is sunk deep in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| groove | named in a line | Each number is cut into a little groove you can trace with a finger. | You cannot carry the groove. It stays where it is. |
| finger | named in a line | Your fingers tingle when you reach near it, so you pull them back. | That is your own finger. |
| book | a thing of its own | A big book rests on a wooden stand. It is shut. | You cannot carry the book. It stays where it is. |
| river | a thing of its own | The river, slow and wide. Only the stepping stones cross it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| goes | named in a line | On the far side, a sandy path goes on. | You cannot carry that. |
| them | named in a line | Your fingers tingle when you reach near it, so you pull them back. | You cannot carry that. |
| path | a thing of its own | A sandy path runs west along the bank. | You cannot carry that. It stays where it is. |
| south | named in a line | Past the stepping stones, a sandy path runs on to the south. | You cannot carry the south. It stays where it is. |
| water | a thing of its own | The river, slow and wide. Only the stepping stones cross it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| picture | named in a line | It goes off the bottom of the picture. | You cannot carry the picture. It stays where it is. |
| bank | named in a line | Across the water, the grass of the south bank. | You cannot carry the bank. It stays where it is. |
| sand | named in a line | Hard sand, damp near the water. | You pinch up a little sand, and fold it in a scrap of cloth. |
| north | a thing of its own | A path winds away north across the meadow. | You cannot carry that. It stays where it is. |
| meadow | named in a line | A path winds away north across the meadow. | You pick a single long blade of grass. |
| branches | named in a line | The branches are knotted too tight to push through. | You pick up a small fallen twig from the grass. |
| damp | named in a line | Hard sand, damp near the water. | You cannot carry that. |
| lay | named in a line | A damp, pale patch where a stone lay. | You cannot carry that. |
| beyond | named in a line | Grass, and the river beyond. | You cannot carry that. |
| fleck | named in a line | One has a tiny shiny fleck in it. | You cannot carry the fleck. It stays where it is. |
| floats | named in a line | A leaf floats UP and settles on a branch. | You cannot carry that. |
| branch | named in a line | The branches are knotted too tight to push through. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Gnarled roots grip the ground. | You cannot carry the ground. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| tree | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| dig | named in a line | Its roots dig into the bank. | You cannot carry that. |
| bark | named in a line | A slim birch tree with white bark. | A curl of bark is hanging loose. You peel it off gently. |
| cougar | a thing of its own | The Clockwork Cougar sits by the portal, on guard. Tick. Tock. | You cannot carry the cougar. You leave it be. |
| paws | named in a line | Its brass paws rest firm on the grass. | Those are the cougar's paws. They stay with it. |
| tail | named in a line | Its tail curls round behind it, swinging slowly. | That is the cougar's tail. It stays with it. |
| clock | named in a line | You have not found that place yet. Walk into the mist. | That is part of the cougar. You leave it be. |
| stripes | a thing of its own | Wide stripes of colour cross the sky, soft as a blanket. The light has not shifted all afternoon. | They are too far away to reach. |
| stripe | named in a line | Wide stripes of colour cross the sky, soft as a blanket. | The stripe is too far away to reach. |
| band | named in a line | Behind them, a band of purple. | The band is too far away to reach. |
| darts | named in a line | A bird darts past, high over the portal. | That is too far away to reach. |
| note | named in a line | It calls once, a short sharp note. | The note is too far away to reach. |
| drifts | named in a line | Soft clouds drift above the portal. | You cannot carry that. |
| leaf | a thing of its own | A leaf drifts up from the grass, slow and gentle. | You catch a leaf as it drifts past you. In your hand, it stays still. |

## pool: The Still Pool

| Named | Kind | look | take |
|---|---|---|---|
| river | a thing of its own | The river runs slow and wide here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees on the left bank. A leaf drifts UP and settles on a twig. | You leave them growing, but you pick up a small fallen twig from under them. |
| after | named in a line | It blinks a moment after you do. | You cannot carry that. |
| crosses | named in a line | The old stone bridge crosses the river at the back. | You cannot carry that. |
| arch | named in a line | Under its arch, the slow river slides through. | You cannot carry the arch. It stays where it is. |
| slides | named in a line | Under its arch, the slow river slides through. | You cannot carry that. |
| bank | named in a line | Behind it, the far bank and its trees. | You cannot carry the bank. It stays where it is. |
| grass | named in a line | The far bank's grass is just behind it. | You pick a single long blade of grass. |
| stones | a thing of its own | Small grey rocks sit here and there in the grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| sand | named in a line | Packed sand with flat little stones. | You pinch up a little sand, and fold it in a scrap of cloth. |
| path | a thing of its own | A wide sandy path crosses the front and curls off toward the right. | You cannot carry that. It stays where it is. |
| roar | named in a line | The path runs west, toward a distant roar of water. | You cannot carry the roar. It stays where it is. |
| rock | a thing of its own | A grey rock on the river bank. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| flows | named in a line | The slow water flows behind it. | You cannot carry that. |
| crack | named in a line | A crack in it holds a sliver of moss. | You cannot carry the crack. It stays where it is. |
| sliver | named in a line | A crack in it holds a sliver of moss. | You cannot carry the sliver. It stays where it is. |
| pile | named in a line | A little pile of rough rocks beside the path. | You cannot carry the pile. It stays where it is. |
| them | named in a line | Behind them, the sandy path. | You cannot carry that. |
| petal | named in a line | Each petal is soft as paper. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| drifts | named in a line | A leaf drifts UP and settles on a twig. | You cannot carry that. |
| twig | named in a line | A leaf drifts UP and settles on a twig. | You pick up a small fallen twig from the grass. |
| rustle | named in a line | The leaves rustle, but no wind blows. | You cannot carry that. |
| bed | named in a line | A deep bed of old leaves. | You cannot carry the bed. It stays where it is. |
| leaves | a thing of its own | Old trees on the left bank. A leaf drifts UP and settles on a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| birch | a thing of its own | A tall birch with smooth white bark. | You leave it growing, but you pick up a small fallen twig from under it. |
| water | a thing of its own | A small, still pool. The sky stripes shine in it. | You cannot carry the water. It stays where it is. |
| branches | named in a line | A weeping tree, its branches hanging low. | You pick up a small fallen twig from the grass. |
| land | named in a line | Past them, the land you cannot see. | The land is too far away to reach. |
| changes | named in a line | The afternoon light never changes. | That is too far away to reach. |
| pool | a thing of its own | A small, still pool. The sky stripes shine in it. | You cannot carry the pool. It stays where it is. |
| copy | named in a line | The pool holds a copy of the sky. | The copy is too far away to reach. |
| stripes | a thing of its own | Coloured stripes fill the sky, from pink down to pale green. The afternoon light never changes. | They are too far away to reach. |
| bridge | a thing of its own | The old stone bridge crosses the river at the back. | It is far too big and heavy to lift. |
| glides | named in a line | A bird glides over the river. | That is too far away to reach. |
| leaf | a thing of its own | A leaf rises gently from the grass to a branch above. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| above | named in a line | A leaf rises gently from the grass to a branch above. | You cannot carry that. |
| trunk | named in a line | A trunk behind it, rough and brown. | You cannot carry the trunk. It stays where it is. |

## landing: The Landing Field

| Named | Kind | look | take |
|---|---|---|---|
| grass | a thing of its own | A wide, open field of soft grass. You landed here. | You pick a single long blade of grass. |
| burrow | a thing of its own | A small burrow in the grass. Two eyes blink in the dark. | It stays where it is. |
| mound | a thing of its own | A small burrow in the grass. Two eyes blink in the dark. | It stays where it is. |
| blink | named in a line | Two eyes blink in the dark, then hide. | You cannot carry that. |
| stones | named in a line | Loose, crumbly earth, full of little stones. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| peeks | named in a line | A furry face peeks out of the burrow, blinks at you, then hides. | That is part of the digger. You leave it be. |
| digger | a thing of its own | A small burrow in the grass. Two eyes blink in the dark. | You cannot carry the digger. You leave it be. |
| hole | a thing of its own | A small burrow in a mound of earth. Two eyes blink in the dark, then hide. | You cannot carry that. It stays where it is. |
| twitch | named in a line | Its whiskers twitch, though. | That is part of the digger. You leave it be. |
| paw | named in a line | It waves a paw. | That is the digger's paw. It stays with it. |
| earth | a thing of its own | Loose earth and pebbles, dug out and scattered round the burrow. | You pinch up a little earth, and fold it in a scrap of cloth. |
| rumbles | named in a line | Its tummy rumbles, though. | That is part of the digger. You leave it be. |
| rings | a thing of its own | Old chalk rings on the grass, one inside another. Nobody is playing here today. | You cannot carry the rings. They stay where they are. |
| fingers | named in a line | Chalk dust comes off white on your fingers. | Those are your own fingers. |
| ring | named in a line | Old chalk rings on the grass, one inside another. | You cannot carry the ring. It stays where it is. |
| ghost | named in a line | Grass with a ghost of white on it. | You cannot carry the ghost. It stays where it is. |
| trees | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| path | a thing of its own | A sandy path runs across the front of the field. | You cannot carry that. It stays where it is. |
| field | a thing of its own | A wide, open field of soft grass. You landed here. | You cannot carry that. It stays where it is. |
| pebbles | a thing of its own | Loose earth and pebbles, dug out and scattered round the burrow. | You pick up a small grey pebble, and put it in your Bag. |
| sand | named in a line | Firm sand and little pebbles. | You pinch up a little sand, and fold it in a scrap of cloth. |
| pool | named in a line | The path runs west, toward a quiet pool. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| hills | a thing of its own | Rolling brown hills, far beyond the field. | They are too far away to reach. |
| drifts | named in a line | A leaf drifts UP from the grass and sticks to a branch. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP from the grass and sticks to a branch. | You pick up a small fallen twig from the grass. |
| leaves | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| tree | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| carpet | named in a line | A soft carpet of brown needles. | You cannot carry the carpet. It stays where it is. |
| cones | named in a line | Little cones hang among the needles. | You cannot carry the cones. They stay where they are. |
| needles | named in a line | A soft carpet of brown needles. | You gather a few fallen pine needles from the ground. |
| curtain | named in a line | The older trees, behind the curtain of branches. | You cannot carry the curtain. It stays where it is. |
| clump | named in a line | A little clump of flowers beside the path. | You cannot carry the clump. It stays where it is. |
| dip | named in a line | A small dip on top holds a little dust. | You cannot carry the dip. It stays where it is. |
| dust | named in a line | Chalk dust comes off white on your fingers. | You pinch up a little earth, and fold it in a scrap of cloth. |
| stripes | a thing of its own | The sky is striped like a ribbon, pink, purple, blue and green. The light in it has not changed since you landed. | They are too far away to reach. |
| mystery | named in a line | What lies behind the stripes is a mystery here. | The mystery is too far away to reach. |
| stripe | named in a line | What lies behind the stripes is a mystery here. | The stripe is too far away to reach. |
| flies | named in a line | A bird flies over the field. | That is too far away to reach. |
| trunk | named in a line | A brown trunk is behind it. | You cannot carry the trunk. It stays where it is. |

## cave: The Cave Mouth

| Named | Kind | look | take |
|---|---|---|---|
| mouth | named in a line | The mouth of a cave, low and wide. | You cannot carry the mouth. It stays where it is. |
| cave | a thing of its own | A cave in the rock. Inside, it is black. | You cannot carry the cave. It stays where it is. |
| rock | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| floor | named in a line | The floor of the cave mouth is grey rock, worn smooth. | You cannot carry the floor. It stays where it is. |
| goes | named in a line | Behind it, the cliff goes up and up. | You cannot carry that. |
| hill | named in a line | The cliff goes back into the hill. | You cannot carry the hill. It stays where it is. |
| ground | a thing of its own | Dry, dusty ground with tufts of yellow grass. | You cannot carry that. It stays where it is. |
| stone | named in a line | Warmth comes up through the stone. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| crack | named in a line | Deep cracks run down it. | You cannot carry the crack. It stays where it is. |
| clock | a thing of its own | A cougar made of brass sits on the warm rock, as still as a statue. A small clock is set in its chest. It is not ticking. | You cannot carry the cougar. You leave it be. |
| chest | named in a line | A small clock is set in its chest. | That is part of the cougar. You leave it be. |
| paws | named in a line | Its brass paws rest on the rock. | Those are the cougar's paws. They stay with it. |
| ear | named in a line | Behind its ear is a small keyhole, shaped like a gear. | That is the cougar's ear. It stays with it. |
| keyhole | named in a line | Behind its ear is a small keyhole, shaped like a gear. | That is part of the cougar. You leave it be. |
| cougar | a thing of its own | A cougar made of brass sits on the warm rock, as still as a statue. A small clock is set in its chest. It is not ticking. | You cannot carry the cougar. You leave it be. |
| glass | named in a line | Through the glass in its chest, the clock is silent. | That is part of the cougar. You leave it be. |
| shade | named in a line | They feel warm, even in the shade. | You cannot carry the shade. It stays where it is. |
| flecks | named in a line | Little flecks in the stone sparkle. | You cannot carry the flecks. They stay where they are. |
| sparkle | named in a line | Little flecks in the stone sparkle. | You cannot carry the sparkle. It stays where it is. |
| heap | named in a line | A heap of rounded grey rocks on the dry ground. | You cannot carry the heap. It stays where it is. |
| far | named in a line | Behind them, the path toward the far river. | You cannot carry that. |
| river | a thing of its own | The river, far off. Here it runs slow and wide. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| boulder | a thing of its own | A big grey boulder at the front, half in the dry grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| grass | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You pick a single long blade of grass. |
| dust | a thing of its own | Dry, dusty ground with tufts of yellow grass. | You pinch up a little earth, and fold it in a scrap of cloth. |
| huddle | named in a line | Behind it, two smaller rocks huddle. | You cannot carry that. |
| hollow | named in a line | A smooth hollow on top, warm from the sun. | You cannot carry the hollow. It stays where it is. |
| pile | a thing of its own | A little pile of rough rocks near the front. | You cannot carry that. It stays where it is. |
| slopes | named in a line | The ground slopes up toward the cliff. | You cannot carry the slopes. They stay where they are. |
| cliff | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| away | named in a line | The cliff curves away behind it. | You cannot carry that. |
| trail | named in a line | A trail of small dents where something walked. | You cannot carry the trail. It stays where it is. |
| valley | a thing of its own | Far hills and a long valley, soft and hazy. | It is too far away to reach. |
| haze | named in a line | More hills, fading into the haze. | The haze is too far away to reach. |
| fuzz | named in a line | A green fuzz of trees along their feet. | The fuzz is too far away to reach. |
| tree | a thing of its own | A twisted old tree grows from the rocks. | You leave it growing, but you pick up a small fallen twig from under it. |
| rocks | a thing of its own | A heap of rounded grey rocks on the dry ground. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| wall | named in a line | Behind it, the cliff wall. | You cannot carry the wall. It stays where it is. |
| trunk | named in a line | Its trunk curls round and round. | You cannot carry the trunk. It stays where it is. |
| bush | a thing of its own | A small bush with pink blossom. | You leave it growing, but you pick up a small fallen twig from under it. |
| sweet | named in a line | A sweet, faint smell. | You cannot carry the sweet. It stays where it is. |
| stripes | a thing of its own | Bands of colour fill the sky over the cliff. The light here has not changed. | They are too far away to reach. |
| echoes | named in a line | Its cry echoes off the rock. | That is too far away to reach. |
| clouds | a thing of its own | White clouds float over the cliff. | They are too far away to reach. |

## ring: The Ring of Stones

| Named | Kind | look | take |
|---|---|---|---|
| ring | a thing of its own | A ring of old grey stones around a flat patch of earth. | You cannot carry that. It stays where it is. |
| river | a thing of its own | The river runs slow and deep here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| stones | a thing of its own | Flat stones cross the river at the back, like a shelf. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| water | a thing of its own | The river runs slow and deep here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| goes | named in a line | A path goes on, on the far side. | You cannot carry that. |
| them | named in a line | Water laps quietly in the gaps between them. | You cannot carry that. |
| ford | a thing of its own | Flat stones cross the river at the back, like a shelf. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| path | a thing of its own | Past the ford, a path climbs away north. | You cannot carry that. It stays where it is. |
| meadow | named in a line | It disappears into the meadow. | You pick a single long blade of grass. |
| post | a thing of its own | A short wooden post stands in the water, nearer the far bank. The little boat is tied to it. | It is too far away to reach. |
| bank | named in a line | A short wooden post stands in the water, nearer the far bank. | You cannot carry the bank. It stays where it is. |
| boat | a thing of its own | A little wooden boat, tied to a post in the water. The air round it shimmers, and it does not bob at all. A time spell holds it to its post. Its ropes are tied in knots. | You cannot carry the boat. It stays where it is. |
| road | named in a line | The air round it shimmers, like heat over a road. | The road is too far away to reach. |
| ropes | a thing of its own | A little wooden boat, tied to a post in the water. The air round it shimmers, and it does not bob at all. A time spell holds it to its post. Its ropes are tied in knots. | You cannot carry the ropes. They stay where they are. |
| bob | named in a line | The boat does not bob at all, not even a little. | That is too far away to reach. |
| box | named in a line | From the bank you can see a small tin box in the bottom of the boat. | The box is too far away to reach. |
| wheel | a thing of its own | A small water wheel, turned by the river. In its middle is a round white face with no hands. | You cannot carry that. It stays where it is. |
| churns | named in a line | Under the wheel, the river churns and splashes. | You cannot carry that. |
| trees | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You leave them growing, but you pick up a small fallen twig from under them. |
| paddles | named in a line | The paddles are wet, and green at the edges. | You cannot carry the paddles. They stay where they are. |
| fingers | named in a line | It barely tugs at your fingers. | Those are your own fingers. |
| patch | named in a line | A ring of old grey stones around a flat patch of earth. | You cannot carry the patch. It stays where it is. |
| sat | named in a line | Cool, packed earth, pale where a stone sat. | You cannot carry that. |
| earth | named in a line | A ring of old grey stones around a flat patch of earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| nest | a thing of its own | A big nest on the ground. It is full of pale eggs. | The eggs are safest in their nest. You leave them there. |
| ground | named in a line | A big nest of twigs on the ground. | You cannot carry the ground. It stays where it is. |
| eggs | a thing of its own | A big nest on the ground. It is full of pale eggs. | The eggs are safest in their nest. You leave them there. |
| twigs | a thing of its own | A big nest of twigs on the ground. Pale eggs lie in it, close together. | You pick up a small fallen twig from the grass. |
| shells | named in a line | The shells are thick. | You cannot carry the shells. They stay where they are. |
| tortoise | a thing of its own | A tiny tortoise sits by the nest, tucked in its shell. Rings on its shell look like a tiny clock with no hands. | You cannot carry the little tortoise. You leave it be. |
| shell | a thing of its own | A tiny tortoise sits by the nest, tucked in its shell. Rings on its shell look like a tiny clock with no hands. | You cannot carry the little tortoise. You leave it be. |
| peeks | named in a line | A small nose peeks out, then pulls back. | That is part of the little tortoise. You leave it be. |
| footprints | named in a line | Little footprints, all pointing to the river. | You cannot carry the footprints. They stay where they are. |
| sand | named in a line | Dry sand, far off. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bend | a thing of its own | Bushes and the bend of the river. No path goes on this way. | You cannot carry that. It stays where it is. |
| together | named in a line | Pale eggs lie in it, close together. | You cannot carry that. |
| grass | named in a line | Grass grows right up to the stones. | You pick a single long blade of grass. |
| dent | named in a line | A pale dent where a stone sat. | You cannot carry the dent. It stays where it is. |
| groove | named in a line | One has a smooth groove across it. | You cannot carry the groove. It stays where it is. |
| drifts | named in a line | Now and then a leaf drifts UP from the grass. | You cannot carry that. |
| carpet | named in a line | Thick roots under a carpet of leaves. | You cannot carry the carpet. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| gaps | named in a line | Water laps quietly in the gaps between them. | You cannot carry the gaps. They stay where they are. |
| pine | a thing of its own | A tall dark pine on the left edge. | You leave it growing, but you pick up a small fallen twig from under it. |
| needles | named in a line | Brown needles, soft underfoot. | You gather a few fallen pine needles from the ground. |
| away | named in a line | Past the ford, a path climbs away north. | You cannot carry that. |
| roots | named in a line | Thick roots under a carpet of leaves. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| stripes | a thing of its own | Stripes of soft colour cross the sky, pink, lilac, blue and green. The light has stayed the same all afternoon. | They are too far away to reach. |
| peep | named in a line | The stripes peep out from behind. | That is too far away to reach. |
| skims | named in a line | A bird skims over the river and away. | That is too far away to reach. |
| flutter | named in a line | You hear a quick flutter. | That is too far away to reach. |
| floats | named in a line | A leaf floats up off the grass and settles high in a tree. | You cannot carry that. |
| tree | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You leave it growing, but you pick up a small fallen twig from under it. |
| trunk | named in a line | A dark trunk stands behind it. | You cannot carry the trunk. It stays where it is. |
| gold | named in a line | Thin and green, with a gold tip. | You cannot carry the gold. It stays where it is. |

## rapids: The Rapids

| Named | Kind | look | take |
|---|---|---|---|
| rapids | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| roars | named in a line | The water roars under and round them. | You cannot carry that. |
| foam | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| bank | a thing of its own | The far bank, green and quiet. A path runs along it from the bridge. | It is too far away to reach. |
| rushes | named in a line | The river rushes here, white and loud. | You cannot carry that. |
| thrown | named in a line | A leaf thrown in would be gone in a blink. | You cannot carry that. |
| blink | named in a line | A leaf thrown in would be gone in a blink. | You cannot carry that. |
| riverbed | named in a line | Under the white foam, the riverbed is a blur of rocks. | You cannot carry the riverbed. It stays where it is. |
| blur | named in a line | Under the white foam, the riverbed is a blur of rocks. | You cannot carry the blur. It stays where it is. |
| water | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| current | named in a line | The current is far too strong to reach under them. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rock | a thing of its own | A big grey rock on the near bank, wet with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| spins | named in a line | Behind each rock, the water spins in a little whirl. | You cannot carry that. |
| whirl | named in a line | Behind each rock, the water spins in a little whirl. | You cannot carry that. |
| leaps | named in a line | A silver fish leaps out of the rapids and splashes back. | That is too far away to reach. |
| before | named in a line | It is back under the foam before you can look. | That is too far away to reach. |
| wave | named in a line | It vanishes behind a wave. | The wave is too far away to reach. |
| fish | a thing of its own | A silver fish leaps out of the rapids and splashes back. Sometimes it jumps tail first! | You cannot carry the fish. You leave it be. |
| path | a thing of its own | A sandy path runs along the near bank and stops by the reeds. | You cannot carry that. It stays where it is. |
| bridge | named in a line | A path runs along it from the bridge. | The bridge is too far away to reach. |
| roots | named in a line | Their roots are hidden in the far mud. | They are too far away to reach. |
| mud | named in a line | Their roots are hidden in the far mud. | You pinch up a little earth, and fold it in a scrap of cloth. |
| meadow | named in a line | Meadow, then hills, behind it. | It is too far away to reach. |
| river | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| reeds | a thing of its own | Clumps of reeds stand on the far side, at the water's edge. | You pull a loose strip from the end of a reed. |
| races | named in a line | Behind it, the white water races past. | You cannot carry that. |
| hollow | named in a line | A small hollow on top holds a puddle of spray. | You cannot carry the hollow. It stays where it is. |
| puddle | named in a line | A small hollow on top holds a puddle of spray. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| slopes | named in a line | Behind it, the grass slopes down to the water. | You cannot carry the slopes. They stay where they are. |
| bushes | a thing of its own | Leafy bushes on the far bank. | You leave them growing, but you pick up a small fallen twig from under them. |
| trees | a thing of its own | Old trees on the far side, on the left. A leaf drifts UP from the grass and settles on a branch. | They are too far away to reach. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | That is too far away to reach. |
| grass | named in a line | Long grass and a few grey rocks. | You pick a single long blade of grass. |
| branch | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| leaves | a thing of its own | Old trees on the far side, on the left. A leaf drifts UP from the grass and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| pine | a thing of its own | A tall dark pine on the right edge. | You leave it growing, but you pick up a small fallen twig from under it. |
| trunk | named in a line | Brown needles around its trunk. | You cannot carry the trunk. It stays where it is. |
| branches | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| earth | named in a line | Sunk deep in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| crack | named in a line | A crack across the top, full of dust. | You cannot carry the crack. It stays where it is. |
| pile | named in a line | A small pile of rough rocks near the front. | You cannot carry the pile. It stays where it is. |
| rocks | a thing of its own | Flat stones, half hidden in the foam. They wander across the rushing water. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| away | named in a line | The path runs east, away from the noise, toward still water. | You cannot carry that. |
| roar | named in a line | The water roars under and round them. | You cannot carry the roar. It stays where it is. |
| stripes | a thing of its own | Stripes of colour lie across the sky, calm above the noisy river. The light has not moved since you landed. | They are too far away to reach. |
| neat | named in a line | Pink, lilac, blue and green, each stripe neat and wide. | That is too far away to reach. |
| wings | named in a line | You can barely hear its wings over the water. | Those are the bird's wings. They stay with it. |
| floats | named in a line | Across the water, a leaf floats up from the grass to a branch. | You cannot carry that. |
| trunks | named in a line | Brown needles around its trunk. | You cannot carry the trunks. They stay where they are. |

## rapidsFar: The Rapids, far bank

| Named | Kind | look | take |
|---|---|---|---|
| bank | a thing of its own | A green, quiet bank above the rushing water. Long grass grows to the edge. | You cannot carry that. It stays where it is. |
| rapids | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| below | named in a line | The river rushes below you, white and loud. | You cannot carry that. |
| foam | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| path | a thing of its own | A grassy path runs east along this bank, toward the old bridge. | You cannot carry that. It stays where it is. |
| leaf | named in a line | A leaf dropped in would be gone in a blink. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| blink | named in a line | A leaf dropped in would be gone in a blink. | You cannot carry that. |
| jumps | named in a line | A silver fish jumps out of the foam and back in. | That is too far away to reach. |
| already | named in a line | Gone under the white water already. | That is too far away to reach. |
| wave | named in a line | It slips behind a wave. | The wave is too far away to reach. |
| fish | a thing of its own | A silver fish jumps out of the foam and back in. Once it leaps tail first! | You cannot carry the fish. You leave it be. |
| flash | named in a line | Its scales flash, though. | The flash is too far away to reach. |
| damp | named in a line | Cool earth, a little damp near the edge. | You cannot carry that. |
| meadow | named in a line | Behind you, the meadow rolls up toward the hills. | You pick a single long blade of grass. |
| hills | a thing of its own | Soft hills, far off. | They are too far away to reach. |
| grass | a thing of its own | A green, quiet bank above the rushing water. Long grass grows to the edge. | You pick a single long blade of grass. |
| seeds | named in a line | The grass is long and soft, full of little seeds. | You cannot carry the seeds. They stay where they are. |
| sink | named in a line | Their roots sink into soft mud. | You cannot carry that. |
| bridge | named in a line | A grassy path runs east along this bank, toward the old bridge. | You cannot carry the bridge. It stays where it is. |
| sand | named in a line | Flattened grass and a little sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bushes | a thing of its own | Leafy bushes at the end of the bank. | You leave them growing, but you pick up a small fallen twig from under them. |
| rock | a thing of its own | A big grey rock across the water, dark with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| clump | named in a line | A big grey rock and a clump of reeds. | The clump is too far away to reach. |
| water | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees stand on this bank, on the left. | You leave them growing, but you pick up a small fallen twig from under them. |
| leaves | named in a line | A leaf dropped in would be gone in a blink. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| slips | named in a line | It slips behind a wave. | That is part of the fish. You leave it be. |
| froths | named in a line | Under it, the river froths. | That is too far away to reach. |
| stripes | a thing of its own | The striped sky hangs calm over the noisy water. The light stays just as it was. | They are too far away to reach. |
| swoops | named in a line | A bird swoops down over the foam and up again. | That is too far away to reach. |
| flap | named in a line | A quick flap, and it is gone. | The flap is too far away to reach. |

## darkcave: The Dark Cave

| Named | Kind | look | take |
|---|---|---|---|
| cave | named in a line | Outside, the dry ground of the cave mouth. | You cannot carry the cave. It stays where it is. |
| floor | a thing of its own | A wide, uneven floor of smooth brown rock. | You cannot carry the floor. It stays where it is. |
| ground | a thing of its own | A wide, uneven floor of smooth brown rock. | You cannot carry the ground. It stays where it is. |
| mouth | named in a line | Outside, the dry ground of the cave mouth. | You cannot carry the mouth. It stays where it is. |
| patch | named in a line | A patch of daylight lies on the floor by the way in. | You cannot carry the patch. It stays where it is. |
| begins | named in a line | Behind the light, the dark begins. | You cannot carry that. |
| lantern | a thing of its own | A broken lantern lies in the daylight by the way in. Its glass is smashed. Its stone is cracked and dark. A tag hangs on it, with a maker's mark: a number in a ring. | You pick up the broken lantern. Someone could mend it. Who made it? |
| daylight | a thing of its own | The way out, bright with daylight. You can see grass and sky. | You cannot carry the daylight. It stays where it is. |
| glass | a thing of its own | A broken lantern lies in the daylight by the way in. Its glass is smashed. Its stone is cracked and dark. A tag hangs on it, with a maker's mark: a number in a ring. | You pick up the broken lantern. Someone could mend it. Who made it? |
| tag | a thing of its own | A broken lantern lies in the daylight by the way in. Its glass is smashed. Its stone is cracked and dark. A tag hangs on it, with a maker's mark: a number in a ring. | You pick up the broken lantern. Someone could mend it. Who made it? |
| rock | a thing of its own | Rough brown walls curve up into a low roof. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| ring | named in a line | A maker's mark is stamped on it: a number in a ring. | You cannot carry the ring. It stays where it is. |
| handle | named in a line | It is tied to the lantern's handle. | You cannot carry the handle. It stays where it is. |
| stamp | named in a line | The stamp is pressed deep into the metal. | You cannot carry that. |
| metal | named in a line | The stamp is pressed deep into the metal. | You cannot carry the metal. It stays where it is. |
| wall | a thing of its own | A tall, smooth slab of pale rock stands against the wall, as if waiting for writing. | You cannot carry the wall. It stays where it is. |
| clock | a thing of its own | A little stone water clock. Water pours from the top bowl into the lower one. Drip, drip. | You cannot carry the clock. It stays where it is. |
| bowl | a thing of its own | A little stone water clock. Water pours from the top bowl into the lower one. Drip, drip. | You cannot carry the bowl. It stays where it is. |
| lower | named in a line | Water pours from the top bowl into the lower one. | You cannot carry that. |
| spreads | named in a line | A small wet patch spreads under it on the rock. | You cannot carry that. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| sill | named in a line | Under it, a stone sill, worn by water. | You cannot carry the sill. It stays where it is. |
| gears | a thing of its own | A round door made of big brass gears. It does not move. | You cannot carry the gears. They stay where they are. |
| slopes | named in a line | The floor slopes down to the round door. | You cannot carry the slopes. They stay where they are. |
| puddles | a thing of its own | Shallow puddles lie on the cave floor. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| dips | named in a line | Little puddles sit in the dips. | You cannot carry that. |
| roof | a thing of its own | Long stone points hang from the roof. Water drips from their tips, plink, plink. | You cannot carry the roof. It stays where it is. |
| land | named in a line | Under them, the drops land in small puddles. | You cannot carry the land. It stays where it is. |
| water | a thing of its own | A little stone water clock. Water pours from the top bowl into the lower one. Drip, drip. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| dim | named in a line | Behind them, the dim roof of the cave. | You cannot carry that. |
| jumble | named in a line | The walls meet the floor in a jumble of rocks. | You cannot carry the jumble. It stays where it is. |
| hill | named in a line | The hill is all around you. | You cannot carry the hill. It stays where it is. |
| touch | named in a line | Damp cracks, cold to the touch. | You cannot carry the touch. It stays where it is. |
| walls | a thing of its own | Rough brown walls curve up into a low roof. | You cannot carry the walls. They stay where they are. |
| boots | named in a line | You feel cold wet rock under your boots, and nothing more. | Those are your own boots. |

## shop: The Clockmaker's Workshop

| Named | Kind | look | take |
|---|---|---|---|
| hill | named in a line | The hill is above and behind them. | You cannot carry the hill. It stays where it is. |
| workbench | a thing of its own | A long workbench, deep in dust. On top lies the Clockmaker's last page: "Every trip tears the sky. I asked for a night guard. The Council said no. So I leave my guard for you." | It stays where it is. |
| page | a thing of its own | A long workbench, deep in dust. On top lies the Clockmaker's last page: "Every trip tears the sky. I asked for a night guard. The Council said no. So I leave my guard for you." | It stays where it is. |
| bench | a thing of its own | A long workbench, deep in dust. On top lies the Clockmaker's last page: "Every trip tears the sky. I asked for a night guard. The Council said no. So I leave my guard for you." | It stays where it is. |
| dust | a thing of its own | A floor of big flat stones, dusty all over. Your footprints are the only new ones. | You pinch up a little earth, and fold it in a scrap of cloth. |
| rack | a thing of its own | Little tools hang on a rack: tiny screwdrivers, files and tweezers. | You cannot carry the rack. It stays where it is. |
| tools | a thing of its own | A long workbench, deep in dust. On top lies the Clockmaker's last page: "Every trip tears the sky. I asked for a night guard. The Council said no. So I leave my guard for you." | It stays where it is. |
| ink | named in a line | The ink is brown and faded at the edges. | You cannot carry the ink. It stays where it is. |
| below | named in a line | Their shadows lie on the bench below. | You cannot carry that. |
| wall | a thing of its own | Plans cover the wall: the great clock, the Time Stabilizer, the time portal and the cougar. Beside them, six makers' marks are cut in a row. Five have a tally of years: 41, 38, 52, 35, 39. The sixth has no tally. After it is a space, marked out and never cut. | It stays where it is. |
| handles | named in a line | Their handles are smooth and dark from use. | You cannot carry the handles. They stay where they are. |
| clamp | a thing of its own | A small iron clamp is fixed to the end of the bench. | You cannot carry the clamp. It stays where it is. |
| sticks | named in a line | Its screw sticks down under the bench. | You cannot carry the sticks. They stay where they are. |
| jaws | named in a line | Its jaws are closed on nothing. | You cannot carry the jaws. They stay where they are. |
| chest | a thing of its own | A little chest of wooden drawers stands on the bench. | You cannot carry the chest. It stays where it is. |
| drawer | a thing of its own | A little chest of wooden drawers stands on the bench. | You cannot carry the drawer. It stays where it is. |
| circle | named in a line | A clean circle in the dust under it. | You cannot carry the circle. It stays where it is. |
| drawers | a thing of its own | A little chest of wooden drawers stands on the bench. | You cannot carry the drawers. They stay where they are. |
| chair | a thing of its own | An empty chair. A dusty coat still hangs on it. The Clockmaker never came back for it. | It stays where it is. |
| coat | a thing of its own | An empty chair. A dusty coat still hangs on it. The Clockmaker never came back for it. | It stays where it is. |
| seat | a thing of its own | An empty wooden chair. A dusty coat still hangs on it. | You cannot carry the seat. It stays where it is. |
| ticket | named in a line | One pocket holds an old paper ticket, with printing on it. | You cannot carry the ticket. It stays where it is. |
| corners | named in a line | Some curl at the corners. | You cannot carry the corners. They stay where they are. |
| pins | named in a line | Under them, the stone wall shows between the pins. | You cannot carry the pins. They stay where they are. |
| paper | a thing of its own | A plan of the Clockwork Cougar. Behind its ear is a keyhole, shaped like a gear. Under it is written: "First wind its clock. Then turn my guard key. It will guard the time portal by night." | It stays where it is. |
| papers | a thing of its own | A whole wall of pinned papers: plans, drawings and notes. Some curl at the corners. | You cannot carry the papers. They stay where they are. |
| cat | named in a line | One paper shows a drawing of a big brass cat, with notes in small writing. | You cannot carry the cat. It stays where it is. |
| pin | named in a line | Under them, the stone wall shows between the pins. | You cannot carry the pin. It stays where it is. |
| door | a thing of its own | A small wooden door with iron straps. A bolt holds it shut, on this side. | You cannot carry the door. It stays where it is. |
| bolt | a thing of its own | A small door in the far wall. A bolt holds it shut, on this side. | It stays where it is. |
| crack | named in a line | A thin crack under the door. | You cannot carry the crack. It stays where it is. |
| comes | named in a line | A soft draught comes from there. | You cannot carry that. |
| panel | a thing of its own | A smooth stone panel by the door. A row of small round marks is cut into it. | You cannot carry the panel. It stays where it is. |
| space | named in a line | After the last one is a bare space, marked out and never cut. | You cannot carry the space. It stays where it is. |
| gear | a thing of its own | Gears cover the left wall, big and small. None of them turns. | You cannot carry the gear. It stays where it is. |
| floor | a thing of its own | A floor of big flat stones, dusty all over. Your footprints are the only new ones. | You cannot carry the floor. It stays where it is. |
| gaps | named in a line | The stone wall shows through the gaps. | You cannot carry the gaps. They stay where they are. |
| sunk | named in a line | Below, a big gear half sunk in the floor. | You cannot carry that. |
| wheels | a thing of its own | Gears cover the left wall, big and small. None of them turns. | You cannot carry the wheels. They stay where they are. |
| teeth | named in a line | Teeth fit into teeth, all frozen in place. | You cannot carry the teeth. They stay where they are. |
| roof | a thing of its own | Wooden beams cross the curved stone roof. | It is too far away to reach. |
| them | named in a line | Plans cover the wall: the great clock, the Time Stabilizer, the time portal and the cougar. Beside them, six makers' marks are cut in a row. Five have a tally of years: 41, 38, 52, 35, 39. The sixth has no tally. After it is a space, marked out and never cut. | You cannot carry that. |
| curve | named in a line | Its curve is worn shiny. | You cannot carry the curve. It stays where it is. |
| tube | a thing of its own | A short brass tube is fixed to the left wall, among the gears. | You cannot carry the tube. It stays where it is. |
| gears | a thing of its own | Gears cover the left wall, big and small. None of them turns. | You cannot carry the gears. They stay where they are. |
| cap | named in a line | Its end is shut with a brass cap. | You cannot carry the cap. It stays where it is. |
| base | named in a line | A heavy gear on an iron base sits on the floor. | You cannot carry the base. It stays where it is. |
| beam | named in a line | A long beam of light falls from it to the floor. | The beam is too far away to reach. |
| hillside | named in a line | Outside, the hillside and the sky. | The hillside is too far away to reach. |
| bars | a thing of its own | A small barred window high up. Dust floats in the light. | They are too far away to reach. |
| slice | named in a line | Through the bars, a slice of striped sky. | The slice is too far away to reach. |
| sliver | named in a line | Each shows a sliver of coloured sky. | The sliver is too far away to reach. |
| wood | named in a line | Old wood, cracked and dark. | The wood is too far away to reach. |
| footprints | named in a line | Your footprints are the only new ones. | You cannot carry the footprints. They stay where they are. |
| stones | named in a line | Behind the rack, the stone wall. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| cave | named in a line | Behind you, the way back up to the dark cave. | You cannot carry the cave. It stays where it is. |

## quakehill (evening): Quake Hill

| Named | Kind | look | take |
|---|---|---|---|
| station | a thing of its own | The Quake Station: a round stone hut with a pointed roof of brown tiles. Two little lamps hang by its tall door. | You cannot carry that. It stays where it is. |
| lamps | a thing of its own | Two little lamps on the wall, one on each side of the door. They are not lit. | You cannot carry that. It stays where it is. |
| door | a thing of its own | A tall wooden door with black iron hinges. It has a keyhole, but it is not locked. | You cannot carry the door. It stays where it is. |
| stones | named in a line | The Quake Station: a round stone hut with a pointed roof of brown tiles. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| hill | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| gaps | named in a line | Under the edge, little gaps run in a neat row. | You cannot carry the gaps. They stay where they are. |
| sticks | named in a line | The aerial sticks up from its far side. | You cannot carry the sticks. They stay where they are. |
| overlap | named in a line | The tiles overlap like the scales of a fish. | You cannot carry that. |
| fish | named in a line | The tiles overlap like the scales of a fish. | You cannot carry the fish. It stays where it is. |
| keyhole | named in a line | It has a keyhole, but it is not locked. | You cannot carry the keyhole. It stays where it is. |
| dim | named in a line | Through the keyhole: a dim round room, and a glint of brass. | You cannot carry that. |
| glint | named in a line | Through the keyhole: a dim round room, and a glint of brass. | You cannot carry the glint. It stays where it is. |
| stone | a thing of its own | A big grey boulder with green moss on top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| earth | named in a line | It is set firmly in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| dip | named in a line | A shallow dip is worn in the middle, from many feet. | You cannot carry the dip. It stays where it is. |
| wall | named in a line | Two little lamps on the wall, one on each side of the door. | You cannot carry the wall. It stays where it is. |
| glass | named in a line | Their glass is clean, and they are cold. | You cannot carry the glass. It stays where it is. |
| shade | named in a line | Under them, the shade is cool and damp. | You cannot carry the shade. It stays where it is. |
| aerial | a thing of its own | A thin aerial on the roof. It trembles a little, though there is no wind. | You cannot carry that. It stays where it is. |
| roof | a thing of its own | A pointed roof of brown tiles, like a wizard's hat. | You cannot carry that. It stays where it is. |
| tiles | a thing of its own | A pointed roof of brown tiles, like a wizard's hat. | You cannot carry that. It stays where it is. |
| sundial | a thing of its own | An old stone sundial on a short pillar. Its shadow moves again, slowly round the dial. | You cannot carry the sundial. It stays where it is. |
| pillar | a thing of its own | An old stone sundial on a short pillar. Its shadow moves again, slowly round the dial. | You cannot carry the pillar. It stays where it is. |
| again | named in a line | Its shadow moves again, slowly round the dial. | You cannot carry that. |
| dial | a thing of its own | An old stone sundial on a short pillar. Its shadow moves again, slowly round the dial. | You cannot carry the dial. It stays where it is. |
| base | named in a line | Its pillar stands on a square stone base, sunk in the grass. | You cannot carry the base. It stays where it is. |
| grass | a thing of its own | Short green grass covers the hilltop. | You pick a single long blade of grass. |
| sail | named in a line | A stone fin sticks up from the sundial, like a little sail. | You cannot carry the sail. It stays where it is. |
| creeps | named in a line | Its shadow creeps slowly round. | You cannot carry that. |
| stump | a thing of its own | An old tree stump. It has many rings. | You cannot carry the stump. It stays where it is. |
| ground | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| trees | a thing of its own | Old trees with leafy round tops, standing close together. | You leave them growing, but you pick up a small fallen twig from under them. |
| ring | named in a line | Rings and rings and rings. | You cannot carry the ring. It stays where it is. |
| oldest | named in a line | That wood is the oldest of all. | You cannot carry that. |
| boulder | a thing of its own | A big grey boulder with green moss on top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| chip | named in a line | A small chip of rock leans against its back. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| moss | named in a line | A big grey boulder with green moss on top. | You pick a small tuft of moss. |
| drifts | named in a line | A leaf drifts up from the grass under them. | You cannot carry that. |
| slopes | named in a line | Past them, the hilltop slopes down out of sight. | You cannot carry the slopes. They stay where they are. |
| tree | named in a line | Behind it, the hill runs down to far trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| leaf | a thing of its own | A leaf rises from the grass, floats up and up, and sticks back on its branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| branch | named in a line | Leaves and branches, thick and still. | You pick up a small fallen twig from the grass. |
| path | a thing of its own | A wide dirt path crosses the hill from side to side. | You cannot carry that. It stays where it is. |
| mountain | named in a line | The path runs off west, toward the mountain. | You cannot carry the mountain. It stays where it is. |
| dust | named in a line | A few small pebbles lie in the dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| east | a thing of its own | The path goes east, toward a wood of tall trees. | You cannot carry that. It stays where it is. |
| wood | named in a line | That wood is the oldest of all. | You cannot carry the wood. It stays where it is. |
| birch | a thing of its own | A slim birch tree with white bark and pale green leaves. | You leave it growing, but you pick up a small fallen twig from under it. |
| pebbles | named in a line | A few small pebbles lie in the dust. | You pick up a small grey pebble, and put it in your Bag. |
| crosses | named in a line | A wide dirt path crosses the hill from side to side. | You cannot carry that. |
| hilltop | a thing of its own | Short green grass covers the hilltop. | You cannot carry that. It stays where it is. |
| shake | named in a line | Was that a tiny shake? | You cannot carry that. |
| walls | named in a line | Two little lamps on the wall, one on each side of the door. | You cannot carry the walls. They stay where they are. |
| specks | named in a line | Little white specks of clover hide in it. | You cannot carry the specks. They stay where they are. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| swoops | named in a line | A bird swoops over the station's roof, then is gone. | That is too far away to reach. |

## arch (evening): White Arch

| Named | Kind | look | take |
|---|---|---|---|
| arch | a thing of its own | A broken arch of white stone. A few big blocks lie in the grass. | You cannot carry the arch. It stays where it is. |
| grass | a thing of its own | A wide field of soft green grass. | You pick a single long blade of grass. |
| pillars | a thing of its own | A broken arch of white stone. Two pillars still stand, but the curve between them has fallen. | You pick up a little chip of white stone from the grass. |
| them | named in a line | Two pillars still stand, but the curve between them has fallen. | You cannot carry that. |
| gap | named in a line | Through the gap, you see far hills and a small green tree. | You cannot carry the gap. It stays where it is. |
| tree | a thing of its own | A small tree hung with round golden-orange fruit. It smells sweet, like honey and rain. | You leave it growing, but you pick up a small fallen twig from under it. |
| stone | named in a line | A broken arch of white stone. | You pick up a little chip of white stone from the grass. |
| chalky | named in a line | The stone is smooth and cool, a little chalky. | You cannot carry the chalky. It stays where it is. |
| pillar | named in a line | Two pillars still stand, but the curve between them has fallen. | You pick up a little chip of white stone from the grass. |
| curve | named in a line | Two pillars still stand, but the curve between them has fallen. | You cannot carry the curve. It stays where it is. |
| block | named in a line | A small white block leans against its foot. | You pick up a little chip of white stone from the grass. |
| field | a thing of its own | A wide field of soft green grass. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Low hills lie far away, past the arch. | They are too far away to reach. |
| base | named in a line | Its pillars sit on wide flat bases in the grass. | You cannot carry the base. It stays where it is. |
| hill | a thing of its own | A grey hill at the back of the field. A small door is set into its side. | It is too far away to reach. |
| crack | named in a line | A crack runs down from the broken top. | You cannot carry the crack. It stays where it is. |
| clock | named in a line | You have not found that place yet. Walk into the mist. | You cannot carry the clock. It stays where it is. |
| notch | named in a line | Rows of tiny notches are cut into its side. | You cannot carry the notch. It stays where it is. |
| fingertip | named in a line | Your fingertip just fits in one. | That is your own fingertip. |
| builders | named in a line | The Council's builders piled up the rest. | You cannot carry the builders. They stay where they are. |
| piles | a thing of its own | Big white blocks lie tumbled in the grass. They fell from the arch this afternoon. The Council's builders piled up the rest. The two piles are out of sight. | You cannot carry that. It stays where it is. |
| chips | a thing of its own | Little chips of white stone lie in the grass round the blocks. | You pick up a little chip of white stone from the grass. |
| blocks | a thing of its own | A broken arch of white stone. A few big blocks lie in the grass. | You pick up a little chip of white stone from the grass. |
| chip | named in a line | Small chips of white stone are scattered behind them. | You pick up a little chip of white stone from the grass. |
| door | a thing of its own | A stone door in the hillside. It has no handle. | You cannot carry the door. It stays where it is. |
| set | named in a line | A small door is set into its side. | You cannot carry that. |
| hung | named in a line | A small tree hung with round golden-orange fruit. | You cannot carry that. |
| branches | named in a line | Behind it, a big twisted tree spreads its branches. | You pick up a small fallen twig from the grass. |
| leaves | named in a line | Deep in the leaves, more fruit hides, small and still green. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| leaf | a thing of its own | A leaf lifts off the grass and drifts up, as if someone dropped it backward. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| fruit | a thing of its own | Round, golden-orange fruit, each with a tiny leaf on top. | You cannot carry that. It stays where it is. |
| stalk | named in a line | Under each fruit, a short green stalk. | You cannot carry the stalk. It stays where it is. |
| skin | named in a line | Its skin is too smooth to see through. | You cannot carry the skin. It stays where it is. |
| trunk | named in a line | A big old tree with a twisty trunk, like a rope wrung out. | You cannot carry the trunk. It stays where it is. |
| roots | named in a line | Its roots curl over the ground. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| ground | a thing of its own | A wide field of soft green grass. | You cannot carry that. It stays where it is. |
| trees | a thing of its own | Old trees, very still in the afternoon sun. | You leave them growing, but you pick up a small fallen twig from under them. |
| bark | named in a line | Its bark is twisted into deep grooves. | A curl of bark is hanging loose. You peel it off gently. |
| goes | named in a line | Behind it, the grass goes back to a grey hill. | You cannot carry that. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | Behind it, a big twisted tree spreads its branches. | You pick up a small fallen twig from the grass. |
| lifts | named in a line | It is far too heavy to lift. | You cannot carry that. |
| pile | a thing of its own | Big white blocks lie tumbled in the grass. They fell from the arch this afternoon. The Council's builders piled up the rest. The two piles are out of sight. | You cannot carry that. It stays where it is. |
| rock | named in a line | You have not found that place yet. Walk into the mist. | You pick up a little chip of white stone from the grass. |
| earth | named in a line | The bottom rock is wedged into the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| path | a thing of its own | A wide dirt path crosses the field. | You cannot carry that. It stays where it is. |
| crosses | named in a line | A wide dirt path crosses the field. | You cannot carry that. |
| dust | named in a line | A white chip of stone lies in the dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| east | a thing of its own | The path heads east, past the fruit tree. The wind feels cooler that way. | You cannot carry that. It stays where it is. |
| banks | named in a line | A path runs south, between two grassy banks. | You cannot carry the banks. They stay where they are. |
| tufts | named in a line | Little tufts and tiny clover leaves. | You pick a single long blade of grass. |
| melt | named in a line | The colours melt softly into each other. | That is too far away to reach. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| glides | named in a line | A bird glides past the arch and out of sight. | That is too far away to reach. |
| speck | named in a line | A quick dark speck, gone in a moment. | The speck is too far away to reach. |

## lookout (evening): The Lookout

| Named | Kind | look | take |
|---|---|---|---|
| lookout | named in a line | The Lookout. | You cannot carry the lookout. It stays where it is. |
| gap | a thing of its own | A gap in the fence, right at the cliff edge. The ground just ends. | You cannot carry that. It stays where it is. |
| fence | a thing of its own | A low wooden fence along the cliff edge. It creaks when you lean on it. | You cannot carry that. It stays where it is. |
| ground | a thing of its own | Rough grass covers the clifftop, bent by the wind. | You cannot carry that. It stays where it is. |
| floor | named in a line | Under the edge, the cliff drops straight down to the valley floor. | You cannot carry the floor. It stays where it is. |
| cliff | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| lamps | named in a line | Far away, the little valley lights its lamps, one by one. | The lamps are too far away to reach. |
| valley | a thing of its own | Far away, the little valley lights its lamps, one by one. | It is too far away to reach. |
| fields | a thing of its own | Little square fields in green and brown, like a patchwork blanket. | They are too far away to reach. |
| soil | named in a line | Far too far away to see the soil. | You pinch up a little earth, and fold it in a scrap of cloth. |
| rail | a thing of its own | A low wooden fence along the cliff edge. It creaks when you lean on it. | You cannot carry that. It stays where it is. |
| stops | named in a line | Under the bottom rail, the grass stops at the edge. | You cannot carry that. |
| cliffs | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| posts | named in a line | Its posts are grey and cracked. | You cannot carry the posts. They stay where they are. |
| splinter | named in a line | One has a splinter. | You cannot carry the splinter. It stays where it is. |
| tree | a thing of its own | One windswept tree, leaning out over the edge. Long strands of moss hang from it. | You leave it growing, but you pick up a small fallen twig from under it. |
| rock | a thing of its own | Tall cliffs of yellow rock. The valley floor is a long way down. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| rocks | a thing of its own | Grey rocks lie here and there in the grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| knot | named in a line | A knot in the trunk looks like a closed eye. | You cannot carry the knot. It stays where it is. |
| trunk | a thing of its own | One windswept tree, leaning out over the edge. Long strands of moss hang from it. | You cannot carry the trunk. It stays where it is. |
| branches | named in a line | Long green strands of moss hang down from the branches, swaying. | You pick up a small fallen twig from the grass. |
| grass | a thing of its own | Rough grass covers the clifftop, bent by the wind. | You pick a single long blade of grass. |
| biggest | named in a line | Under the biggest one, the earth is dark and damp. | You cannot carry that. |
| earth | named in a line | Under the biggest one, the earth is dark and damp. | You pinch up a little earth, and fold it in a scrap of cloth. |
| roots | named in a line | Its roots grip the rocks like a hand. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| stem | named in a line | Its stem is thin as a thread. | You cannot carry the stem. It stays where it is. |
| goes | named in a line | The path goes down a little, then stops at a steep drop. | You cannot carry that. |
| drop | a thing of its own | A gap in the fence, right at the cliff edge. The ground just ends. | You cannot carry that. It stays where it is. |
| dirt | named in a line | Under it, rock pokes through the dirt. | You pinch up a little earth, and fold it in a scrap of cloth. |
| west | a thing of its own | The path curves away west, back toward the white arch. | You cannot carry that. It stays where it is. |
| arch | named in a line | The path curves away west, back toward the white arch. | You cannot carry the arch. It stays where it is. |
| pebble | named in a line | A few loose pebbles, ready to roll. | You pick up a small grey pebble, and put it in your Bag. |
| clifftop | named in a line | Rough grass covers the clifftop, bent by the wind. | You cannot carry the clifftop. It stays where it is. |
| hiss | named in a line | The blades hiss softly in the wind. | You cannot carry that. |
| stripe | named in a line | Far away, one more valley lies under its own stripe of sky. | The stripe is too far away to reach. |
| stripes | a thing of its own | A sky of coloured stripes. The sun has not moved since you landed. | They are too far away to reach. |
| swirl | named in a line | One has a swirl like a snail shell. | The swirl is too far away to reach. |
| flies | named in a line | A bird flies over the valley, tail first. | That is too far away to reach. |

## quake (evening): The Quake Station

| Named | Kind | look | take |
|---|---|---|---|
| station | named in a line | The Quake Station. | You cannot carry the station. It stays where it is. |
| scratches | named in a line | A needle scratches softly on paper. | You cannot carry the scratches. They stay where they are. |
| watcher | a thing of its own | The Quake Watcher. Small and quick, but very tired: drooping eyes with dark rings under them. A thick log book is tucked under one arm. | You cannot carry the Watcher! They are someone, not a thing. |
| book | a thing of its own | A thick log book. It lists six quakes, with the time each began and ended. Nothing more. | It stays where it is. |
| tail | named in a line | Small bare feet, and a short tail that droops low. | That is the Watcher's tail. It stays with them. |
| person | a thing of its own | The Quake Watcher. Small and quick, but very tired: drooping eyes with dark rings under them. A thick log book is tucked under one arm. | You cannot carry the Watcher! They are someone, not a thing. |
| pencil | a thing of its own | A yellow pencil, tucked into the Watcher's red scarf. Its tip is worn short. | That is the Watcher's pencil. They are still holding it. |
| scarf | named in a line | A pencil is tucked into the scarf. | That is the Watcher's scarf. They are still wearing it. |
| knot | named in a line | Under it, the scarf's knot. | You cannot carry the knot. It stays where it is. |
| desk | a thing of its own | A thick log book. It lists six quakes, with the time each began and ended. Nothing more. | It stays where it is. |
| drawers | a thing of its own | Two small drawers, each with a round wooden knob. | You cannot carry the drawers. They stay where they are. |
| floor | a thing of its own | A floor of big flat flagstones, worn smooth. | You cannot carry the floor. It stays where it is. |
| window | a thing of its own | A round-topped window. Bright light pours in, warm on your face. | You cannot carry the window. It stays where it is. |
| legs | named in a line | Under them, the desk's legs. | You cannot carry the legs. They stay where they are. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| wood | named in a line | Just wood and a grey point, chewed a little at the end. | You cannot carry the wood. It stays where it is. |
| quakes | named in a line | The Quake Watcher. | That is part of the Watcher. You leave them be. |
| pages | named in a line | Its pages list the quakes in neat handwriting. | You cannot carry the pages. They stay where they are. |
| machine | a thing of its own | The Time Stabilizer. It ticks quietly, its work done. | It stays where it is. |
| drum | a thing of its own | A small machine with a drum of paper and a thin arm on top. Brass gears sit beside it. | You cannot carry the drum. It stays where it is. |
| table | a thing of its own | A wooden desk with two small drawers. | You cannot carry the table. It stays where it is. |
| wall | a thing of its own | Round walls of pale stone blocks, curving all the way round. | You cannot carry the wall. It stays where it is. |
| gears | a thing of its own | A small machine with a drum of paper and a thin arm on top. Brass gears sit beside it. | You cannot carry the gears. They stay where they are. |
| paper | a thing of its own | A needle on a roll of paper. It draws a flat line now. | It stays where it is. |
| needle | a thing of its own | A needle on a roll of paper. It draws a flat line now. | It stays where it is. |
| gear | named in a line | Brass gears sit beside it. | You cannot carry the gear. It stays where it is. |
| calm | named in a line | Six wild lines, then calm. | You cannot carry that. |
| ink | named in a line | It smells of ink. | You cannot carry the ink. It stays where it is. |
| steady | named in a line | A small wooden table holds the machine steady. | You cannot carry that. |
| stabilizer | a thing of its own | The Time Stabilizer. It ticks quietly, its work done. | It stays where it is. |
| done | named in a line | It ticks quietly, its work done. | You cannot carry that. |
| crack | named in a line | Through a crack, you see tiny wheels. | You cannot carry the crack. It stays where it is. |
| crank | a thing of its own | A brass crank on the Stabilizer's side. The Watcher keeps one hand near it. | The crank stays still. The Watcher is asleep, one hand still near it. |
| coils | a thing of its own | The Time Stabilizer. It ticks quietly, its work done. | It stays where it is. |
| handle | a thing of its own | One big switch on the side of the machine, with a black handle. | You cannot carry the handle. It stays where it is. |
| box | named in a line | Under them, the Stabilizer's box. | You cannot carry the box. It stays where it is. |
| them | named in a line | The Time Stabilizer. It ticks quietly, its work done. | That is part of the Watcher. You leave them be. |
| dials | a thing of its own | Two round dials on the front: ON and OFF. Each has a face behind glass. | You cannot carry the dials. They stay where they are. |
| glass | named in a line | Each has a face behind glass. | You cannot carry the glass. It stays where it is. |
| plate | named in a line | Under it, a brass plate with bolts. | You cannot carry the plate. It stays where it is. |
| shiny | named in a line | Under them, the stone floor is a little shiny. | You cannot carry that. |
| hilltop | named in a line | Outside, the grassy hilltop. | You cannot carry the hilltop. It stays where it is. |
| hill | named in a line | Behind them, the hill. | You cannot carry the hill. It stays where it is. |
| stones | a thing of its own | Round walls of pale stone blocks, curving all the way round. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| door | a thing of its own | Behind you is the tall wooden door, open to the hilltop. | You cannot carry the door. It stays where it is. |
| sundial | named in a line | Past it, the sundial and the grass. | You cannot carry the sundial. It stays where it is. |
| grass | named in a line | Past it, the sundial and the grass. | You pick a single long blade of grass. |

## grove (evening): Tortoise Grove

| Named | Kind | look | take |
|---|---|---|---|
| glade | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You cannot carry the glade. It stays where it is. |
| trees | a thing of its own | Trees all round, close together. The glade is hidden from the path. | You leave them growing, but you pick up a small fallen twig from under them. |
| leaf | a thing of its own | A leaf hangs in the air above the pond, falling so slowly it looks stuck. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| bank | a thing of its own | Mossy grey rocks sit round the edge of the pond. | You cannot carry the bank. It stays where it is. |
| water | a thing of its own | A pond from the slow river. A leaf has been falling into it since you arrived. It has not landed yet. Far down, something glints. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| pond | a thing of its own | A pond from the slow river. A leaf has been falling into it since you arrived. It has not landed yet. Far down, something glints. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| ferns | a thing of its own | Big curly ferns by the water. | You pick one small fern frond. |
| flash | named in a line | A tiny flash of light, deep down in the slow water. | You cannot carry the flash. It stays where it is. |
| tortoise | a thing of its own | A Temporal Tortoise. Its shell has rings, like a clock with no hands. It walks backward. | You cannot carry the tortoise. You leave it be. |
| shell | a thing of its own | Its shell is green and gold, with rings like a clock face. There are no hands. | That is the tortoise's shell. You leave it be. |
| peeks | named in a line | Only its wise old head peeks out. | That is part of the tortoise. You leave it be. |
| grass | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You pick a single long blade of grass. |
| tree | a thing of its own | A very old tree. Or a very young one. On Chronosia it is hard to tell. | You leave it growing, but you pick up a small fallen twig from under it. |
| goes | named in a line | Behind it, the wood goes on. | You cannot carry that. |
| hole | a thing of its own | A dark hole in the old tree's trunk. | You cannot carry the hole. It stays where it is. |
| trunk | a thing of its own | A very old tree. Or a very young one. On Chronosia it is hard to tell. | It stays where it is. |
| bark | named in a line | Under it, moss grows on the bark. | A curl of bark is hanging loose. You peel it off gently. |
| wood | named in a line | Behind it, the wood goes on. | You cannot carry the wood. It stays where it is. |
| ground | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You cannot carry the ground. It stays where it is. |
| tunnels | named in a line | Under them, little dark tunnels in the earth. | You cannot carry the tunnels. They stay where they are. |
| earth | named in a line | Under them, little dark tunnels in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| close | named in a line | Its scaly feet are tucked in close, as if it is cold. | That is part of the tortoise. You leave it be. |
| leaves | named in a line | A leaf has been falling into it since you arrived. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| laps | named in a line | Under them, the water laps very, very slowly. | You cannot carry that. |
| poke | named in a line | Two brown cattails poke up at the edge of the pond. | You cannot carry that. |
| stems | named in a line | Their stems stand in the slow water. | You cannot carry the stems. They stay where they are. |
| path | a thing of its own | A worn dirt path leads out of the glade, between the roots and the grass. | You cannot carry the path. It stays where it is. |
| patch | named in a line | A patch of striped sky peeks through the treetops. | The patch is too far away to reach. |
| treetops | named in a line | A patch of striped sky peeks through the treetops. | The treetops are too far away to reach. |
| roots | a thing of its own | Big twisty roots curl over the ground at the tree's foot. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| clover | a thing of its own | Soft grass fills the glade. A clover or two hides in it. | You pick one small clover leaf. It has three round parts. |
| hides | named in a line | Trees hide the rest of the sky. | You cannot carry that. |

## hollow (evening): Hollow Tree

| Named | Kind | look | take |
|---|---|---|---|
| tree | a thing of its own | The huge old tree, dark against the evening sky. The ticking inside sounds louder now. | You leave it growing, but you pick up a small fallen twig from under it. |
| ground | named in a line | Under the tree, great roots grip the ground like brown fingers. | You cannot carry the ground. It stays where it is. |
| trunk | a thing of its own | The huge old tree, dark against the evening sky. The ticking inside sounds louder now. | You cannot carry the trunk. It stays where it is. |
| grass | named in a line | Behind the trunk, more trees stand in the grass. | You pick a single long blade of grass. |
| hole | a thing of its own | A tall hole in the trunk, dark inside. You hear soft ticking, many ticks at once. | You cannot carry that. It stays where it is. |
| ticks | named in a line | Somewhere inside it, something ticks. | You cannot carry that. |
| hollow | a thing of its own | An old tree with a hole in it. Something ticks inside. | You cannot carry the hollow. It stays where it is. |
| bark | a thing of its own | The huge old tree, dark against the evening sky. The ticking inside sounds louder now. | A curl of bark is hanging loose. You peel it off gently. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| clocks | a thing of its own | Little round clocks on thin strings, each ticking at its own speed. Each one has a name on it. You see only a few: most hang higher up the trunk, out of sight. | You cannot carry that. It stays where it is. |
| floor | named in a line | Under the clocks, the floor of the hollow is soft with old leaves. | You cannot carry the floor. It stays where it is. |
| leaves | a thing of its own | Long branches reach out wide, heavy with green leaves. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| wood | named in a line | Behind the hanging clocks, the inside of the trunk is dark and smells of damp wood. | You cannot carry the wood. It stays where it is. |
| clock | a thing of its own | Little round clocks on thin strings, each ticking at its own speed. Each one has a name on it. You see only a few: most hang higher up the trunk, out of sight. | You cannot carry that. It stays where it is. |
| tick | named in a line | Somewhere inside it, something ticks. | You cannot carry that. |
| string | a thing of its own | Thin strings tied high inside the hollow. Each holds one little clock. | You cannot carry that. It stays where it is. |
| strings | a thing of its own | Thin strings tied high inside the hollow. Each holds one little clock. | You cannot carry that. It stays where it is. |
| roots | a thing of its own | Thick roots spread out over the ground and dig back into it. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| gap | a thing of its own | A tall hole in the trunk, dark inside. You hear soft ticking, many ticks at once. | You cannot carry that. It stays where it is. |
| moss | a thing of its own | Soft green moss grows in patches up the trunk. It feels like a cool carpet. | You pick a small tuft of moss. |
| branches | a thing of its own | Long branches reach out wide, heavy with green leaves. | They are too far away to reach. |
| trees | a thing of its own | Old trees at the edge of the grass, their trunks crooked and brown. | You leave them growing, but you pick up a small fallen twig from under them. |
| trunks | named in a line | Behind the trunk, more trees stand in the grass. | You cannot carry the trunks. They stay where they are. |
| hills | a thing of its own | Soft hills, far away across the grass. | They are too far away to reach. |
| nest | named in a line | A bird could nest up there, but none does. | You cannot carry the nest. It stays where it is. |
| bush | a thing of its own | A round bush with pink flowers. It smells sweet. | You leave it growing, but you pick up a small fallen twig from under it. |
| twigs | named in a line | Inside the bush, the twigs are thin and tangled. | You pick up a small fallen twig from the grass. |
| clump | named in a line | A little clump of wild flowers by the path. | You cannot carry the clump. It stays where it is. |
| path | named in a line | A little clump of wild flowers by the path. | You cannot carry the path. It stays where it is. |
| petals | named in a line | Under the petals, green stems and damp soil. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| flowers | a thing of its own | A round bush with pink flowers. It smells sweet. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| flower | a thing of its own | A little clump of wild flowers by the path. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| land | named in a line | The hills sit low on the edge of the land. | The land is too far away to reach. |
| stripes | a thing of its own | The stripes have turned deep blue and purple. The sun is going down at last. | They are too far away to reach. |
| valley | a thing of its own | Soft hills, far away across the grass. | It is too far away to reach. |
| clouds | a thing of its own | The stripes have turned deep blue and purple. The sun is going down at last. | They are too far away to reach. |
| floats | named in a line | A white cloud floats in it. | That is too far away to reach. |
| sand | named in a line | Small stones are pressed into the sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| pebbles | a thing of its own | Two flat grey pebbles on the path. | You pick up a small grey pebble, and put it in your Bag. |
| away | named in a line | Soft hills, far away across the grass. | You cannot carry that. |
| earth | named in a line | Under the roots, dry earth and a few curled leaves. | You pinch up a little earth, and fold it in a scrap of cloth. |
| patches | named in a line | Soft green moss grows in patches up the trunk. | You cannot carry the patches. They stay where they are. |
| bends | named in a line | Behind you, the path bends out of sight. | You cannot carry the bends. They stay where they are. |
| tails | named in a line | Two tails rest on it, one long and one short. | Those are the family's tails. They stay with them. |
| coat | named in a line | The tall parent's coat has deep pockets. | That is the family's coat. They are still wearing it. |
| baby | a thing of its own | The baby's eyes are open, looking at the colours in the sky. | You cannot carry the baby! They are someone, not a thing. |
| wrap | named in a line | A tiny baby, fast asleep in a cream wrap. | That is part of the baby. You leave them be. |
| sleeps | named in a line | The baby sleeps on. | That is part of the baby. You leave them be. |
| baker | a thing of its own | The baker from Tick Lane, small and quick, in a flour-dusted apron, holding a big round loaf. "I opened when the great clock struck, and everyone came at once." | You cannot carry the baker! They are someone, not a thing. |
| struck | named in a line | "I opened when the great clock struck, and everyone came at once." | That is part of the baker. You leave them be. |
| flour | named in a line | The baker from Tick Lane, small and quick, in a flour-dusted apron, holding a big round loaf. | That is part of the baker. You leave them be. |
| tail | named in a line | Two tails rest on it, one long and one short. | That is the family's tail. It stays with them. |
| apron | named in a line | The baker from Tick Lane, small and quick, in a flour-dusted apron, holding a big round loaf. | That is the baker's apron. They are still wearing it. |
| loaf | a thing of its own | A big round loaf, golden brown. It is still warm, and it smells wonderful. | That is the baker's loaf. They are still holding it. |
| careful | named in a line | Under the loaf, the baker's two careful hands. | You cannot carry that. |
| crust | named in a line | The crust is crackly. | You cannot carry the crust. It stays where it is. |

## square (evening): Tower Square

| Named | Kind | look | take |
|---|---|---|---|
| clock | a thing of its own | The great clock is running. Its hands move, and every little while it strikes. | It is too far away to reach. |
| tower | a thing of its own | A tall tower of old stone with a red tile roof. The great clock sits near the top. | You cannot carry that. It stays where it is. |
| stone | named in a line | A tall tower of old stone with a red tile roof. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| bushes | a thing of its own | Round green bushes grow at the foot of the tower, on both sides. | You leave them growing, but you pick up a small fallen twig from under them. |
| away | named in a line | Behind the tower, a path winds away to the north. | You cannot carry that. |
| north | a thing of its own | A dirt path winds away north, through the green field. | You cannot carry that. It stays where it is. |
| door | a thing of its own | A tall arched door of dark wood, with black iron hinges and two iron rings. | You cannot carry the door. It stays where it is. |
| move | named in a line | Its hands move, and every little while it strikes. | That is too far away to reach. |
| ledge | a thing of its own | A tall tower of old stone with a red tile roof. The great clock sits near the top. | You cannot carry that. It stays where it is. |
| glass | named in a line | Its glass shines in the sun. | You cannot carry the glass. It stays where it is. |
| roof | a thing of its own | A pointed roof of red-brown tiles at the very top. | It is too far away to reach. |
| rings | a thing of its own | A tall arched door of dark wood, with black iron hinges and two iron rings. | You cannot carry the rings. They stay where they are. |
| crack | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry the crack. It stays where it is. |
| slow | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry that. |
| corners | a thing of its own | Two little tiled roofs stick out from the tower's corners, like hats on its shoulders. | You cannot carry that. It stays where it is. |
| shoulders | named in a line | Two little tiled roofs stick out from the tower's corners, like hats on its shoulders. | You cannot carry the shoulders. They stay where they are. |
| roofs | named in a line | A tall tower of old stone with a red tile roof. | You cannot carry the roofs. They stay where they are. |
| wall | named in a line | Behind them, the tower wall. | You cannot carry the wall. It stays where it is. |
| lamps | a thing of its own | Two lamps glow on the tower's corners. Warm light spills on the cobbles. | You cannot carry that. It stays where it is. |
| cobbles | a thing of its own | Round cobbles fill the square, grey and gold. Grass grows in some of the cracks. | You cannot carry that. It stays where it is. |
| lamp | a thing of its own | Two lamps glow on the tower's corners. Warm light spills on the cobbles. | You cannot carry that. It stays where it is. |
| circle | named in a line | Under each lamp, a circle of gold light on the stones. | You cannot carry the circle. It stays where it is. |
| stones | a thing of its own | Round cobbles fill the square, grey and gold. Grass grows in some of the cracks. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| flickers | named in a line | A small flame flickers behind each glass. | You cannot carry that. |
| bench | a thing of its own | A wooden bench in the evening light. It is still warm. | You cannot carry that. It stays where it is. |
| grass | named in a line | Behind the bench, the grass and the trees. | You pick a single long blade of grass. |
| trees | a thing of its own | Tall trees with thick green crowns stand at the left of the square. | You leave them growing, but you pick up a small fallen twig from under them. |
| planks | named in a line | Between its planks you see the stones below. | You cannot carry the planks. They stay where they are. |
| below | named in a line | Between its planks you see the stones below. | You cannot carry that. |
| tree | named in a line | Behind the bench, the grass and the trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| leaves | named in a line | Under the bushes, dark soil and fallen leaves. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| cracks | named in a line | Through the crack of the door you hear a slow, quiet creak. | You cannot carry the cracks. They stay where they are. |
| bark | named in a line | The bark is rough and whole. | A curl of bark is hanging loose. You peel it off gently. |
| field | named in a line | Behind them, a wide green field. | You cannot carry the field. It stays where it is. |
| clumps | named in a line | Little clumps of wild flowers grow at the edges of the cobbles. | You cannot carry the clumps. They stay where they are. |
| flowers | a thing of its own | Little clumps of wild flowers grow at the edges of the cobbles. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| hills | a thing of its own | Low green hills, far off beyond the trees. | They are too far away to reach. |
| valley | named in a line | The hills sit on the edge of the valley. | The valley is too far away to reach. |
| stripes | a thing of its own | The stripes of the sky glow orange and rose. Evening has come. | They are too far away to reach. |
| clouds | a thing of its own | The stripes of the sky glow orange and rose. Evening has come. | They are too far away to reach. |
| path | named in a line | Behind the tower, a path winds away to the north. | You cannot carry the path. It stays where it is. |
| goes | named in a line | Behind you, the square goes on. | You cannot carry that. |
| together | named in a line | The cobbles fit close together. | You cannot carry that. |

## hall (evening): Council Hall

| Named | Kind | look | take |
|---|---|---|---|
| hall | a thing of its own | Lamps glow between the pillars. Warm light fills the doorway. | You cannot carry that. It stays where it is. |
| pillars | a thing of its own | White stone pillars, tall and smooth, with grooves running up them. | You cannot carry that. It stays where it is. |
| doorway | a thing of its own | The tall doorway glows with lamplight from inside. | You cannot carry that. It stays where it is. |
| base | named in a line | Under the hall, a wide stone base. | You cannot carry the base. It stays where it is. |
| north | a thing of its own | A dirt path curves round the right side of the hall and away north. | You cannot carry that. It stays where it is. |
| pillar | a thing of its own | White stone pillars, tall and smooth, with grooves running up them. | You cannot carry the pillar. It stays where it is. |
| wall | named in a line | Behind the pillars, the hall's shady wall. | You cannot carry the wall. It stays where it is. |
| crack | a thing of its own | Thin cracks zig-zag across the stone, high and low. They look new. | You cannot carry that. It stays where it is. |
| stone | named in a line | Thin cracks run across its stone. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| cracks | a thing of its own | Thin cracks zig-zag across the stone, high and low. They look new. | You cannot carry that. It stays where it is. |
| triangle | a thing of its own | A wide stone triangle sits on top, under a red tile roof. | You cannot carry that. It stays where it is. |
| band | named in a line | Under it, a band of carved stone lines. | You cannot carry the band. It stays where it is. |
| sill | named in a line | Under the doorway, a smooth stone sill. | You cannot carry the sill. It stays where it is. |
| roof | a thing of its own | A wide stone triangle sits on top, under a red tile roof. | You cannot carry that. It stays where it is. |
| echo | named in a line | Inside, it is shady, and your voice would echo. | You cannot carry the echo. It stays where it is. |
| board | a thing of its own | A board by the Council Hall. A note is pinned to it. | You cannot carry the board. It stays where it is. |
| posts | named in a line | A wooden board on two posts. | You cannot carry the posts. They stay where they are. |
| note | a thing of its own | A paper note, pinned to the board. Its writing is read up close. | You cannot carry that. It stays where it is. |
| nail | a thing of its own | Four round nail heads hold the planks together. | You cannot carry that. It stays where it is. |
| wood | named in a line | Behind the board, rough grey wood and two nail tips. | You cannot carry the wood. It stays where it is. |
| planks | named in a line | The board is made of planks. | You cannot carry the planks. They stay where they are. |
| together | named in a line | Four round nail heads hold the planks together. | You cannot carry that. |
| nails | a thing of its own | Four round nail heads hold the planks together. | You cannot carry that. It stays where it is. |
| darker | named in a line | Under the nails, the wood is a little darker. | You cannot carry that. |
| notice | a thing of its own | The notice says: "Time Capsule Unveiling, Oct 6. Sara buried the capsule 10 years ago. It lies on top of the Backward Mountain. Nobody has brought it down." | You cannot carry the notice. It stays where it is. |
| post | a thing of its own | A small notice on a post. It is from the Council. | You cannot carry that. It stays where it is. |
| council | named in a line | You have not found that place yet. Walk into the mist. | You cannot carry the council. It stays where it is. |
| stuck | named in a line | Under the notice, a thin wooden post stuck in the grass. | You cannot carry that. |
| grass | named in a line | Under the board, grass grows around the two posts. | You pick a single long blade of grass. |
| frame | named in a line | Behind the notice, the back of a little wooden frame. | You cannot carry the frame. It stays where it is. |
| paper | a thing of its own | A paper note, pinned to the board. Its writing is read up close. | You cannot carry that. It stays where it is. |
| path | named in a line | Behind the hall, a path winds off to the north. | You cannot carry the path. It stays where it is. |
| trees | a thing of its own | Old trees with crooked trunks. Now and then a leaf floats down, slow as a feather. | You leave them growing, but you pick up a small fallen twig from under them. |
| curves | named in a line | A dirt path curves round the right side of the hall and away north. | You cannot carry that. |
| earth | named in a line | Under the path, the earth is pale and hard. | You pinch up a little earth, and fold it in a scrap of cloth. |
| sand | named in a line | Under the path, soft yellow sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| ground | named in a line | Under the long grass, the ground is lumpy with roots. | You cannot carry the ground. It stays where it is. |
| trunks | named in a line | Between the trunks it is dim and green. | You cannot carry the trunks. They stay where they are. |
| floats | named in a line | Now and then a leaf floats down, slow as a feather. | You cannot carry that. |
| field | named in a line | Behind them, more trees and a pale field. | You cannot carry the field. It stays where it is. |
| even | named in a line | Their leaves don't even rustle. | You cannot carry that. |
| tree | named in a line | Behind it, grass and the left-hand trees. | You leave it growing, but you pick up a small fallen twig from under it. |
| branches | named in a line | A willow tree, its long branches hanging down like green hair. | You pick up a small fallen twig from the grass. |
| willow | a thing of its own | A willow tree, its long branches hanging down like green hair. | You leave it growing, but you pick up a small fallen twig from under it. |
| curtain | named in a line | Inside the curtain of branches, it is green and quiet. | You cannot carry the curtain. It stays where it is. |
| boulder | a thing of its own | A big grey boulder, rounded and smooth. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| hill | a thing of its own | A low hill rises far behind the hall. | It is too far away to reach. |
| valley | named in a line | The hill rests on the edge of the valley. | The valley is too far away to reach. |
| clouds | a thing of its own | The sky has gone deep blue at the top and pink at the bottom. Evening at last. | They are too far away to reach. |

## lane (evening): Tick Lane

| Named | Kind | look | take |
|---|---|---|---|
| clock | a thing of its own | The clock over the door is ticking again. | You cannot carry that. It stays where it is. |
| door | a thing of its own | The green-blue door is open a crack. Light and laughter spill out. | You cannot carry the door. It stays where it is. |
| crack | named in a line | The green-blue door is open a crack. | You cannot carry the crack. It stays where it is. |
| cat | a thing of its own | A fat orange cat, asleep on the step. It has been yawning all afternoon. | You cannot carry the cat. You leave it be. |
| arch | named in a line | Under the clock, the stone arch of the door. | You cannot carry the arch. It stays where it is. |
| wall | named in a line | Behind it, the iron arm is fixed to the wall. | You cannot carry the wall. It stays where it is. |
| glass | named in a line | The glass is cool. | You cannot carry the glass. It stays where it is. |
| window | a thing of its own | An arched window. A warm light glows inside. | You cannot carry that. It stays where it is. |
| sill | named in a line | Under the window, a little stone sill. | You cannot carry the sill. It stays where it is. |
| children | named in a line | Behind the children, a cosy room you can just see. | You cannot carry the children. They stay where they are. |
| grin | named in a line | Inside, the two children grin and fog the glass with their breath. | You cannot carry the grin. It stays where it is. |
| bracket | named in a line | Behind it, the bracket that holds it up. | You cannot carry the bracket. It stays where it is. |
| chest | a thing of its own | A small wooden barrel against the wall. | You cannot carry that. It stays where it is. |
| curtain | a thing of its own | A small arched window. A light glows in it. | You cannot carry that. It stays where it is. |
| smile | named in a line | The children inside smile at you, then duck down. | That is the girl's smile. It stays with her. |
| against | named in a line | A small wooden barrel against the wall. | You cannot carry that. |
| cobbles | a thing of its own | Grey stepping stones make little paths up to each door. | You cannot carry that. It stays where it is. |
| lid | named in a line | Its lid is on tight. | You cannot carry the lid. It stays where it is. |
| house | a thing of its own | Every window glows yellow. Doors are opening. | You cannot carry the house. It stays where it is. |
| tune | named in a line | Behind the door, someone hums a tune. | You cannot carry the tune. It stays where it is. |
| beside | named in a line | It is shut, and the window beside it is dark. | You cannot carry that. |
| ticks | named in a line | The little clock over the red door ticks softly. | You cannot carry that. |
| others | named in a line | The far little clock ticks along with all the others. | You cannot carry that. |
| pair | named in a line | Washing on a line: blue trousers, a white pair and a pink top. | You cannot carry the pair. It stays where it is. |
| slit | named in a line | Each pair of trousers has a slit at the back, for a tail. | You cannot carry the slit. It stays where it is. |
| tail | named in a line | Each pair of trousers has a slit at the back, for a tail. | That is the child's tail. It stays with them. |
| grass | named in a line | The grass under the line is damp. | You pick a single long blade of grass. |
| pockets | named in a line | The pockets are empty. | Those are the child's pockets. They are still wearing them. |
| bakery | a thing of its own | The bakery is open at last. Everyone in the lane came for bread at the same time. | You cannot carry that. It stays where it is. |
| came | named in a line | Everyone in the lane came for bread at the same time. | You cannot carry that. |
| hills | a thing of its own | Hazy hills far away, where the lane goes. | They are too far away to reach. |
| loaves | a thing of its own | Round golden loaves sit in rows behind the glass. | You cannot carry that. It stays where it is. |
| shelf | named in a line | Under the loaves, a wooden shelf. | You cannot carry the shelf. It stays where it is. |
| shop | a thing of its own | The bakery is open at last. Everyone in the lane came for bread at the same time. | You cannot carry that. It stays where it is. |
| sign | a thing of its own | A wooden sign over the bakery. It is blank. | You cannot carry that. It stays where it is. |
| roof | named in a line | Under the sign, the bakery roof. | You cannot carry the roof. It stays where it is. |
| paint | named in a line | Its paint is bright as butter. | You cannot carry the paint. It stays where it is. |
| once | named in a line | The clock over the yellow door ticks once more. | You cannot carry that. |
| stone | named in a line | Under the door, a flat stone step. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| footsteps | named in a line | Behind the door, quick little footsteps. | You cannot carry the footsteps. They stay where they are. |
| child | a thing of its own | A very small, round toddler with grey-green skin and a stubby tail waves one hand, slowly. | You cannot carry the child! They are someone, not a thing. |
| smiles | named in a line | The children inside smile at you, then duck down. | You cannot carry that. |
| again | named in a line | The clock over the door is ticking again. | You cannot carry that. |
| waves | named in a line | The child waves one hand, very fast. | You cannot carry the waves. They stay where they are. |
| close | named in a line | Two children press close to the glass to see you. | You cannot carry that. |
| houses | a thing of its own | Every window glows yellow. Doors are opening. | You cannot carry that. It stays where it is. |
| windows | named in a line | An arched window, high in the front house's wall. | You cannot carry the windows. They stay where they are. |
| roofs | a thing of its own | Every window glows yellow. Doors are opening. | You cannot carry that. It stays where it is. |
| walls | named in a line | Behind it, the iron arm is fixed to the wall. | You cannot carry the walls. They stay where they are. |
| lane | a thing of its own | A wide sandy lane winds between the houses. Children are out, playing. | You cannot carry that. It stays where it is. |
| fades | named in a line | Behind the last house, the lane fades into the hills. | You cannot carry that. |
| toward | named in a line | The lane bends away toward you between grassy banks. | You cannot carry that. |
| sand | named in a line | Just sand and stones, and no footprints but yours. | You pinch up a little sand, and fold it in a scrap of cloth. |
| paths | named in a line | Under the houses, stone steps and cobble paths. | You cannot carry the paths. They stay where they are. |
| doorsteps | named in a line | Behind them, the doorsteps. | You cannot carry the doorsteps. They stay where they are. |
| fur | named in a line | Its fur rises and falls, very slowly. | That is the cat's fur. It stays with it. |
| closes | named in a line | Two children press close to the glass to see you. | You cannot carry that. |
| garden | named in a line | Behind the houses, gardens and trees. | You cannot carry the garden. It stays where it is. |
| fence | a thing of its own | A low wooden fence closes off a garden. | You cannot carry that. It stays where it is. |
| tree | a thing of its own | Odd trees rise behind the houses: flat-topped ones, a twisty green one, and tall thin ones. | You leave it growing, but you pick up a small fallen twig from under it. |
| boards | named in a line | Between the boards you see green leaves. | You cannot carry the boards. They stay where they are. |
| bushes | a thing of its own | Round green bushes grow by the walls. | You leave them growing, but you pick up a small fallen twig from under them. |
| trees | a thing of its own | Odd trees rise behind the houses: flat-topped ones, a twisty green one, and tall thin ones. | You leave them growing, but you pick up a small fallen twig from under them. |
| branches | named in a line | Too far away to see into the branches. | You pick up a small fallen twig from the grass. |
| goes | named in a line | Hazy hills far away, where the lane goes. | That is too far away to reach. |
| clouds | a thing of its own | The sky is turning violet. Evening has come at last. | They are too far away to reach. |
| ground | named in a line | Two small feet, and the stubby tail's round weight on the ground. | That is part of the child. You leave them be. |
| smock | named in a line | The smock has one deep pocket. | That is the child's smock. They are still wearing it. |
| girl | a thing of its own | A girl with a skipping rope smiles shyly. Her tail curls round one ankle. | You cannot carry the girl! She is someone, not a thing. |
| trails | named in a line | The rope trails on the sand. | That is part of the girl. You leave her be. |
| tunic | named in a line | Her tunic has a small pocket. | That is the girl's tunic. She is still wearing it. |
| pocket | named in a line | The pockets are empty. | That is the child's pocket. They are still wearing it. |
| doors | named in a line | A big brown door with a round top and a brass handle. | You cannot carry the doors. They stay where they are. |
| hops | named in a line | A quick boy hops on one foot, holding a small ball. | That is part of the boy. You leave him be. |
| ball | a thing of its own | A quick boy hops on one foot, holding a small ball. His tail flicks up. | You cannot carry the boy! He is someone, not a thing. |
| flicks | named in a line | His tail flicks up. | That is part of the boy. You leave him be. |
| quick | named in a line | The bakery clock ticks, cheerful and quick. | You cannot carry that. |
| knob | named in a line | A little brass knob sits low down. | You cannot carry the knob. It stays where it is. |
| plate | named in a line | The plate is solid stone, with little marks for the hours. | You cannot carry the plate. It stays where it is. |
| bench | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| halves | named in a line | Under it, flat stepping stones half sunk in the sand. | You cannot carry the halves. They stay where they are. |
| gap | named in a line | A wooden bench in two halves, with a gap in the middle. | You cannot carry the gap. It stays where it is. |
| hollow | a thing of its own | Round hollows worn into the grass behind the benches. Tails rest there while their owners sit. | You cannot carry the hollow. It stays where it is. |
| patch | named in a line | A worn patch of grass. | You cannot carry the patch. It stays where it is. |
| legs | named in a line | Its legs stand in the grass. | You cannot carry the legs. They stay where they are. |
| benches | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| owners | named in a line | Tails rest there while their owners sit. | You cannot carry the owners. They stay where they are. |
| seat | a thing of its own | A wooden bench in two halves, with a gap in the middle. The gap is for a tail. | You cannot carry that. It stays where it is. |
| hollows | a thing of its own | Round hollows worn into the grass behind the benches. Tails rest there while their owners sit. | You cannot carry that. It stays where it is. |
| ditch | named in a line | Behind it, the grass and a muddy little ditch. | You cannot carry the ditch. It stays where it is. |
| cup | a thing of its own | A stone cup by the door, as high as your knee. A slow one rests the weight of their tail in it. | You cannot carry that. It stays where it is. |
| slow | named in a line | Its seat has two smooth hollows, worn by slow folk who sat there a long time. | You cannot carry that. |

## tower (evening): The Clock Tower

| Named | Kind | look | take |
|---|---|---|---|
| tower | named in a line | The door is open. High above, the great clock ticks. | You cannot carry the tower. It stays where it is. |
| stone | a thing of its own | Round walls of old stone blocks. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| board | a thing of its own | Eight clocks, all right. Eight gears turn behind them. | It stays where it is. |
| plate | a thing of its own | Under each small clock is a little brass plate. Each names a valley, and the seat of the Council that once kept that clock. | The little brass plates are fixed to the board. |
| clocks | a thing of its own | Eight clocks, all right. Eight gears turn behind them. | It stays where it is. |
| window | a thing of its own | Tall narrow windows. Warm light falls through them onto the floor. | You cannot carry the window. It stays where it is. |
| clock | a thing of its own | Eight clocks, all right. Eight gears turn behind them. | It stays where it is. |
| patch | named in a line | Under each clock, a little patch of bare wood. | You cannot carry the patch. It stays where it is. |
| gear | a thing of its own | Eight clocks, all right. Eight gears turn behind them. | It stays where it is. |
| glass | named in a line | The glass is cool and a little dusty. | You cannot carry the glass. It stays where it is. |
| gears | a thing of its own | Eight clocks, all right. Eight gears turn behind them. | It stays where it is. |
| wall | a thing of its own | Round walls of old stone blocks. | You cannot carry the wall. It stays where it is. |
| spokes | named in a line | Between the spokes, you see only stone. | You cannot carry the spokes. They stay where they are. |
| chains | a thing of its own | Two iron chains hold the board up from the ceiling. | You cannot carry the chains. They stay where they are. |
| ceiling | named in a line | Two iron chains hold the board up from the ceiling. | You cannot carry the ceiling. It stays where it is. |
| pendulum | a thing of its own | A long brass pendulum hangs from the gears. It does not swing. | You cannot carry the pendulum. It stays where it is. |
| door | a thing of its own | The door is open. High above, the great clock ticks. | It stays where it is. |
| ring | a thing of its own | A big iron ring for a handle. | You cannot carry the ring. It stays where it is. |
| finger | named in a line | Under the door, a gap too thin for a finger. | You cannot carry the finger. It stays where it is. |
| oak | named in a line | It smells of old oak. | You leave it growing, but you pick up a small fallen twig from under it. |
| stair | a thing of its own | A narrow stone stair winds up into the tower. | You cannot carry the stair. It stays where it is. |
| floor | a thing of its own | Big flat stones make the floor, cracked here and there. | You cannot carry the floor. It stays where it is. |
| handle | a thing of its own | A big iron ring for a handle. | You cannot carry the handle. It stays where it is. |
| wood | named in a line | Under each clock, a little patch of bare wood. | You cannot carry the wood. It stays where it is. |
| cupboard | a thing of its own | A tall wooden cupboard with two doors. | You cannot carry the cupboard. It stays where it is. |
| doors | named in a line | A heavy wooden door with long iron straps and an iron ring. | You cannot carry the doors. They stay where they are. |
| gap | named in a line | Under the door, a gap too thin for a finger. | You cannot carry the gap. It stays where it is. |
| lamp | a thing of its own | A lamp on an iron arm. It glows softly. | You cannot carry the lamp. It stays where it is. |
| pool | named in a line | Under the lamp, a pool of warm light on the wall. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| windows | a thing of its own | Tall narrow windows. Warm light falls through them onto the floor. | You cannot carry the windows. They stay where they are. |
| stones | a thing of its own | Big flat stones make the floor, cracked here and there. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| stool | a thing of its own | A wooden stool. Its seat is worn smooth. | You cannot carry the stool. It stays where it is. |
| seat | a thing of its own | A wooden stool. Its seat is worn smooth. | You cannot carry the seat. It stays where it is. |
| crossbars | named in a line | Under the stool, two crossbars and a little dust. | You cannot carry the crossbars. They stay where they are. |
| dust | named in a line | Under the stool, two crossbars and a little dust. | You pinch up a little earth, and fold it in a scrap of cloth. |
| base | named in a line | Under the stones, the tower's deep base. | You cannot carry the base. It stays where it is. |
| cracks | named in a line | The cracks are thin. | You cannot carry the cracks. They stay where they are. |
| blocks | named in a line | Round walls of old stone blocks. | You cannot carry the blocks. They stay where they are. |
| walls | a thing of its own | Round walls of old stone blocks. | You cannot carry the walls. They stay where they are. |
| close | named in a line | The blocks fit close. | You cannot carry that. |
| keeper | a thing of its own | The Tower Keeper. Slow and strong, very tall and broad, with kind, sleepy eyes. A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. A ring of tower keys hangs at the side. | You cannot carry the Keeper! They are someone, not a thing. |
| coat | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is the Keeper's coat. They are still wearing it. |
| cap | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is the Keeper's cap. They are still wearing it. |
| shoulders | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | Those are the Keeper's shoulders. They stay with them. |
| tail | named in a line | Big bare feet on the worn floor, and the round weight at the end of a long tail. | That is the Keeper's tail. It stays with them. |
| nest | named in a line | Behind the Keeper, a little empty nest sits in the moss on one shoulder. | That is part of the Keeper. You leave them be. |
| moss | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | That is on the Keeper. You leave it be. |
| person | a thing of its own | The Tower Keeper. Slow and strong, very tall and broad, with kind, sleepy eyes. A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. A ring of tower keys hangs at the side. | You cannot carry the Keeper! They are someone, not a thing. |
| keys | a thing of its own | A ring of old iron keys hangs at the Keeper's side. They clink softly. | You cannot carry the keys. They stay where they are. |
| buttons | named in a line | A bottle-green coat with brass buttons, a little brass cap, and moss and tiny flowers on the shoulders. | Those are the Keeper's buttons. They are still wearing them. |
| key | a thing of its own | A ring of old iron keys hangs at the Keeper's side. They clink softly. | You cannot carry the key. It stays where it is. |
| rope | a thing of its own | There is no rope now. The great clock hangs free above you. | That is the Keeper's rope. They are still holding it. |
| doorway | named in a line | Behind you, the doorway and the bright day. | You cannot carry the doorway. It stays where it is. |
| valley | named in a line | A big wooden board of eight small clocks, with a brass valley plate under each one. | You cannot carry the valley. It stays where it is. |
| council | named in a line | Each names a valley, and the seat of the Council that once kept that clock. | You cannot carry the council. It stays where it is. |
| plates | a thing of its own | Under each small clock is a little brass plate. Each names a valley, and the seat of the Council that once kept that clock. | The little brass plates are fixed to the board. |
| letters | named in a line | The letters are cut small and deep into the brass. | You cannot carry the letters. They stay where they are. |
| brass | a thing of its own | Big brass gears behind the board, tooth to tooth. None of them turns. | You cannot carry the brass. It stays where it is. |
| wheels | a thing of its own | Big brass gears behind the board, tooth to tooth. None of them turns. | You cannot carry the wheels. They stay where they are. |
| wheel | a thing of its own | In each clock's little window, two number wheels: the hour wheel on the left, and the minute wheel on the right. | The number wheels are behind each clock's glass. The board sets them. |
| pair | named in a line | Behind each pair of wheels, a gear waits. | You cannot carry the pair. It stays where it is. |
| too | named in a line | Under the door, a gap too thin for a finger. | You cannot carry that. |

## council (evening): The Council Hall

| Named | Kind | look | take |
|---|---|---|---|
| hall | named in a line | Under the stones, the ground of the hall. | You cannot carry the hall. It stays where it is. |
| echo | named in a line | Your steps echo on them. | You cannot carry the echo. It stays where it is. |
| chairs | a thing of its own | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the chairs. They stay where they are. |
| table | a thing of its own | A round table. Papers wait on it: a list of people, and a list of missions. | It stays where it is. |
| legs | named in a line | Under the table, four strong legs and a cool shadow. | You cannot carry the legs. They stay where they are. |
| wall | a thing of its own | The Annual Timetable. Eight missions, with their dates and times. | It stays where it is. |
| timetable | a thing of its own | The Annual Timetable. Eight missions, with their dates and times. | It stays where it is. |
| plain | named in a line | A plain round top. | You cannot carry that. |
| wood | named in a line | Its wood is scratched with years of use. | You cannot carry the wood. It stays where it is. |
| list | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the list. It stays where it is. |
| papers | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the papers. They stay where they are. |
| chair | a thing of its own | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the chair. It stays where it is. |
| member | named in a line | Four wooden chairs stand around the table, one for each Council member. | You cannot carry the member. It stays where it is. |
| floor | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You cannot carry the floor. It stays where it is. |
| strip | named in a line | Behind each chair, a strip of shade. | You cannot carry the strip. It stays where it is. |
| base | named in a line | Under the stand, a flat wooden base on the floor. | You cannot carry the base. It stays where it is. |
| pillar | a thing of its own | Tall white pillars, smooth and cool to touch. | You cannot carry the pillar. It stays where it is. |
| window | a thing of its own | The tall window shows a deep blue sky. | You cannot carry the window. It stays where it is. |
| book | a thing of its own | A big book on a stand: "Council of Timekeepers: Annual Timetable". It has ten pages. Each mission has a page. | It stays where it is. |
| mission | named in a line | Papers on the table: a list of people, and a list of missions. | You cannot carry the mission. It stays where it is. |
| frame | named in a line | The Annual Timetable hangs on the wall in a wooden frame. | You cannot carry the frame. It stays where it is. |
| board | a thing of its own | A very long board on the wall. It is nearly empty: two marks, far apart. | You cannot carry the board. It stays where it is. |
| goes | named in a line | Under the board, the stone wall goes down to the floor. | You cannot carry that. |
| sill | named in a line | Under the window, a broad stone sill. | You cannot carry the sill. It stays where it is. |
| glass | named in a line | Behind the glass, a bright white glow. | You cannot carry the glass. It stays where it is. |
| pillars | a thing of its own | Tall white pillars, smooth and cool to touch. | You cannot carry the pillars. They stay where they are. |
| above | named in a line | Wooden beams curve over the stone arches high above. | That is too far away to reach. |
| arches | a thing of its own | Wooden beams curve over the stone arches high above. | They are too far away to reach. |
| roof | a thing of its own | Wooden beams curve over the stone arches high above. | It is too far away to reach. |
| patch | named in a line | Sunlight lies across it in a long bright patch. | You cannot carry the patch. It stays where it is. |
| stones | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| ground | a thing of its own | A floor of big pale stones. Sunlight lies across it in a long bright patch. | You cannot carry the ground. It stays where it is. |
| door | a thing of its own | The doorway at your back shows the evening sky. | You cannot carry the door. It stays where it is. |
| close | named in a line | The writing is read up close. | You cannot carry that. |
| doorway | a thing of its own | The doorway at your back shows the evening sky. | You cannot carry the doorway. It stays where it is. |
| outside | a thing of its own | The doorway at your back shows the evening sky. | You cannot carry the outside. It stays where it is. |
| historian | a thing of its own | Sara, the Senior Historian. Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. She carries a very old map. | You cannot carry Sara! She is someone, not a thing. |
| shawl | named in a line | Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. | That is Sara's shawl. She is still wearing it. |
| shoulders | named in a line | Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. | Those are Sara's shoulders. They stay with her. |
| map | a thing of its own | (nothing said) | You cannot carry the map. It stays where it is. |
| tail | named in a line | Under Sara, big bare feet and the heavy weight of her tail on the bright floor. | That is Sara's tail. It stays with her. |
| person | a thing of its own | Sara, the Senior Historian. Old, slow and tall, in a deep-red robe and a cream shawl, with small round spectacles and moss on her shoulders. She carries a very old map. | You cannot carry Sara! She is someone, not a thing. |
| paper | a thing of its own | Papers on the table: a list of people, and a list of missions. | You cannot carry the paper. It stays where it is. |
| pocket | named in a line | Small and quick, in blue overalls, with brass goggles pushed up on his head and star charts in every pocket. | That is Tim's pocket. He is still wearing it. |
| pockets | a thing of its own | Rolled-up star charts poke out of Tim's pockets. | You cannot carry the pockets. They stay where they are. |
| chief | a thing of its own | Alex, the Chief of Prehistoric and Robotic Studies. Sturdy and cheerful, with small tools in the loops of a field vest. A small brass robot dog sits at his feet. It is watching you. | You cannot carry Alex! He is someone, not a thing. |
| loops | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is part of Alex. You leave him be. |
| vest | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is Alex's vest. He is still wearing it. |
| dog | a thing of its own | A small robot dog made of brass. Its round eyes follow you. | You cannot carry the robot dog. You leave it be. |
| tools | named in a line | Sturdy and cheerful, with small tools in the loops of a field vest. | That is part of Alex. You leave him be. |
| paws | named in a line | Under the robot dog, four little metal paws. | Those are the robot dog's paws. They stay with it. |
| director | a thing of its own | Zara, the Quantum Physics Director. Tall and thin, in a long white coat and a lilac scarf. She looks at things that are not there yet. | You cannot carry Zara! She is someone, not a thing. |
| coat | named in a line | Tall and thin, in a long white coat and a lilac scarf. | That is Zara's coat. She is still wearing it. |
| scarf | named in a line | Tall and thin, in a long white coat and a lilac scarf. | That is Zara's scarf. She is still wearing it. |
| hem | named in a line | Under Zara, the hem of the long white coat, and a tail curled on the floor. | That is Zara's hem. She is still wearing it. |

## towertop (evening): The Tower Top

| Named | Kind | look | take |
|---|---|---|---|
| tower | named in a line | The door is open. High above, the great clock ticks. | You cannot carry the tower. It stays where it is. |
| pulls | named in a line | The wind pulls at your sleeves. | You cannot carry that. |
| sleeves | named in a line | You feel it tug at your sleeves. | You cannot carry the sleeves. They stay where they are. |
| stripe | named in a line | The sky is in tall stripes, each one a different colour. | The stripe is too far away to reach. |
| valley | a thing of its own | Far off, tiny lamps shine in the valleys. | It is too far away to reach. |
| stripes | a thing of its own | Each stripe of sky has turned darker, but each one keeps its own colour. | They are too far away to reach. |
| swirl | a thing of its own | A pale swirl of wind curls through the green stripe. | It is too far away to reach. |
| valleys | a thing of its own | Far off, tiny lamps shine in the valleys. | They are too far away to reach. |
| hills | a thing of its own | Far off, tiny lamps shine in the valleys. | They are too far away to reach. |
| forests | named in a line | Under the far hills, little forests and fields. | The forests are too far away to reach. |
| hall | a thing of its own | The little Council Hall glows gold among the dark trees. | It is too far away to reach. |
| trees | a thing of its own | Trees of every shape fill the valley: round ones, tall thin ones, and willows that droop. | They are too far away to reach. |
| patch | named in a line | Under the hall, a patch of green lawn. | The patch is too far away to reach. |
| doorway | named in a line | From up here, its doorway is just a dark dot. | The doorway is too far away to reach. |
| dot | named in a line | From up here, its doorway is just a dark dot. | The dot is too far away to reach. |
| bridge | a thing of its own | The old bridge, small as a toy from up here. | It is too far away to reach. |
| slides | named in a line | Under the bridge, the river slides through the arch. | That is too far away to reach. |
| arch | named in a line | Under the bridge, the river slides through the arch. | The arch is too far away to reach. |
| half-moon | named in a line | Its arch is a tiny dark half-moon. | The half-moon is too far away to reach. |
| water | a thing of its own | The river winds through the valley, fast at one end and slow at the other. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| riverbed | named in a line | Under the water, the riverbed is too far to see. | The riverbed is too far away to reach. |
| river | a thing of its own | The river winds through the valley, fast at one end and slow at the other. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| glints | named in a line | From up here, the water glints and wriggles like a silver ribbon. | That is too far away to reach. |
| path | a thing of its own | A thin brown path runs from the bridge toward the hall. | It is too far away to reach. |
| fields | named in a line | Under the far hills, little forests and fields. | The fields are too far away to reach. |
| grass | named in a line | Just a line in the grass from here. | It is too far away to reach. |
| woods | a thing of its own | Trees of every shape fill the valley: round ones, tall thin ones, and willows that droop. | They are too far away to reach. |
| wall | a thing of its own | A low stone wall runs along the edge of the tower top. Moss grows on it. | You cannot carry the wall. It stays where it is. |
| drop | named in a line | Under the wall, carved stone and a long drop. | You cannot carry the drop. It stays where it is. |
| stones | a thing of its own | A low stone wall runs along the edge of the tower top. Moss grows on it. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| stair | a thing of its own | The stone stair goes back down, behind you. | You cannot carry the stair. It stays where it is. |
| inside | named in a line | Look inside what? Type a thing you see. | Take what? Type a thing you see. |
| clouds | a thing of its own | Each stripe of sky has turned darker, but each one keeps its own colour. | They are too far away to reach. |
| wheel | a thing of its own | A brass wheel on a short post, with three number wheels in a window. It reads 267. It clicks once a year, and has done since the great clock first ran. | You cannot carry the wheel. It stays where it is. |
| post | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the post. It stays where it is. |
| wheels | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the wheels. They stay where they are. |
| window | named in a line | A brass wheel on a short post, with three number wheels in a window. | You cannot carry the window. It stays where it is. |
| ran | named in a line | It clicks once a year, and has done since the great clock first ran. | You cannot carry that. |
| stone | named in a line | A low stone wall runs along the edge of the tower top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| catch | named in a line | Inside, a little catch waits for next year's click. | You cannot carry that. |

## bridge (evening): The Bridge

| Named | Kind | look | take |
|---|---|---|---|
| north | a thing of its own | A thin path winds north through the meadow, between the trees. | You cannot carry that. It stays where it is. |
| bridge | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | It is far too big and heavy to lift. |
| below | named in a line | The river rushes below. | You cannot carry that. |
| stones | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| river | a thing of its own | The river runs wide and blue under the bridge. On this side it is calm. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| walls | a thing of its own | An old stone bridge with low walls. Its stones are worn smooth by many feet. | You cannot carry that. It stays where it is. |
| path | a thing of its own | A sandy path runs along the bank, from one side of the picture to the other. | You cannot carry that. It stays where it is. |
| bank | a thing of its own | Tufts of tall grass grow along the near bank. | You cannot carry that. It stays where it is. |
| arch | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the arch. It stays where it is. |
| swirls | named in a line | Under the arch, the water swirls in little circles. | You cannot carry that. |
| circles | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the circles. They stay where they are. |
| stone | named in a line | An old stone bridge with low walls. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| dip | named in a line | Each stone has a worn dip in the middle, where feet have stepped for years. | You cannot carry the dip. It stays where it is. |
| crashes | named in a line | On the left the river crashes down over rocks, white and loud. | You cannot carry that. |
| foam | a thing of its own | On the left the river crashes down over rocks, white and loud. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rocks | a thing of its own | Round grey rocks stick up out of the foam. The water piles up against them. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| water | a thing of its own | The river runs wide and blue under the bridge. On this side it is calm. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| spreads | named in a line | Behind the white water, the river spreads out flat again. | You cannot carry that. |
| roar | named in a line | The roar fills your ears. | You cannot carry the roar. It stays where it is. |
| ears | named in a line | The roar fills your ears. | You cannot carry the ears. They stay where they are. |
| piles | named in a line | The water piles up against them. | You cannot carry the piles. They stay where they are. |
| swirl | named in a line | Under the arch, the water swirls in little circles. | You cannot carry the swirl. It stays where it is. |
| rock | a thing of its own | A big grey rock on the bank, dark with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| slides | named in a line | The river slides round them. | You cannot carry that. |
| riverbed | named in a line | The rocks sit deep in the riverbed. | You cannot carry the riverbed. It stays where it is. |
| never | named in a line | A thin dry line shows on top, where the water never reaches. | You cannot carry that. |
| fingers | named in a line | It tugs gently at your fingers. | Those are your own fingers. |
| thunders | named in a line | Behind it, the white water thunders past. | You cannot carry that. |
| puddle | named in a line | A little dip on top holds a puddle of spray. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| picture | named in a line | A sandy path runs along the bank, from one side of the picture to the other. | You cannot carry the picture. It stays where it is. |
| meadow | a thing of its own | A wide meadow of soft green grass, very still. | You pick a single long blade of grass. |
| hills | a thing of its own | Soft brown hills, far away at the back. | They are too far away to reach. |
| close | named in a line | Past the edge, the trees crowd close to the river. | You cannot carry that. |
| sand | named in a line | Wet sand is packed round its edge. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bends | named in a line | The path bends behind the trees and out of sight. | You cannot carry the bends. They stay where they are. |
| trees | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| ripples | named in a line | Little ripples in the sand, like the river drew them. | You cannot carry the ripples. They stay where they are. |
| tracks | named in a line | Pale dust, and the tiny tracks of something small. | You cannot carry the tracks. They stay where they are. |
| grass | a thing of its own | A wide meadow of soft green grass, very still. | You pick a single long blade of grass. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Roots twist into the ground like knuckles. | You cannot carry the ground. It stays where it is. |
| trunks | named in a line | Old trees with thick trunks. | You cannot carry the trunks. They stay where they are. |
| leaves | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| roof | named in a line | High up, the branches make a green roof. | You cannot carry the roof. It stays where it is. |
| tree | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| branches | a thing of its own | Old trees with thick trunks. A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| cones | named in a line | Its branches are full of little cones. | You cannot carry the cones. They stay where they are. |
| upward | named in a line | A leaf floats upward, slowly, and settles on a branch. | You cannot carry that. |
| string | named in a line | It hangs as if on a string. | You cannot carry the string. It stays where it is. |
| trunk | named in a line | Old trees with thick trunks. | You cannot carry the trunk. It stays where it is. |
| stripe | named in a line | Past the hills is another valley, under its own stripe of sky. | The stripe is too far away to reach. |
| stripes | a thing of its own | The stripes glow deeper now, rose and violet. Evening has come at last. | They are too far away to reach. |
| valley | named in a line | Past the hills is another valley, under its own stripe of sky. | The valley is too far away to reach. |
| flaps | named in a line | A bird flaps across the sky and is gone. | That is too far away to reach. |
| bird | a thing of its own | A bird flaps across the sky and is gone. | You cannot carry the bird. You leave it be. |
| wings | named in a line | You can hear its wings, though. | Those are the bird's wings. They stay with it. |
| blades | named in a line | The blades are thin and sharp at the edges. | You pick a single long blade of grass. |

## riverwalk (evening): River Walk

| Named | Kind | look | take |
|---|---|---|---|
| walk | named in a line | They are a long walk away. | You cannot carry that. |
| slides | named in a line | The river slides by, slow and wide. | You cannot carry that. |
| water | a thing of its own | The river slides by, slow and wide. It hardly makes a sound. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| brighter | named in a line | Under each light, the water shines a little brighter. | You cannot carry that. |
| reeds | a thing of its own | Tall reeds with brown tops stand in the shallow water. | You pull a loose strip from the end of a reed. |
| sink | named in a line | Their roots sink into soft mud. | You cannot carry that. |
| glints | named in a line | Behind them, the river glints. | You cannot carry that. |
| vanish | named in a line | Their stems vanish into the mud. | You cannot carry that. |
| mud | named in a line | Their roots sink into soft mud. | You pinch up a little earth, and fold it in a scrap of cloth. |
| river | a thing of its own | The river slides by, slow and wide. It hardly makes a sound. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| clump | named in a line | A clump of reeds pokes up from the shallows in front of you. | You cannot carry the clump. It stays where it is. |
| shallows | named in a line | Tall reeds with brown tops stand in the shallow water. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| spreads | named in a line | Behind them, the water spreads out flat. | You cannot carry that. |
| slopes | named in a line | Behind it, the grass slopes up to the trees. | You cannot carry the slopes. They stay where they are. |
| trees | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| path | a thing of its own | A sandy path follows the river, east and west. | You cannot carry that. It stays where it is. |
| bridge | named in a line | The path runs west, toward the old bridge. | You cannot carry the bridge. It stays where it is. |
| heap | named in a line | A small heap of blown leaves sits in a dip. | You cannot carry the heap. It stays where it is. |
| dip | named in a line | A small heap of blown leaves sits in a dip. | You cannot carry the dip. It stays where it is. |
| sand | named in a line | Hard sand and tiny round pebbles. | You pinch up a little sand, and fold it in a scrap of cloth. |
| meadow | a thing of its own | A wide green meadow between the trees. | You pick a single long blade of grass. |
| gentle | named in a line | It disappears over a gentle rise. | You cannot carry that. |
| rock | a thing of its own | A grey rock sits in the shade of the trees. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| shade | named in a line | A grey rock sits in the shade of the trees. | You cannot carry the shade. It stays where it is. |
| crack | named in a line | A crack across the top holds a little dust. | You cannot carry the crack. It stays where it is. |
| dust | named in a line | Pale dust, soft as flour. | You pinch up a little earth, and fold it in a scrap of cloth. |
| grass | a thing of its own | A wide green meadow between the trees. | You pick a single long blade of grass. |
| trunk | named in a line | The trunk of an old tree stands behind it. | You cannot carry the trunk. It stays where it is. |
| tree | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| flower | a thing of its own | Little yellow flowers dot the grass. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| between | named in a line | A wide green meadow between the trees. | You cannot carry that. |
| hills | a thing of its own | Gentle brown hills, far off. | They are too far away to reach. |
| ankles | named in a line | Grass up to your ankles, soft and dry. | You cannot carry the ankles. They stay where they are. |
| bank | named in a line | Old trees lean over the bank. | You cannot carry the bank. It stays where it is. |
| drifts | named in a line | Little lights drift low over the water. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP and settles on a branch. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Twisted roots poke out of the ground. | You cannot carry the ground. It stays where it is. |
| rustle | named in a line | Thin green stems, tight together, rustle when you part them. | You cannot carry that. |
| bed | named in a line | A soft bed of old leaves. | You cannot carry the bed. It stays where it is. |
| leaves | a thing of its own | Old trees lean over the bank. A leaf drifts UP and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| space | named in a line | Bushes and more trees fill the space behind. | You cannot carry the space. It stays where it is. |
| peels | named in a line | The bark peels in thin curls. | You cannot carry that. |
| begin | named in a line | Behind it, the trees begin. | You cannot carry that. |
| blossom | named in a line | A round bush covered in pink blossom. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| leaf | a thing of its own | A green leaf rises from the grass and floats up to a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| away | named in a line | It curves away behind the trees on the right. | You cannot carry that. |
| valley | named in a line | Beyond them, the valley ends. | The valley is too far away to reach. |
| deepen | named in a line | The stripes deepen into rose and purple. | That is too far away to reach. |
| stripes | a thing of its own | The stripes deepen into rose and purple. At last the day is ending. | They are too far away to reach. |
| stripe | named in a line | Stripes of colour fill the sky, one above the other. | The stripe is too far away to reach. |
| peep | named in a line | The stripes peep out from behind them. | That is too far away to reach. |
| flits | named in a line | A small bird flits across the sky. | That is too far away to reach. |
| chirp | named in a line | You hear a quick chirp as it passes. | That is too far away to reach. |

## tinbank (evening): Tin Box Bank

| Named | Kind | look | take |
|---|---|---|---|
| bank | named in a line | Across the water, the far bank is lined with long grass. | You cannot carry the bank. It stays where it is. |
| river | a thing of its own | The river, slow and smooth as glass here. The trees shine upside down in it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees on the left. A leaf drifts UP from the grass and catches on a twig. | You leave them growing, but you pick up a small fallen twig from under them. |
| water | a thing of its own | The river, slow and smooth as glass here. The trees shine upside down in it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rocks | a thing of its own | Two grey rocks, warm from the still sun. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| earth | named in a line | The earth round them is dry. | You pinch up a little earth, and fold it in a scrap of cloth. |
| trunk | named in a line | A tree trunk stands right behind them. | You cannot carry the trunk. It stays where it is. |
| hollow | named in a line | A little hollow on top holds a few dry leaves. | You cannot carry the hollow. It stays where it is. |
| moss | a thing of its own | Grey rocks under the trees. Moss grows on the shady side. | You pick a small tuft of moss. |
| crack | named in a line | A crack runs down the middle, packed with moss. | You cannot carry the crack. It stays where it is. |
| grass | a thing of its own | A sunny patch of short grass in the middle of the bank. | You pick a single long blade of grass. |
| lock | a thing of its own | A tin box with a number lock. | You cannot carry the lock. It stays where it is. |
| tight | named in a line | A lock on its front holds the lid tight shut. | You cannot carry the tight. It stays where it is. |
| box | a thing of its own | A tin box with a number lock. | You cannot carry the box. It stays where it is. |
| trail | named in a line | A wet trail in the grass leads back to the river. | You cannot carry the trail. It stays where it is. |
| lift | named in a line | The lid will not lift. | You cannot carry that. |
| patch | a thing of its own | A sunny patch of short grass in the middle of the bank. | You cannot carry that. It stays where it is. |
| west | a thing of its own | A path curves away west along the river, under the trees. | You cannot carry that. It stays where it is. |
| hide | named in a line | The trees hide where it goes. | You cannot carry that. |
| scrape | named in a line | Two long scrape marks run along it, side by side. | You cannot carry the scrape. It stays where it is. |
| east | a thing of its own | A path curves away east, past the grey rocks. | You cannot carry that. It stays where it is. |
| north | a thing of its own | A narrow path winds north toward the hills. | You cannot carry that. It stays where it is. |
| hills | a thing of its own | Brown hills roll along the back of the valley. | They are too far away to reach. |
| meet | named in a line | Three sandy paths meet on this bank, from the west, the north and the east. | You cannot carry that. |
| path | a thing of its own | Three sandy paths meet on this bank, from the west, the north and the east. | You cannot carry that. It stays where it is. |
| sand | named in a line | Sand and small stones. | You pinch up a little sand, and fold it in a scrap of cloth. |
| footprints | named in a line | Tiny bird footprints dot its edge. | You cannot carry the footprints. They stay where they are. |
| lay | named in a line | A pale mark in the grass where a pebble lay. | You cannot carry that. |
| drifts | named in a line | A leaf drifts UP from the grass and catches on a twig. | You cannot carry that. |
| twig | named in a line | A leaf drifts UP from the grass and catches on a twig. | You pick up a small fallen twig from the grass. |
| carpet | named in a line | Thick roots, and a carpet of old leaves. | You cannot carry the carpet. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. A leaf drifts UP from the grass and catches on a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| whisper | named in a line | The leaves whisper softly. | You cannot carry that. |
| roots | named in a line | Tiny roots hold it together. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| gaps | named in a line | Deep shade fills the gaps behind them. | You cannot carry the gaps. They stay where they are. |
| roof | named in a line | A green roof of leaves, thick and quiet. | You cannot carry the roof. It stays where it is. |
| branches | a thing of its own | A weeping tree, its long branches hanging down like a curtain. | You pick up a small fallen twig from the grass. |
| curtain | named in a line | A weeping tree, its long branches hanging down like a curtain. | You cannot carry the curtain. It stays where it is. |
| clump | named in a line | A clump of tall reeds stands at the river's edge. | You cannot carry the clump. It stays where it is. |
| reeds | a thing of its own | A clump of tall reeds stands at the river's edge. | You pull a loose strip from the end of a reed. |
| stems | named in a line | The stems are packed so tight you can barely part them. | You cannot carry the stems. They stay where they are. |
| valley | named in a line | Brown hills roll along the back of the valley. | The valley is too far away to reach. |
| stripes | a thing of its own | The stripes turn soft and dusky. The long afternoon is over. | They are too far away to reach. |
| afternoon | named in a line | The long afternoon is over. | That is too far away to reach. |
| swoops | named in a line | A bird swoops over the river and away. | That is too far away to reach. |
| flutter | named in a line | You hear the flutter of its wings. | That is too far away to reach. |
| wings | named in a line | You hear the flutter of its wings. | Those are the bird's wings. They stay with it. |
| lifts | named in a line | The lid will not lift. | You cannot carry that. |
| veins | named in a line | Its veins glow when the light shines through it. | You cannot carry the veins. They stay where they are. |

## portal (evening): The Portal Terrace

| Named | Kind | look | take |
|---|---|---|---|
| terrace | named in a line | The Portal Terrace. | You cannot carry the terrace. It stays where it is. |
| ring | a thing of its own | A tall ring of carved stone. Inside it, the air shimmers and hums. | You cannot carry that. It stays where it is. |
| shimmers | named in a line | Inside it, the air shimmers and hums. | You cannot carry that. |
| base | a thing of its own | Wide stone steps lead up to the portal. | You cannot carry that. It stays where it is. |
| shimmer | a thing of its own | The air inside the ring ripples like water standing up. It makes your skin tingle. | You cannot carry that. It stays where it is. |
| ripples | named in a line | The air inside the ring ripples like water standing up. | You cannot carry the ripples. They stay where they are. |
| tingle | named in a line | It makes your skin tingle. | You cannot carry that. |
| trees | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| portal | a thing of its own | A tall ring of stone. It hums. A log book hangs beside it. | You cannot carry the portal. It stays where it is. |
| grass | named in a line | The bottom step sits flat on the grass. | You pick a single long blade of grass. |
| stone | a thing of its own | A tall stone. Numbers are carved down one side. | You cannot carry the stone. It stays where it is. |
| earth | named in a line | It is sunk deep in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| groove | named in a line | Each number is cut into a little groove you can trace with a finger. | You cannot carry the groove. It stays where it is. |
| finger | named in a line | Your fingers tingle when you reach near it, so you pull them back. | That is your own finger. |
| book | a thing of its own | A big book rests on a wooden stand. It is shut. | You cannot carry the book. It stays where it is. |
| river | a thing of its own | The river, slow and wide. Only the stepping stones cross it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| goes | named in a line | On the far side, a sandy path goes on. | You cannot carry that. |
| them | named in a line | Your fingers tingle when you reach near it, so you pull them back. | You cannot carry that. |
| path | a thing of its own | A sandy path runs west along the bank. | You cannot carry that. It stays where it is. |
| south | named in a line | Past the stepping stones, a sandy path runs on to the south. | You cannot carry the south. It stays where it is. |
| water | a thing of its own | The river, slow and wide. Only the stepping stones cross it. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| picture | named in a line | It goes off the bottom of the picture. | You cannot carry the picture. It stays where it is. |
| bank | named in a line | Across the water, the grass of the south bank. | You cannot carry the bank. It stays where it is. |
| sand | named in a line | Hard sand, damp near the water. | You pinch up a little sand, and fold it in a scrap of cloth. |
| north | a thing of its own | A path winds away north across the meadow. | You cannot carry that. It stays where it is. |
| meadow | named in a line | A path winds away north across the meadow. | You pick a single long blade of grass. |
| branches | named in a line | The branches are knotted too tight to push through. | You pick up a small fallen twig from the grass. |
| damp | named in a line | Hard sand, damp near the water. | You cannot carry that. |
| lay | named in a line | A damp, pale patch where a stone lay. | You cannot carry that. |
| beyond | named in a line | Grass, and the river beyond. | You cannot carry that. |
| fleck | named in a line | One has a tiny shiny fleck in it. | You cannot carry the fleck. It stays where it is. |
| floats | named in a line | A leaf floats UP and settles on a branch. | You cannot carry that. |
| branch | named in a line | The branches are knotted too tight to push through. | You pick up a small fallen twig from the grass. |
| ground | named in a line | Gnarled roots grip the ground. | You cannot carry the ground. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| tree | a thing of its own | Old trees on the left. A leaf floats UP and settles on a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| dig | named in a line | Its roots dig into the bank. | You cannot carry that. |
| bark | named in a line | A slim birch tree with white bark. | A curl of bark is hanging loose. You peel it off gently. |
| paws | named in a line | Its brass paws rest firm on the grass. | Those are the cougar's paws. They stay with it. |
| tail | named in a line | Its tail curls round behind it, swinging slowly. | That is the cougar's tail. It stays with it. |
| cougar | a thing of its own | In the dusk the cougar's eyes glow green. It watches the portal. | You cannot carry the cougar. You leave it be. |
| clock | named in a line | You have not found that place yet. Walk into the mist. | That is part of the cougar. You leave it be. |
| darken | named in a line | The stripes darken to rose and deep blue. | That is too far away to reach. |
| stripes | a thing of its own | The stripes darken to rose and deep blue. Night is coming at last. | They are too far away to reach. |
| stripe | named in a line | Wide stripes of colour cross the sky, soft as a blanket. | The stripe is too far away to reach. |
| band | named in a line | Behind them, a band of purple. | The band is too far away to reach. |
| darts | named in a line | A bird darts past, high over the portal. | That is too far away to reach. |
| note | named in a line | It calls once, a short sharp note. | The note is too far away to reach. |
| drifts | named in a line | Soft clouds drift above the portal. | You cannot carry that. |
| leaf | a thing of its own | A leaf drifts up from the grass, slow and gentle. | You catch a leaf as it drifts past you. In your hand, it stays still. |

## pool (evening): The Still Pool

| Named | Kind | look | take |
|---|---|---|---|
| river | a thing of its own | The river runs slow and wide here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees on the left bank. A leaf drifts UP and settles on a twig. | You leave them growing, but you pick up a small fallen twig from under them. |
| after | named in a line | It blinks a moment after you do. | You cannot carry that. |
| crosses | named in a line | The old stone bridge crosses the river at the back. | You cannot carry that. |
| arch | named in a line | Under its arch, the slow river slides through. | You cannot carry the arch. It stays where it is. |
| slides | named in a line | Under its arch, the slow river slides through. | You cannot carry that. |
| bank | named in a line | Behind it, the far bank and its trees. | You cannot carry the bank. It stays where it is. |
| grass | named in a line | The far bank's grass is just behind it. | You pick a single long blade of grass. |
| stones | a thing of its own | Small grey rocks sit here and there in the grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| sand | named in a line | Packed sand with flat little stones. | You pinch up a little sand, and fold it in a scrap of cloth. |
| path | a thing of its own | A wide sandy path crosses the front and curls off toward the right. | You cannot carry that. It stays where it is. |
| roar | named in a line | The path runs west, toward a distant roar of water. | You cannot carry the roar. It stays where it is. |
| rock | a thing of its own | A grey rock on the river bank. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| flows | named in a line | The slow water flows behind it. | You cannot carry that. |
| crack | named in a line | A crack in it holds a sliver of moss. | You cannot carry the crack. It stays where it is. |
| sliver | named in a line | A crack in it holds a sliver of moss. | You cannot carry the sliver. It stays where it is. |
| pile | named in a line | A little pile of rough rocks beside the path. | You cannot carry the pile. It stays where it is. |
| them | named in a line | Behind them, the sandy path. | You cannot carry that. |
| petal | named in a line | Each petal is soft as paper. | You leave the flowers growing, but you pick up one fallen petal from the grass. |
| drifts | named in a line | A leaf drifts UP and settles on a twig. | You cannot carry that. |
| twig | named in a line | A leaf drifts UP and settles on a twig. | You pick up a small fallen twig from the grass. |
| rustle | named in a line | The leaves rustle, but no wind blows. | You cannot carry that. |
| bed | named in a line | A deep bed of old leaves. | You cannot carry the bed. It stays where it is. |
| leaves | a thing of its own | Old trees on the left bank. A leaf drifts UP and settles on a twig. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| birch | a thing of its own | A tall birch with smooth white bark. | You leave it growing, but you pick up a small fallen twig from under it. |
| water | a thing of its own | A small, still pool. The sky stripes shine in it. | You cannot carry the water. It stays where it is. |
| branches | named in a line | A weeping tree, its branches hanging low. | You pick up a small fallen twig from the grass. |
| land | named in a line | Past them, the land you cannot see. | The land is too far away to reach. |
| stripes | a thing of its own | The stripes are rose and plum now. The pool shows them too. | They are too far away to reach. |
| pool | a thing of its own | A small, still pool. The sky stripes shine in it. | You cannot carry the pool. It stays where it is. |
| copy | named in a line | The pool holds a copy of the sky. | The copy is too far away to reach. |
| bridge | a thing of its own | The old stone bridge crosses the river at the back. | It is far too big and heavy to lift. |
| glides | named in a line | A bird glides over the river. | That is too far away to reach. |
| leaf | a thing of its own | A leaf rises gently from the grass to a branch above. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| above | named in a line | A leaf rises gently from the grass to a branch above. | You cannot carry that. |
| trunk | named in a line | A trunk behind it, rough and brown. | You cannot carry the trunk. It stays where it is. |

## landing (evening): The Landing Field

| Named | Kind | look | take |
|---|---|---|---|
| grass | a thing of its own | A wide, open field of soft grass. You landed here. | You pick a single long blade of grass. |
| burrow | a thing of its own | The burrow sits quiet. Its digger is out in the last of the sun. | It stays where it is. |
| digger | a thing of its own | A small burrow in the grass. A furry digger sits outside it, in the sun. | You cannot carry the digger. You leave it be. |
| stones | named in a line | Loose, crumbly earth, full of little stones. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| mound | a thing of its own | The burrow sits quiet. Its digger is out in the last of the sun. | It stays where it is. |
| peeks | named in a line | A furry face peeks out of the burrow, blinks at you, then hides. | That is part of the digger. You leave it be. |
| hole | a thing of its own | The burrow sits quiet. Its digger is out in the last of the sun. | You cannot carry that. It stays where it is. |
| twitch | named in a line | Its whiskers twitch, though. | That is part of the digger. You leave it be. |
| paw | named in a line | It waves a paw. | That is the digger's paw. It stays with it. |
| earth | a thing of its own | Loose earth and pebbles, dug out and scattered round the burrow. | You pinch up a little earth, and fold it in a scrap of cloth. |
| rumbles | named in a line | Its tummy rumbles, though. | That is part of the digger. You leave it be. |
| rings | a thing of its own | The chalk rings glow pale in the dusk. The children of Tick Lane will be out to play soon. | You cannot carry the rings. They stay where they are. |
| children | named in a line | The children of Tick Lane will be out to play soon. | You cannot carry the children. They stay where they are. |
| fingers | named in a line | Chalk dust comes off white on your fingers. | Those are your own fingers. |
| ring | named in a line | Old chalk rings on the grass, one inside another. | You cannot carry the ring. It stays where it is. |
| ghost | named in a line | Grass with a ghost of white on it. | You cannot carry the ghost. It stays where it is. |
| trees | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You leave them growing, but you pick up a small fallen twig from under them. |
| path | a thing of its own | A sandy path runs across the front of the field. | You cannot carry that. It stays where it is. |
| field | a thing of its own | A wide, open field of soft grass. You landed here. | You cannot carry that. It stays where it is. |
| pebbles | a thing of its own | Loose earth and pebbles, dug out and scattered round the burrow. | You pick up a small grey pebble, and put it in your Bag. |
| sand | named in a line | Firm sand and little pebbles. | You pinch up a little sand, and fold it in a scrap of cloth. |
| pool | named in a line | The path runs west, toward a quiet pool. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| hills | a thing of its own | Rolling brown hills, far beyond the field. | They are too far away to reach. |
| drifts | named in a line | A leaf drifts UP from the grass and sticks to a branch. | You cannot carry that. |
| branch | named in a line | A leaf drifts UP from the grass and sticks to a branch. | You pick up a small fallen twig from the grass. |
| leaves | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| tree | a thing of its own | Old trees at the edge of the field. A leaf drifts UP from the grass and sticks to a branch. | You leave it growing, but you pick up a small fallen twig from under it. |
| carpet | named in a line | A soft carpet of brown needles. | You cannot carry the carpet. It stays where it is. |
| cones | named in a line | Little cones hang among the needles. | You cannot carry the cones. They stay where they are. |
| needles | named in a line | A soft carpet of brown needles. | You gather a few fallen pine needles from the ground. |
| curtain | named in a line | The older trees, behind the curtain of branches. | You cannot carry the curtain. It stays where it is. |
| clump | named in a line | A little clump of flowers beside the path. | You cannot carry the clump. It stays where it is. |
| dip | named in a line | A small dip on top holds a little dust. | You cannot carry the dip. It stays where it is. |
| dust | named in a line | Chalk dust comes off white on your fingers. | You pinch up a little earth, and fold it in a scrap of cloth. |
| afternoon | named in a line | The long afternoon has ended. | That is too far away to reach. |
| stripes | a thing of its own | The sky has gone dusky pink and violet. The long afternoon has ended. | They are too far away to reach. |
| mystery | named in a line | What lies behind the stripes is a mystery here. | The mystery is too far away to reach. |
| stripe | named in a line | What lies behind the stripes is a mystery here. | The stripe is too far away to reach. |
| flies | named in a line | A bird flies over the field. | That is too far away to reach. |
| trunk | named in a line | A brown trunk is behind it. | You cannot carry the trunk. It stays where it is. |

## cave (evening): The Cave Mouth

| Named | Kind | look | take |
|---|---|---|---|
| mouth | named in a line | The mouth of a cave, low and wide. | You cannot carry the mouth. It stays where it is. |
| cave | a thing of its own | A cave in the rock. Inside, it is black. | You cannot carry the cave. It stays where it is. |
| rock | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| floor | named in a line | The floor of the cave mouth is grey rock, worn smooth. | You cannot carry the floor. It stays where it is. |
| goes | named in a line | Behind it, the cliff goes up and up. | You cannot carry that. |
| hill | named in a line | The cliff goes back into the hill. | You cannot carry the hill. It stays where it is. |
| ground | a thing of its own | Dry, dusty ground with tufts of yellow grass. | You cannot carry that. It stays where it is. |
| stone | named in a line | Warmth comes up through the stone. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| crack | named in a line | Deep cracks run down it. | You cannot carry the crack. It stays where it is. |
| clock | a thing of its own | A cougar made of brass sits on the warm rock, as still as a statue. A small clock is set in its chest. It is not ticking. | You cannot carry the cougar. You leave it be. |
| chest | named in a line | A small clock is set in its chest. | That is part of the cougar. You leave it be. |
| paws | named in a line | Its brass paws rest on the rock. | Those are the cougar's paws. They stay with it. |
| ear | named in a line | Behind its ear is a small keyhole, shaped like a gear. | That is the cougar's ear. It stays with it. |
| keyhole | named in a line | Behind its ear is a small keyhole, shaped like a gear. | That is part of the cougar. You leave it be. |
| cougar | a thing of its own | A cougar made of brass sits on the warm rock, as still as a statue. A small clock is set in its chest. It is not ticking. | You cannot carry the cougar. You leave it be. |
| glass | named in a line | Through the glass in its chest, the clock is silent. | That is part of the cougar. You leave it be. |
| shade | named in a line | They feel warm, even in the shade. | You cannot carry the shade. It stays where it is. |
| flecks | named in a line | Little flecks in the stone sparkle. | You cannot carry the flecks. They stay where they are. |
| sparkle | named in a line | Little flecks in the stone sparkle. | You cannot carry the sparkle. It stays where it is. |
| heap | named in a line | A heap of rounded grey rocks on the dry ground. | You cannot carry the heap. It stays where it is. |
| far | named in a line | Behind them, the path toward the far river. | You cannot carry that. |
| river | a thing of its own | The river, far off. Here it runs slow and wide. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| boulder | a thing of its own | A big grey boulder at the front, half in the dry grass. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| grass | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You pick a single long blade of grass. |
| dust | a thing of its own | Dry, dusty ground with tufts of yellow grass. | You pinch up a little earth, and fold it in a scrap of cloth. |
| huddle | named in a line | Behind it, two smaller rocks huddle. | You cannot carry that. |
| hollow | named in a line | A smooth hollow on top, warm from the sun. | You cannot carry the hollow. It stays where it is. |
| pile | a thing of its own | A little pile of rough rocks near the front. | You cannot carry that. It stays where it is. |
| slopes | named in a line | The ground slopes up toward the cliff. | You cannot carry the slopes. They stay where they are. |
| cliff | a thing of its own | Grey rock rises high above the cave. Grass grows along the top. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| away | named in a line | The cliff curves away behind it. | You cannot carry that. |
| trail | named in a line | A trail of small dents where something walked. | You cannot carry the trail. It stays where it is. |
| valley | a thing of its own | Far hills and a long valley, soft and hazy. | It is too far away to reach. |
| haze | named in a line | More hills, fading into the haze. | The haze is too far away to reach. |
| fuzz | named in a line | A green fuzz of trees along their feet. | The fuzz is too far away to reach. |
| tree | a thing of its own | A twisted old tree grows from the rocks. | You leave it growing, but you pick up a small fallen twig from under it. |
| rocks | a thing of its own | A heap of rounded grey rocks on the dry ground. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| wall | named in a line | Behind it, the cliff wall. | You cannot carry the wall. It stays where it is. |
| trunk | named in a line | Its trunk curls round and round. | You cannot carry the trunk. It stays where it is. |
| bush | a thing of its own | A small bush with pink blossom. | You leave it growing, but you pick up a small fallen twig from under it. |
| sweet | named in a line | A sweet, faint smell. | You cannot carry the sweet. It stays where it is. |
| stripes | a thing of its own | The stripes over the cliff turn deep rose. The day is ending at last. | They are too far away to reach. |
| echoes | named in a line | Its cry echoes off the rock. | That is too far away to reach. |
| clouds | a thing of its own | White clouds float over the cliff. | They are too far away to reach. |

## ring (evening): The Ring of Stones

| Named | Kind | look | take |
|---|---|---|---|
| ring | a thing of its own | A ring of old grey stones around a flat patch of earth. | You cannot carry that. It stays where it is. |
| river | a thing of its own | The river runs slow and deep here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| stones | a thing of its own | Flat stones cross the river at the back, like a shelf. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| water | a thing of its own | The river runs slow and deep here. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| goes | named in a line | A path goes on, on the far side. | You cannot carry that. |
| them | named in a line | Water laps quietly in the gaps between them. | You cannot carry that. |
| ford | a thing of its own | Flat stones cross the river at the back, like a shelf. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| path | a thing of its own | Past the ford, a path climbs away north. | You cannot carry that. It stays where it is. |
| meadow | named in a line | It disappears into the meadow. | You pick a single long blade of grass. |
| post | a thing of its own | A short wooden post stands in the water, nearer the far bank. The little boat is tied to it. | It is too far away to reach. |
| bank | named in a line | A short wooden post stands in the water, nearer the far bank. | You cannot carry the bank. It stays where it is. |
| boat | a thing of its own | A little wooden boat, tied to a post in the water. The air round it shimmers, and it does not bob at all. A time spell holds it to its post. Its ropes are tied in knots. | You cannot carry the boat. It stays where it is. |
| road | named in a line | The air round it shimmers, like heat over a road. | The road is too far away to reach. |
| ropes | a thing of its own | A little wooden boat, tied to a post in the water. The air round it shimmers, and it does not bob at all. A time spell holds it to its post. Its ropes are tied in knots. | You cannot carry the ropes. They stay where they are. |
| bob | named in a line | The boat does not bob at all, not even a little. | That is too far away to reach. |
| box | named in a line | From the bank you can see a small tin box in the bottom of the boat. | The box is too far away to reach. |
| wheel | a thing of its own | A small water wheel, turned by the river. In its middle is a round white face with no hands. | You cannot carry that. It stays where it is. |
| churns | named in a line | Under the wheel, the river churns and splashes. | You cannot carry that. |
| trees | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You leave them growing, but you pick up a small fallen twig from under them. |
| paddles | named in a line | The paddles are wet, and green at the edges. | You cannot carry the paddles. They stay where they are. |
| fingers | named in a line | It barely tugs at your fingers. | Those are your own fingers. |
| patch | named in a line | A ring of old grey stones around a flat patch of earth. | You cannot carry the patch. It stays where it is. |
| sat | named in a line | Cool, packed earth, pale where a stone sat. | You cannot carry that. |
| earth | named in a line | A ring of old grey stones around a flat patch of earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| nest | a thing of its own | A big nest on the ground. It is full of pale eggs. | The eggs are safest in their nest. You leave them there. |
| ground | named in a line | A big nest of twigs on the ground. | You cannot carry the ground. It stays where it is. |
| eggs | a thing of its own | A big nest on the ground. It is full of pale eggs. | The eggs are safest in their nest. You leave them there. |
| twigs | a thing of its own | A big nest of twigs on the ground. Pale eggs lie in it, close together. | You pick up a small fallen twig from the grass. |
| shells | named in a line | The shells are thick. | You cannot carry the shells. They stay where they are. |
| tortoise | a thing of its own | A tiny tortoise sits by the nest, tucked in its shell. Rings on its shell look like a tiny clock with no hands. | You cannot carry the little tortoise. You leave it be. |
| shell | a thing of its own | A tiny tortoise sits by the nest, tucked in its shell. Rings on its shell look like a tiny clock with no hands. | You cannot carry the little tortoise. You leave it be. |
| peeks | named in a line | A small nose peeks out, then pulls back. | That is part of the little tortoise. You leave it be. |
| footprints | named in a line | Little footprints, all pointing to the river. | You cannot carry the footprints. They stay where they are. |
| sand | named in a line | Dry sand, far off. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bend | a thing of its own | Bushes and the bend of the river. No path goes on this way. | You cannot carry that. It stays where it is. |
| together | named in a line | Pale eggs lie in it, close together. | You cannot carry that. |
| grass | named in a line | Grass grows right up to the stones. | You pick a single long blade of grass. |
| dent | named in a line | A pale dent where a stone sat. | You cannot carry the dent. It stays where it is. |
| groove | named in a line | One has a smooth groove across it. | You cannot carry the groove. It stays where it is. |
| drifts | named in a line | Now and then a leaf drifts UP from the grass. | You cannot carry that. |
| carpet | named in a line | Thick roots under a carpet of leaves. | You cannot carry the carpet. It stays where it is. |
| leaves | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| gaps | named in a line | Water laps quietly in the gaps between them. | You cannot carry the gaps. They stay where they are. |
| pine | a thing of its own | A tall dark pine on the left edge. | You leave it growing, but you pick up a small fallen twig from under it. |
| needles | named in a line | Brown needles, soft underfoot. | You gather a few fallen pine needles from the ground. |
| away | named in a line | Past the ford, a path climbs away north. | You cannot carry that. |
| roots | named in a line | Thick roots under a carpet of leaves. | A thin root pokes out of the ground. You snap off a small sliver that was already loose. |
| stripes | a thing of its own | The stripes turn rose and dark blue. The day is turning at last. | They are too far away to reach. |
| peep | named in a line | The stripes peep out from behind. | That is too far away to reach. |
| skims | named in a line | A bird skims over the river and away. | That is too far away to reach. |
| flutter | named in a line | You hear a quick flutter. | That is too far away to reach. |
| floats | named in a line | A leaf floats up off the grass and settles high in a tree. | You cannot carry that. |
| tree | a thing of its own | Old trees on the left. Now and then a leaf drifts UP from the grass. | You leave it growing, but you pick up a small fallen twig from under it. |
| trunk | named in a line | A dark trunk stands behind it. | You cannot carry the trunk. It stays where it is. |
| gold | named in a line | Thin and green, with a gold tip. | You cannot carry the gold. It stays where it is. |

## rapids (evening): The Rapids

| Named | Kind | look | take |
|---|---|---|---|
| rapids | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| roars | named in a line | The water roars under and round them. | You cannot carry that. |
| foam | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| bank | a thing of its own | The far bank, green and quiet. A path runs along it from the bridge. | It is too far away to reach. |
| rushes | named in a line | The river rushes here, white and loud. | You cannot carry that. |
| thrown | named in a line | A leaf thrown in would be gone in a blink. | You cannot carry that. |
| blink | named in a line | A leaf thrown in would be gone in a blink. | You cannot carry that. |
| riverbed | named in a line | Under the white foam, the riverbed is a blur of rocks. | You cannot carry the riverbed. It stays where it is. |
| blur | named in a line | Under the white foam, the riverbed is a blur of rocks. | You cannot carry the blur. It stays where it is. |
| water | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| current | named in a line | The current is far too strong to reach under them. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| rock | a thing of its own | A big grey rock on the near bank, wet with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| spins | named in a line | Behind each rock, the water spins in a little whirl. | You cannot carry that. |
| whirl | named in a line | Behind each rock, the water spins in a little whirl. | You cannot carry that. |
| leaps | named in a line | A silver fish leaps out of the rapids and splashes back. | That is too far away to reach. |
| before | named in a line | It is back under the foam before you can look. | That is too far away to reach. |
| wave | named in a line | It vanishes behind a wave. | The wave is too far away to reach. |
| fish | a thing of its own | A silver fish leaps out of the rapids and splashes back. Sometimes it jumps tail first! | You cannot carry the fish. You leave it be. |
| path | a thing of its own | A sandy path runs along the near bank and stops by the reeds. | You cannot carry that. It stays where it is. |
| bridge | named in a line | A path runs along it from the bridge. | The bridge is too far away to reach. |
| roots | named in a line | Their roots are hidden in the far mud. | They are too far away to reach. |
| mud | named in a line | Their roots are hidden in the far mud. | You pinch up a little earth, and fold it in a scrap of cloth. |
| meadow | named in a line | Meadow, then hills, behind it. | It is too far away to reach. |
| river | a thing of its own | The river rushes here, white and loud. A leaf thrown in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| reeds | a thing of its own | Clumps of reeds stand on the far side, at the water's edge. | You pull a loose strip from the end of a reed. |
| races | named in a line | Behind it, the white water races past. | You cannot carry that. |
| hollow | named in a line | A small hollow on top holds a puddle of spray. | You cannot carry the hollow. It stays where it is. |
| puddle | named in a line | A small hollow on top holds a puddle of spray. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| slopes | named in a line | Behind it, the grass slopes down to the water. | You cannot carry the slopes. They stay where they are. |
| bushes | a thing of its own | Leafy bushes on the far bank. | You leave them growing, but you pick up a small fallen twig from under them. |
| trees | a thing of its own | Old trees on the far side, on the left. A leaf drifts UP from the grass and settles on a branch. | They are too far away to reach. |
| drifts | named in a line | A leaf drifts UP from the grass and settles on a branch. | That is too far away to reach. |
| grass | named in a line | Long grass and a few grey rocks. | You pick a single long blade of grass. |
| branch | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| leaves | a thing of its own | Old trees on the far side, on the left. A leaf drifts UP from the grass and settles on a branch. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| pine | a thing of its own | A tall dark pine on the right edge. | You leave it growing, but you pick up a small fallen twig from under it. |
| trunk | named in a line | Brown needles around its trunk. | You cannot carry the trunk. It stays where it is. |
| branches | named in a line | A leaf drifts UP from the grass and settles on a branch. | You pick up a small fallen twig from the grass. |
| earth | named in a line | Sunk deep in the earth. | You pinch up a little earth, and fold it in a scrap of cloth. |
| crack | named in a line | A crack across the top, full of dust. | You cannot carry the crack. It stays where it is. |
| pile | named in a line | A small pile of rough rocks near the front. | You cannot carry the pile. It stays where it is. |
| rocks | a thing of its own | Flat stones, half hidden in the foam. They wander across the rushing water. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| away | named in a line | The path runs east, away from the noise, toward still water. | You cannot carry that. |
| deepen | named in a line | The stripes deepen into dusk colours. | That is too far away to reach. |
| afternoon | named in a line | The afternoon is finally over. | That is too far away to reach. |
| roar | named in a line | The water roars under and round them. | You cannot carry the roar. It stays where it is. |
| stripes | a thing of its own | The stripes deepen into dusk colours. The afternoon is finally over. | They are too far away to reach. |
| neat | named in a line | Pink, lilac, blue and green, each stripe neat and wide. | That is too far away to reach. |
| wings | named in a line | You can barely hear its wings over the water. | Those are the bird's wings. They stay with it. |
| floats | named in a line | Across the water, a leaf floats up from the grass to a branch. | You cannot carry that. |
| trunks | named in a line | Brown needles around its trunk. | You cannot carry the trunks. They stay where they are. |

## rapidsFar (evening): The Rapids, far bank

| Named | Kind | look | take |
|---|---|---|---|
| bank | a thing of its own | A green, quiet bank above the rushing water. Long grass grows to the edge. | You cannot carry that. It stays where it is. |
| rapids | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| below | named in a line | The river rushes below you, white and loud. | You cannot carry that. |
| foam | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| path | a thing of its own | A grassy path runs east along this bank, toward the old bridge. | You cannot carry that. It stays where it is. |
| leaf | named in a line | A leaf dropped in would be gone in a blink. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| blink | named in a line | A leaf dropped in would be gone in a blink. | You cannot carry that. |
| jumps | named in a line | A silver fish jumps out of the foam and back in. | That is too far away to reach. |
| already | named in a line | Gone under the white water already. | That is too far away to reach. |
| wave | named in a line | It slips behind a wave. | The wave is too far away to reach. |
| fish | a thing of its own | A silver fish jumps out of the foam and back in. Once it leaps tail first! | You cannot carry the fish. You leave it be. |
| flash | named in a line | Its scales flash, though. | The flash is too far away to reach. |
| damp | named in a line | Cool earth, a little damp near the edge. | You cannot carry that. |
| meadow | named in a line | Behind you, the meadow rolls up toward the hills. | You pick a single long blade of grass. |
| hills | a thing of its own | Soft hills, far off. | They are too far away to reach. |
| grass | a thing of its own | A green, quiet bank above the rushing water. Long grass grows to the edge. | You pick a single long blade of grass. |
| seeds | named in a line | The grass is long and soft, full of little seeds. | You cannot carry the seeds. They stay where they are. |
| sink | named in a line | Their roots sink into soft mud. | You cannot carry that. |
| bridge | named in a line | A grassy path runs east along this bank, toward the old bridge. | You cannot carry the bridge. It stays where it is. |
| sand | named in a line | Flattened grass and a little sand. | You pinch up a little sand, and fold it in a scrap of cloth. |
| bushes | a thing of its own | Leafy bushes at the end of the bank. | You leave them growing, but you pick up a small fallen twig from under them. |
| rock | a thing of its own | A big grey rock across the water, dark with spray. | You find a small loose chip of stone on the ground, and put it in your Bag. |
| clump | named in a line | A big grey rock and a clump of reeds. | The clump is too far away to reach. |
| water | a thing of its own | The river rushes below you, white and loud. A leaf dropped in would be gone in a blink. | You cup some water in your hands. It runs out between your fingers. You would need something to carry it in. |
| trees | a thing of its own | Old trees stand on this bank, on the left. | You leave them growing, but you pick up a small fallen twig from under them. |
| leaves | named in a line | A leaf dropped in would be gone in a blink. | You catch a leaf as it drifts past you. In your hand, it stays still. |
| slips | named in a line | It slips behind a wave. | That is part of the fish. You leave it be. |
| stripes | a thing of its own | The stripes are rose and violet now. Evening has come. | They are too far away to reach. |
| froths | named in a line | Under it, the river froths. | That is too far away to reach. |
| swoops | named in a line | A bird swoops down over the foam and up again. | That is too far away to reach. |
| flap | named in a line | A quick flap, and it is gone. | The flap is too far away to reach. |
