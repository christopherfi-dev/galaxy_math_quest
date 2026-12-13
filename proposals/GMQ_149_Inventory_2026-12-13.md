# 149: the inventory (13 December)

[Marc, 13 December: "Inventory button. Could fill the page. Possible quest items. Random things. Each with a small description."]

## What it is

- **The button.** An Inventory button sits first in the Bag row. It, and the words "inventory", "bag" or "i", open the inventory.
- **The picture.** What you carry fills the picture: one card for each thing, 9 a page on an iPad and 6 on a phone, with Back and Next.
- **A tap.** Tapping a thing shows its description, large, at the top of the picture.
- **The desk.** The desk holds only buttons: Look, Use, Drop where that world lets you drop, Give on Tally when the Chief is there, the page buttons, and Close.
- **Two groups (Marc's pick B, 13 December).** "Quest things" come first, then "Other things" [Proposal: the names; Marc may rename]. A thing starts in Other things. It joins Quest things once the story asks for it, or once it is used in a quest, and stays there.
  - **The new flag.** The worlds keep no fact like this, so one flag is added: `S.invQ`, the list of things that have joined.
  - **Asked for:** a line the game says names the thing inside a person's words ("..."), or in a sentence with need, bring, fetch, borrow, lost, missing or want. Example: the Measuronian's "May I borrow your ship's ruler?" moves the ruler.
  - **Used in a quest:** the child uses, gives or shows the thing (typed, or Use and Give here), and a quest step follows within three commands: a log line, a card, a task or a ship part.
  - **A weakness to check:** a sentence such as "You do not need it" would also move a thing.
- **The button.** It comes with the first thing carried, so an empty Bag row stays one line of text. The words always work.

## Where each world keeps its things (one adapter each, `INVW`)

- **Chronosia's samples (`C().samp`, on Chronosia, 150).** Names: `cpSampName`. Looks: `cpSampLook`. Use: `cpSampBag`. Drop: `cpSampDrop`. They stay in Other things unless a quest uses them.
- **Things that travel (`S.inv`).** The station, the small worlds, Voltara, Chronosia, Brindaro, Xylophora's finds (sand, the leaf-print stone) and Stardust's spring. Description: `ITEM_LOOK`.
- **Tally Station (`S.tally.pocket`).** Name: Tally's own. Description: written for 149, below, because Tally only says "A ... is in your Bag." Use opens Tally's own bag choices (`tBagItem`).
- **Xylophora's square leaves (`S.xy.bag`, a count).** One card: "Square leaves × n".
- **Ossaline (`S.oss.bag`, in Ossaline).** Names: `OSITEM`. Use: `osBagItem`.
- **Tamber (`S.tam.bag`, in Tamber).** Names: `tmItemName(k)`. Descriptions: Tamber's own lines, `TMSAMPLELOOK` for the 148 samples (a pinch of frost, a smear of sap, a chip of stone and the rest) and `TMVIS`, found by `tmBase(k)` in any room. Use: `tmBagItem(k)`. The Tamber builder needs to keep these five names working: `S.tam.bag`, `TMITEM` (through `tmItemName`), `TMSAMPLELOOK`, `TMVIS` with `tmBase`, and `tmBagItem`.
- **Orrindell (`S.orr.bag`, in Orrindell).** Names: `orItemName(k)`. Descriptions: `ORVIS` in any room. Use: `orBagItem(k)`.

## Descriptions written for 149 (DRAFT; whole sentences)

The thing's own look line is used wherever one exists. These are the ones that had none.

### Tally (47)

- **Station Handbook** (`handbook`): This is the Station Handbook. It tells new crew how Tally Station works.
- **spare battery** (`battery`): This is a spare battery. It hums in your hand.
- **key card** (`keycard`): This is a key card. It says NOK.
- **walking stick** (`stick`): This is a walking stick. It is smooth where a hand holds it.
- **first-aid kit** (`firstaid`): This is a first-aid kit. It has a red cross on its lid.
- **cocoa tin** (`cocoa`): This is a tin of cocoa. Its label says: "For the crew's big night."
- **apple seeds** (`seeds`): This is a small packet of apple seeds.
- **station badge** (`badge`): This is a shiny station badge. Mop found it in a grate.
- **half a star map** (`mapA`): This is half of a star map. The other half is missing.
- **the other half of the map** (`mapB`): This is the other half of the star map.
- **three presents** (`presents`): These are three wrapped presents. A birthday card for Nok is with them.
- **Ravi's recorder** (`recorder`): This is Ravi's recorder. It keeps sounds, so you can play them again.
- **Teo's card** (`teo`): This is Teo's best card. A note is written on its back.
- **Ada's card** (`ada`): This is Ada's best card. A note came with it.
- **Ravi's card** (`ravi`): This is Ravi's card. A note came with it.
- **Nok's cup** (`cup`): This is Nok's grey cup.
- **bag of dried peas** (`peas`): This is a bag of dried peas.
- **the Chief's diary** (`diary`): This is the Chief's diary.
- **Ada's note** (`note`): This is a note from Commander Ada.
- **watering can** (`can`): This is a watering can from the Greenhouse.
- **the Chief's clipboard** (`clipboard`): This is the Chief's clipboard. Her lists are on it.
- **spare space suit** (`suit`): This is a spare space suit. It is white, with orange knee pads.
- **square leaf** (`leaf`): This is a square leaf from Xylophora. It is 2 squares by 2 squares.
- **two empty vitamin bottles** (`vitamins`): These are two empty vitamin bottles. They do not rattle.
- **an empty Vitamin C bottle** (`vitaminC`): This is an empty Vitamin C bottle.
- **a little tray** (`tray`): This is a small flat tray. It is empty.
- **a pair of slippers** (`slippers`): This is a pair of pale grey slippers.
- **another pair of slippers** (`slippers2`): This is another pair of pale grey slippers.
- **a small mug** (`mug2`): This is a small mug.
- **a little plant in a pot** (`plant`): This is a little green plant in a pot.
- **a tin from the Galley** (`tin2`): This tin comes from the Galley shelves.
- **a spare boot** (`boot`): This is a spare boot. Its other half is gone.
- **a blue work glove** (`glove`): This is a blue work glove. There is only one.
- **a bolt** (`bolt`): This is a metal bolt.
- **a woolly sock** (`sock`): This is a woolly sock. Someone knitted it by hand.
- **Ravi's headphones** (`headphones`): These are Ravi's headphones. He wears them by the radio.
- **a roll of tape** (`tape`): This is a roll of tape.
- **safety goggles** (`goggles`): This is a pair of safety goggles.
- **a gardening glove** (`gardenGlove`): This is a gardening glove. It is stiff with dry soil.
- **Ravi's puzzle book** (`puzzles`): This is Ravi's puzzle book.
- **Nok's half-knitted hat** (`hat`): This is a hat that Nok is knitting. It is only half done.
- **a yo-yo** (`yoyo`): This is a yo-yo on a string.
- **an oily rag** (`rag`): This is an oily rag. You hold it by one corner.
- **a rubber duck** (`duck`): This is a little rubber duck. It squeaks.
- **a wooden spoon** (`spoon`): This is a wooden spoon.
- **Teo's toy rocket** (`rocket`): This is Teo's toy rocket. Something is written on its side in pen.
- **a joke book** (`jokes`): This is a joke book. It is full of space jokes.

### Tamber (4)

- **a glowing lantern** (`lantern_full`): The lantern glows a soft gold. It is warm in your hands.
- **a few of Fessk's grains** (`grains`): You hold a few of Fessk's grains in your hand.
- **a short channel piece** (`piece_q`): This is a short piece of stone channel.
- **weight stones** (`stones`): These are weight stones. They are smooth and heavy.

### Orrindell (7)

- **the corner glass** (`corner_glass`): This is a piece of glass from a corner of the Long Window.
- **the panel page** (`panel_page`): This is a page that shows the panels of the Long Window.
- **the Long Window, wrapped** (`long_window`): This is the Long Window. It is wrapped up so it will not break.
- **four coils of binding cord** (`coils`): These are four coils of binding cord.
- **four panes of glass** (`panes`): These are four panes of glass.
- **Tib's glove** (`glove`): This is Tib's glove.
- **a toy reed skeeler** (`toy_skeeler`): This is a little toy skeeler made of reed.

### Ossaline (6)

- **a gatherer's strip** (`strip`): This is a gatherer's strip. Its colours go grey, white, green, orange and yellow, then start again.
- **crossing boots** (`boots`): This is a pair of crossing boots.
- **spout-bread** (`bread`): This is a piece of spout-bread.
- **a small crossing boot** (`lostboot`): This is a small crossing boot. Somebody lost it.
- **an empty water skin** (`skin`): This is an empty water skin.
- **a full water skin** (`skin_full`): This is a full water skin. It is heavy and cool.

## Left as they are

- Some of the other worlds' own look lines start with a fragment, for example Tamber's "A small chip of hardened glowsap." and Orrindell's "A thick piece of blue glass...". Those lines belong to the Tamber and Orrindell builders.
- Tally's "Some apple seeds is in your Bag." is Tally's own line (grammar: "are").
