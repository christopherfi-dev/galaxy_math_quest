# Power Bay

[Review guide](README.md) · [Original decisions](power.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Power Bay · old wire labels

> hundred, ten, one, s

**Unused** · clear · useful · [circuit-model.js 5,7-9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit-model.js#L5)

The old labels named places directly. Current contacts display values instead. Exclude these labels from the explanation a child gets today. Only the old board data carry over.

### 2 · Power Bay · old board size errors

> Connect three wires first. / Too many wires. Tap a wire to disconnect it.

**Unused** · clear · useful · [circuit-model.js 60](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit-model.js#L60)

This was a count of loose choices. Current sockets limit each digit to one link. Keep out of the active retry list. The guest calls GMQWires.test.

### 3 · Power Bay · old board feedback

> of 3 match. Check the place of each digit.

**Unused** · clear · useful · [circuit-model.js 63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit-model.js#L63)

The advice names place value, but this older test never runs at the current desk. Judge the active end-to-end test separately.

### 4 · Power Bay · first wire board visit or no row lit

> The landing lights are off. Two boards control them.

**Revise** · clear · useful · [circuit.js 17,23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L17)

The dark lights and two boards suggest a job. The pilot's reason is hidden at the desk, and the number on a board has no role yet. Give the pilot a need before the first tap and connect the number to the light controls.

**Try**  
Pilots need these lights to land. Each board has a number to wire up. Can you light both rows?

### 5 · Power Bay · first success, log and return

> One row of landing lights is on. The other is still dark.

**Keep** · clear · inviting · [circuit.js 18,23,66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L18)

A real change on the runway rewards the first match and leaves a reason to try another number. Keep the half-lit image, log and return wording together.

### 6 · Power Bay · second success, log and return

> Both rows of landing lights are on.

**Keep** · clear · inviting · [circuit.js 19,23,66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L19)

A definite end matches the two lights at the bench. Children can leave without the four-digit challenge. Keep the saved result independent of the extra board.

### 7 · Power Bay · first attempt and return

> Try it / Keep practising / Look back / Leave

**Revise** · clear · useful · [circuit.js 24,27](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L24)

The labels leave the choice with the cadet. Practising understates the chance to finish a real saved row. Name the task and the resumed work while keeping the exit and review.

**Try**  
Wire the lights / Keep wiring / Look back / Leave

### 8 · Power Bay · hidden board message

> Both rows are lit. A pilot can see where to land. / Connect one wire for each digit. Tap again to disconnect.

**Unused** · clear · inviting · [circuit.js 31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L31)

The first line supplies a good reason, the second offers help. Both go into #msg, hidden by connected/close.css line 68 at this desk. Move the pilot's need to the first spoken approach. Keep unplugging help on the visible panel.

### 9 · Power Bay · active target

> Board 1 of 2 / Board 2 of 2 / Landing lights

**Keep** · clear · useful · [circuit.js 42-43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L42)

Board count and runway distinguish the next job from how many rows are already lit. Keep these short labels alongside the changing runway.

### 10 · Power Bay · two boards complete

> Both rows are lit / Lights on

**Revise** · clear · flat · [circuit.js 42-43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L42)

Two labels repeat the same fact above the same picture. This is the moment to show who benefits. Use the second line to explain the result, within the available space.

**Try**  
Both rows are lit / Pilots can see where to land!

### 11 · Power Bay · optional challenge or review

> Extra board / Four digits / Try 1,432 / Review 1,432 / Back to the lights

**Keep** · clear · inviting · [circuit.js 42-43,60,69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L42)

A specific larger number invites a stretch after the real job. The return goes back to the record and a powered board is review only. Retain the choice to skip and the accurate review label.

### 12 · Power Bay · runway image name

> 0 / 1 / 2 of 2 rows lit

**Keep** · clear · useful · [circuit.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L45)

A count gives the visual change in words and keeps two rows distinct from three or four digits. Keep the accessible count on both visits and the extra board.

### 13 · Power Bay · finished board reports

> [number]   [value] + [value] + [value]

**Revise** · unclear · useful · [circuit.js 57-58](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L57)

The two saved arrangements make a good comparison. A gap between the number and sum relies on visual layout to express equality. Show the relationship as an equation, as on the extra board.

**Try**  
[number] = [first value] + [second value] + [third value]

### 14 · Power Bay · next board, also after return with no wires

> One row is lit. The digits have moved. Wire the new number.

**Revise** · unclear · inviting · [circuit.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/circuit.js#L68)

The puzzle reuses the same digits. Exactly two swap places and one stays put. After a break the old order is gone. Invite a comparison without giving the new values. Consider retaining the previous number for comparison.

**Try**  
One row is lit! Two digits swapped places. What is each digit worth now?

### 15 · Power Bay · optional 1,432 contacts

> 1,432 / 40, 1,000, 2, 4,000, 20, 300, 30, 100, 4, 400, 3, 200

**Keep** · clear · inviting · [wires.js 4-5,9,14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L4)

Each digit has its value available and plausible alternatives. A choice such as 4,000 makes the thousands place matter. Keep the extra set optional and allow any order of links.

### 16 · Power Bay · fixed demonstration

> 634 / 4, 60, 30, 600, 40, 400, 6, 300, 3

**Unused** · clear · useful · [wires.js 13](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L13)

This example layout is available to the separate study. The guest shuffles two numbers. It can produce 634 by chance. Do not assume a child saw this demonstration.

### 17 · Power Bay · tap an occupied end with a choice pending

> That end is busy. Tap your first choice to cancel.

**Revise** · unclear · useful · [wires.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L21)

A changed selection or a return can make the first choice hard to identify. The currently selected end is the one that cancels. Refer to the selected end and say what is already there.

**Try**  
That end already has a wire. Tap your selected end again to cancel.

### 18 · Power Bay · drag to or from a used end

> Tap a connected end to unplug it first.

**Revise** · conflicts · useful · [wires.js 31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L31)

This works without a pending choice. With one end already selected, tapping a used end produces the busy message instead. When a choice is pending, show the cancellation instruction first. Otherwise keep the unplug tip.

**Try**  
Tap your selected end again. Then tap the wire you want to unplug.

### 19 · Power Bay · switch with missing links

> Connect every digit first.

**Keep** · clear · useful · [wires.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L36)

The child can see which digit still lacks a wire and can keep all other links. Keep the nudge separate from a judgement of the links already made.

### 20 · Power Bay · full incorrect board

> [count] of [3 or 4] correct. Check where each wire ends.

**Revise** · clear · useful · [wires.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/wires.js#L39)

The count lets a child reconsider a match without giving away the right ends. Repeated guesses could also raise it. Keep the count. On retry direct attention to a digit's place and ask for an explanation on a changed board before inferring understanding.

**Try**  
[count] of [total] correct. What is each digit worth in its place?

### 21 · Power Bay · contacts, seen and accessible

> Digit [digit] / Value [number] / [digits and formatted pad values]

**Revise** · unclear · useful · [schematic.js 35,39-44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L35)

The central digits form one number visually. The accessible names distinguish contacts but omit that whole number on both ordinary boards, so a listener must reconstruct it from separate controls. Give the group a spoken target before the digit buttons and retain the individual names.

**Try**  
Wire the number [number].

### 22 · Power Bay · optional explanation

> Help / Hide help

**Keep** · clear · useful · [schematic.js 49,85-86](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L49)

A child can try an example or hide it without changing a single link. Preserve the two labels and the saved record of opening help.

### 23 · Power Bay · test control and complete wiring

> Switch on / Ready to test? Tap Switch on.

**Keep** · clear · inviting · [schematic.js 51,93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L51)

The suggested action matches the button. The child decides when to test the lights and can still change a wire. Keep the test separate from making the last link.

### 24 · Power Bay · starting or editing wires

> Tap a digit, then its value. Tap a wire end to unplug it.

**Revise** · clear · useful · [schematic.js 54,93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L54)

The two taps are manageable and reversible. Equal-looking numbers appear both inside the target and on the rim. Point to the middle and the edge at first contact. Retain the short unplug tip after a link.

**Try**  
Tap a digit in the middle. Then tap its value on the edge. Tap a wire end to unplug it.

### 25 · Power Bay · contact state for assistive technology

> Digit [digit] wired to [value] / Selected / Free

**Keep** · clear · useful · [schematic.js 80-81](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L80)

The description distinguishes a pending choice from an actual link even though both are pressed. The child can check an end without seeing the colour. Keep the full pairing in words. Give saved dots their own description too.

### 26 · Power Bay · powered board equation

> [number] = [value] + [value] + …

**Keep** · clear · useful · [schematic.js 87](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L87)

The equation confirms what each link contributes. It remains on the extra board. The first two boards immediately advance or show the separate report. Keep the extra equation. Do not count the transient first two as reading opportunities. Preserve them in the report.

### 27 · Power Bay · help example

> In [acd], the [c] means [c]0. In [adc], it means [c].

**Keep** · clear · inviting · [schematic.js 89-90](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L89)

Two positions change the worth of one digit. The example uses different digits from the child's board and leaves the matching work intact. Keep the pair. On the four-digit board test whether a pupil can also explain the new leftmost place.

### 28 · Power Bay · one end selected, either direction

> Now tap its value. / Now tap the digit.

**Revise** · unclear · useful · [schematic.js 91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L91)

Both orders work. After returning with a saved choice, “its” has no named referent and the child may have forgotten the first tap. Include the selected digit or value without disclosing its match.

**Try**  
You picked the digit [digit]. Tap its value. / You picked [value]. Tap the digit that is worth that much.

### 29 · Power Bay · old unfinished selection

> Dots show your saved wires. Choose where they go.

**Redesign** · conflicts · useful · [schematic.js 77,81,92-93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/schematic.js#L77)

Dots mark old value choices with no linked digits. A wrong old choice can stay dotted even after all digits are connected, hiding the test cue. Those buttons are announced as free. Call them earlier choices, describe dotted contacts, and give the complete-board test cue priority.

**Try**  
Dots show values you picked before. You can change them. / Earlier choice, free

### 30 · Power Bay · bench after either message

> You tested the radio. Earth heard you. / Look back

**Keep** · clear · inviting · [allocation.js 18,22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L18)

A short success line works for words or taps. The saved reply rewards a revisit and Jo has a response at the dock. Retain the review without forcing a new call or a visit to Jo.

### 31 · Power Bay · resume during the call

> The five robots carry your voice to Earth.

**Revise** · unclear · useful · [allocation.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L19)

The purpose is clear, but this sounds complete even with no robots on and says nothing about the pending reply when all five are ready. Match the invitation to progress. Leave both calls open.

**Try**  
[count] of 5 robots are on. Can you help the rest send a message to Earth? / All five radios are ready. What will you send to Earth?

### 32 · Power Bay · return after Dot, before mission

> The practice robots are ready. Now test the radio to Earth. / Radio crew

**Revise** · conflicts · inviting · [allocation.js 20,22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L20)

The promise of a call is a strong reason to continue. Choosing Radio crew here actually reopens Dot's victory and another start button. Name the intermediate stop or take this choice directly to the crew. Connect the two jobs.

**Try**  
You got Dot’s radio working! Can you do the same for the robots that call Earth? / Back to Dot

### 33 · Power Bay · practice invitation

> The big batteries won’t fit these robots. Can you swap them for smaller ones with the same power?

**Keep** · clear · inviting · [allocation.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L21)

Size explains why a working battery needs changing. Preserving power gives a real constraint while leaving the strategy open. Keep this before the first exchange even if the player has already met Lamp Bot at the spare batteries.

### 34 · Power Bay · start, resume and decline

> Help the robots / Keep helping / Radio crew / Leave

**Keep** · clear · useful · [allocation.js 22,27](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L22)

The practice verbs signal new or saved work. Once the mission has started, Radio crew returns to the saved map or robot. Leaving spends nothing. Keep these options. Handle the narrow pre-mission gap separately.

### 35 · Power Bay · bench dialog setup

> Battery swap

**Unused** · clear · useful · [allocation.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/allocation.js#L23)

The label is set on #msg but power/swap/swap.css line 2 hides it. The practice count and robot supply the visible context. Judge the first question without assuming this heading was seen.

### 36 · Power Bay · practice names and feedback

> Lamp Bot, lamp, Lamp Bot’s lamp is on! / Bo, fan, Bo’s fan is spinning! / Dot, radio, Dot’s radio is on!

**Keep** · clear · inviting · [model.js 4-6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L4)

A named robot and a visible working part reward each exchange. Dot's radio is a natural link to calling home. Keep the different consequences and connect Dot's success to the next choice.

### 37 · Power Bay · unreachable practice result

> [n] × [unit] = [power] units of power.

**Unused** · clear · useful · [model.js 44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L44)

The equality is valid after a win, but the view renders its own proof and never asks for this note when won. Use the proof in play.js for the actual reading check.

### 38 · Power Bay · before trying a swap

> Swap the 10. Keep the other ones. / Include the tens the robot already has.

**Keep** · clear · useful · [model.js 45-46](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L45)

The first reminder singles out the big battery. The next two tell the player to count the loose tens as well. These are cues before a first answer. Keep the training support. Use the separate crew to observe an attempt without these reminders.

### 39 · Power Bay · after opening a pack

> Each [10 or 100] gives you 10 [ones or tens].

**Keep** · clear · useful · [model.js 45-46](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L45)

The rule matches the visible groups. It supplies the exchange, leaving the child to combine the groups with the loose cells. Keep it tied to Break apart. Record the attempt as supported once opened.

### 40 · Power Bay · entering 120 or 210 instead of a count

> That’s the power. How many tens make it?

**Keep** · clear · useful · [model.js 47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L47)

The child has found the value but the robots need a battery count. The question acknowledges the value and preserves the conversion. Keep the distinction between a correct total and the requested count.

### 41 · Power Bay · number matches the count of original cells

> Each pack gives 10 [ones or tens]. / You counted batteries. Try “Break apart”.

**Revise** · unclear · useful · [model.js 48](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L48)

A matching number alone cannot show what the child counted. Counting smaller batteries is exactly what the task asks. The expanded version is a sound cue. Name the different sizes and invite opening. Retain the expanded version.

**Try**  
Those batteries come in two sizes. Try “Break apart” to see the smaller ones.

### 42 · Power Bay · only loose cells entered

> You counted the small ones. Add the [10 / 100 / 100s].

**Revise** · conflicts · useful · [model.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L49)

For Bo, 2 is a count of tens. Adding 100 to 2 gives 102, while swapping the 100 gives ten more tens. “Small ones” also sounds like ones in a tens task. Ask for the missing packs in the same unit as the answer. Avoid assuming how the input was found.

**Try**  
How many more ones can you get from the 10? / How many more tens can you get from the 100? / How many more tens can you get from both 100s?

### 43 · Power Bay · Dot, answer 11

> There are two 100s. Did you use both?

**Keep** · clear · useful · [model.js 50](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L50)

It points to a plausible omitted pack and invites checking without stating how many tens make 210. Keep the specific second-pack prompt.

### 44 · Power Bay · all large packs counted, loose cells missing

> Now add the [ones or tens] beside the pack / packs.

**Keep** · clear · useful · [model.js 51](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L51)

The direction identifies the remaining cells and keeps the unit consistent. A player can finish by counting on. Retain both singular and plural pack forms.

### 45 · Power Bay · other wrong practice entries

> [n] × [unit] = [product]. That’s too little / too much power.

**Revise** · unclear · useful · [model.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/model.js#L52)

A comparison is helpful. An unexplained multiplication by 10 can lose a young reader, especially with a three-digit guess. Name the number of batteries and what that gives. Handle a single battery and a single unit in the singular.

**Try**  
[n] batteries worth [unit] each give [product] units. That’s too little power. / That’s too much power.

### 46 · Power Bay · radio partners

> Zip / Lux / Kip / Sol / Echo

**Keep** · clear · inviting · [crew.js 5-9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L5)

Short, distinct names on both the map and the workbench let the cadet choose a friend or return to one after a break. Keep names with the same portraits across the map, work and review.

### 47 · Power Bay · light picture open

> The gold batteries are for the light.

**Keep** · clear · useful · [crew.js 65-66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L65)

A concrete reference matches the row of five or seven. The spoken group also states the reserve, so colour need not carry the decision alone. Keep the pictured fourth split and the choice to open the fifth.

### 48 · Power Bay · total copied into radio share

> That’s all the power. Save some for the light.

**Revise** · unclear · useful · [crew.js 67](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L67)

Someone entering 110 instead of 11 tens has given units, while 11 counts all batteries. The same hint misses one of the two decisions. Distinguish the power reading from the total number of tens, then point back to the light.

**Try**  
[power] is the power in units. How many tens are left after you set some aside for the light? / That’s every battery. Which ones does the light need?

### 49 · Power Bay · entering the reserved five or seven

> That’s for the light. What is left?

**Keep** · clear · useful · [crew.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L68)

It recognises the other share and leaves the player to find the complement. Keep this short retry next to the total and the light's request.

### 50 · Power Bay · other incorrect radio shares

> [n] + [light] = [sum]. You have [answer] [ones or tens] in all.

**Keep** · clear · useful · [crew.js 69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L69)

Putting the two proposed shares together exposes the mismatch without giving the difference. It works for ones and tens. Keep the comparison and the unit. Ask what both addends represent before inferring a strategy.

### 51 · Power Bay · open packs before sending

> Keep the same power.

**Keep** · clear · useful · [crew.js 71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L71)

The short reminder connects the new radio crew to the old swap and leaves the quantity unresolved. Retain the reminder with the optional picture.

### 52 · Power Bay · Lux or Sol, units entered as tens

> That’s the power. How many tens make it?

**Keep** · clear · useful · [crew.js 73](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L73)

This recognises an accurate value such as 110 but asks for the number of tens. It still leaves a meaningful job. Keep the retry consistent with Bo and Dot.

### 53 · Power Bay · input equals number of original cells

> You counted packs. What is each one worth?

**Revise** · conflicts · useful · [crew.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L74)

For Lux this fires on 2, one pack and one loose ten. It can also fire after the pack has disappeared. The input cannot prove a counting strategy. Ask about value without guessing what the child did. Match the cue to the picture.

**Try**  
What is each big battery worth in smaller ones? / Count the little batteries in each group. Are there any more beside them?

### 54 · Power Bay · one group short

> Did you count every large pack?

**Revise** · clear · useful · [crew.js 75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L75)

The question points to a possible missing group, including Echo's third group. It gives no answer. Keep the focus on groups. Make it work when the packs are already open too.

**Try**  
Did you count every group of ten?

### 55 · Power Bay · loose cells omitted

> Remember the small batteries too.

**Revise** · unclear · useful · [crew.js 76](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L76)

Useful before opening. Once every cell is small this no longer identifies the loose cells, which can be one, two, three or four. Refer to the extra cells beside the groups.

**Try**  
Did you count the batteries beside the groups too?

### 56 · Power Bay · other wrong crew totals

> [power] units is too little / too much power. Try again.

**Revise** · unclear · useful · [crew.js 77](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/crew.js#L77)

The direction helps, but typing 8 tens produces 80 units without saying why the displayed number changed. A guess of 1 one also gives “1 units”. Echo the count and size before comparing. Use singular forms for one.

**Try**  
8 tens give 80 units. That’s too little power. Try again. / 1 battery gives 1 unit. That’s too little power. Try again.

### 57 · Power Bay · radio map destination

> Earth

**Keep** · clear · inviting · [illustrations.js 59,66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/illustrations.js#L59)

A planet at the end of the chain gives the task a destination. The art is hidden from assistive technology but the mission heading also names Earth. Retain the planet label and the text alternative in the mission.

### 58 · Power Bay · optional bench narration

> Read to me

**Revise** · unclear · useful · [play.js 13-19,178](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L13)

Where speech is available it reads the marked story, quantities, feedback and questions. Robot buttons and both message choices are omitted. A listening child hears “What will you send?” with no replies. Include available choice names and relevant progress in the narration. Check the two message choices in a real voice.

**Try**  
Choose “Can you hear me?” or send two taps.

### 59 · Power Bay · optional practice away from screen

> Real blocks / With real blocks / Use real blocks with a partner.

**Revise** · clear · inviting · [play.js 48,50,177](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L48)

The optional route offers a partner and a way to build the same quantity with hands. Repeated headings take room without saying who does what. Give one partner a first job and the other the swap. Keep the short entry button.

**Try**  
With real blocks / One of you can build the robot’s batteries. The other can swap the blocks.

### 60 · Power Bay · partner build

> Build [10 + 1 + 1 + 1 / 100 + 10 + 10 / 100 + 100 + 10].

**Keep** · clear · useful · [play.js 51](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L51)

The sum preserves the exact batteries for each practice robot without doing the exchange. A partner can reproduce the original set. Keep the build matched to the active robot, even after opening a pack on screen.

### 61 · Power Bay · partner exchange

> Can you show the same power using only the smaller blocks? Swap jobs and try another number.

**Revise** · unclear · inviting · [play.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L52)

Taking turns is worthwhile. On Bo and Dot “smaller” can mean ones or tens if a box has all three sizes, though the robots ask for tens. Name the requested blocks for this robot and keep the chance to invent another example.

**Try**  
Can you make the same power with only [ones or tens]? Swap jobs and try another number.

### 62 · Power Bay · leave partner practice

> Show your teacher both ways. You can stop here. / Back to the robot

**Revise** · unclear · useful · [play.js 53-54](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L53)

Showing both arrangements can reveal a strategy, but a solo cadet may have no teacher present. The manual has no way to mark practice done or unlock the call. Keep the option to stop and say how to continue in the game. Use the existing return button.

**Try**  
Show someone both ways. You can stop here or go back to send power to the robot. / Back to the robot

### 63 · Power Bay · practice request, including read aloud

> [name] / My 10 won’t fit. I need ones! / My 100 won’t fit. I need tens! / Both 100s are too big. I need tens! / Both hundreds are too big. I need tens!

**Keep** · clear · inviting · [play.js 60-62,66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L60)

Lamp Bot and Bo each explain the size problem. Dot calls attention to two packs while leaving the conversion open. The spoken alternative expands 100s correctly. Keep the request in the robot's own voice and the audio form of hundreds.

### 64 · Power Bay · fourth and fifth checked totals

> I need [5 or 7] [ones or tens] for my light.

**Revise** · clear · useful · [play.js 64](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L64)

The battery size and reserve are explicit. A new light appears, but the cadet has heard only about sending a radio message. Give the light a small reason tied to the visible result without prescribing subtraction.

**Try**  
My light shows I’m ready. It needs [5 or 7] [ones or tens].

### 65 · Power Bay · unsolved radio partner

> My radio takes [ones or tens].

**Keep** · clear · useful · [play.js 65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L65)

A particular radio accepts a particular battery size. The child still decides what that means for the larger packs. Keep the request next to the batteries and the total question.

### 66 · Power Bay · revisit a powered robot

> I can hear you!

**Keep** · clear · inviting · [play.js 65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L65)

An individual radio can now hear the cadet even if the full chain to Earth is unfinished. The robot responds personally. Keep the distinction between this robot and the later reply from Earth.

### 67 · Power Bay · practice success

> Thanks! My [lamp / fan / radio] works!

**Keep** · clear · inviting · [play.js 66](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L66)

A grateful robot and moving or lit part make the exchange matter. The adjacent heading repeats the same result. Keep the robot's thanks and use spare space for what comes next.

### 68 · Power Bay · original battery groups

> [name]’s batteries / Power needed

**Keep** · clear · useful · [play.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L68)

The first identifies a robot's own set. The second distinguishes the current job from the whole supply remaining on the map. Keep both headings with their own pictures, including on review.

### 69 · Power Bay · second question after a correct total

> [answer] [ones or tens] in all / How many [ones or tens] are left for the radio?

**Keep** · clear · inviting · [play.js 68,99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L68)

Keeping the verified total next to the new question makes the remaining decision real. Sol can have 23 tens in all and need fewer for the radio. Keep the confirmed total visible through errors and after leaving halfway. Ask a pupil which batteries are for which part.

### 70 · Power Bay · cell markings and spoken sum

> 100 / 10 / 1 / + / plus

**Keep** · clear · useful · [play.js 43-44,71-80,86-89](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L43)

Original packs, groups of ten smaller cells and loose batteries preserve the value. The voice reads the addends in sequence and the child can count either way. Keep the values, group spacing and spoken addition. Check that the long Echo sequence is easy to follow aloud.

### 71 · Power Bay · expanded packs and spoken reservation

> 10 [ones or tens] / [5 or 7] for light / 10 [ones or tens], including [5 or 7] for the light

**Revise** · unclear · useful · [play.js 83-84](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L83)

The voice clearly says the reserve is inside the ten. The first visible caption replaces the ten with the amount set aside and could look like the value of the group. Show the whole and the reserved part together, as the voice already does.

**Try**  
[5 or 7] of 10 for the light

### 72 · Power Bay · open and collapse picture

> Break apart / Put back together

**Keep** · clear · inviting · [play.js 91-92](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L91)

The child can inspect ten smaller batteries, collapse them and try again. Neither action spends power. The expanded state is exposed to assistive technology. Keep both controls. Count opening as support, including the automatically opened fourth split.

### 73 · Power Bay · practice and crew total, written and spoken

> How many [ones or tens] in all? / How many [ones or tens] give the same power?

**Revise** · unclear · useful · [play.js 100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L100)

The voice asks for equivalent power. On screen a child could reasonably count only visible small batteries in a folded set. This is especially weak for Echo's three closed packs. Use the fuller spoken question in both places.

**Try**  
How many [ones or tens] give the same power?

### 74 · Power Bay · answer display and spoken input

> ? / Number of batteries / You chose [n]

**Revise** · unclear · useful · [play.js 101-103](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L101)

The empty field and echo make an answer editable. “Number of batteries” fits the total but can also mean all the batteries during a split. Give the field and the spoken echo the size and the intended share when relevant.

**Try**  
Tens for the radio / You chose [n] tens for the radio. / Ones in all / You chose [n] ones in all.

### 75 · Power Bay · number pad and delete

> 1 2 3 4 5 6 7 8 9 0 / ⌫ / Erase a digit

**Keep** · clear · useful · [play.js 107,109,189-193](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L107)

Familiar keys and a spoken delete label allow a child to fix an entry. Typing after a checked miss starts a fresh answer. Preserve both editing and a quick fresh try.

### 76 · Power Bay · submit a total or share

> Check total / Send power

**Keep** · clear · useful · [play.js 110-111](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L110)

The first three successes send power. For the last two the total is checked before the share is sent. The button correctly distinguishes these actions. Keep the actions distinct. Make the new light question stand out when Check total succeeds.

### 77 · Power Bay · return to an already powered radio

> [name] is on! / ✓ Light and radio ready / ✓ Radio ready

**Keep** · clear · useful · [play.js 114-115,122](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L114)

The review identifies exactly what worked. The app goes straight back to the map on a correct send, so this information requires another tap. Keep both review states. Give the child a visible way to find them.

### 78 · Power Bay · practice proof and ordinary crew review

> [answer] [ones or tens] = [power] units / 10 ones / 10 tens / [loose] more / +

**Keep** · clear · useful · [play.js 118-121](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L118)

A verified count and its power sit together. A child can revisit Lux and explain why 11 tens use 110 units. Echo correctly omits loose cells. Keep the power equation and the grouped explanation. A review can support explanation but cannot establish the first strategy.

### 79 · Power Bay · review a split

> [light] for the light + [rest] for the radio

**Revise** · unclear · useful · [play.js 121](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L121)

A split such as 5 and 18 is worth revisiting. The line omits the battery size and the whole must be inferred from the separate proof above. Connect both shares explicitly to the number of batteries, especially for tens.

**Try**  
5 tens for the light + 18 tens for the radio = 23 tens

### 80 · Power Bay · after Dot

> Practice complete! / Start the mission →

**Revise** · unclear · flat · [play.js 124-125](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L124)

The player has powered a radio, but the reason to continue is revealed only after pressing a generic mission button or leaving and returning. Let Dot introduce the call while the radio is working and name the destination on the button.

**Try**  
My radio works! Five more robots can help you call Earth. / Meet the radio crew →

### 81 · Power Bay · after Lamp Bot and Bo

> Meet Bo → / Meet Dot →

**Keep** · clear · inviting · [play.js 127](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L127)

A new name gives a small reason to continue while the child still controls the pace. Keep the separate next step and the chance to return later.

### 82 · Power Bay · radio map, powered and waiting robots

> [name] needs power / [name] powered, review / ✓ [name]

**Revise** · clear · useful · [play.js 135-142](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L135)

A check mark tracks progress and the accessible name invites review. Sighted children may read the check as a finished, inactive tile and miss both the proof and split. Keep the labels and tell the player once that lit robots can be reopened.

**Try**  
Tap a robot with a tick to see where its power went.

### 83 · Power Bay · radio map milestones

> Call Earth / All five radios are on! / Earth answered!

**Keep** · clear · inviting · [play.js 145-146](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L145)

The titles separate the goal, a working chain and a real reply. Finishing the batteries leaves the child a choice of what to say. Keep this order and the status announcements.

### 84 · Power Bay · mission introduction, zero to two on

> Before you fly to Voltara, test your radio. Five robots carry your voice to Earth.

**Keep** · clear · inviting · [play.js 148](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L148)

The journey gives practice a purpose. A cadet can see why five radios belong together and why calling home matters. Keep the flight link and let the child choose the order. Move a short preview before the start button.

### 85 · Power Bay · last two on the map

> Two left! Each robot needs power for a light and a radio. / One more! Power the light and the radio.

**Keep** · clear · inviting · [play.js 148](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L148)

The new condition appears before the last two robots are chosen. The count remains accurate if a split is left unfinished and the other robot is visited. Preserve the warning and the return state. Let the robots say why the new light matters.

### 86 · Power Bay · common supply

> [remaining] units left

**Keep** · clear · useful · [play.js 152](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L152)

Power drops only after a complete send. If a ones robot is last, the meter supplies its total, but a child must still decide the radio share on a fresh game. Keep the shared balance. Check an earlier conversion such as Lux and a final split before inferring independent reasoning.

### 87 · Power Bay · next partner

> [name] is on! / Choose a robot to power. / Choose another robot. / Choose the last robot.

**Keep** · clear · inviting · [play.js 153](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L153)

A name acknowledges the last send and the cadet picks who comes next. The first two choices of light reserve follow checked totals, so either unfinished robot can be revisited. Preserve the freedom to switch partners and return to a half-finished split.

### 88 · Power Bay · choosing a call

> Your voice can reach Earth. What will you send? / “Can you hear me?” / Tap twice

**Revise** · unclear · inviting · [play.js 155-157](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L155)

The message choice gives the cadet a personal moment. “Tap twice” looks like a gesture instruction although one button press sends the knocks. The reply cannot then be changed. Name the message as an action and leave both choices unexplained until the reply. Keep the room exit available.

**Try**  
Your radio can reach Earth. What will you send? / “Can you hear me?” / Send two taps

### 89 · Power Bay · two taps, immediate reply and return

> You tap twice. Two taps come back from Earth. / “Come back safe, Cadet.”

**Keep** · clear · inviting · [play.js 160-161](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L160)

A cadet can recognise Jo's signal or discover its meaning here and ask Jo later. The echo gives an intimate result to a long chain of swaps. Preserve the echo in both discovery orders and on return.

### 90 · Power Bay · voice call, immediate reply and return

> You ask, “Can you hear me?” / “Loud and clear, Cadet! Call us when you reach Voltara.”

**Keep** · clear · inviting · [play.js 160-161](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L160)

The answer responds directly and gives the planned flight a reason to remember the radio. Jo can acknowledge this call too. Keep the voice route rewarding in its own right.

### 91 · Power Bay · after either reply

> ✓ Radio test complete

**Keep** · clear · useful · [play.js 162](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L162)

A definite end makes it safe to leave. It claims the test only, with no ship part or card awarded here. Keep the completion line and allow review without a second choice.

### 92 · Power Bay · practice and radio progress

> Practice [1–3] of 3 / [0–5] of 5 on

**Keep** · clear · useful · [play.js 175](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L175)

One count is the current practice, the other is robots actually on. A checked total with a light still pending correctly leaves the second count unchanged. Keep the words attached to the numbers, especially on return.

### 93 · Power Bay · return from robot

> All robots

**Keep** · clear · useful · [play.js 176](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/swap/play.js#L176)

The button takes the learner back to the group without losing a draft, incorrect answer or half-complete light. Keep this short route available on both work and review screens.

### 94 · Power Bay · successful spare test, room and return

> The ribbon is flying. The air pumps work on spare power.

**Keep** · clear · inviting · [emergency.js 5,14,30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/emergency.js#L5)

A visible ribbon points to a physical result. The refreshed room line agrees with the running fan even after closing the panel. Keep the result on exit and revisit.

### 95 · Power Bay · leave after the first transfer

> Life support is on. The air pumps are still off.

**Keep** · clear · useful · [emergency.js 6,14,30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/emergency.js#L6)

This tells the child exactly what worked and what is left for a return. Each instrument has a separate state. Keep the partial progress message when only one system is running.

### 96 · Power Bay · initial spare test or early return

> What if your ship loses power? Help Lamp Bot test the spare batteries.

**Keep** · clear · inviting · [emergency.js 7,30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/emergency.js#L7)

A safe “what if” frames training. The robot is named here, so the child need not have visited the practice bench. Keep the question, the named helper and the hypothetical stakes.

### 97 · Power Bay · start, return or decline

> Test spare power / Keep testing / Look back / Leave

**Keep** · clear · useful · [emergency.js 31,37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/emergency.js#L31)

The job is voluntary. The labels match a fresh test, saved work or a finished review, and none threatens to restart a tray. Retain these choices and the ability to walk away.

### 98 · Power Bay · spare dialog setup

> Emergency Power

**Unused** · clear · useful · [emergency.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/emergency.js#L32)

The heading in #msg is hidden by power/air/bay.css line 2. The panel itself renders the same heading. Count the visible panel heading once.

### 99 · Power Bay · spare quantity names

> ones / tens

**Keep** · clear · useful · [model.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L18)

The first tray takes ones and the second takes tens. The amount that changes is a count of batteries of the named size. Keep the unit in the question, count-on help and confirmation.

### 100 · Power Bay · spare system metadata

> Air pumps / Life support

**Unused** · clear · useful · [model.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L18)

These model names describe the right equipment, but the panel renders its own system labels and questions. Assess the visible versions in play.js.

### 101 · Power Bay · too small, too large or requested help on a top-up

> Too few. / Too many. / Start at [packed]. Count by [ones or tens] to [need].

**Keep** · clear · useful · [model.js 86,94,100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L86)

A child can count on from 112 to 115 or 14 to 64. The cue gives a method while leaving the number of steps for the child. Keep this after a miss or on request. Distinguish a prompted retry from an independent first attempt.

### 102 · Power Bay · rack or tray, input equals number of cells

> You counted batteries. How much power is in each one?

**Revise** · unclear · useful · [model.js 90](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L90)

The second question draws attention to value. A number matching the count cannot prove how it was obtained. Keep the useful question and avoid claiming a strategy.

**Try**  
That’s how many batteries there are. How much power does each one give?

### 103 · Power Bay · other incorrect rack or tray readings

> That’s too low. / That’s too high. / Check the numbers on the batteries.

**Keep** · clear · useful · [model.js 91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L91)

The comparison invites a fresh reading of the right group without specifying a method or the right total. Retain both directions and the chance to edit or start over.

### 104 · Power Bay · wrong battery chosen

> 10 is one ten. We need exactly 10 tens. / 100 is worth 100 ones. We need exactly 10 ones.

**Keep** · clear · useful · [model.js 93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L93)

The contrast is precise about the size of a single exchange. Only one alternative remains after this hint, so success then gives limited evidence. Keep “exactly” and look for an independent choice on the changed unit.

### 105 · Power Bay · spare supply help

> Start with the 100s. Then count the tens and ones.

**Keep** · clear · useful · [model.js 97](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L97)

Grouping by value is a practical route through the marked cells and still leaves the sum open. Later only one hundred remains. Retain the optional hint. Check the spoken form of 100s.

### 106 · Power Bay · first tray help

> Count the 100 first. Then count the other batteries.

**Revise** · unclear · useful · [model.js 98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L98)

The remaining cells on the opening tray include a ten and two ones. Counting objects after 100 suggests 103 instead of using their values. Ask for the values in the tray without supplying the total. Allow restored trays with no ten.

**Try**  
Start with 100. Add the numbers on the other batteries in the tray.

### 107 · Power Bay · pump tray help

> Start at 10. Count the ones in Lamp Bot’s tray.

**Keep** · clear · useful · [model.js 98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L98)

The second tray really does contain a ten and only ones beside it. A child can count on correctly here. Keep this distinct from the earlier mixed tray.

### 108 · Power Bay · help before breaking a battery

> Count by tens. Each row has five batteries. / Count by ones. Each row has five batteries.

**Keep** · clear · useful · [model.js 99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/model.js#L99)

The two rows of five make a smaller counting job and the new unit matters. The child still decides which single battery has that value. Keep the grouping and watch whether a child can explain what each row is worth.

### 109 · Power Bay · spare instruments

> aria-hidden (no written labels)

**Keep** · clear · useful · [panel.js 9,24,35-48](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/panel.js#L9)

The panel draws Lamp Bot, the light, fan and ribbon. The words for the change are in play.js. There is no independent text inside this image. Keep the adjacent on and off announcements and the spoken result available without motion.

### 110 · Power Bay · optional spare narration

> Read to me

**Verify** · clear · useful · [play.js 6-7,15-17,50](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L6)

The voice covers the equipment, labels, questions, help, current answer and both exchange choices when speech is available. The order follows the visual panel. Check a real device for number grouping and phrasing, especially the difference between one ten and ten tens.

### 111 · Power Bay · rack and tray cell labels and spoken list

> 100 / 10 / 1 repeated, spoken with commas

**Verify** · unclear · useful · [play.js 27-28,30-41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L27)

The marks give every value without doing the sum. A spoken list such as 100, 10, 1, 1 can run together. The second rack ends with seven separate ones. Retain countable marks. Test the spoken list against a reading by battery size, without giving the total.

**Try**  
One battery worth 100, one worth 10 and two worth 1 each.

### 112 · Power Bay · visible spare heading

> Emergency Power

**Keep** · clear · useful · [play.js 48](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L48)

The title identifies the equipment and the opening question already frames this as a test. Keep the short heading.

### 113 · Power Bay · optional clue

> Help

**Keep** · clear · useful · [play.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L49)

A brief label is enough to invite another strategy. The pressed state tells a listener whether help is open, and pressing again restores the previous feedback. Keep the reversible help and preserve the answer draft.

### 114 · Power Bay · equipment states

> Life support off / ✓ Life support on / Air pumps off / ✓ Air pumps on

**Keep** · clear · useful · [play.js 54-56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L54)

Two names and explicit states report progress even without the fan animation. Life support can be unfamiliar if this is the first job. Keep the literal status words and explain the role of life support once in the opening.

### 115 · Power Bay · success and return

> The air is moving! / Look at the red ribbon. The spare batteries passed the test. / ✓ Both systems are on

**Keep** · clear · inviting · [play.js 60-61,63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L60)

The ribbon gives a child a test they can see and the words confirm both consequences. The test ends without implying a part has been awarded. Keep the observable result and the persistent review.

### 116 · Power Bay · final reserve

> Still in the rack

**Keep** · clear · useful · [play.js 62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L62)

The leftover cells show that starting the pumps did not drain the entire supply. A child can check the remaining power without another required problem. Retain the visible remainder. A teacher can ask where it came from.

### 117 · Power Bay · standalone replay

> Try new batteries

**Unused** · clear · inviting · [play.js 19,64](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L19)

This would rotate supplies, but connected/emergency.js passes false for replay. Finishing in the guest leads to a review only. Exclude the replay from guest choices and evidence of a fresh attempt.

### 118 · Power Bay · exchange example

> 10 ones / 10 tens / [ten cells marked 1 or 10]

**Keep** · clear · useful · [play.js 68-71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L68)

Two rows of five show the required exchange. This is the value to match now, separate from how many batteries the robot will need later. Keep the example off the later top-up view so ten does not become the suggested answer there.

### 119 · Power Bay · compare before loading

> Lamp Bot has [packed] units / Life support needs [need] units / Air pumps need [need] units

**Revise** · clear · useful · [play.js 74-77](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L74)

The child's own reading stays beside the goal. The pair makes the difference visible without giving it away. “Has” could include other batteries held by the robot. Tie the first number directly to the tray just read and keep the equipment target.

**Try**  
In Lamp Bot’s tray / [packed] units

### 120 · Power Bay · empty and selected extra batteries

> Choose a number below. / [one to ten cells marked 1 or 10]

**Revise** · unclear · useful · [play.js 79-82](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L79)

Only the child's chosen batteries appear here. The empty prompt directs attention down, but the keypad is in the other column on wider screens. Once filled, the new row lacks a label. Name what the number controls and keep the label by the selected batteries.

**Try**  
Batteries to add / Choose how many.

### 121 · Power Bay · tray reading

> Lamp Bot’s tray / How many units are in Lamp Bot’s tray?

**Revise** · unclear · useful · [play.js 83,89](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L83)

The tray total is a distinct question. After breaking a battery, a new group appears with no explanation of who put it there or where the exchanged ten went. Explain that Lamp Bot has started the tray and the new batteries are available to finish it. Keep the reading separate.

**Try**  
Lamp Bot started this tray. Keep the batteries you just made beside it. How much power is in the tray so far?

### 122 · Power Bay · first rack

> Spare batteries / How many units in all?

**Revise** · unclear · useful · [play.js 84,90](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L84)

A child can come straight from Navigation. “Units” has yet to be tied to the numbers on the batteries. Counting objects is a reasonable first interpretation. Explain the marks once and invite a total without prescribing a method.

**Try**  
Each number shows how much power that battery holds. How many units of power are there in all?

### 123 · Power Bay · second rack

> Batteries left / Life support is on! Now start the air pumps. / How many units are left?

**Revise** · clear · inviting · [play.js 84,86,90](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L84)

A real system has started. The changed rack makes another reading worthwhile. The jump from 232 to 117 can still feel like a fresh pile if the first transfer was missed. Connect the change to what Lamp Bot just sent. Keep the remaining amount for the reader to work out.

**Try**  
Life support is on! We sent [first goal] units from this rack. How many units are left for the air pumps?

### 124 · Power Bay · first challenge

> Test your ship’s spare batteries. Can you get the air moving?

**Revise** · clear · inviting · [play.js 86](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L86)

Moving air is a concrete goal. Life support appears as the first target before the pumps, though the child has yet to learn why there are two jobs. Connect the two steps without revealing the amounts. Keep the test hypothetical.

**Try**  
Let’s see if the spare batteries can keep us breathing. Can you start life support and then get the air pumps moving?

### 125 · Power Bay · exchange question

> Which battery is worth exactly 10 [ones or tens]?

**Keep** · clear · useful · [play.js 91-93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L91)

“Exactly” rules out a larger pack that could supply at least that much. A single battery and the pictured group make a fair comparison. Keep this wording for both exchanges. Do not substitute a question about which could make more small batteries.

### 126 · Power Bay · top-up question

> How many [ones or tens] will you add?

**Keep** · clear · useful · [play.js 91-93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L91)

The named size distinguishes a count from a power difference. In round two the difference is 50 units, while the available answer is a number of tens. Keep the question alongside both values. Ask a pupil how they chose the number of tens after play.

### 127 · Power Bay · answer and narration

> ? / You chose [n] / You chose [n] [ones or tens]

**Revise** · unclear · useful · [play.js 94-96](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L94)

The output echoes a useful check but has no explicit accessible name. A selection of one produces “You chose 1 tens” or “1 ones” even though the Add button handles singular forms. Match the spoken and written units to the question. Use singular when one is selected.

**Try**  
Units of power / You chose [n] units. / You chose one ten. / You chose one battery worth 1.

### 128 · Power Bay · choice of single battery

> Break apart [100 or 10] / Break apart a [100 or 10]

**Keep** · clear · useful · [play.js 100-104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L100)

Familiar wording works even if the cadet has never visited the swap. Each button includes its value, and the voice reads both options. Keep the value on each control. Check that the voice treats each number as one battery.

### 129 · Power Bay · entry and correction

> 1–9, 0 / 1–10 / ⌫ / Erase a digit

**Verify** · clear · useful · [play.js 107-113,121-126](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L107)

For readings the keypad builds a number. For loading it selects one quantity. The visible 10 key makes ten available, while typing 0 on a keyboard quietly selects 10. Keep the two pad types, delete label and selected state. Check that a keyboard user can discover the 10 shortcut.

### 130 · Power Bay · check supply and tray

> Check tray / Check power

**Keep** · clear · useful · [play.js 115-117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L115)

Separate labels identify which reading will be tested. Neither control transfers power. The child can edit before checking. Keep Check separate from Add.

### 131 · Power Bay · send selection

> Add batteries / Add 1 one / Add 1 ten / Add [count] ones / Add [count] tens

**Revise** · unclear · useful · [play.js 115-117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/power/air/play.js#L115)

The button restates the exact quantity before sending. “Add 1 one” is awkward to read and hear. The value of one ten still matters on a wrong choice. Preserve the quantity check. Use a natural singular label for each size.

**Try**  
Add a battery worth 1 / Add a battery worth 10
