# Engine Bay, Weapons Bay and the Launch Bay range

[Review guide](README.md) · [Original decisions](weapons.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Weapons Bay · Ammo Count · First look or return

> The cannons fire in pairs. A single shot pushes the ship sideways.

**Revise** · unclear · inviting · [racks.js 22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L22)

There is a reason to make pairs even if the child missed Nia. The model turns, and a newcomer has yet to learn what a counter stands for. Link two shots to two counters and match the motion a child can test.

**Try**  
One cannon makes the ship turn. Can you get the ammo ready in pairs, one shot for each cannon?

### 2 · Weapons Bay · Ammo Count · Open or resume

> Try it · Keep practising · Look back

**Keep** · clear · useful · [racks.js 23,24](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L23)

Short choices distinguish a first attempt, saved work and a finished display. A child can also leave all five racks alone. Keep the saved spares and the chance to look again.

### 3 · Weapons Bay · Ammo Count · At the five racks

> Make pairs in every rack. Tap to add a spare. Tap again to take it back.

**Revise** · clear · useful · [racks.js 28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L28)

Reversing a tap is reassuring. The child might tap an individual counter to move it or look for a pile of extras. Name the whole rack as the control. Leave the choice of racks open.

**Try**  
Make pairs in each rack. Tap a rack to add one spare. Tap it again to take the spare back.

### 4 · Weapons Bay · Ammo Count · Rack names

> Red · Blue · Green · Gold · White

**Keep** · clear · useful · [racks.js 3,36,39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L3)

Each coloured stack also has a written name. That makes it possible to discuss or revisit one rack without giving its count. Keep names under their stacks in both states.

### 5 · Weapons Bay · Ammo Count · Accessible spare switch

> rack, … counters, spare

**Revise** · unclear · useful · [racks.js 44-45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L44)

The spoken count stays at the original value when a spare appears. The trailing word could sound like a spare is already there. Pressed is the only clue. Name the original quantity and the toggle. Retain the pressed state.

**Try**  
Red rack, 5 counters to start. Add or remove one spare.

### 6 · Weapons Bay · Ammo Count · Accessible finished rack

> rack, … counters · and a spare

**Keep** · clear · useful · [racks.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L42)

The child can hear the original amount and whether an extra counter finished a pair. That preserves a useful comparison. Keep both variants. Check one rack with a spare and one without.

### 7 · Weapons Bay · Ammo Count · Requested example

> Two counters side by side make a pair. The + marks a spare.

**Keep** · clear · inviting · [racks.js 71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L71)

The child can recognise the extra counter and find a partner without being told which rack to change. Keep the pictured pair. Speak the symbol as “plus” when reading it aloud.

### 8 · Weapons Bay · Ammo Count · Open and hide example

> Help · Hide help

**Keep** · clear · useful · [racks.js 72-78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L72)

The toggle lets a child choose when to see the example, then look again at their own work. Keep the expanded state and the record of help before a check.

### 9 · Weapons Bay · Ammo Count · Submit the five racks

> Lock the racks

**Keep** · clear · inviting · [racks.js 80-84](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L80)

A purposeful final action lets a child try an uneven arrangement and undo it before committing. Check all five only on request. Keep each submitted arrangement.

### 10 · Weapons Bay · Ammo Count · Success and later review

> All five racks are locked. Every counter has a partner.

**Keep** · clear · inviting · [racks.js 20,22,28,83](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L20)

The message names a visible outcome and gives a test the child can apply again. It works with or without a prior model visit. Retain the paired counters and the same result on the wall.

### 11 · Weapons Bay · Ammo Count · Below the finished racks

> Both cannons can fire together.

**Revise** · conflicts · inviting · [racks.js 64](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks.js#L64)

A child who visits the model next may only see Fire one. Only the wall sets the model’s power, and the model can also fire both before the racks are locked. Celebrate paired ammo here. Keep the model and rack tasks independent in either order.

**Try**  
The ammo is ready! Each pair has one shot for each cannon.

### 12 · Weapons Bay · Ammo Count · Check with a spare on an even rack

> A counter has no partner. Did a spare start a new row?

**Keep** · clear · inviting · [racks-model.js 35-36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks-model.js#L35)

This identifies a plausible cause even if another rack also needs a spare. Taking one back can be a good move. Keep the question and let the child find the rack.

### 13 · Weapons Bay · Ammo Count · Check with a missing spare

> One or more counters need a partner. Where could a spare finish a pair?

**Keep** · clear · inviting · [racks-model.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/racks-model.js#L37)

The question directs attention to an unfinished pair. It still works when several racks need attention. Preserve correct choices and allow another check.

### 14 · Launch Bay · Weapons Coding · Hidden panel message

> Practice cannons

**Unused** · clear · useful · [lock.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/lock.js#L5)

The panel needs a message to open. The stand stylesheet hides this one so it offers no extra explanation. Review the visible heading and goal in stand.js.

### 15 · Launch Bay · Weapons Coding · Log on unlock and test

> The practice cannons are unlocked. · Both practice cannons hit their targets.

**Keep** · clear · useful · [lock.js 14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/lock.js#L14)

The second claim waits for the voluntary test. Neither claims the ship launched, gained a part or powered the model. Keep two distinct records wherever the sequence survives.

### 16 · Launch Bay · Weapons Coding · Accessible picture before unlocking

> A closed lock on two practice cannons facing two targets.

**Keep** · clear · useful · [range.js 14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/range.js#L14)

The named objects explain what could move and where a test shot would go even without a prior conversation. Keep the two targets in the close view description.

### 17 · Launch Bay · Weapons Coding · Accessible picture after each choice

> A green V on the unlocked practice cannons. · Two gold stars on the targets.

**Keep** · clear · inviting · [range.js 14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/range.js#L14)

The first sign acknowledges opening the lock. The second rewards the shot. They let the listener recognise Nia’s later response. Keep both descriptions tied to their own states.

### 18 · Launch Bay · Weapons Coding · Heading and accessible group

> Nia’s cannon test · Cannon lock

**Keep** · clear · inviting · [stand.js 11,18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L11)

Nia gives the test an owner. The lock identifies the object in front of the cadet even on a Launch-first visit. Keep the practice setting clear if the activity changes.

### 19 · Launch Bay · Weapons Coding · Goal before opening

> Light all the odd numbers to unlock both practice cannons.

**Redesign** · clear · useful · [stand.js 7,28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L7)

The current command explains a lock rule but gives no reason to wait before firing. A completed grid permits an automatic pair of hits. It cannot show restraint around even targets. Let a mix of odd and even targets cross the sight. Include turns with only even numbers. Reward waiting, allow another try and offer a slower pace. Keep the choice independent of any running total.

**Try**  
Nia’s practice targets are moving. Fire at odd numbers only. Let the even ones go by.

### 20 · Launch Bay · Weapons Coding · Before a check and after a tap

> Tap again to turn a light off.

**Keep** · clear · useful · [stand.js 8,29,45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L8)

A child can undo an exploratory tap or correct a wrongly lit even number before checking. Retain this cue for the current grid. Give another pass after a mistake in the moving trial.

### 21 · Launch Bay · Weapons Coding · Spoken support and help

> Read to me · Help

**Keep** · clear · useful · [stand.js 12,15,79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L12)

A child can hear the prompt without requesting a maths hint. The speech button is hidden if speech is unavailable. Keep reading and help separate. Check speech on the intended device.

### 22 · Launch Bay · Weapons Coding · Each number and its toggle

> number · aria-pressed

**Keep** · clear · useful · [stand.js 36-38,43,52-55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L36)

The 36 distinct numbers from 1 to 999 present real odd and even choices. Pressed identifies the child’s selection without naming its parity. Preserve number reading and explicit states. Try an unfamiliar number later because repeated boards permit pattern memory.

### 23 · Launch Bay · Weapons Coding · Submit lights

> Try the lock

**Keep** · clear · inviting · [stand.js 31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L31)

Trying the lock checks the child’s whole decision. This is a safe attempt before any shot. Keep retry possible without a reset.

### 24 · Launch Bay · Weapons Coding · Check an untouched or cleared board

> Tap an odd number to light it up.

**Keep** · clear · useful · [stand.js 97-98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L97)

This gives a first action without identifying an answer. A child who cleared the board can begin again. Retain the cue in the grid.

### 25 · Launch Bay · Weapons Coding · Check one or both sorts of mistakes

> even … number is … on · odd … numbers are … off

**Keep** · clear · useful · [stand.js 97-98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L97)

Counts, including singular forms, tell the child if they need to remove lights, add lights or do both. Repeated checks can also guide guessing. Preserve both messages and the draft. Distinguish success after this feedback from a first try.

### 26 · Launch Bay · Weapons Coding · Help with pairs

> Can you put them in pairs? · 6 makes 3 pairs. · 7 makes 3 pairs with 1 left over. · Odd · Even

**Revise** · unclear · inviting · [stand.js 60,67-69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L60)

The side-by-side cases isolate the one extra counter. The opening question sounds like a new tapping task, but the dots cannot be moved. Invite observation and name the objects. Keep the two examples.

**Try**  
Look at these pairs. Which group has one dot left over?

### 27 · Launch Bay · Weapons Coding · Help with larger numbers

> Look at the last digit. 127 ends in 7, so it is odd. · Leave the even numbers dark.

**Keep** · clear · useful · [stand.js 69-70](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L69)

This links a three-digit example to the pictured seven and gives a reason to skip some tiles. The example may be on the board. Keep this optional. Use a different number before inferring independent reasoning.

### 28 · Launch Bay · Weapons Coding · Leave help

> Back to numbers

**Keep** · clear · useful · [stand.js 72](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L72)

The label leads to the same partly lit grid and preserves the child’s decisions. Keep the saved selection and separate exit to Launch Bay.

### 29 · Launch Bay · Weapons Coding · Speech on the help page

> Six makes three pairs. Six is even. Seven has one left over. Seven is odd. … One hundred and twenty-seven ends in seven, so it is odd.

**Revise** · clear · useful · [stand.js 82-83](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L82)

The short spoken sentences explain the numbers but omit what to do with even numbers. A listener needs the same restraint cue. End the reading with the visible even-number rule and describe the three pairs in seven.

**Try**  
Six makes three pairs. Six is even. Seven makes three pairs with one left over. Seven is odd. Look at the last digit. One hundred and twenty-seven ends in seven, so it is odd. Leave even numbers dark.

### 30 · Launch Bay · Weapons Coding · Unlocked grid

> You found the V! The lock is open.

**Revise** · unclear · inviting · [stand.js 28,55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L28)

All 16 odd choices are correct. Only 12 now shine bright green to make a V. A child could read the four dimmer choices as mistakes or think a V alone opens the lock. Explain that the sign appears after the whole check. Avoid giving away the pattern before it opens.

**Try**  
You found every odd number! The lock is open. See the green V?

### 31 · Launch Bay · Weapons Coding · Offer a shot

> Want to try a test shot? · Test cannons

**Keep** · clear · inviting · [stand.js 29,31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L29)

A child can decline or return. The fixed stand fires both barrels itself. Pressing this button demonstrates willingness to try it, with no aiming decision. Keep practice voluntary. If a moving round follows, say what starts before any targets move.

### 32 · Launch Bay · Weapons Coding · After firing

> Both cannons hit their targets. · Nia’s test is complete. · Test again

**Keep** · clear · inviting · [stand.js 28-29,31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L28)

Both stars confirm the shot and replay is a real choice. The replay fires again on the same targets. Keep the result tied to the shot. A replay of the shot gives no new evidence about odd numbers.

### 33 · Launch Bay · Weapons Coding · Exit in the guest

> Back to Launch Bay

**Keep** · clear · useful · [stand.js 33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L33)

The child can walk away from the lock, the help view or an untried shot, then return with the same lights. Keep a room exit at every stage.

### 34 · Launch Bay · Weapons Coding · Standalone branch only

> New code

**Unused** · clear · useful · [stand.js 33,78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/lock/stand.js#L33)

The guest always supplies leave. It cannot offer a fresh grid here. Exclude this button from the child’s guest choices.

### 35 · Weapons Bay · Target Practice · First visit

> The target wall powers the model ship. Both cannons need the same power.

**Revise** · clear · useful · [target.js 7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L7)

The model gives the wall a purpose even without Nia. Equal power alone would allow half units, so children could reasonably split an odd total. Connect hits to indivisible units and equal sharing before play.

**Try**  
Each hit earns power points for the model ship. Share whole points equally between its two cannons.

### 36 · Weapons Bay · Target Practice · Return mid-round

> Your round is waiting.

**Keep** · clear · inviting · [target.js 6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L6)

The wall really pauses. The short reassurance makes it safe to come back after a walk. Keep the same lights, attempts and time remaining.

### 37 · Weapons Bay · Target Practice · Return after play stopped

> The wall kept your last throw.

**Revise** · conflicts · useful · [target.js 6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L6)

After two timeouts before any hit there was no throw. The wall may also be holding a total, an unfinished share or a charged result. Use wording true in every saved state. Remind a returning child which object this is.

**Try**  
The wall saved your round.

### 38 · Weapons Bay · Target Practice · Start or reopen

> Try it · Open the wall

**Revise** · unclear · useful · [target.js 8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L8)

A wall that can open sounds like a passage. The button returns to a game or the result of a round. Use play language for the first visit and include the finished state on return.

**Try**  
Try it · See my round

### 39 · Weapons Bay · Target Practice · Hidden close-up message

> Target practice

**Unused** · clear · useful · [target.js 11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L11)

The host hides this text. The embedded heading remains visible. Use the heading in wall.html as the child’s title.

### 40 · Weapons Bay · Target Practice · Log after equal sharing

> Both cannons are ready. You can test the model ship.

**Keep** · clear · inviting · [target.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L23)

This is a real next step on a separate object. It is true whether the child entered a share or asked to see it. Repeat the invitation on the result screen. Credit the two paths separately when judging understanding.

### 41 · Weapons Bay · Target Practice · Model before wall success

> Only one cannon has power.

**Revise** · unclear · inviting · [target.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L43)

Firing just one lets the child discover the turn. A model-first visit supplies no reason to look for the wall afterwards. Keep the experiment available and point to the source of power.

**Try**  
Only one cannon has power. Try it! The target wall can power both.

### 42 · Weapons Bay · Target Practice · Model with a charge

> The model is ready. Each cannon has … units of power.

**Keep** · clear · useful · [target.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L43)

The amount is the most recent successful half, from 16 to 20, even if the child later starts another round. It lets them check the split. Keep the amount per cannon and avoid implying that a failed replay takes it away.

### 43 · Weapons Bay · Target Practice · Model experiment

> Fire one · Fire both · One cannon fires. The ship turns. · Both cannons fire together. The ship stays straight.

**Keep** · clear · inviting · [target.js 44-45,49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/target.js#L44)

Each button leads to the movement it describes. After powering both the child can repeat the one-cannon trial and compare. Preserve both choices and the chance to decline. Check whether a child predicts the turn before firing.

### 44 · Weapons Bay · Target Practice · Header and accessible play area

> KIS Station · Weapons Bay · Target practice · Target wall

**Keep** · clear · useful · [wall.html 83,90](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L83)

The location and name distinguish this wall from Nia’s stand in Launch Bay. The same words can help a child find it again. Retain both room and activity names.

### 45 · Weapons Bay · Target Practice · Always visible rule and opening purpose

> Stop on an even total from 32 to 40. · Power both cannons

**Keep** · clear · inviting · [wall.html 84,94](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L84)

The range includes both ends and the aim stays visible while the hits add up. Even describes the total. A child may still need the reason for whole shares. Keep the range as a practice rule. Introduce whole points in the opening exchange.

### 46 · Weapons Bay · Target Practice · Sample above inactive buttons

> Example · 4 lights

**Keep** · clear · useful · [wall.html 88](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L88)

The sample lets a child preview the game with no time pressure. The labels distinguish four scoring choices from the nine spaces. Preserve this preview before the clock starts.

### 47 · Weapons Bay · Target Practice · Before starting

> Tap one of the four lights. Add the number you hit.

**Revise** · unclear · useful · [wall.html 95](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L95)

The example lights are disabled. The invitation could prompt taps before a round has started or imply a fixed set of lights. Put starting first. Explain that both kinds of numbers are legal on this wall.

**Try**  
Start a round, then tap any lit number. Odd or even, add each hit to your total.

### 48 · Weapons Bay · Target Practice · Quick rules

> You have 6 seconds for each shot. Shoot or stop. Wait once for new lights. Wait twice and the round ends.

**Revise** · unclear · useful · [wall.html 96](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L96)

A child could think a hit restores the free wait. It restores six seconds only. Stop is disabled until the first hit. Tie the free wait to the whole round and introduce stopping after a hit.

**Try**  
You have 6 seconds per shot. After a hit you can stop. Run out of time once and the lights change. Run out again in that round and it ends.

### 49 · Weapons Bay · Target Practice · Choose pace

> Start quick round · Practise without a timer

**Keep** · clear · inviting · [wall.html 97-98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L97)

The child chooses when timing starts or can explore the same changing choices without pressure. Both can charge the model. Keep both routes equally available. A quick loss can reflect time or chance.

### 50 · Weapons Bay · Target Practice · Optional modes

> Other ways to practise · Nine targets · Nine targets · Bouncy ball

**Revise** · clear · inviting · [wall.html 99-101](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L99)

The bounce invites experimentation. The menu does not say that these two choices use a fixed untimed wall. Opening the details hides the ordinary modes in the guest. Describe the shared difference under the summary. Keep a way back to the first choices.

**Try**  
Other ways to practise · All nine numbers stay put. Take as long as you like.

### 51 · Weapons Bay · Target Practice · Bounce rule

> The bouncy ball can land one circle away. Count what it hits.

**Keep** · clear · inviting · [wall.html 102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L102)

A neighbouring number can change the sum. The instruction explains which one counts before a surprising hit. Keep the optional bounce and its actual landing visible.

### 52 · Weapons Bay · Target Practice · Teacher-led physical choice

> With your teacher · Stand behind the line. Wait until the wall is clear. Throw at a numbered circle. Write down each hit and add it. Stop on an even total from 32 to 40. Past 40? Start again.

**Revise** · clear · inviting · [wall.html 103-104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L103)

Clear rules make a real throw possible with a teacher. A child may expect a physical round to charge the on-screen model. The sharing step is missing. Name it as a separate practice game and add the same sharing decision after a successful stop. Keep the line and clear-wall instructions.

**Try**  
With your teacher, play away from the screen. Stand behind the line and wait until the wall is clear. Throw at a numbered circle. Write down each hit and add it. Stop on an even total from 32 to 40. How many points would each cannon get? Past 40? Try again.

### 53 · Weapons Bay · Target Practice · Score record

> Your hits

**Keep** · clear · useful · [wall.html 108](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L108)

A short label heads the numbers the child actually hit. The child can check the sum without losing the decision to stop. Keep the list visible during play and review.

### 54 · Weapons Bay · Target Practice · End throws deliberately

> Stop &amp; add

**Keep** · clear · inviting · [wall.html 112](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L112)

The child decides when to finish and still has to enter a total. The clock ends before calculation. Keep deliberate stopping after a hit. Make the first-hit restriction clear in the quick rules.

### 55 · Weapons Bay · Target Practice · Resume

> Continue

**Keep** · clear · useful · [wall.html 113](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L113)

A child can decide when the hidden lights and remaining seconds come back. Keep the pause until the child acts.

### 56 · Weapons Bay · Target Practice · Total prompt and shared answer button

> What is your total? · Check

**Verify** · clear · useful · [wall.html 118-119](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L118)

The question fits the hit list. All nonempty totals and shares fit in two digits. Blank or malformed entries can trigger browser-specific text instead of the custom maths feedback. Check the native prompt with blank and non-digit input on the target tablet. Offer a short local message if needed.

**Try**  
Enter a whole number using one or two digits.

### 57 · Weapons Bay · Target Practice · Reveal the share

> Show me

**Revise** · unclear · inviting · [wall.html 123](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L123)

This supplies the actual answer and powers the model. A pupil may expect just a hint. Name what will be revealed. Keep access to the model and distinguish this path in the evidence.

**Try**  
Show me the share

### 58 · Weapons Bay · Target Practice · Restart from the result

> New round

**Revise** · unclear · useful · [wall.html 124](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.html#L124)

This returns to mode choice and discards a draft total or share even before the child checks it. An existing model charge survives. Make resetting the attempt explicit and keep leaving with a saved draft distinct.

**Try**  
Start over

### 59 · Weapons Bay · Target Practice · Example on opening and replay

> Example · 4 lights · 2, 5, 8, 9

**Keep** · clear · useful · [wall.js 7,15,18,122](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L7)

The same two odd and two even digits return on the example. The sample shows where a score comes from without solving a round. Preserve the mixed sample and its label.

### 60 · Weapons Bay · Target Practice · Numbers and accessible sockets

> Hit … · Dark

**Revise** · unclear · useful · [wall.js 15-18,56-57](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L15)

Live digits are actionable. The same command names disabled example and review buttons. A listener may hear an instruction to hit a number after the round ended. Use plain values for inactive boards. Identify the actual hit separately. Keep dark spaces disabled.

**Try**  
Live “Hit 5”. Example “5”. Review “5, last hit”.

### 61 · Weapons Bay · Target Practice · Clock modes

> … s · No timer · Round over

**Keep** · clear · useful · [wall.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L23)

The countdown or its absence tells a child how long they have. Round over remains on a no-hit timeout. Other reviews replace it with Last throw. Keep the clock out of answer entry. Check whether a listener can hear the unit.

### 62 · Weapons Bay · Target Practice · Fixed wall status

> Bouncy ball · Nine targets

**Keep** · clear · useful · [wall.js 24](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L24)

These remind the player which scoring rule is in use after the menu disappears. Keep the mode alongside No timer.

### 63 · Weapons Bay · Target Practice · Quick round waits

> 1 refresh left · No refresh left · Last refresh! · You can wait for new lights once. · Shoot or stop before time runs out. · Shoot or stop. No more refreshes.

**Revise** · conflicts · useful · [wall.js 24,67-69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L24)

Last refresh can sound like one remains when the count is zero. After waiting with no hit the child still cannot stop. The other messages use two names for waiting. Use one term and offer Stop only after the first hit. Show the remaining allowance even after a new hit.

**Try**  
You can wait once. · No waits left. · The lights changed! · Tap a light before time runs out. · Shoot or stop.

### 64 · Weapons Bay · Target Practice · Running record

> No hits yet · … + …

**Keep** · clear · useful · [wall.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L49)

The empty state becomes an addition sentence made of actual hits, including repeats. It supports keeping track without announcing the score. Keep the list available to scroll back through long rounds.

### 65 · Weapons Bay · Target Practice · Impact and live notice

> ✦ · Last hit … · Dark · Hit …! · Pick a light

**Keep** · clear · inviting · [wall.js 61-64,67](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L61)

A brief mark gives a sense of impact and the current hit remains in the notice and history. The child can tell which number counted. Keep a persistent text record alongside the brief effect. Check announcements in quick play.

### 66 · Weapons Bay · Target Practice · Pause and reload

> Your round is saved · The same lights and time are waiting.

**Revise** · clear · useful · [wall.js 67-68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L67)

Hidden targets return unchanged. Time language sounds odd in both untimed modes, and the saved promise depends on local storage. Describe the pause accurately in both modes. Reserve a save claim for confirmed storage.

**Try**  
Round paused. Your lights are waiting. · Round paused. Your lights and remaining time are waiting.

### 67 · Weapons Bay · Target Practice · Untimed changing wall

> Take your time. The lights stay on.

**Revise** · unclear · useful · [wall.js 69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L69)

Waiting is safe, but every hit changes the four choices. The phrase could also describe the fixed nine targets. Give the child a reason to plan before the next tap.

**Try**  
Take your time. The lights change only after a hit.

### 68 · Weapons Bay · Target Practice · Fixed nine

> Add each hit. Stop when you are ready.

**Keep** · clear · useful · [wall.js 71](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L71)

A child can repeat a digit and choose a stopping point. The even score rule remains overhead. Keep repeat shots legal and accept different ways to make the total.

### 69 · Weapons Bay · Target Practice · Bounce and unexpected landing

> Count where the ball lands. · Aimed at …. Hit …!

**Keep** · clear · inviting · [wall.js 71-72](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L71)

Hearing both numbers explains a changed total. The child can update a plan after a surprise. Keep the actual hit in the sum and distinguish it from the aimed number.

### 70 · Weapons Bay · Target Practice · Frozen board

> Last throw · Hit …

**Keep** · clear · useful · [wall.js 78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L78)

This identifies a past choice rather than a live offer. The child can revisit the throw even after a later timeout. Keep the last board and the hit together. Do not imply it shows all later available numbers.

### 71 · Weapons Bay · Target Practice · Voluntary stop

> You stopped · The clock has stopped.

**Revise** · conflicts · flat · [wall.js 32,34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

The heading confirms a deliberate decision. The second sentence is redundant and suggests a timer even in the untimed modes. Use the second line to direct attention to the actual hits in every mode.

**Try**  
You stopped. Look back at your hits.

### 72 · Weapons Bay · Target Practice · Time ran out before a hit

> Time’s up · You used your refresh.

**Revise** · unclear · useful · [wall.js 32,34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

Two expired turns end play. The second sentence names only the first change and gives no next move to a hesitant child. Explain both waits and point to a route with thinking time.

**Try**  
Time’s up. You waited twice. Try a round without a timer.

### 73 · Weapons Bay · Target Practice · Timeout after a hit

> Time’s up · Look at your last throw. What else could you hit?

**Revise** · unclear · useful · [wall.js 32,34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

The frozen board is earlier than the timeout. The best move could have been to stop instead of hitting anything else. After 32 a helpful offer is not guaranteed. Keep attention on the stopping decision and offer a slower replay.

**Try**  
Time’s up. Look at your hits. Was there a good time to stop?

### 74 · Weapons Bay · Target Practice · Over the limit

> Past 40 · Try stopping sooner.

**Revise** · unclear · useful · [wall.js 32,34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

The last hit may have jumped from an odd total or bounced off the intended number. An earlier stop need not have been valid. Invite checking how much room remained before the last hit.

**Try**  
Past 40! How many more points could you fit before that last throw?

### 75 · Weapons Bay · Target Practice · First answer with any hit

> What is your total?

**Keep** · clear · useful · [wall.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L37)

Even a failed round gives the child a real sum to calculate. The question leaves the total to the player. Keep this untimed and preserve unfinished entries.

### 76 · Weapons Bay · Target Practice · Wrong total

> Add the hits again. Try making ten.

**Revise** · clear · useful · [wall.js 113](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L113)

Grouping to ten is useful for some lists. A child with a single hit or repeated nines may have no obvious pair that makes ten. Offer the method as a possibility and allow other ways to check.

**Try**  
Check each hit. Are there any you could group to make 10?

### 77 · Weapons Bay · Target Practice · Correct sum after timeout or overshoot

> Your sum is right. Try another round.

**Keep** · clear · useful · [wall.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L40)

A child gets credit for correct arithmetic even when the round failed for a separate reason shown above. Keep the acknowledgement and free replay.

### 78 · Weapons Bay · Target Practice · Correct sum under 32

> Your sum is right. Aim for 32 or more.

**Revise** · unclear · useful · [wall.js 40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L40)

A lower bound alone includes 41 and odd totals. The full rule remains above but the retry cue can pull attention away from it. Restate the complete goal when guiding another attempt.

**Try**  
Your sum is right. Next time, stop on an even total from 32 to 40.

### 79 · Weapons Bay · Target Practice · Correct sum, odd in range

> Your sum is right. Both cannons need equal shares. Try an even total.

**Revise** · clear · useful · [wall.js 41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L41)

The child can add correctly yet wonder why half a point will not do. This is a chance to connect the failure to pairing. Say the cannons take whole points and leave a fresh plan to the child.

**Try**  
Your sum is right. If you share whole points equally, one is left over. Try an even total.

### 80 · Weapons Bay · Target Practice · Correct even total and second question

> Your total is … · Give both cannons the same power. · How much for each cannon?

**Keep** · clear · inviting · [wall.js 32-33,37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

Only after checking the sum does the wall give it back. Two equal shares now have a clear purpose. Keep the full total visible while the child decides on one share.

### 81 · Weapons Bay · Target Practice · Wrong share

> Try two equal groups.

**Keep** · clear · useful · [wall.js 113](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L113)

A short hint suggests a strategy without supplying either share. The child still has the verified whole to work from. Keep another attempt available before revealing.

### 82 · Weapons Bay · Target Practice · Correct or revealed share

> Both cannons are ready! · … for each cannon.

**Revise** · clear · inviting · [wall.js 32-33,115-118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L32)

Both paths show the same outcome and power the model. The child could miss the separate invitation in the room log or mistake seeing the answer for solving it. Name the unit, invite a model test and distinguish a worked answer from a submitted share. Keep both routes playable.

**Try**  
Both cannons are ready! Each gets 18 points. Try the model ship. · Here’s how to share 36 points. Give each cannon 18. Try the model ship.

### 83 · Weapons Bay · Target Practice · Internal consistency guard

> Invalid stop

**Unused** · clear · flat · [wall.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/weapons/targets/wall.js#L42)

This throws an internal error for an inconsistent state. It is never displayed as learner feedback in the ordinary paths. Exclude it from wrong-answer guidance.

### 84 · Engine Bay · Engine Plugs · First visit or unfinished order

> The test light is off. Each socket needs a plug of the same shape.

**Keep** · clear · inviting · [plugs.js 28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L28)

A visible problem and a rule for fixing it give a child an immediate reason to inspect the panel, even if they skipped Pip. Keep the test light and the one-to-one matching rule.

### 85 · Engine Bay · Engine Plugs · Open, return, review

> Look inside · Keep counting · Look back

**Keep** · clear · useful · [plugs.js 29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L29)

The labels follow the state of the work. Opening a saved attempt brings back the marks and order. The finished display can be revisited. Keep these short choices and allow leaving.

### 86 · Engine Bay · Engine Plugs · Hidden host message

> Engine plugs

**Unused** · clear · useful · [plugs.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L35)

The close-up stylesheet hides this host text. It supplies no instruction to the child. Assess the visible question and panel labels instead.

### 87 · Engine Bay · Engine Plugs · Live question and lamp

> How many plugs of each shape do you need? · Light off · Light on

**Keep** · clear · inviting · [plugs.js 45,133-134](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L45)

The question makes the child decide four separate counts. A spare of one shape cannot fix a hole of another. The lamp confirms the test even without colour. Keep the per-shape question and written lamp state.

### 88 · Engine Bay · Engine Plugs · Shape choices

> Diamond · Circle · Triangle · Square

**Keep** · clear · useful · [plugs.js 4,61-67](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L4)

Names, colours and icons together make four orders distinguishable. The diamond icon is visibly longer than it is wide. Keep each written name beside its matching icon.

### 89 · Engine Bay · Engine Plugs · Optional counting marks

> Tap a socket to mark it. Tap again to undo.

**Revise** · clear · useful · [plugs.js 56,100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L56)

A child can use a mark as a memory aid but may expect a tap to insert a plug or count automatically. Explain the mark as an optional reminder while leaving the order to the pupil.

**Try**  
Want to keep track? Tap a socket you’ve counted. Tap again to remove the mark.

### 90 · Engine Bay · Engine Plugs · Hide or restore marks

> Show marks · Hide marks · Your marks are hidden.

**Keep** · clear · useful · [plugs.js 97-99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L97)

This invites recounting without destroying earlier work. The notice explains why existing marks disappeared. Keep both states and the visible way to restore marks.

### 91 · Engine Bay · Engine Plugs · Accessible socket states

> … socket · plugged · empty · aria-pressed

**Keep** · clear · useful · [plugs.js 105-106](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L105)

The name gives the shape and reports physical fit only after testing. Pressed separately records a visible mark, so marking does not claim a plug fits. Preserve the distinction. Check how a listener distinguishes two marked sockets of the same shape.

### 92 · Engine Bay · Engine Plugs · Accessible order and quantity

> … plugs, … · blank · –

**Keep** · clear · useful · [plugs.js 113-115](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L113)

Blank separates an unanswered order from a deliberate zero. The selected shape has its own pressed state. Keep the blank distinct from zero when erasing and returning.

### 93 · Engine Bay · Engine Plugs · Extra plugs after a test

> Spare · spares left

**Revise** · unclear · useful · [plugs.js 114,116](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L114)

Several icons can follow a singular label. The spoken text gives no way to count how many remain, even when there is only one. Give each spare an accessible countable equivalent or share the same count in both views. Inflect for one.

**Try**  
1 spare circle plug · 2 spare circle plugs

### 94 · Engine Bay · Engine Plugs · Enter or change a quantity

> 0–9 · Erase · Number of … plugs

**Verify** · clear · useful · [plugs.js 74-75,118](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L74)

A one-digit choice fits every order and Erase clears just the selected shape. A generic keypad container may fail to announce its changing name. Group the keys explicitly and verify the active shape is heard after changing shape on a tablet.

### 95 · Engine Bay · Engine Plugs · Counting support

> Help · Hide help

**Keep** · clear · useful · [plugs.js 77-81,121-122](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L77)

A child can request or dismiss a counting strategy with no change to the order. Help use is saved before a test. Preserve access and the expanded state.

### 96 · Engine Bay · Engine Plugs · Requested strategy

> Pick one shape. Count across each row. Mark each one as you go.

**Revise** · conflicts · useful · [plugs.js 125](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L125)

A useful method fails if the child hid earlier marks. The covered board disables the very action the hint recommends. Marking need not be compulsory. Give a counting strategy with a way to recover the tool when hidden.

**Try**  
Count one shape across each row. You can mark the ones you’ve counted. If your marks are hidden, tap Show marks first.

### 97 · Engine Bay · Engine Plugs · Making an order

> Choose a shape, then tap a number.

**Revise** · unclear · useful · [plugs.js 127](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L127)

There are shapes both on the panel and on the order buttons. A first tap on the panel just marks a socket and leaves the old order selection active. Point to the four order buttons and let the child supply the count.

**Try**  
Choose a plug below the sockets. Tap how many you need.

### 98 · Engine Bay · Engine Plugs · Check a partial order

> Test plugs · Choose a number for each shape.

**Keep** · clear · useful · [plugs.js 83,87](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L83)

The test selects the first blank and retains other numbers. The child can finish an order without being told any counts. Keep the explicit test and recovery at the first blank.

### 99 · Engine Bay · Engine Plugs · Read a trial fit

> Solid shapes are plugs. Outlines are empty.

**Revise** · clear · useful · [plugs.js 99-100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L99)

The key is useful for comparing counts to results but is replaced by the marks notice when marks are hidden. A first test with marks covered loses the explanation. Keep the key alongside the marks notice when viewing a failed test.

**Try**  
Filled shapes are plugs. Outlines show empty sockets.

### 100 · Engine Bay · Engine Plugs · Both missing and extra

> Some sockets are empty. Some plugs are left over.

**Keep** · clear · inviting · [plugs.js 128](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L128)

A child can have the correct total and still need to change two shapes. Seeing both problems invites a meaningful correction. Keep this distinct feedback and the actual trial fit.

### 101 · Engine Bay · Engine Plugs · Only short or only over

> Which sockets still need a plug? · Which plugs are left over?

**Keep** · clear · inviting · [plugs.js 129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L129)

The questions point to opposite kinds of counting error without disclosing a correct order. Keep both variants. Let the child inspect all evidence before editing, as an edit clears the trial fit.

### 102 · Engine Bay · Engine Plugs · Successful fit and return

> Every plug fits. The engine test light is on. · All four kinds fit. · Every plug fits!

**Keep** · clear · inviting · [plugs.js 5,28,92,99,133](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L5)

The test light answers the opening problem. The repeated success statements agree with the four filled orders and stay true on return. Preserve the test light result, the confirmation beside the plug order and the return message.

### 103 · Engine Bay · Engine Plugs · Task credit

> Engine Plugs complete. One Engine task.

**Revise** · unclear · useful · [plugs.js 126](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/plugs.js#L126)

The fragment can sound like a running count even when this was the second or third job. The pupil wants to know what the light earned. Name the task’s contribution without resetting the total. Keep the actual progress and card in the reward sequence.

**Try**  
You finished Engine Plugs! That’s one of the three tasks for your Engine Core.

### 104 · Engine Bay · Heat Scan · Before cooling

> The engine is hot. Water cools the pipes.

**Keep** · clear · inviting · [heat.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/heat.js#L21)

A real problem precedes counting. The dots and water key inside the activity will explain how much water is needed. Keep the concrete reason even if the child has not spoken to Pip.

### 105 · Engine Bay · Heat Scan · Start or return

> Scan pipes · Keep scanning · Look back

**Keep** · clear · useful · [heat.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/heat.js#L20)

These distinguish a first scan, unfinished work and a completed result. The child can leave the pipes for another task. Preserve the bar heights and unfinished number on return.

### 106 · Engine Bay · Heat Scan · Resume extra trial

> Keep testing

**Revise** · unclear · useful · [heat.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/heat.js#L20)

The normal pipes are already cool and this optional trial cannot undo that. A returning child could hear a requirement to finish it. Name the extra trial in the return choice. Leave the normal completion intact.

**Try**  
Continue optional test

### 107 · Engine Bay · Heat Scan · Completion, log and later visits

> Water is flowing. All four pipes are cool.

**Keep** · clear · inviting · [heat.js 3,21,30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/heat.js#L3)

This answers the opening problem and agrees with the changed pipes in the room. It stays true during Pip’s extra test. Preserve that permanent result. Explain the extra scan as a separate trial.

### 108 · Engine Bay · Heat Scan · Hidden host message

> Heat scan

**Unused** · clear · useful · [heat.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/heat.js#L23)

The desk stylesheet hides this label. The instrument supplies its own heading. Use the instrument heading for the first read.

### 109 · Engine Bay · Heat Scan · Pipe names

> Pump · Coil · Core · Jets

**Keep** · clear · useful · [heat.js 4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L4)

Four short names connect the pipes, graph and comparison. A child can find the right column without knowing the parts’ technical functions. Keep names and order stable across all views and do not rely on colour.

### 110 · Engine Bay · Heat Scan · Check with empty bars

> Make a bar for each pipe first.

**Keep** · clear · useful · [heat.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L32)

Zero is never a complete reading. The child can look for a missing column without losing other bars. Keep this separate from an incorrect height.

### 111 · Engine Bay · Heat Scan · Check with zero to three heights correct

> … of 4 bars match. Count the spots again.

**Revise** · clear · useful · [heat.js 34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L34)

The count lets a child compare tries without giving away which bars are right. The singular case reads “1 of 4 bars match.” Handle one matching bar in the singular. Keep the full arrangement for another look.

**Try**  
1 of the 4 bars matches. Count the spots again. · 2 of the 4 bars match. Count the spots again.

### 112 · Engine Bay · Heat Scan · Choose a smaller bar

> That pipe can wait. Look for the tallest bar.

**Keep** · clear · inviting · [heat.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L39)

This gives the child a reason to change the order and a useful comparison. The second attempt is now cued. Preserve the correct graph and distinguish a choice after the cue from an unaided first choice.

### 113 · Engine Bay · Heat Scan · Third digit

> Tap Erase to change the number.

**Keep** · clear · useful · [heat.js 44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L44)

The field holds two digits, enough for either setting. Erase removes the last digit, so the child can keep the first. Keep the control name and current entry.

### 114 · Engine Bay · Heat Scan · Send while blank

> Enter the extra drops first.

**Keep** · clear · useful · [heat.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L49)

This names the missing value without disclosing the difference. It also fits the extra test. Retain the chance to enter the number and try again.

### 115 · Engine Bay · Heat Scan · Too much or too little in either setting

> Too much water. Check the gap. · Too little water. Check the gap.

**Revise** · unclear · useful · [heat.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/heat.js#L52)

Direction helps, but the gap is only outlined after help or completion. A child could adjust by one until the message changes without comparing the readings. Name the two bar tops and ask about the scale. Keep the draft and a further try.

**Try**  
Too much water. How many drops are between the tops of the two bars? · Too little water. How many drops does each step stand for?

### 116 · Engine Bay · Heat Scan · Standard heading

> ENGINE BAY · Heat scan

**Keep** · clear · useful · [scan.js 96-97](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L96)

The room and task identify the instrument without requiring a conversation or giving away which pipe to pick. Keep the short heading.

### 117 · Engine Bay · Heat Scan · Optional heading and scale reminder

> PIP’S EXTRA TEST · Hotter pipes · Same scan. Each step is now 2 drops.

**Revise** · unclear · inviting · [scan.js 96-97,130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L96)

The same hot spots reappear immediately after all pipes have cooled. Hotter pipes can imply the repair failed, especially when returning mid-test. Keep Pip’s name and describe a trial using the saved scan. Make clear the real repair stands.

**Try**  
Pip’s extra test · What if the pipes were hotter? · Your pipes are cool. On this copy of the scan, each step means 2 drops.

### 118 · Engine Bay · Heat Scan · Pipe strip and repeated accessible dots

> Hot spots · Hot spot · Water flowing · ›  ›  ›

**Revise** · unclear · useful · [scan.js 29,37,41,44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L29)

Individual dots let children count in their own way. Arrows replace them after cooling, with a text label for the changed state. Keep one accessible hot spot per visible dot. Hide decorative arrows from speech so the words carry the change.

**Try**  
Water flowing

### 119 · Engine Bay · Heat Scan · Pipe choices, graph buttons and later labels

> Choose … pipe · Pump · Coil · Core · Jets

**Keep** · clear · useful · [scan.js 34,72,76](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L34)

Both the pictured pipe and the name at the base of the chart select the same pipe. Each can be found by name. Keep both ways to answer and their matching labels.

### 120 · Engine Bay · Heat Scan · Graph name and numbered ticks

> Drops of water per pipe · Water needed in drops · 0–8 or 0–16

**Keep** · clear · useful · [scan.js 49-50,53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L49)

Both titles name the unit. Zero stays put as ticks change from ones to twos, giving a child something real to compare. Keep every tick and the unit legible, especially when returning to the second scale.

### 121 · Engine Bay · Heat Scan · Accessible column and height controls

> … drops · … 1 drop · … drops

**Revise** · clear · useful · [scan.js 62,67-68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L62)

A button correctly names one drop. The column can announce “Pump, 1 drops” when a child taps the bottom step. The child needs the current setting to compare it with the dots. Use the same singular rule for the group and its buttons. Preserve the chosen level as pressed.

**Try**  
Pump, 1 drop · Pump, 2 drops

### 122 · Engine Bay · Heat Scan · Scale key

> 1 hot spot = 1 drop · 1 hot spot = 2 drops

**Keep** · clear · useful · [scan.js 100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L100)

The key connects visible spots to the water axis. A fixed number of dots can now mean a different amount of water. Keep this next to the question for every attempt and help state.

### 123 · Engine Bay · Heat Scan · Build bars

> Count the hot spots. Tap the graph to build each bar. · Go up one step for each hot spot.

**Revise** · clear · useful · [scan.js 101,127](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L101)

A child may expect repeated taps to add one each time. Tapping a chosen height sets the full bar and tapping its top again lowers it. Describe the tap at the desired height. Preserve counting choices and do not give any answers.

**Try**  
Count the hot spots on each pipe. Tap the height you want above its name. Each step stands for one spot.

### 124 · Engine Bay · Heat Scan · Requested help

> Help · Hide help

**Keep** · clear · useful · [scan.js 123](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L123)

The child can inspect a stage-specific hint, hide it and change a draft. A wrong answer temporarily replaces the text. Keep the child in control of help and distinguish errors from requested support.

### 125 · Engine Bay · Heat Scan · First hint

> Tap above Pump to set its bar. Tap the top again to go down one.

**Keep** · clear · useful · [scan.js 124](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L124)

A concrete starting place explains how to reverse a tap while leaving the height for the child to work out. Keep the worked control example without setting a height.

### 126 · Engine Bay · Heat Scan · Check the graph

> Check bars

**Keep** · clear · useful · [scan.js 134](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L134)

This button checks the complete draft when requested. It does not cool the pipes yet. Keep the graph editable before the check.

### 127 · Engine Bay · Heat Scan · Choose a priority

> Which pipe needs the most water? Tap it first. · Tap a bar or the name below it.

**Keep** · clear · inviting · [scan.js 102,128](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L102)

The child has four valid readings and a reason to compare them. Either a bar or its label works. The picture also accepts a tap. Keep the choice after plotting. Accept all three ways of pointing.

### 128 · Engine Bay · Heat Scan · Priority hint

> The tallest bar needs the most water.

**Revise** · clear · useful · [scan.js 125](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L125)

The relationship is right. The pipe needs water and the bar represents that need. Saying so helps a child connect chart and object. Name the pipe as the object being cooled.

**Try**  
The tallest bar shows which pipe needs the most water.

### 129 · Engine Bay · Heat Scan · Named comparison

> How many more drops for … than for …?

**Keep** · clear · useful · [scan.js 103](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L103)

The first pipe always needs more. Both names are on the chart. The question asks for a positive difference in drops, including when a step is worth two. Keep both names, their order and the unit. Try a fresh pair before inferring transfer.

### 130 · Engine Bay · Heat Scan · Why send only the difference

> … goes first. Set the extra water.

**Revise** · unclear · useful · [scan.js 129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L129)

Even after choosing a pipe, the child has no reason why entering just the difference cools all four. “Jets goes first” can also sound odd. Name the first pipe and explain that this control sets the extra amount. Let the child find it.

**Try**  
The Jets pipe goes first. The pump needs to know how much extra water to send it.

### 131 · Engine Bay · Heat Scan · Amount and keypad

> Extra drops · – · Erase · 1–9, 0

**Keep** · clear · useful · [scan.js 112-116](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L112)

The label keeps the difference in view as the child enters digits. A dash distinguishes a blank from zero. Erase permits correction. Keep the unit and allow changes before sending, including a two-digit answer on the extra test.

### 132 · Engine Bay · Heat Scan · Difference help

> Count up from the dotted line to the top of the tallest bar. · Count up in twos from the dotted line.

**Revise** · unclear · useful · [scan.js 126](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L126)

The outline is useful for seeing the interval. A child may start by saying the lower pipe’s reading and give the taller reading as the answer. Speech alone does not locate the line. Use the two pipe names, count only the steps between heights and state the current scale. Allow subtraction too.

**Try**  
Start at the top of the Coil bar. Count the steps up to the top of the Pump bar. Each step is 1 drop. · This time count 2 drops for each step.

### 133 · Engine Bay · Heat Scan · Send or test

> Send water · Test pump

**Keep** · clear · useful · [scan.js 135](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L135)

Different buttons distinguish the repair from testing a second setting. Both check the entered difference. Keep the actual repair and optional trial distinct.

### 134 · Engine Bay · Heat Scan · End of normal scan

> All four pipes are cool! · Task complete! Want to try 2 drops per hot spot? · Optional test

**Keep** · clear · inviting · [scan.js 104,131,136](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L104)

A real state change closes the task. The invitation makes the new scale tempting and explicitly optional. A child can take their credit and leave. Keep the original completion and room exit even when the child accepts the extra test.

### 135 · Engine Bay · Heat Scan · Worked result after success

> … − … = … · … needed … more drop … more drops … than …

**Keep** · clear · useful · [scan.js 119-120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L119)

The number sentence and named comparison appear after a correct decision and scale together. The singular result is handled. A return can show the answer already earned. Keep both forms. A child can double the earlier difference on the same scan, so check new readings before claiming scale understanding.

### 136 · Engine Bay · Heat Scan · End of extra test

> Extra test complete. The pipes are cool! · You tried both settings.

**Revise** · clear · useful · [scan.js 104,131](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/engine/scan.js#L104)

The child knows the extra work is over. The closing line misses the discovery that the amounts changed even though the dots stayed the same. Ask a short comparison after success, with no extra answer required.

**Try**  
You tried both settings! The dots stayed the same. What happened to the number of drops?
