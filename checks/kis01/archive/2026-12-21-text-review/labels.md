# Room names, object labels and fallback wording

[Review guide](README.md) · [Original decisions](labels.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Station map · Arrival and main hall

> Arrival Dock · Dining Hall

**Keep** · clear · useful · [rooms.js 3,49,59,65,70-71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L3)

The ship and breakfast give each name a visible reference. The same names locate the cadet and identify destinations in spoken door labels. Keep both names on the map and in directions.

### 2 · Station map · East passage

> Survey Room · Launch Bay

**Keep** · clear · useful · [rooms.js 3,49,59,65,70-71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L3)

The names help a child follow directions to Kit or the practice stand. Either destination can be visited before hearing its purpose. Retain the room names. Pair directions with a person or object, especially for Survey.

### 3 · Station map · Training bays

> Engine Bay · Shield Bay · Weapons Bay · Navigation Bay · Power Bay

**Keep** · clear · useful · [rooms.js 4,49,59,65,70-71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L4)

Each part has an obvious home. The names alone cannot tell a pupil that one Engine task is in Survey or where the practice cannons are. Keep the headings. Say which room an off-site task is in when a child asks.

### 4 · Station map · Hidden routes

> Trophy Room · Crawl Tunnel

**Keep** · clear · inviting · [rooms.js 4,61,72-73](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L4)

Only visited hidden rooms enter the deck map. The names become waypoints for returning to a discovery without giving away the doors. Keep the first encounter with the blue door and the steps independent.

### 5 · Station map · Hidden room beyond the trail

> Old Store

**Revise** · unclear · useful · [rooms.js 4,61,72](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L4)

A child who follows the footprints could read Store as a shop. A chest, cable and curtain give little sign that anything is for sale. Name the room for storage in the map and ladder directions if the word causes confusion.

**Try** Old Storeroom

### 6 · Archived task table · Arrival Dock

> Shield · Shield Calibration · Shield mat · Can you protect all five sides? Share all the tokens equally. How many go on each side?

**Unused** · unclear · useful · [rooms.js 5-6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L5)

This combines a repair and a sharing exercise. The ship opens its own choices in arrival.js and the mat is optional. Judge the promise to help Shuttle 3 separately from practice with the mat.

### 7 · Archived task table · Shield Bay

> Shield · Asteroid Field · Rock screen · Each rock needs one shield cell. How many cells will stop this wave?

**Unused** · clear · inviting · [rooms.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L7)

The threat gives the sum a point. The connected rock screen goes straight to inspectShield, so this prompt never explains the later change of shape. Check the last two arrays in the working activity.

### 8 · Archived task table · Shield Bay

> Shield · Energy Grid · Shield sections · One section broke. Share the same cells between the working sections. How many in each now?

**Unused** · conflicts · useful · [rooms.js 8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L8)

A broken section gives a simple reason to share. The active grid takes a section out for work and asks about the increase as well. This preview cannot teach that step. Keep the live backup instructions and each ship’s starting quantities separate.

### 9 · Archived task table · Engine Bay

> Engine Core · Engine Plugs · Engine sockets · Each socket needs a plug of the same shape. How many of each kind do we need?

**Unused** · clear · useful · [rooms.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L9)

A clear matching rule. The live inspection and order form supply their own questions. This copy never guides the trial fit. Judge the test light, marks and trial order at the actual panel.

### 10 · Archived task table · Engine Bay

> Engine Core · Heat Scan · Cooling pipes · Make a bar for each pipe. Which one needs the most water? How many more drops does it need than the other pipe on the gauge?

**Unused** · unclear · useful · [rooms.js 10](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L10)

The difference needs a named second pipe. This old prompt offers no way to choose one of three others. The live instrument names both. Keep the two actual pipe names in the scale question.

### 11 · Archived task table · Survey Room

> Engine Core · Star Map · Practice sky · How many drops of water will keep the engine cool? Fly three routes to finish one Engine task.

**Unused** · clear · useful · [rooms.js 11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L11)

The distinction between routes and tasks is useful. The guest calls inspectStars before this preview, so no child can rely on this row for that distinction. Look for it in the flight and return text.

### 12 · Archived task table · Launch Bay

> Weapons · Weapons Coding · Practice cannon lock · Light every odd number. What sign appears on the lock?

**Unused** · clear · inviting · [rooms.js 12](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L12)

A hidden sign could invite a guess, but the guest opens Nia’s stand. This is no advance clue to the V. Evaluate odd recognition and any proposed moving trial at the stand itself.

### 13 · Archived task table · Weapons Bay

> Weapons · Ammo Count · Supply racks · The cannons fire in pairs. Which racks need a spare?

**Unused** · clear · useful · [rooms.js 13](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L13)

The pairing question is useful. It is bypassed by inspectRacks, so the word racks here cannot help a child identify Supply counter in Actions. Use the same object name in the live list and pairing task.

### 14 · Archived task table · Weapons Bay

> Weapons · Target Practice · Target wall · Add each hit to your score. Stop on an even number from 32 to 40. Both ends count.

**Unused** · clear · useful · [rooms.js 14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L14)

The range includes both endpoints. This explicit reminder is absent from the route through inspectTarget. The wall supplies its own rule. Check both endpoints and the reason for equal shares on the actual wall.

### 15 · Archived task table · Navigation Bay

> Navigation · Fuel Calculation · Fuel gauge · Try all five routes. Which one leaves the most fuel when you land?

**Unused** · clear · inviting · [rooms.js 15](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L15)

Landing with fuel gives the comparison a purpose. The simulator opens through inspectFuel and supplies its own invitation. Check where the child learns to compare fuel remaining.

### 16 · Archived task table · Navigation Bay

> Navigation · Coordinate Plotting · Flight map · Follow the moves for each day. Mark where you stop. Where is the hidden star?

**Unused** · conflicts · useful · [rooms.js 16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L16)

The paper search uses days. The active flight map follows Scout’s monthly photos, which give a different reason to plot the route. Keep the actual time period and Scout’s unanswered message in view.

### 17 · Archived task table · Navigation Bay

> Navigation · Cargo Load · Cargo trolley · Pack 7 crates. Take both starred crates. The lift needs exactly 30 tons.

**Unused** · clear · useful · [rooms.js 17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L17)

The constraints are precise. The cargo key still routes to cargo(), but pack.py replaces the old desk and drops its reference to this question. Count only the rules shown by the working lift.

### 18 · Archived task table · Power Bay

> Power · Circuit Connection · Wire board · Look at the number. Connect one wire for each place. Try both boards.

**Unused** · clear · useful · [rooms.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L18)

The short prompt does not explain the digit-to-value decision. The two-board desk uses its own text through inspectCircuit. Check the actual purpose of both wirings.

### 19 · Archived task table · Power Bay

> Power · Power Allocation · Partner bench · You have 4,460 units. Work together. Can you give each system exactly what it needs?

**Unused** · conflicts · flat · [rooms.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L19)

A partner and this supply belong to a different task. inspectAllocation opens a battery swap and then robot work. The Partner bench label survives independently below. Exclude 4,460 from the guest’s stated quantities. Align the active object name with the robots.

### 20 · Archived task table · Power Bay

> Power · Emergency Power · Spare cells · How much spare power is here? Send just what life support needs.

**Unused** · clear · useful · [rooms.js 20-21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L20)

A clear first priority, but inspectSpare opens a separate test including air pumps. The child cannot learn the second need from this fallback. Follow the live power test through the ribbon result.

### 21 · Arrival Dock · Actions object

> Locker

**Keep** · clear · useful · [rooms.js 23-24,50-52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L23)

The walking list takes locker from this entry. A child can try the lock first without knowing how to open it. Keep the short name and leave the clue to the encounter.

### 22 · Arrival Dock · Original object descriptions

> Crates · Loose crate

**Unused** · unclear · useful · [rooms.js 24-25](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L24)

The walking list supplies crates from layout.js and crate from the gate. The adjective Loose never helps the player tell which object moves. Compare the stack and single crate under the live labels, especially on a note-first visit.

### 23 · Arrival Dock · Original paper and ship descriptions

> Scrap of paper · Ship and mat

**Unused** · unclear · useful · [rooms.js 26](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L26)

The walking names are note and ship. No independent mat appears in this list. The child can choose whether to practise after inspecting the ship. Preserve the separate optional mat and avoid crediting either longer label as a clue.

### 24 · Arrival Dock · Original name

> Jo

**Unused** · clear · useful · [rooms.js 27](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L27)

The walking layout uses its own lower-case jo. The capital letter in this source never reaches the list. Capitalise Jo for display where the live list is built.

### 25 · Dining Hall · Actions objects

> Fridge · Mugs

**Keep** · clear · useful · [rooms.js 28-29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L28)

Both words point to things to investigate and reveal nothing about the mustard or names hidden under the mugs. Keep the short nouns and allow either first.

### 26 · Dining Hall · Actions person

> Bea

**Revise** · clear · useful · [rooms.js 28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L28)

The label reaches the Here list as bea, while moving crew keep their capital letters. A consistent name helps identify who offered the present. Keep lower-case command matching and display the name with a capital.

**Try** Bea

### 27 · Dining Hall · Original present and picture names

> Small parcel · Photo

**Unused** · clear · useful · [rooms.js 29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L29)

The walking guest supplies parcel and photo itself and renames the parcel my mug after the choice. The old scene’s changing accessible label stays detached. Keep the active name change and the chance to return for the mug.

### 28 · Survey Room · Actions person

> Kit

**Revise** · unclear · useful · [rooms.js 30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L30)

The command list renders kit in lower case. Near equipment it could mean a set of tools. The person matters for the conversation about lunch. Capitalise the displayed name while preserving the command.

**Try** Kit

### 29 · Survey Room · Original counter labels

> Lunch · Sealed jar · Practice sky

**Unused** · clear · useful · [rooms.js 30-31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L30)

The walking guest names these lunch, jar and star map. The older label says the jar is sealed and does not make the training connection to Star Map. Check what the child learns about the lid from the inspection and about the flight from the active star map.

### 30 · Launch Bay · Actions object

> Radio

**Keep** · clear · inviting · [rooms.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L32)

A recognisable object invites a listen. It still makes sense when the boot report changes. Keep this radio distinct from the test with Earth in Power Bay.

### 31 · Launch Bay · Original console and stand

> Flight desk · Practice cannon lock

**Unused** · clear · useful · [rooms.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L32)

The live list says desk and lock. The stand accepts additional cannon commands. The longer names do no work on first approach. Check the shorter live names against the room hint and Nia’s directions.

### 32 · Launch Bay · Original route object

> Blue door

**Unused** · clear · useful · [rooms.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L32)

The walk uses a separately named blue door on the route to the Trophy Room. This paper name is never the button’s source. Keep the destination hidden until discovered.

### 33 · Navigation Bay · Actions object

> Drawer

**Keep** · clear · inviting · [rooms.js 33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L33)

A child can try it out of curiosity or on finding a card. The plain name protects the chart discovery. Keep the contents out of the label.

### 34 · Navigation Bay · Original route display

> Flight map

**Unused** · clear · useful · [rooms.js 33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L33)

Only map reaches the Here row from layout.js. A bare map command opens the station deck while Look at map can approach Scout’s map. Give the live object a distinctive name, retaining the existing command as an alias.

### 35 · Navigation Bay · Original work objects

> Fuel gauge · Trolley

**Unused** · clear · useful · [rooms.js 34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L34)

The live choices are gauge and trolley from layout.js. The word fuel in this description does not guide a first tap. Check whether the child finds the route tester and lift independently.

### 36 · Shield Bay · Actions objects

> Rock screen · Shield sections

**Keep** · clear · useful · [rooms.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L35)

The screen and four shield sections distinguish two ways of helping. The child can find them by appearance before knowing the activity names. Keep the objects aligned with the directions from Rae and Jo.

### 37 · Shield Bay · Original switch cover

> Poster

**Unused** · clear · useful · [rooms.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L35)

The live name comes from layout.js and becomes switch once the light is on. The old picture label cannot explain this change. Preserve the poster discovery before naming the switch.

### 38 · Shield Bay · Actions floor objects

> Floor grate · Dark well

**Keep** · clear · inviting · [rooms.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L36)

The two names are concrete and hint at places worth looking into without giving the tools or contents away. Keep these optional and separate from the two training objects.

### 39 · Engine Bay · Actions workstations

> Engine sockets · Cooling pipes

**Keep** · clear · useful · [rooms.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L37)

The first names the holes the plugs must fit. The second gives the pipes a purpose. A pupil can match either to Pip’s advice. Keep both names and test finding them from the ship’s task descriptions.

### 40 · Engine Bay · Actions ordinary object

> Toolbox

**Keep** · clear · inviting · [rooms.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L37)

A natural place to check for a tool even though the usable wrench is elsewhere. What the child expects to take depends on the inspection. Keep the object name. Make the result of looking clear about which tools can be picked up.

### 41 · Weapons Bay · Actions supply object

> Supply counter

**Revise** · unclear · useful · [rooms.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L38)

One counter could mean one token, a desk or a machine that counts. The activity asks the child to pair counters in five racks. Use the same word for the container here and in the activity. Keep the old words as a command alias.

**Try** Supply racks

### 42 · Weapons Bay · Actions model and wall

> Model ship · Target wall

**Keep** · clear · inviting · [rooms.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L38)

Each name offers a different starting point. The child can investigate why one cannon turns the model before collecting power at the wall. Preserve both approaches. Keep the wall distinct from Nia’s stand in Launch.

### 43 · Crawl Tunnel · Actions details

> Lamp · Hose

**Keep** · clear · useful · [rooms.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L39)

The short nouns fit the drawn objects and leave the tiny ship and garden-shed smell for someone who looks closer. Keep the ordinary details available on a return.

### 44 · Crawl Tunnel · Original route clue

> Footprints

**Unused** · clear · inviting · [rooms.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L39)

The live gate defines its own footprints. That clue suggests following someone without announcing the next room. Preserve the invitation at the route itself.

### 45 · Old Store · Actions objects

> Chest · Cable

**Keep** · clear · useful · [rooms.js 40-41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L40)

The words let a child investigate a container or follow the cable to the lamp. Neither promises a reward. Keep these as optional landmarks.

### 46 · Old Store · Actions before and after pulling back

> Curtain

**Revise** · unclear · useful · [rooms.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L40)

The first name fits. The same word remains once the drawing shows chairs, and another look now seats the child at the controls. Update the displayed object when the chairs appear and retain curtain as a command.

**Try** Curtain · Pilot’s seat

### 47 · Old Store · Actions after drawing the curtain

> Small photograph

**Keep** · clear · inviting · [rooms.js 41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L41)

The list withholds this label until the curtain has been pulled back. A child can take a copy while the original stays here. Preserve the delayed appearance and easy return to the original.

### 48 · Trophy Room · Actions cup

> Trophies

**Revise** · conflicts · useful · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

The painted A2_4 tile shows one silver cup full of pencils. The plural suggests another object to find. Use the singular object in the live picture. Retain the old command.

**Try** Silver cup

### 49 · Trophy Room · Actions pictures

> Old photo · Trip photo

**Revise** · unclear · useful · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

The old photo in Jo’s and Bea’s conversations is a group picture. Here C4 shows one child wearing a pot and the other photo shows the shore. Use a visible detail to distinguish the pictures without giving away the pilot’s identity.

**Try** Pot helmet photo · Shore photo

### 50 · Trophy Room · Original floor label

> On the floor

**Unused** · unclear · flat · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

The walking list says card until it is taken. The paper location would give a child little to recognise. Keep the conditional object name and allow the card to stay there.

### 51 · Power Bay · Actions circuit

> Wire board

**Keep** · clear · useful · [rooms.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L43)

The image and action both involve connecting wires. A child can select the board without first understanding place value. Keep the object name and reserve the mathematical choice for the board.

### 52 · Power Bay · Actions battery exchange

> Partner bench

**Revise** · conflicts · useful · [rooms.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L43)

This name survived the old partner exercise. The visible face belongs to a robot and the work starts without a classmate. A visitor might wait for someone else. Name the pictured robot and the job. Keep the earlier phrase as an alias.

**Try** Robot battery bench

### 53 · Power Bay · Actions emergency system

> Spare cells

**Revise** · unclear · useful · [rooms.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L43)

Cells is also used for shield energy. The object shows a battery and fan, and Lamp Bot asks about spare batteries. Use the same familiar name at the object and inside the test.

**Try** Spare batteries

### 54 · Bag and item choices · Locker and lunch finds

> Magnet · String

**Keep** · clear · inviting · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

Two ordinary names let the child choose a tool or try joining them. The connected Bag later uses Magnet on string and hides the separate string while tied. Keep the two names until a successful join. Preserve Untie and both ways to get the string.

### 55 · Bag and item choices · Dining Hall gift

> Mustard

**Keep** · clear · useful · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

The food name distinguishes the gift from Sal’s sealed jar. The child can keep it or choose whether to share with Kit. Keep the label neutral in the Bag and on the targeting cue.

### 56 · Bag and item choices · Tools found in Shield Bay

> Key card · Steel key

**Keep** · clear · useful · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

One slips into a slot and the other has a cup mark. Distinct names help a child make a choice even if they found the steel key first. Keep both words in each name and allow trying the wrong door.

### 57 · Bag and item choices · Drawer find

> Star chart

**Keep** · clear · inviting · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

The name hints at the star by the flight desk without giving away its use. A chart carried in the Bag could be confused with Star Map in Survey. Keep the physical chart and its thin edge in the description. Check recognition after a detour.

### 58 · Bag and item choices · Chest find

> Badge

**Keep** · clear · useful · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

The short label matches the dusty object in the chest without promising a battle card or training mark. Keep the item distinct from earned equipment and cards.

### 59 · Bag and item choices · Old Store print

> Photo copy

**Revise** · unclear · useful · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

Several photos can now be inspected. This label gives no clue that the child kept the crew picture, and the original is still in the store. Name the subject and retain the distinction between original and copy.

**Try** Crew photo copy

### 60 · Bag and item choices · Trophy Room keepsake

> Moon card

**Keep** · clear · inviting · [rooms.js 45,48,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

The picture gives the card a name while leaving its owner for the child to discover. The same name still makes sense if Jo offers it back. Keep the owner’s name out of the first label and the later gift choice voluntary.

### 61 · Story data · Generic object text and empty containers

> text from name · Empty.

**Unused** · clear · flat · [rooms.js 52-53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L52)

The walking scene uses its own inspection handlers. The original item records stay in the story model. A bare Empty. therefore offers no guidance after a find. Check each live return message, including an empty locker, the fridge and the chest.

### 62 · Story data · Recipient metadata

> Jo · Kit

**Unused** · clear · useful · [rooms.js 55-56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L55)

The story model checks who can receive the moon card or mustard. These name fields do not supply the greetings, gift questions or visible list entries. Keep the acceptance rules separate from the spoken offer and the right to decline.

### 63 · Story data · Locked route in the original model

> The door is locked.

**Unused** · clear · flat · [rooms.js 65,74-75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L65)

The key requirement participates in the story’s passage check. The generic text is never read by the blue door interaction, which gives a clue about a cup. Retain the actual clue and the separate choice to go in after unlocking.
