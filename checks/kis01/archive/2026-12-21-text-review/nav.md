# Navigation Bay and the Survey Room sky

[Review guide](README.md) · [Original decisions](nav.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Navigation Bay · Trolley after delivery

> The lift is clear. You can walk to Power Bay.

**Keep** · clear · inviting · [cargo.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/cargo.js#L5)

A returning pilot can see the lasting change and choose the new door. Keep the destination even if they missed the first message.

### 2 · Navigation Bay · Trolley wrapper

> Cargo lift

**Unused** · clear · useful · [cargo.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/cargo.js#L7)

The desk supplies the visible title. The shared .sr rule hides this copy in #msg. Count the visible header once.

### 3 · Navigation Bay · Successful weighing

> 30 tons aboard! You can walk to Power Bay.

**Keep** · clear · inviting · [cargo.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/cargo.js#L19)

The total leads directly to a new room. This is the success message the pilot actually gets. Keep the number and invitation. Leave the walk up to the child.

### 4 · Navigation Bay · Cargo names and weights

> Food 3, Air filters 7, Science kit 5, Water 6, Radio 4, Wheels 2, Suits 2, Charts 3, Extra food 3

**Keep** · clear · inviting · [model.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L5)

Recognisable supplies with different weights make loading a choice. Extra food distinguishes the two food crates. Keep individual names on buttons and in speech.

### 5 · Navigation Bay · Required supplies

> Parts 4, Cells 4

**Revise** · unclear · flat · [model.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L5)

A wrench and a lightning bolt help, but the two most important crates have the least precise names. Cells has several meanings. Name what the crew needs, including in the spoken buttons.

**Try**  
Spare parts / Power cells

### 6 · Navigation Bay · Eighth crate

> Take a crate off the lift first.

**Keep** · clear · useful · [model.js 28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L28)

A full lift explains why the tap did nothing and offers an easy way back. Keep all seven choices until the player removes one.

### 7 · Navigation Bay · Weigh too soon

> Fill all 7 places first.

**Keep** · clear · useful · [model.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L43)

The limit matches the counter and points to a repair the player can make. Keep the counter beside the crates.

### 8 · Navigation Bay · Seven without both priorities

> The lift needs both ★ crates.

**Revise** · unclear · useful · [model.js 44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L44)

The star helps visually, but the speaker only expands the symbol in the introduction. The symbol may go silent in the spoken error. Use the same spoken description in the error.

**Try**  
Put both starred crates on the lift.

### 9 · Navigation Bay · No prediction

> Enter your total for this load.

**Keep** · clear · useful · [model.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L45)

The prompt matches My total and leaves the arithmetic open. Keep the selection and prompt for an entry.

### 10 · Navigation Bay · Incorrect prediction

> Check the weights of the crates on the lift.

**Keep** · clear · useful · [model.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L49)

Directs attention to the chosen crates and withholds the scale reading. A fresh digit replaces the old guess. Preserve a retry with the same load.

### 11 · Navigation Bay · Correct sum off target

> Yes, … tons! Try a heavier / lighter load.

**Keep** · clear · inviting · [model.js 53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/model.js#L53)

Credits correct arithmetic separately from the mission. The direction gives a reason to swap without choosing a crate for the child. Keep both directions and the last checked weight.

### 12 · Navigation Bay · Trolley desk heading

> Cargo lift

**Keep** · clear · useful · [desk.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L9)

Names the machine the trolley serves. Students who came from the locked door can connect the two. Keep the short title.

### 13 · Navigation Bay · Speaker button and spoken script

> Read to me / starred / minus / plus

**Revise** · unclear · useful · [desk.js 10,76-81](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L10)

Reading the goal, swap and notice can support a second try. A spoken equation ends in = ? and omits the current load count. Speech engines may skip symbols. Include the count and say the question in words. Check on the target device.

**Try**  
You have {n} crates on the lift. {before} tons minus {off} plus {on}. How many tons now?

### 14 · Navigation Bay · Support button

> Help

**Keep** · clear · useful · [desk.js 11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L11)

One tap offers advice for the current load. The child decides when to ask. Keep optional.

### 15 · Navigation Bay · Prediction display

> My total / ? / tons

**Keep** · clear · useful · [desk.js 14,41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L14)

The unit and question mark leave a clear place for a prediction. Keep the unit visible while editing.

### 16 · Navigation Bay · Leaving mid-load

> Leave

**Keep** · clear · useful · [desk.js 16,19-20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L16)

The lift closes and saves earlier selections, totals and measured loads. A child can explore and come back. Retain the short exit and saved choices.

### 17 · Navigation Bay · Submit prediction

> Weigh

**Keep** · clear · useful · [desk.js 16,42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L16)

A concrete scale action suits the job. It checks the child’s number before revealing any reading. Keep the physical verb.

### 18 · Navigation Bay · Trolley before visiting the door

> Voltara needs the two ★ crates. / Pack 7 crates. Get 30 tons.

**Revise** · unclear · flat · [desk.js 24-25](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L24)

The destination gives a reason to send supplies. A trolley-first visitor has no reason for exactly 30 or clue that the lift blocks Power Bay. Get could mean at least. State the lift rule and consequence before the first choice. Keep the packing strategy open.

**Try**  
Voltara needs both starred crates. Pack 7 crates weighing exactly 30 tons so the lift can move and open the way to Power Bay.

### 19 · Navigation Bay · Spoken crate toggles

> Load / Take off / starred / {name}, {weight} tons

**Keep** · clear · useful · [desk.js 28-30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L28)

The next action, priority and weight are all available by name. The pressed state keeps the current load checkable. Preserve both actions and the priority in speech.

### 20 · Navigation Bay · Live count

> On lift / {n} / 7

**Keep** · clear · useful · [desk.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L32)

Separates number of crates from weight. A child can tell when another swap is needed. Keep the count and denominator.

### 21 · Navigation Bay · Standalone success branches

> The lift is clear. / 30 tons aboard! Power Bay is open. / Sent / The seven marked crates are on your ship. / Try again

**Unused** · unclear · useful · [desk.js 24-25,30,32,34,42,51-53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L24)

The connected desk calls Leave synchronously at success. There is no replay callback. A ship delivery or a Try again offer would overstate what the guest shows. Exclude this success panel and its disabled crate wording from the active guest. See connected/cargo.js line 19.

### 22 · Navigation Bay · First checked load or same selection

> Last load · {before} tons

**Keep** · clear · useful · [desk.js 37-38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L37)

A verified number survives rearrangement. It gives the player a sound starting point for comparing loads. Keep the measured value and unit.

### 23 · Navigation Bay · One or several changes after weighing

> New load · {before} − {off} + {on} = ?

**Keep** · clear · inviting · [desk.js 37-38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L37)

Only the changed weights enter the sum. It rewards comparing, even when a crate comes off before a replacement goes on. Keep subtraction alone while crates come off and both signs once replacements go on.

### 24 · Navigation Bay · Selecting crates

> Tap a crate to load it or take it off.

**Keep** · clear · useful · [desk.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L39)

Makes a tap reversible from the outset. A child can safely experiment. Keep both actions.

### 25 · Navigation Bay · Seven selected before weighing

> Add the weights on the lift.

**Revise** · unclear · useful · [desk.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L39)

This appears even when a required crate is missing. A player can add seven weights only to have Weigh refuse that load. Check the stars before asking for the total.

**Try**  
Are both starred crates on the lift? Then add the weights.

### 26 · Navigation Bay · Painted crate buttons

> ★ / {weight} t / ✓

**Revise** · unclear · useful · [desk.js 59-60](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L59)

Stars show need and ticks show selection. The short t for tons is unexplained, which can hide the connection to My total. Make the unit match the prediction display. Keep star and tick distinct.

**Try**  
{weight} tons

### 27 · Navigation Bay · Number pad

> 1–9, 0 / ⌫ / Erase one digit / Clear

**Keep** · clear · useful · [desk.js 64-67](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L64)

The pad supports a one-digit correction or a fresh sum, with a spoken name for the symbol. Keep both corrections and the keyboard equivalents.

### 28 · Navigation Bay · Help after a change

> Subtract what came off. Add what went on.

**Keep** · clear · useful · [desk.js 73](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L73)

Connects the signs to a real swap. The child still decides which weights to change. Keep tied to the last checked load.

### 29 · Navigation Bay · Help after a checked load

> Try a swap. You may need more than one.

**Keep** · clear · inviting · [desk.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L74)

Permission to try more than one swap makes a failed first idea safe. Keep the open strategy.

### 30 · Navigation Bay · Help before a valid load

> Choose both stars and five other crates.

**Keep** · clear · useful · [desk.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L74)

Restates the two constraints together and leaves several possible loads. Keep the clue on request.

### 31 · Navigation Bay · Help with seven eligible crates

> Add the checked weights. Look for pairs that make 10.

**Keep** · clear · useful · [desk.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/cargo/desk.js#L74)

A tick points to each chosen weight. Pairing is an optional strategy even when no pair makes ten. Keep “look for” and accept other methods.

### 32 · Navigation Bay · Gauge before a test

> Which route leaves the most fuel at Voltara? Test the routes here.

**Revise** · clear · inviting · [fuel.js 17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/fuel.js#L17)

A real destination gives the pilot a comparison worth making. Spare fuel has no stated use, and a child can arrive before learning this is practice. Keep the question and add a reason for a reserve.

**Try**  
Practise a flight to Voltara. What if you need to fly a little farther? Which route leaves the most fuel?

### 33 · Navigation Bay · Gauge while testing

> Your flight plan is saved.

**Keep** · clear · useful · [fuel.js 17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/fuel.js#L17)

The child can return partway through a calculation and find the same tank and digits. Keep the reassurance while a route or prior test is recorded.

### 34 · Navigation Bay · Gauge after choosing

> {name} route selected. You landed with {n} units of fuel.

**Revise** · unclear · useful · [fuel.js 16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/fuel.js#L16)

The result is remembered, but a return visit can sound like a real arrival before the ship is ready. The selected plan lives in this simulator. Name the practice run and keep the result.

**Try**  
You picked the {name} route. You had {n} units of fuel left on your practice flight.

### 35 · Navigation Bay · Gauge actions

> Test routes / Keep testing / Look back

**Keep** · clear · useful · [fuel.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/fuel.js#L18)

Each label matches a different next screen, including a read-only result after the choice. Keep leave available alongside the offer.

### 36 · Navigation Bay · Gauge wrapper

> Fuel Calculation

**Unused** · clear · flat · [fuel.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/fuel.js#L19)

The .fuelDesk style hides this working heading. The visible screen asks the pilot to pick a route. Assess the question in the desk.

### 37 · Navigation Bay · Five routes and moons

> Coral / Jade / Amber / Iris / Azure

**Keep** · clear · inviting · [fuel.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L20)

Names identify the five moons and routes even without recognising every colour. They make a remembered choice personal. Keep names with the coloured pictures.

### 38 · Navigation Bay · No on an exact match

> You can land with an empty tank.

**Keep** · clear · inviting · [fuel.js 66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L66)

A pilot may think an empty tank means failure. This explains the boundary at the pump and opens a surprising route. Preserve exact arrival at zero and let the child try again.

### 39 · Navigation Bay · Other wrong reach decision

> Compare the two gauges.

**Revise** · unclear · useful · [fuel.js 66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L66)

A child who does not know gauges gains little direction. The two readings have meaningful names. Point to the two named amounts and leave the comparison open.

**Try**  
Look at “In tank” and “Fuel needed”. Do you have enough?

### 40 · Navigation Bay · Wrong route verdict

> Where did your ship stop? Check the map.

**Keep** · clear · useful · [fuel.js 67](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L67)

The last location is evidence the child can check before deciding again. Keep the location question, with the destination visible.

### 41 · Navigation Bay · Wrong shortage

> Count up from your fuel to the amount you need.

**Keep** · clear · useful · [fuel.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L68)

Suggests a way to find the difference without computing it for the learner. Keep counting up as a strategy.

### 42 · Navigation Bay · Wrong refill

> The pump puts fuel into your tank. Check the two amounts.

**Keep** · clear · useful · [fuel.js 69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L69)

Explains why the amount should grow. Both values remain on screen for another attempt. Keep the pump as the cause.

### 43 · Navigation Bay · Wrong remainder

> The ship used fuel on the way. Check how much is left.

**Keep** · clear · useful · [fuel.js 70](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L70)

Explains why the tank changed and keeps the child in charge of recalculating. Retain the fuel-used display beside the prompt.

### 44 · Navigation Bay · Lower of two safe choices

> You can land there. Which tank has more fuel left?

**Keep** · clear · inviting · [fuel.js 92](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L92)

Accepts the pilot’s successful arrival and asks for the comparison still missing. Both candidates remain available. Keep the distinction between reaching Voltara and having most fuel left.

### 45 · Navigation Bay · Overflow or empty entry

> Tap Erase to change your answer. / Enter the fuel amount first.

**Keep** · clear · useful · [fuel.js 101,106](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/fuel.js#L101)

Both name a simple repair without discarding the flight. Erase has exactly this label. Keep each tied to its own input state.

### 46 · Navigation Bay · Spoken desk

> Read to me

**Redesign** · unclear · useful · [simulator.js 14-19,175](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L14)

The button reads all visible body text in order, including the number pad, while missing the ship’s image description and the heading tally. A listener may lose the decision in a string of digits. Build the reading around the current question, stop, readings, entry and feedback. Check in-device speech.

**Try**  
You’re at {place}. The tank has {tank} units. The next flight needs {cost}. Can you reach the next stop?

### 47 · Navigation Bay · After a correct Yes

> Flying…

**Keep** · clear · inviting · [simulator.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L40)

The short transition shows that the calculation let the pilot move. The next screen records the landing even if motion is reduced. Keep the persistent arrival message as well.

### 48 · Navigation Bay · Choosing a test

> Pick a route to Voltara. / Test all five routes. Each starts with 100 units.

**Keep** · clear · inviting · [simulator.js 68,70](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L68)

A first choice is safe and the supply resets fairly for every comparison. The child chooses the order. Keep the five-test goal and equal start.

### 49 · Navigation Bay · Route list reminder

> Find the route that leaves the most fuel.

**Keep** · clear · useful · [simulator.js 99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L99)

Keeps the final comparison in view when the child returns from one test. Retain while there are still routes to test.

### 50 · Navigation Bay · After five tests

> Which route leaves the most fuel? / Compare the fuel left when you land.

**Revise** · unclear · useful · [simulator.js 68,70](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L68)

After three warnings and two arrivals, the pair of lines repeats the criterion. It never says to tap a result that was previously unavailable. Use the second line for the changed action.

**Try**  
Tap one of the routes that got you to Voltara.

### 51 · Navigation Bay · Best plan

> Flight plan ready / {name} leaves {n} units. That’s the most fuel left.

**Keep** · clear · inviting · [simulator.js 68-69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L68)

Names the pilot’s choice, shows the reserve and confirms why it won. A review remains possible. Keep the amount and comparison, with a practice label at the gauge.

### 52 · Navigation Bay · Untested or unfinished plan

> {name} / To moon · {n} units / Test / In progress / Resume / ›

**Keep** · clear · useful · [simulator.js 80,82,95,97](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L80)

The first cost belongs to a particular route. Test and Resume distinguish a fresh start from an unfinished trip. Keep the name, first leg and active button together.

### 53 · Navigation Bay · Stopped route

> Warning / Stopped at moon / Stopped at pump / {n} short

**Keep** · clear · useful · [simulator.js 82,89,91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L82)

The stop identifies the part of the journey the pilot could not finish. The amount short explains why. Retain both stop variants even on a phone.

### 54 · Navigation Bay · Arrival and selected result

> Possible / {n} left / › / ✓

**Keep** · clear · useful · [simulator.js 82,91,97](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L82)

A check marks the selected plan. The remaining numbers let children compare both safe arrivals even without the bars. Keep the amounts and the explicit winning sentence above the list.

### 55 · Navigation Bay · Comparison bars beside fuel left

> {n} left

**Redesign** · unclear · useful · [simulator.js 86-87,91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L86)

Each bar scales to the best tested arrival. The first positive result always looks full, even after a nearly empty landing on the 100-unit gauge. Label the comparison scale or retain one gauge scale across flight and results. Test whether a child reads these as full tanks.

**Try**  
Fuel left compared with the other routes

### 56 · Navigation Bay · Map labels and image text

> Ship at {stop} / KIS / {name} Moon / Pump / Voltara

**Keep** · clear · useful · [simulator.js 106,112,127](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L106)

The map names the four stops in order. The image text names the current stop, which answers where the pilot is even without colour. Keep the names through arrival, shortage and review of a leg.

### 57 · Navigation Bay · Map costs and unrevealed legs

> {cost} / ··· / Numbers show fuel used to fly.

**Revise** · unclear · useful · [simulator.js 118,120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L118)

A number can be the cost of a leg the ship never flew. The dots give little clue that later costs are still hidden. Distinguish the required cost from fuel already spent.

**Try**  
Each number shows the fuel you need for that flight. Dots mean you’ll see the cost later.

### 58 · Navigation Bay · Reach a leg

> Can you reach the next stop? / {place} → {next} / Yes / No

**Keep** · clear · inviting · [simulator.js 128,132,162-163](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L128)

The two named stops make the question concrete. A correct No is useful flight planning and leads to working out a shortage. Keep both decisions and the next stop visible.

### 59 · Navigation Bay · After travelling

> You landed at {place}. / How much fuel is left?

**Keep** · clear · inviting · [simulator.js 128,133](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L128)

The ship moved on the map. At a stop, the new amount matters for a refill, the next leg or the final comparison. Keep the arrival before the new calculation.

### 60 · Navigation Bay · At a reached pump

> The pump sent fuel to your ship. / How much fuel is in the tank now?

**Keep** · clear · inviting · [simulator.js 128,134](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L128)

The refill appears only after reaching the pump and accounting for the previous flight. Children can see why this number changes. Keep that order and preserve the existing tank amount.

### 61 · Navigation Bay · When a leg is blocked

> Your ship is still at {place}. / How much more fuel do you need?

**Keep** · clear · inviting · [simulator.js 128,133](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L128)

The word still links the question to a real stop. It gives the comparison a purpose without moving a stranded ship. Preserve moon and pump stops and the lack of a premature refill.

### 62 · Navigation Bay · Classifying a flight

> How will you mark this route? / Voltara · {n} unit(s) left / {place} · {n} unit(s) short / Possible / Warning

**Revise** · unclear · flat · [simulator.js 128,135-136,162-163](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L128)

The location and balance give good evidence. Possible and Warning are unlike answers, and a child might warn about arriving almost empty. Only the optional help defines success. Ask about arrival directly. Use matching labels here and in the summary.

**Try**  
Did this route get you to Voltara? / Reached Voltara / Stopped early

### 63 · Navigation Bay · Reach help

> Can the fuel in the tank cover the next flight?

**Revise** · unclear · flat · [simulator.js 129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L129)

Repeats the question using the less familiar meaning of cover. It gives a stuck pilot no new way to compare. Point out how to use both readings.

**Try**  
Find the number in your tank. Is it the same as the fuel you need, or more?

### 64 · Navigation Bay · Remainder help

> Start with the fuel you had. Count back by the amount you used.

**Keep** · clear · useful · [simulator.js 129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L129)

Connects counting back to the two visible readings. The child still finds the result. Keep this optional strategy.

### 65 · Navigation Bay · Refill help

> You keep the fuel you had. The pump gives you more.

**Keep** · clear · useful · [simulator.js 130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L130)

Explains why the original quantity still matters after the pump. It leaves the total open. Keep this before giving any further help.

### 66 · Navigation Bay · Shortage help

> Count up from what you have to what the flight needs.

**Keep** · clear · useful · [simulator.js 130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L130)

The direction matches a gap between the two gauges. The child still counts the difference. Keep the pilot’s own calculation.

### 67 · Navigation Bay · Verdict help

> A possible route takes you all the way to Voltara.

**Keep** · clear · useful · [simulator.js 131](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L131)

Defines the success rule when an intermediate stop might feel like an arrival. Make this distinction available in the main question too.

### 68 · Navigation Bay · Switching during a test

> All routes

**Keep** · clear · useful · [simulator.js 140](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L140)

A short label returns to the list and saves each flight’s current stage. Retain the ability to leave a hard leg and return.

### 69 · Navigation Bay · Paired gauges

> In tank / Fuel needed / Before flight / Fuel used / Before refill / From pump

**Keep** · clear · useful · [simulator.js 57-60,144-145](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L57)

The labels distinguish what the player has, spends and gets. Numbers duplicate the visual scales for comparison. Keep pairs matched to each question.

### 70 · Navigation Bay · Answer fields and spoken names

> Fuel short / New fuel level / Fuel left / ? / in units / units

**Revise** · unclear · useful · [simulator.js 149-153](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L149)

Left and new level follow their questions. Fuel short sounds like an alarm and is awkward to hear as “Fuel short in units”. Name the extra amount needed in print and speech.

**Try**  
Extra fuel needed / Extra fuel needed in units

### 71 · Navigation Bay · Entry controls

> 1–9, 0 / Erase / Check

**Keep** · clear · useful · [simulator.js 155-156,164](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L155)

Straightforward digits, correction and submission support repeated attempts. No story is needed on these controls. Keep the matching erase instruction.

### 72 · Navigation Bay · Optional support and errors

> Help / Hide help

**Revise** · conflicts · useful · [simulator.js 159,165-166](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L159)

An incorrect answer can replace the help text while the button still says Hide help. A child asking again may have to toggle twice. Keep help visible separately from the latest error, or reset the toggle when the hint disappears.

**Try**  
Help / Hide help

### 73 · Navigation Bay · Desk heading and tally

> {name} route / Navigation Bay / {n} of 5 tested

**Keep** · clear · useful · [simulator.js 172-174](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.js#L172)

The heading distinguishes a single plan from the list. Each completed verdict advances the count, even if the ship stopped early. Keep the word tested to recognise the value of a blocked route.

### 74 · Navigation Bay · Blocked flight indicator

> ×

**Keep** · clear · useful · [simulator.css 54-55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.css#L54)

The cross replaces the onward arrow. Nearby words confirm that the ship stayed behind, so a colour change is unnecessary to understand the stop. Keep the text as well as the symbol.

### 75 · Navigation Bay · Route list at 700 pixels or narrower

> Stopped at moon / Stopped at pump

**Redesign** · conflicts · useful · [simulator.css 74,87](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/fuel/simulator.css#L74)

Hiding the entire miniTrack removes the stopped-location text on small screens. A shortfall survives, but the reason one pump could never help is harder to recall. Keep the location with the shortage even when the bars are hidden.

**Try**  
Moon · {n} short / Pump · {n} short

### 76 · Dining Hall · Bea’s always-available question

> Scout’s photo

**Revise** · unclear · inviting · [pack.py 121](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/pack.py#L121)

Bea may be the first person a child asks. Beside The old photo this sounds like another picture to view, but Bea responds with a memory instead. Make this a question about the drone, preserving the option before and after mapping.

**Try**  
What about Scout?

### 77 · Dining Hall · Bea before the final point

> “Scout sent us a photo every month. I keep hoping another one will come.”

**Revise** · unclear · inviting · [signal.js 29-30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L29)

Her hope gives the puzzle a personal reason. Bea-first visitors have no way to know who Scout is or that they can see the photo somewhere else. Keep her voice and add a way to find the photo without requiring a visit.

**Try**  
“Our little drone Scout sent a photo every month. The last one’s on the map in Navigation Bay. I keep hoping another one will come.”

### 78 · Dining Hall · Bea after marking the star

> “Thanks for marking that star. I’ll keep listening for Scout.”

**Keep** · clear · inviting · [signal.js 31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L31)

Her changed response recognises a real mark on the map. A later visit matters without promising rescue or blaming the ship. Keep the response available even if Bea was missed earlier.

### 79 · Dining Hall · Return to Bea

> Back

**Keep** · clear · useful · [signal.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L32)

Returns to the same person with mug and picture options intact. The separate Leave option ends the chat. Keep both exits.

### 80 · Navigation Bay · Map before opening

> Scout is missing. Its last photo is on the flight map.

**Revise** · unclear · inviting · [signal.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L19)

A missing sender and a photograph invite investigation even without Bea. Scout’s identity is available only later in an image description. Name the drone so the child knows who needs help.

**Try**  
Our little drone Scout is missing. Its last photo is here on the flight map.

### 81 · Navigation Bay · Reopen before completion

> Your star map is still open.

**Revise** · unclear · flat · [signal.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L19)

This sounds like the Star Map in Survey, which earns Engine credit. It also loses the reason for finding these points. Use Scout’s name for this map and recall what remains.

**Try**  
Your marks are still here. Where did Scout take the last photo?

### 82 · Navigation Bay · Reopen after completion

> The star marks Scout’s last message. We still haven’t heard from Scout.

**Revise** · clear · inviting · [signal.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L19)

The unresolved ending is worth keeping. A child who has seen messages from Scout could take “haven’t heard” to mean there were none. Place the silence after the last photo.

**Try**  
The star marks where Scout took the last photo. We haven’t heard from Scout since.

### 83 · Navigation Bay · Map actions

> Look closer / Keep tracing / Look back

**Keep** · clear · inviting · [signal.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L20)

The verbs distinguish discovery, continuing and reviewing. The first choice carries no obligation to plot a point. Preserve all three states and the option to leave.

### 84 · Navigation Bay · Map wrapper

> Scout’s last photo

**Unused** · clear · useful · [signal.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/signal.js#L21)

The .signalDesk stylesheet hides the wrapper. Only the visible opening story has this title. Assess the visible story separately.

### 85 · Navigation Bay · Opening and closing image description

> A huge dark ship with three towers blocks the light of a gold star.

**Keep** · clear · inviting · [game.js 40-47,51,109](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L40)

The guest embeds the three-tower contact drawing. The description conveys a striking observation without guessing the ship’s purpose. Keep the image description with both appearances.

### 86 · Navigation Bay · Last-photo story

> Scout’s last photo / Every month, Scout sent a photo from space.

**Keep** · clear · inviting · [game.js 53,56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L53)

A regular photo makes one missing month matter. This still works for a child who has never met Bea. Keep the monthly pattern, with the drone identified on entry.

### 87 · Navigation Bay · Last sighting

> This was the last one. An alien ship was coming closer. Now Scout is missing.

**Keep** · clear · inviting · [game.js 57](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L57)

Sets up a mystery immediately. The story tells us the ship approached. The single image by itself cannot show motion or a cause. Preserve the order. Leave what happened to Scout and the ship’s intentions open.

### 88 · Navigation Bay · Reason to plot

> Where did Scout see the ship? Each photo has two numbers. Use them to draw Scout’s path.

**Keep** · clear · inviting · [game.js 58](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L58)

The child has seen what made the last picture unusual. The numbers answer a real question about a place. Keep the question before the plotting instructions.

### 89 · Navigation Bay · Enter or resume from the picture

> Open the star map / Back to my map

**Revise** · unclear · useful · [game.js 59](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L59)

Both take the pilot to the same chart, but Star Map is also a named task in Survey. A player looking for Engine credit could follow the wrong map. Use a distinct name on both routes.

**Try**  
Open Scout’s map / Back to Scout’s map

### 90 · Navigation Bay · Trail list heading

> Scout’s photos / Each pair of numbers shows where Scout sent a photo.

**Revise** · unclear · useful · [game.js 62-63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L62)

The list shows positions, with no pictures to browse. Sent and took could also be different places. The task asks where the pictures were taken. Say what the child can see and do with the pairs.

**Try**  
Scout’s photo spots / Each pair shows where Scout took a photo.

### 91 · Navigation Bay · Past, present and future rows

> Photo {n} / {x} across, {y} up / ({x}, {y}) / Now / —

**Keep** · clear · inviting · [game.js 65-71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L65)

Placed rows connect directions to coordinate notation. The current clue is available while later positions stay hidden. The row count works for four or five photos. Keep that information boundary and make the order of the pair explicit at first use.

### 92 · Navigation Bay · Trail controls

> Last photo / Back to map / Close list

**Keep** · clear · useful · [game.js 74-75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L74)

The child can return to the picture or exact stage. After completion closing the list restores the result with its photo. Keep the separate review paths.

### 93 · Navigation Bay · Guided horizontal step

> Tap {x} on the bottom row.

**Keep** · clear · useful · [game.js 86-88](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L86)

A child can use a real numbered control. A direct tap at the correct point also works. Preserve both methods. Keep the explicit step early and on retry.

### 94 · Navigation Bay · Guided vertical step

> Tap the first dot above {x}. / Go up {y} dots. Tap that spot. / Find {y} up on the blue line.

**Keep** · clear · useful · [game.js 86-87](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L86)

The first-dot exception avoids a counting puzzle at one. The blue column stays on for correction. Keep the one-dot version and the highlighted column.

### 95 · Navigation Bay · Later independent points

> Tap the dot where the numbers meet. / Start at 0 each time. Go across, then up.

**Keep** · clear · inviting · [game.js 88,94](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L88)

Guidance recedes after two successes. The reminder prevents measuring the next pair from the last photo despite the growing trail. Keep the reset to zero available as the child works independently.

### 96 · Navigation Bay · Two-number clue

> → {x} across / ↑ {y} up

**Keep** · clear · useful · [game.js 90-92](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L90)

Words reinforce arrow directions and preserve the order. The values stay available as the pilot taps. Keep numbers with their direction words.

### 97 · Navigation Bay · Normal counting cues

> Count the dots on the blue line. / Start at 0 in the bottom left.

**Keep** · clear · useful · [game.js 93-94](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L93)

The child can locate the start or count at the chosen column without needing a formal axis name. Retain both cues when their corresponding marks are present.

### 98 · Navigation Bay · Optional worked demonstration

> Show me / Show again / Count the gold rings.

**Keep** · clear · inviting · [game.js 93,99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L93)

The rings model one direction at a time, including on a second viewing. The player still taps. Seeing this help changes what a later correct mark demonstrates. Keep voluntary. Separate assisted and independent attempts in any assessment.

### 99 · Navigation Bay · Correction

> Undo

**Revise** · unclear · useful · [game.js 98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L98)

After a wrong-height tap, Undo first removes the miss and leaves the column lit. It never undoes a confirmed photo. A generic label hides this useful boundary. Name the reversible action for each state.

**Try**  
Clear my tap / Clear the blue line

### 100 · Navigation Bay · Final point and report

> You finished the map! / Scout saw the ship near the star at {pair}.

**Keep** · clear · inviting · [game.js 106-107](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L106)

The final mark answers the opening question with the actual location and the evidence alongside. A completed chart remains available. Keep this as a discovery. Preserve the last pair in the report.

### 101 · Navigation Bay · What remains and whom to visit

> Scout is still missing. Bea in the Dining Hall will keep listening.

**Keep** · clear · inviting · [game.js 110](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L110)

The child knows what has and has not been found. The named room invites an optional conversation and Bea does remember. Keep the uncertainty and the invitation, even for Bea-first visits.

### 102 · Navigation Bay · Earlier successes

> You found the spot! / Scout took photo {n} at {pair}.

**Revise** · unclear · inviting · [game.js 113-114](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L113)

A real place is a payoff. Parentheses and a comma first appear without a key to their order, especially if the trail list stays closed. Bridge across and up to pair notation once, using the child’s own correct point.

**Try**  
You found photo {n}! We write {x} across and {y} up as ({x}, {y}).

### 103 · Navigation Bay · First plotted point

> The next dot will start a trail.

**Keep** · clear · inviting · [game.js 115](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L115)

A second point really does create a connecting line. The forecast rewards one more try. Keep the early promise.

### 104 · Navigation Bay · Later plotted points

> Follow the trail to the last photo.

**Revise** · conflicts · inviting · [game.js 115](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L115)

The line ends at the latest solved point. Following it cannot reveal the next location and may suggest counting from that dot. Invite the child to extend the trail from fresh clues.

**Try**  
You’re making Scout’s trail! Start at 0 for the next photo.

### 105 · Navigation Bay · Continue after success

> Next photo →

**Revise** · conflicts · inviting · [game.js 117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L117)

The next screen gives another pair of numbers. The only actual photo is the final one. A child expecting pictures may be disappointed repeatedly. Promise the next clue and keep the pause after a success.

**Try**  
Next pair →

### 106 · Navigation Bay · Progress and list access

> Navigation Bay / Photo {n} of {total} / ✓ {n} of {n} photos / My trail

**Keep** · clear · inviting · [game.js 126-127](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L126)

Counts match the generated four or five points. The current number holds after a success until Next. The personal list remains openable at the end. Keep totals dynamic. Resolve the handoff’s fixed four before promising a fixed count elsewhere.

### 107 · Navigation Bay · Spoken chart and list

> Read to me

**Redesign** · unclear · useful · [game.js 10-13,19-23,71,128](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/game.js#L10)

The speaker reads tagged prompts, clues, results and rows. The photos, progress and map descriptions fall outside that list, so a listener misses what made the picture intriguing. Include the photo description with the story, announce the current number, and read coordinates in words once. Check on a device.

**Try**  
Photo {n} of {total}. Go {x} across and {y} up.

### 108 · Navigation Bay · Coordinates in log and discoveries

> ({x}, {y})

**Revise** · unclear · useful · [route.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/route.js#L5)

A conventional ordered pair is compact. New readers may need one explicit link to the words and order they just used. Keep the pair and model its meaning on the first correct tap.

**Try**  
({x}, {y}) means {x} across and {y} up.

### 109 · Navigation Bay · Stray tap after finding column

> Stay on the blue line above {x}.

**Keep** · clear · useful · [route.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/route.js#L52)

The chosen column survives an off-line tap. The number gives another way to find it besides colour. Keep that part of the child’s work.

### 110 · Navigation Bay · Reversed pair

> You found {a} across and {b} up. Start with {x} across.

**Keep** · clear · useful · [route.js 53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/route.js#L53)

Describes the child’s actual choice and addresses swapped order without supplying the point. Keep this distinct from a generic miss.

### 111 · Navigation Bay · Wrong first number

> You tapped {a} across. Look for {x} across.

**Keep** · clear · useful · [route.js 54](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/route.js#L54)

Gives a precise comparison with the child’s tap and leaves the vertical step open. Keep the actual tap visible.

### 112 · Navigation Bay · Right column, wrong height

> You went {b} up. Move {delta} down. / up.

**Revise** · unclear · useful · [route.js 55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/route.js#L55)

A relative move from the miss can work, but the main cue gives a height from zero. Two origins at once can confuse the next tap and the size of the gap is already supplied. Use one reference point by default. Offer a relative step on request.

**Try**  
You went {b} up. Start at the bottom of the blue line and count up {y} dots.

### 113 · Navigation Bay · Drone image name

> Scout, a gold drone with a blue lens and two solar panels

**Keep** · clear · inviting · [pictures.js 13](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/pictures.js#L13)

The label introduces a recognisable machine and names visible parts. It helps distinguish the sender from the dark ship. Retain the detail and share the word drone in visible dialogue too.

### 114 · Navigation Bay · Map number labels

> 0–10 across / 1–10 up

**Keep** · clear · useful · [pictures.js 70-74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/pictures.js#L70)

A shared zero and matching intervals let the child locate a point by counting either direction. Keep visible numbers and the bottom controls aligned.

### 115 · Navigation Bay · Map image and target names

> Star map. Zero is at the bottom left. Blue numbers go across. Gold numbers go up.

**Redesign** · unclear · useful · [pictures.js 77-79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/navigation/signal/pictures.js#L77)

The description orients a listener. A single image contains 121 transparent tap areas with no focusable point controls. A child relying on keyboard or screen-reader navigation cannot make the same choice. Provide equivalent independently selectable coordinates, keyboard operation and feedback for the child’s own mark. Preserve the two-number decision.

**Try**  
Scout’s map. Start at zero, at the bottom left. / {x} across, {y} up / Mark this spot

### 116 · Survey Room · First use or return before completion

> Keep the engine cool all the way home. Each flight lights one lamp. Light all three to finish one Engine task.

**Revise** · unclear · inviting · [starmap.js 17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/starmap.js#L17)

The engine gives this trip a purpose even before meeting Pip. A failed flight lights nothing. A child can also mistake the practice ship for the one at the dock. Introduce practice and the cooling supply. Specify which flights earn lights without prescribing how to count.

**Try**  
Practise flying home. Can you pack just enough water to keep the engine cool? Each time you get it right, a lamp lights up. Light all three to finish one Engine task.

### 117 · Survey Room · Return after earning credit

> All three lights are on! Star Map counts as one Engine task.

**Keep** · clear · inviting · [starmap.js 16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/starmap.js#L16)

Confirms the change on the desk and separates three flights from one credit. The attached Engine report then reflects the pilot’s other work or part choice. Keep this distinction even when Star Map is the first Engine job.

### 118 · Survey Room · Flight controls

> Try a flight / Keep flying / Look back

**Revise** · unclear · useful · [starmap.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/starmap.js#L18)

Try and Keep flying match start and resume. Look back can still open a third landing with Replay or a log offering an unfinished optional refill. It is unclear which will appear. Name the saved screen when complete. Preserve reopening without further work.

**Try**  
Try a flight / Keep flying / See my landing / See my flight log

### 119 · Survey Room · Wrapper heading

> Star Map

**Unused** · clear · useful · [starmap.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/starmap.js#L19)

The .starPilot style hides #msg. A separate header on the desk shows the current flight. Review that visible header.

### 120 · Survey Room · Named destinations

> Satellite / Telescope / KIS Station

**Keep** · clear · inviting · [routes.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/routes.js#L7)

Recognisable equipment and a return to school make a journey the player can follow. These names recur in the log and map description. Keep the same names across trip and review.

### 121 · Survey Room · Too many digits or blank

> Tap Erase to change the number. / Enter the number of drops first.

**Keep** · clear · useful · [routes.js 56,60](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/routes.js#L56)

The child has a precise correction before a flight or refill and keeps the selected path. Keep the label matched to the keypad.

### 122 · Survey Room · Wrong refill

> Check the three amounts in the flight log.

**Revise** · unclear · useful · [routes.js 65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/routes.js#L65)

Each row contains several numbers and a total. A child can double-count a row or add every star again. Identify which three amounts to check without supplying the result.

**Try**  
Find the total drops for each flight. Count each flight just once.

### 123 · Survey Room · Guide and shortage names

> Red dwarf / Yellow star / White star / Blue giant

**Keep** · clear · inviting · [sky.js 4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/sky.js#L4)

Distinct names, shapes and colours help children notice which star needed more cooling. New space words have pictures and explanations. Keep names consistent in the guide and retry feedback.

### 124 · Survey Room · Guide facts for red dwarf and blue giant

> Small and cooler than the Sun. / Huge and very hot.

**Keep** · clear · inviting · [sky.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/sky.js#L5)

The contrasts help explain why one star costs more water to pass in this simulation. Each caption is short beside a named picture. Keep the temperature clues. Describe the numbers as game costs in the guide.

### 125 · Survey Room · Guide facts for yellow and white stars

> Our Sun is one. / Hotter than our Sun.

**Keep** · clear · inviting · [sky.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/sky.js#L5)

A familiar star supplies a useful point of comparison. These brief captions invite looking beyond the numbers. Retain the Sun as a reference.

### 126 · Survey Room · Map markings

> {1, 5, 10, 25} / A / B

**Keep** · clear · useful · [sky.js 55-56,58-59](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/sky.js#L55)

Printed quantities allow counting without guessing a star’s colour or recalling the guide. The letters match the path buttons. Keep numerals, shapes and path letters on the same drawing.

### 127 · Survey Room · Map and ship image names

> Star Map to {port} / Your ship

**Keep** · clear · useful · [sky.js 62,64](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/sky.js#L62)

The labels identify the destination and pilot’s craft. The route choices have separate spoken amounts and the first flight names both values. Keep the companion text and accessible path controls.

### 128 · Survey Room · Water quantities

> {n} drop / {n} drops

**Keep** · clear · useful · [flight.js 15](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L15)

The quantity and unit travel together, including zero left or just one drop. This keeps guide values and feedback comparable. Keep singular and plural forms across all stages.

### 129 · Survey Room · Choosing on map or buttons

> Path A / Path B / Path {letter}, {values joined by plus}

**Keep** · clear · useful · [flight.js 16,75-78,83-88](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L16)

The map’s spoken control supplies the numbers for each option and both sets of controls expose selection. The child can compare before committing. Keep both ways to choose and preserve each path’s draft.

### 130 · Survey Room · Help in the optional log

> Add the first two trips. Then add the trip home.

**Keep** · clear · useful · [flight.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L18)

Names a manageable order for three totals. It reuses the journey without giving the number. Keep the route home as the last total.

### 131 · Survey Room · Help before selecting

> Tap a path to try it. You can change paths.

**Keep** · clear · inviting · [flight.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L19)

The promise is true. Each option remembers its digits, so testing a different route has little cost. Keep the permission to change paths.

### 132 · Survey Room · First-flight help

> Start at {second}. Count on {first} more.

**Keep** · clear · useful · [flight.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L20)

Starting at the larger visible amount gives a useful counting strategy. The sum still belongs to the player. Keep this as requested help, allowing either order.

### 133 · Survey Room · Homeward help

> Make a group of 10 first. Can you fly with 40 drops or less?

**Revise** · unclear · useful · [flight.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L21)

Some routes include a single 10 but no group of smaller terms making 10. A compulsory first step can stall a valid method. Allow spotting a ten or making one and keep the limit.

**Try**  
Can you spot a 10 or make one? Check if your path needs 40 drops or fewer.

### 134 · Survey Room · Second-flight help

> Add two stars. Then add the last one.

**Revise** · unclear · useful · [flight.js 22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L22)

The route has three stars. Literally counting stars produces three, unlike adding the different drop costs. Name what gets added.

**Try**  
Add the drops for two stars. Then add the drops for the last star.

### 135 · Survey Room · Right sum above supply

> {n} is right! You only have 40 drops. Try the other path.

**Keep** · clear · inviting · [flight.js 28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L28)

Acknowledges correct reasoning and explains why the ship cannot leave. A different path is still the pilot’s decision. Preserve this distinct response and both path drafts.

### 136 · Survey Room · Wrong sum above supply

> You only have 40 drops. Check your sum or change paths.

**Keep** · clear · useful · [flight.js 29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L29)

Both a recalculation and a different path are sensible. The message avoids confirming an incorrect total. Keep both recoveries available.

### 137 · Survey Room · Water runs short

> {n} drops left. The {star} needs {cost}.

**Revise** · unclear · inviting · [flight.js 31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L31)

Remaining water and next cost are strong evidence for a retry. The star appears to need the water even though it is the engine being cooled. Put the need on the ship and keep the remaining amount.

**Try**  
{n} drops left. Your engine needs {cost} to pass the {star}.

### 138 · Survey Room · Too much water

> {n} drops left over. Use just enough water.

**Revise** · conflicts · inviting · [flight.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L32)

A ship can reach the destination with spare water and still fail. Exact use is explained only after the attempt. A pilot saving a reserve made a reasonable choice. Explain the exact-use practice goal before launch and distinguish safe arrival from that goal.

**Try**  
You made it with {n} drops to spare. Try to land with none left this time.

### 139 · Survey Room · In-flight header

> STAR MAP / FLIGHT {n} OF 3 / To the satellite / To the telescope / To KIS Station

**Keep** · clear · inviting · [flight.js 42-43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L42)

A clear destination and progress through three legs create a short trip home. They stay visible with the guide open. Keep the flight counter distinct from Engine tasks.

### 140 · Survey Room · Home screen heading

> KIS STATION / Flight log

**Keep** · clear · useful · [flight.js 42-43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L42)

Frames the list as a record of the player’s own trip and makes the return to school clear. Keep this context above the optional calculation.

### 141 · Survey Room · Optional reference

> Star guide / Close guide

**Keep** · clear · inviting · [flight.js 44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L44)

The pilot can investigate the stars without losing the current route or digits. A matching label closes the guide. Keep it optional, including after landing.

### 142 · Survey Room · Star guide entries

> {star name} · {n} drop(s) / {fact}

**Revise** · unclear · inviting · [flight.js 52-58](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L52)

The guide rewards curiosity with a science fact. Side by side, the fact and the water number can suggest a real property of stars instead of a practice rule. Explain the cost once above the guide.

**Try**  
In this practice flight, hotter stars heat your engine more. These drops keep it cool as you fly past.

### 143 · Survey Room · After optional refill

> Tank full / Three practice flights complete! / You replaced every drop.

**Revise** · conflicts · useful · [flight.js 45-46,112](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L45)

The three flights and Engine mark were complete before this calculation. The log total also exceeds 40, which was the homeward supply. Filling one tank can sound impossible. Mark completion before the refill. Describe replacing the water from all three flights separately.

**Try**  
You’re home! You put back every drop you used on all three flights.

### 144 · Survey Room · Log before refill

> How many drops did you use in all? / Refill the tank if you want to. / Refill

**Revise** · unclear · inviting · [flight.js 46,112,119](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L46)

A supply job gives a reason to add the flight totals. On a return, the optional line can disappear behind Help or an error and the mandatory-looking question remains. Put credit and optionality in the persistent heading. Keep the calculation available after leaving.

**Try**  
Flights complete! Want to replace the water you used on all three flights? / Replace water

### 145 · Survey Room · First two landings

> You made it! The engine stayed cool.

**Keep** · clear · inviting · [flight.js 47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L47)

The successful trip answers the original cooling challenge. A child can replay it before continuing. Keep the link between the amount and the engine.

### 146 · Survey Room · Third landing in the connected game

> Home safe! Star Map complete. Engine Core · {n} of 3 tasks.

**Keep** · clear · inviting · [flight.js 47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L47)

The ship made it back. Credit is recorded at this landing and reflects other jobs in any order. The refill remains extra. Retain the report here before the log opens.

### 147 · Survey Room · Fallback when no progress callback exists

> Home safe! The engine stayed cool.

**Unused** · clear · inviting · [flight.js 47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L47)

The connected mount always supplies the Engine counter. This shorter conclusion belongs to a separate use of the desk. Exclude from guest conclusions.

### 148 · Survey Room · First cooling task

> Cool the engine. You need {first} drops, then {second} more. / Water for the engine

**Revise** · unclear · flat · [flight.js 48,103](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L48)

The quantities are clear. The rule requiring no spare water is missing. The only visible mention of water here is hidden at widths up to 690 pixels, so a child starting in Survey may have no context. Put water, heat and exact use into the main task on all screens.

**Try**  
Stars heat your engine. Pack just enough water to land with none left. You’ll need {first} drops, then {second} more.

### 149 · Survey Room · Second flight

> Choose a path. Add the drops on your path.

**Keep** · clear · useful · [flight.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L49)

Both routes are possible. Choosing one gives the child ownership of which amounts to add. Keep a real choice and avoid implying only one route works.

### 150 · Survey Room · Last flight

> You have 40 drops. Which path can you fly?

**Keep** · clear · inviting · [flight.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L49)

The limit changes the meaning of a correct total. The child must choose a route as well as work out its cost. Keep the supply visible and allow equality.

### 151 · Survey Room · Log entries

> {port} · Path A / Path B / {numbers joined by +} / {total} drop(s)

**Keep** · clear · inviting · [flight.js 68-70](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L68)

The log remembers the actual routes and shows how the totals were made. A single-path first trip needs no letter. Keep the selected paths and distinguish each row total visually.

### 152 · Survey Room · Equation and output

> {addends} + … = ? / Water in drops / drops

**Keep** · clear · useful · [flight.js 92-101](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L92)

The equation gathers only the chosen terms, or the three flight totals at home. The named output gives the unit in speech. Keep the unknown open and the selected quantities intact.

### 153 · Survey Room · Second flight before choosing

> Tap a path to see its sum.

**Revise** · conflicts · flat · [flight.js 102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L102)

A tap reveals the numbers and a question mark. A child expecting the sum itself has been promised the answer. Describe what actually appears.

**Try**  
Tap a path to see which numbers to add.

### 154 · Survey Room · Third flight before choosing

> Find a path that needs 40 or less.

**Keep** · clear · useful · [flight.js 102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L102)

Clarifies that exactly 40 is allowed. The pilot still decides which route fits. Keep the inclusive limit with the units nearby.

### 155 · Survey Room · Keypad

> 1–9, 0 / Erase

**Keep** · clear · useful · [flight.js 105-107](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L105)

Simple digit entry and one-digit correction make a second attempt straightforward. Keep the same correction label in the error.

### 156 · Survey Room · Help switch

> Help / Hide help

**Keep** · clear · useful · [flight.js 110-111](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L110)

A child can request the current hint and dismiss it. The hint changes with route choice and stage. Keep optional and separate from the star guide.

### 157 · Survey Room · Water at a successful landing

> You used exactly {n} drops.

**Keep** · clear · useful · [flight.js 113](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L113)

Restates the successful prediction as water used. It provides evidence for the later log. Keep it beside the arrival message.

### 158 · Survey Room · No path selected or ready for a total

> Only the stars on your path count. / How many drops do you need?

**Keep** · clear · useful · [flight.js 114](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L114)

The first line excludes the other route. The second asks for water after a route has been selected. Keep these in their respective stages.

### 159 · Survey Room · After landing

> Replay / Next flight / Flight log

**Revise** · unclear · useful · [flight.js 117-118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L117)

Next flight and Flight log are accurate. Replay shows the same result, without reopening the choice. Advancing removes this replay opportunity. In reduced motion it returns straight to the same screen. Label the viewing action explicitly and offer a readable result history for reduced motion.

**Try**  
Watch again / Next flight / Flight log

### 160 · Survey Room · Commit a prediction

> Fly

**Keep** · clear · inviting · [flight.js 119](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L119)

Trying a number actually sends the practice craft along the route if the supply allows. Failure preserves the chance to change the prediction. Keep the pilot’s action and retry.

### 161 · Survey Room · Moving water display

> {n} drops on board. / {water} − {cost} = {n} drops left.

**Redesign** · unclear · inviting · [flight.js 149,174](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L149)

Each subtraction gives a reason for the new supply. A line can change after about a second and reduced motion bypasses these steps entirely. A child who needs longer can miss why a route failed. Keep a readable list of steps from the last attempt on request, including with reduced motion.

**Try**  
See where the water went

### 162 · Survey Room · During flight

> Pause / Resume

**Keep** · clear · useful · [flight.js 151-152](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L151)

A child can stop to inspect the current water reading and continue the same flight. Preserve the paired control when motion is shown.

### 163 · Survey Room · Skip remaining motion

> Finish

**Revise** · unclear · useful · [flight.js 153](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/survey/flight.js#L153)

The prediction is already recorded. Finish may sound like ending the whole task or forcing a safe arrival. It only shows the result sooner. Name the action and retain the actual outcome.

**Try**  
Show result
