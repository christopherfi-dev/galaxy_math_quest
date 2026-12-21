# Room hints, actions, bag and common controls

[Review guide](README.md) · [Original decisions](shared.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Arrival hint

> Earth needs pilots. Try the ship or explore.

**Keep** · clear · inviting · [layout.js 34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L34)

A first purpose and a choice are helpful. Jo is in view. Keep both options.

### 2 · Dining hint

> Bea keeps a mug here for every pilot.

**Keep** · clear · inviting · [layout.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L35)

Belonging gives the bow a point without telling the player to open it. Keep the clue.

### 3 · Survey hint

> Kit is on a lunch break. Sal left a jar here

**Keep** · clear · inviting · [layout.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L36)

Offers a social or investigative route. Both people have something to do. Retain both routes.

### 4 · Launch hint

> The practice cannons are next to the flight desk.

**Revise** · clear · flat · [layout.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L37)

It points to equipment but gives no reason to take care. Introduce Nia’s safety question.

**Try**  
Nia wants to see when you can hold your fire. Try the practice cannons.

### 5 · Navigation hint

> Pilots plan routes here. The lift carries supplies to Power.

**Keep** · clear · useful · [layout.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L38)

Gives the lift a destination without prescribing a load. Keep.

### 6 · Shield hint

> The crew tests shields here. Look closely at the equipment.

**Revise** · clear · flat · [layout.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L39)

A generic instruction gives no new clue after entering. Mention the immediate problem.

**Try**  
A mechanic needs to switch off part of a shield. Can you keep the ship safe?

### 7 · Engine hint

> Talk to Pip or look for Pip under Actions.

**Keep** · clear · useful · [layout.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L40)

The redundant name is worth it if a child misses the mechanic in the scene. Keep the alternate control route.

### 8 · Weapons hint

> Count the supplies or practise aiming.

**Revise** · unclear · flat · [layout.js 41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L41)

Counting alone hides the impact of one spare and aiming sounds like the other room. Place the model at the centre of both activities.

**Try**  
Try firing one cannon on the model ship. What happens to the ship?

### 9 · Power hint

> The crew keeps the lights and air on.

**Revise** · clear · flat · [layout.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L42)

Real stakes, but no invitation to look for a fault. Ground a question in the equipment. Check the repaired state too.

**Try**  
Which machines need power to keep the air moving?

### 10 · Trophy Room hint

> Look at the old photos. Who has been here before?

**Keep** · clear · inviting · [layout.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L43)

A genuine question prompts comparison with people the child knows. Keep owner identification optional.

### 11 · Crawl Tunnel hint

> Small boots have been here.

**Keep** · clear · inviting · [layout.js 44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L44)

A trace is an invitation rather than an order. Avoid promising Lou owns the prints. Keep the mystery.

### 12 · Old Store hint

> Someone kept more than spare parts here.

**Keep** · clear · inviting · [layout.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L45)

A reason to look again that leaves the curtain to the child. Keep.

### 13 · Actions names

> parcel, lunch, card, ship, jo, note, crates, map, gauge, lock, desk, trolley, jar, star map

**Revise** · unclear · useful · [layout.js 54,105-108](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L54)

The singular crate and plural crates are easy to mix up. Map conflicts with the deck map. A lock suggests a door and jo loses its capital. Distinguish the physical objects and test typed aliases before renaming.

**Try**  
crate on floor · stack of crates · flight map · practice cannons · Jo

### 14 · Dock after push

> The crate is beside the steps.

**Keep** · clear · useful · [layout.js 86](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L86)

Confirms a changed location even on return. Keep.

### 15 · Look under mugs

> The star mug says “Jo”. The one with dots says “Bea”.

**Keep** · clear · inviting · [layout.js 109](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L109)

An alternate action reveals the same identities as examining the mugs. Keep the correspondence through both routes.

### 16 · Passages

> blue door, footprints, crate, The way is closed.

**Verify** · unclear · useful · [layout.js 117-118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L117)

A generic block explains less than the cargo or key dialogue. Some paths have their own handlers. Check the fallback after using Look on each gate.

**Try**  
The door is shut. I wonder what fits here.

### 17 · Survey / Old Store

> grille, vent, panel, A metal grille.

**Revise** · unclear · flat · [layout.js 133-134](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L133)

The noun is difficult to match with the flapping scrap. The detailed line is much stronger. Prefer a physical description alongside the name.

**Try**  
A metal cover with narrow gaps.

### 18 · Station and fallback

> KIS Station, Look around.

**Keep** · clear · useful · [layout.js 137,145](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L137)

The name orients. Each current room already supplies its own hint. Keep the short name. Reserve the fallback for authoring.

### 19 · Call Control

> To talk to Sal, tap the jar. For an engine, meet Pip…

**Keep** · clear · useful · [layout.js 139-144](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/layout.js#L139)

This is requested help. Room and progress determine the reply. Once the jar has been seen, the engine clue can replace Sal’s reminder. Keep the first clue and check later calls after a detour.

### 20 · Close-up controls

> Look closer, Back to the room, Leave, Maybe later, Close

**Keep** · clear · useful · [connect.js 7,12,77](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L7)

One return route remains available without duplicating several buttons. Some activities supply their own exit. Keep.

### 21 · Actions after changes

> my mug, parcel, steps, crate, switch, poster

**Revise** · clear · inviting · [connect.js 26](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L26)

Returning children can recognise a choice or a change. Crate remains ambiguous before pushing. Keep the change. Differentiate the loose crate.

**Try**  
crate on floor

### 22 · Idle sentinel

> Tap something you notice.

**Unused** · clear · useful · [connect.js 65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L65)

Intercepted by the wrapper, so it cannot teach a child to explore. Do not rely on it as an instruction.

### 23 · Secret ladder after discovery

> The ladder leads up to Survey. The ladder leads down to the Old Store. Climb up, Climb down

**Revise** · clear · inviting · [connect.js 84-85](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L84)

Names the destination and leaves control over the shortcut. Use the full Survey room name consistently.

**Try**  
The ladder leads up to the Survey Room.

### 24 · Survey before discovery

> A scrap of paper flaps in the breeze. The grille opens from the other side.

**Revise** · clear · inviting · [connect.js 86](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L86)

Points to a mystery. The second sentence assumes hidden knowledge and the paper may look collectible. Show how the cadet learns what is stuck.

**Try**  
The paper flutters in the breeze. You can’t reach the handle from this side.

### 25 · Old Store before discovery

> yellow handle, Lift the yellow handle, Cool air rushes in. Muddy boot prints go up the ladder.

**Keep** · clear · inviting · [connect.js 87-91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L87)

The sensory change rewards a choice. The child can still leave before climbing. Keep the two decisions.

### 26 · Bag tool selected

> Tap a person or thing · Cancel ×

**Verify** · clear · useful · [connect.js 101,103-109](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L101)

Names the selected item and permits a change of mind. Joining two items can take an extra Use. Check whether Use followed by another Use is understood.

### 27 · Bag after a gift

> Jo’s moon card. It’s yours now.

**Keep** · clear · inviting · [connect.js 113-114](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L113)

The changed ownership acknowledges honesty. Quest sorting changes only for mustard. Keep the ownership reminder. Do not reveal the owner early.

### 28 · Station map

> Close the map. Walk through a door.

**Keep** · clear · useful · [connect.js 184](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L184)

Answers a real travel misconception. It is an appropriate short instruction. Keep.

### 29 · Typed actions and picture names

> look under wing, wall display, parts display

**Keep** · clear · useful · [connect.js 193-213](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L193)

These aliases let a child act on observed shapes without knowing hatch or exhibit. Retain aliases in command handling.

### 30 · Blocked Power lift

> The lift needs cargo. The trolley is by the back wall.

**Keep** · clear · inviting · [connect.js 249](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/connect.js#L249)

Names the obstacle and points to a tool, leaving load choice open. Keep.

### 31 · Reading wait

> Read… and Leave

**Keep** · clear · useful · [room-controls.js 66,87](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/room-controls.js#L66)

Wait cue is brief. A child still needs an exit when a decision can wait. Retain the reading guard and visible exit.

### 32 · Hint, Mission and calls

> Goodbye, Control out.

**Keep** · clear · useful · [shell.js 35-42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L35)

A predictable call ending. Text varies by local mission. Keep.

### 33 · Map and legend

> Door to, Locked door, rooms visited, You are in the, Visited, Unvisited, ★

**Revise** · unclear · inviting · [shell.js 59-64,75-85](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L59)

A map star after scanning is exciting but missing from the legend. A pupil could expect a card or a completed job. Explain a star only after enabling it.

**Try**  
★ Something here is waiting to be found.

### 34 · Recovery examples

> Try again, Leave, Simulate a setback, You step back.

**Unused** · clear · useful · [shell.js 95-112](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L95)

Fallback for the shared starter. No KIS setback fixture is present. Exclude from active count.

### 35 · Command ambiguity

> Which thing? Tap it in the room.

**Verify** · clear · useful · [shell.js 165-177](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L165)

Provides an alternative when typed words fail. The player may have followed the shipped push crate example. Check that every suggested command works.

### 36 · Look under or behind, sit and give

> You find nothing… You can’t do that with the…

**Revise** · unclear · flat · [shell.js 179-184](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L179)

A guessed noun can produce awkward wording for a person or make a real clue sound absent. Check the target-specific route first and avoid “the” before people.

**Try**  
Try looking at it from another side.

### 37 · Unavailable action

> That won’t work here.

**Revise** · clear · flat · [shell.js 185-192](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L185)

Honest but does not distinguish a wrong action from the wrong target. Give an observable reason after a repeated failure.

**Try**  
What else could you try with it?

### 38 · Picking actions

> Tap one thing in the room. Choose a word or tap the picture.

**Revise** · clear · useful · [shell.js 229,261](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L229)

Explains the two control paths. The × can be easy to overlook. Give the cancellation a spoken name.

**Try**  
Cancel action

### 39 · Actions tray

> Actions, Choose something from your bag, Your bag is empty.

**Keep** · clear · useful · [shell.js 239-250,269](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/shell.js#L239)

The KIS inventory intercepts Use, Give and Put before the generic picker. Tray title stays familiar. Keep. Judge empty Bag from the visible guest panel.

### 40 · Recoverable items and gifts

> Ask for it back, Let them keep it, Pick up, Leave it here, Give it

**Verify** · clear · useful · [items.js 85,102-106,119-125](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/items.js#L85)

Shared placement controls. KIS has a custom Bag and its own conversations for giving mustard and the card. Check typed routes separately before using these lines for Jo or Kit.

### 41 · Bag protection and floor

> Keep the…, Stop walking first, Tap it to pick it up again, Walk a few steps first.

**Verify** · clear · useful · [items.js 132-143](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/items.js#L132)

Directions preserve ownership and explain occupied floor. Availability varies with item and command. Verify whether Drop is actually offered in KIS before mentioning it to children.

### 42 · Typed item ambiguity

> Which one? Cancel, You can’t find that here.

**Revise** · unclear · useful · [items.js 182-188](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/items.js#L182)

A short choice works with visible options. On its own the miss gives little direction. Repeat the object name where possible.

**Try**  
Try a name from the Here list.

### 43 · Developer exceptions

> Unknown save, Bad geometry and other assertions

**Unused** · clear · useful · [world.js 17-148,233,290-321](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/world.js#L17)

Programmer validation. No story speech. Exclude from room dialogue.

### 44 · Blocked transfers

> That item is no longer in your bag. Choose who to give it to. They hand it back to you.

**Keep** · clear · useful · [world.js 176-182](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/world.js#L176)

The item’s fate is clear. Generic refusals have little voice compared with KIS character replies. Keep as fallback only.

### 45 · Placement failure

> There is no place to put it there. Try … instead. That place is already in use.

**Revise** · unclear · flat · [world.js 184-188](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/mechanics/world.js#L184)

The location is vague. The specific preposition hint gives a testable next step. Prefer a named surface to “it there”.

**Try**  
There’s no room for that here.

### 46 · Touch typing

> Small keyboard, move me, Big keys, rub out, space, Do it, Type a command, Hide keyboard

**Verify** · clear · useful · [KIS-Cadet.html 2721,21817-21825,22629-22642](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L2721)

Relocatable keys, touch choice and a clear way out. “Command” is a tougher word for a new reader. Test a natural verb with a young reader.

**Try**  
Type an action

### 47 · Action example

> like: push crate, What do you do?, Small keys, Do it

**Revise** · conflicts · flat · [KIS-Cadet.html 2748-2750](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L2748)

Reveals the crate secret even if the player never tries it. Push is missing in the active parser. An example that fails undermines discovery. Use a real action with no spoiler.

**Try**  
Try “look at ship”

### 48 · Mission and menu labels

> Your KIS mission, Your ship and cadet, Your cards, Your word book, Mission

**Verify** · clear · useful · [KIS-Cadet.html 2745,2763-2768,10339-10340,3725-3727](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L2745)

The host replaces Tally’s mission function and heading. Review the visible brief and screen reader name together. Keep KIS identity. Check if the second Mission button changes anything.

### 49 · More tray

> More, My ship, My cards, Word book, Teacher, Sound and Music on or off, KIS Station

**Verify** · clear · useful · [KIS-Cadet.html 2760,22383-22384](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L2760)

Useful destinations and unmistakable toggles. A teacher entry visible to a child may cause an accidental detour. Verify the intended teacher boundary separately. No teacher action in this test.

### 50 · Commands and directions

> Do, Here, Go, Look, Look in, Look under, Look behind, Take, Open, Sit, Put, Give, Use, Hint, West, East, North, South

**Verify** · unclear · useful · [KIS-Cadet.html 3627-3630,3774-3787](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L3627)

The child can name a person or item without spelling. Two Go labels and commands with no valid targets are easy to misread. Test whether a player can use the two rows without guidance. Keep tap alternatives.

**Try**  
Which way?

### 51 · Reading guard

> Read…, Next, OK, Go on, page of pages

**Keep** · clear · useful · [KIS-Cadet.html 3647-3650,3662](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L3647)

Brief, reversible pace cue. An OK only acknowledges the line. It does not mean the child knows the goal. Keep short controls. Test understanding separately.

### 52 · Word book

> My word book, Your word book is empty. When someone gives a name to something you just did, it goes in here. Close

**Verify** · unclear · flat · [KIS-Cadet.html 3685-3723](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L3685)

The promise is abstract and a fresh book is empty. The inherited dictionary does not establish which jobs add words. Verify a real word entry per lesson before promising it.

**Try**  
Your word book is empty. You can check again after training.

### 53 · Bag with no items

> Bag, Inventory, Your things, Empty. Find things and take them.

**Revise** · unclear · flat · [KIS-Cadet.html 3788-3791,3883-3888](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L3788)

Three names for one bag plus a command to collect things without a reason. Use the same name as the button and make collecting optional.

**Try**  
Your bag is empty. You can carry things you choose to keep.

### 54 · Bag with items

> Look, Use, Put, Drop, Give, Back, Page, Next, Close, Quest things, Other things

**Revise** · unclear · useful · [KIS-Cadet.html 3887-3894](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L3887)

Only actions present on a record are shown. KIS exposes Look and Use, even for a gift. A child may look for Give after tapping Give. Check gift selection from the actual tray. Use the known owner only after discovery.

**Try**  
Choose an item to see what you can do with it.

### 55 · Auto responses

> Leave it here, You can come back for it, Not now

**Keep** · clear · inviting · [KIS-Cadet.html 13136-13143](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13136)

The extra exit preserves agency but it can change which choices appear in the source. Test visible buttons. Keep the promise where the object remains.

### 56 · Map and camera

> Map, Station map, Close map, Zoom +, Full room

**Keep** · clear · useful · [KIS-Cadet.html 13224-13227,18870-18872](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L13224)

Consistent way to recover a room view. Generic Tally heading is replaced at render time. Keep.

### 57 · Bottom controls

> Bag, Call Control, Hint, Actions, Close, More options, Pick up

**Verify** · clear · useful · [KIS-Cadet.html 22627-22642](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L22627)

Reliable destinations. A child can choose a clue without asking an adult. An icon alone makes the ship and card menus hard to find. See whether a child can reopen the cards from scratch.
