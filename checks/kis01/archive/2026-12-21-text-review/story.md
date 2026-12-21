# People, objects, secrets and return visits

[Review guide](README.md) · [Original decisions](story.tsv) · Archived guest before revisions. Each entry covers one phrase or a group with the same judgement. The last line is a proposal when supplied.

### 1 · Arrival Dock · paper before locker, after locker or after solving

> Someone wrote, “Count the boxes in the stack.”

**Redesign** · unclear · flat · [story.js 182](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L182)

Marc could obey without knowing why. The note gives the method away, never says what the total can do and leaves the loose floor crate in doubt. It stays an order even after the door opens. Test a note with a moon, a reason to care and a single group to consider. Leave the code, strategy and timing to the child. Keep the original note readable after success.

**Try**  
Someone drew a moon and wrote, “I hid something in my locker. My code is the number of boxes in the stack by the wall.”

### 2 · Arrival Dock · paper version of stack

> The boxes are stacked in equal rows.

**Unused** · clear · useful · [story.js 183](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L183)

A useful grouping observation, but inspectBoxes replaces it in the walk. Review the actual stack caption in connected/arrival.js.

### 3 · Arrival Dock · locker opens or player returns before taking

> A magnet lies on the shelf. It has a small loop.

**Keep** · clear · inviting · [story.js 185](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L185)

Opening the door pays off with a curious object whose loop suggests a later experiment. Retain the loop in words and picture. Keep taking it optional.

### 4 · Arrival Dock · locker first

> What’s the secret code?

**Revise** · unclear · flat · [story.js 186](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L186)

A secret is appealing, but nothing in this panel connects this locker to a clue elsewhere. Guessing is as plausible as looking around. Mirror the moon and hint at another mark. Keep the field available even if the child skipped the paper.

**Try**  
A yellow moon marks this locker. Where else have you seen that moon? Try a code if you have one.

### 5 · Arrival Dock · code field and actions

> Code / Open / Leave

**Revise** · unclear · useful · [story.js 187,190](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L187)

Open and Leave are clear. The generic field name gives little context if read by itself. The field accepts two characters and expects a number. Name the locker and the kind of input. Keep Enter, Open and Leave.

**Try**  
Moon locker code, one or two digits

### 6 · Arrival Dock · empty, nonnumeric, leading zero or wrong code

> The locker stays shut. / Try again / Leave

**Revise** · unclear · flat · [story.js 188](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L188)

All failures get one dead end. A correct single digit written with a leading zero can fail the string comparison. Another try offers no new lead. Distinguish missing or malformed entries from a wrong guess. Decide how to treat a leading zero. Keep an exit to search again.

**Try**  
Enter a number with one or two digits. / The locker stays shut. Have you seen another yellow moon?

### 7 · Arrival Dock · loose crate before a push

> Two scratches run across the floor. / Push

**Revise** · unclear · useful · [story.js 297](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L297)

Marks suggest movement but the button has no object. Another stack stands nearby. Name this separate crate and let the child decide to push.

**Try**  
Two scratches lead up to this crate. / Push the crate

### 8 · Arrival Dock · steps exposed, with or without power

> Light falls on the steps under the box. / Steps go down through the floor. / Go down

**Keep** · clear · inviting · [story.js 298](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L298)

Both orders reveal a route. Turning on the light earlier visibly pays off. Keep the option to walk away before descending.

### 9 · Arrival Dock · try dark steps

> It’s too dark to see the next step.

**Revise** · unclear · useful · [story.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L45)

The obstacle makes sense, but there is no lead back to the distant switch if the player finds these first. Let the player notice an unlit lamp without naming the hidden switch. Test whether they come back.

**Try**  
It’s too dark to see the next step. There’s a lamp down there, but it’s off.

### 10 · Navigation Bay · paper exit

> The trolley is in the way. The lift is still here.

**Unused** · clear · useful · [story.js 46](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L46)

The barrier is understandable. The connected route instead points to the trolley by the back wall. Check the live gate in connected/connect.js.

### 11 · Launch Bay · paper exit guard

> It’s locked.

**Unused** · clear · useful · [story.js 47](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L47)

Go in appears only after using the key. A normal visit reaches the cup clue instead of this guard. Retain the more distinctive live clue.

### 12 · Shield Bay · poster after pressing

> The switch is on. The lamp is still glowing.

**Keep** · clear · useful · [story.js 203](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L203)

Confirms the action lasted through a detour and the player can look elsewhere. Preserve this confirmation.

### 13 · Shield Bay · first poster inspection

> One corner lifts in the breeze. / Look behind it

**Keep** · clear · inviting · [story.js 204](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L204)

A small movement invites an experiment. Turning back still leaves the secret available. Keep the physical lead and optional look.

### 14 · Shield Bay · switch behind poster

> A switch with a little lamp on it. / Press / Click. A soft light shines through a crack in the floor.

**Revise** · unclear · useful · [story.js 204-205](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L204)

The click rewards exploration. The new crack sounds local, though the lit steps are at the dock. The switch is worth revisiting only if the child can connect the two places. Give the switch a destination clue and reflect whether the crate has moved. Leave the way in undisclosed.

**Try**  
A switch shows a little lamp and the words “Arrival Dock”. / Press it / Click! The little lamp lights up.

### 15 · Crawl Tunnel · lamp

> A warm lamp. Someone drew a tiny ship on the glass.

**Keep** · clear · inviting · [story.js 207](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L207)

The drawing suggests another young visitor. It makes looking around worthwhile without another task. Preserve the small personal detail.

### 16 · Crawl Tunnel · hose

> A coil of hose. It smells like an old garden shed.

**Keep** · clear · inviting · [story.js 208](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L208)

A familiar smell in a space station lets a reader imagine the tunnel. Keep the sensory detail.

### 17 · Crawl Tunnel · route to Old Store

> A trail of small boot prints leads around the corner. / Follow the tracks

**Keep** · clear · inviting · [story.js 209](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L209)

Small prints invite the child to follow. The route works without knowing whose they are. Keep the open question and Leave.

### 18 · Old Store · chest

> A dusty badge lies inside the chest.

**Keep** · clear · useful · [story.js 210](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L210)

A physical find rewards the detour. The line accurately promises a badge without claiming a battle card. Keep the badge distinct from training and card rewards.

### 19 · Old Store · curtain closed

> There’s a chair leg under the curtain. / Pull it back

**Revise** · unclear · inviting · [story.js 213](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L213)

A glimpse invites a discovery. The pronoun could refer to either the leg or the curtain. Name what will move.

**Try**  
Pull the curtain back

### 20 · Old Store · curtain pulled

> Two chairs face a picture of Earth. The corner of a photo sticks out beside them.

**Keep** · clear · inviting · [story.js 213](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L213)

The second surprise gives the child a reason to look closely. No need to have met Jo. Keep the two clues together and the print separately selectable.

### 21 · Old Store · seats revisited

> You sit in the pilot’s seat and hold the plate like a steering wheel. From here, you can see Earth.

**Keep** · clear · inviting · [story.js 212](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L212)

The child now gets a turn at the game the old crew played. The plate links to both photos. Keep the pretend flight. Check that the picture of Earth is still apparent.

### 22 · Old Store · cable

> The cable ends at a lamp by the curtain.

**Revise** · unclear · useful · [story.js 214](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L214)

The art reuses a hose coil. A player looking for a working lamp by the curtain can get stuck on a false lead. Let the cable point to the nearby curtain without suggesting a second switch.

**Try**  
A thick cable curls up beside the curtain.

### 23 · Arrival Dock · stack first or after reading paper

> Boxes on the shelf.

**Revise** · unclear · flat · [arrival.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L9)

There is no clear shelf under the stack in the room view. The Actions list calls these crates and the separate floor box a crate. Call attention to the arrangement while leaving the total for the child. Use the same noun as the note and Actions.

**Try**  
These boxes are stacked by the wall. Every row looks the same.

### 24 · Arrival Dock · optional stack description, new and saved layouts

> Describe the rows / {rows} rows. {across} boxes in each row. / Look again

**Keep** · clear · useful · [arrival.js 3-6,10-11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L3)

Two to four rows of three or four boxes describe the saved picture, including the older three by three. This supports equal groups without giving the result. Keep dimensions on request and the return to the picture.

### 25 · Arrival Dock · Jo’s first ship

> Your first ship? / The Flying Pan! We made it out of two chairs.

**Revise** · unclear · inviting · [arrival.js 15](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L15)

The name and chairs invite a follow-up. The fragment relies on Jo’s original greeting, which other stories replace. Keep the answer and make the optional question stand alone.

**Try**  
What was your first ship?

### 26 · Arrival Dock · pretend flight and crew

> Did it fly? / We pretended it could fly. My helmet was a pot! / Who flew with you? / Pip and Nia. They got the two real helmets!

**Keep** · clear · inviting · [arrival.js 16-17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L16)

The joke makes the picture recognisable later. Jo can remember exactly what happened even when the cadet has missed the picture. Keep both branches. Let Bea’s part remain a discovery.

### 27 · Arrival Dock · Jo’s topic menus

> Back / More questions / What would you like to know?

**Keep** · clear · useful · [arrival.js 18,23,26,40,43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L18)

A growing set of stories need not crowd out training. Back returns to Jo’s first choices, sometimes two levels up. Keep every topic available. Check nested Back after a card, photo and radio call.

### 28 · Arrival Dock · training question on any visit

> How do I fly mine? / You need five parts to fly. Finish three tasks to earn each part. You choose where to start.

**Revise** · conflicts · useful · [arrival.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L19)

The long-term target matters. After a detour “mine” can lose its subject. Only two parts are earnable here, so choosing another bay first can feel like broken progress. Name the ship and both available choices. Distinguish current practice from eventual flight.

**Try**  
How can I fly my ship? / You’ll need five parts. Today you can earn an engine or a shield. Each takes three tasks. Which will you try first?

### 29 · Arrival Dock · reason to train

> Why train here? / I can’t pass you a wrench through the radio!

**Keep** · clear · inviting · [arrival.js 20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L20)

Jo has a practical reason for being there. The image of a wrench on the radio is memorable and makes the risk of leaving concrete. Keep Jo’s invitation to practise together.

### 30 · Arrival Dock · engine help

> How do I earn an engine?

**Keep** · clear · useful · [arrival.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L21)

The reply draws on the saved engine tasks. Useful even when a cadet started in Survey. Retain the progress-based reply and a way back.

### 31 · Arrival Dock · shield help

> How can I help?

**Revise** · unclear · useful · [arrival.js 22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L22)

This sounds like a general invitation but always gives shield advice, even after installation. Name the part so the two choices are parallel.

**Try**  
What about my shield?

### 32 · Arrival Dock · Jo’s greeting and meaning

> Jo taps her screen twice. / Why two taps? / My pilot did that for me. It means ‘Come back safe.’

**Keep** · clear · inviting · [arrival.js 24,26,62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L24)

A visible gesture has a personal story and later becomes something the child can do. Words preserve it without motion. Retain the gesture and Jo’s own first flight.

### 33 · Arrival Dock · after seeing crew print

> The old photo

**Keep** · clear · useful · [arrival.js 33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L33)

Seeing it is enough to ask Jo. A child who left the copy can still find out who took it. Keep the topic on both card branches.

### 34 · Arrival Dock · Earth replies with taps

> Earth answered! / They tapped twice too? That’s how we say ‘Come back safe.’

**Keep** · clear · inviting · [arrival.js 35-38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L35)

The child supplies the news. The answer teaches the greeting even if the player missed the earlier question. Retain the second path and the action it unlocks.

### 35 · Arrival Dock · other Earth replies

> Good. Now you know how to call home when you reach Voltara.

**Keep** · clear · inviting · [arrival.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L39)

Jo ties a successful practice call to something a new pilot will need later. Keep the destination in the future.

### 36 · Arrival Dock · both parts fitted

> Two parts on your ship! Can you start the engine and test the shield?

**Keep** · clear · useful · [arrival.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L49)

A useful invitation to see both parts work. Tests are repeatable, so the question still fits after a previous try. Keep tests optional and separate from launch clearance.

### 37 · Arrival Dock · engine reserved

> Pip sent your Engine Core! Tap your ship to add it.

**Keep** · clear · useful · [arrival.js 50](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L50)

Jo gives a concrete next move when a choice is saved but not fitted. Keep the distinction between receiving and adding.

### 38 · Arrival Dock · engine installed, no shield installed

> I heard your engine start! You’ll need a shield to fly past rocks.

**Revise** · conflicts · useful · [arrival.js 51](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L51)

Adding the core only shows Ready. The player can leave without starting the engine. This branch also outranks a shield waiting at Rae or already chosen. Report the visible installation. Use the shield’s actual next step when one is ready.

**Try**  
Your Engine Core is in! You can test it on the pad. / Your shield is ready too. Tap your ship to add it.

### 39 · Arrival Dock · all engine marks, before a choice

> You earned your Engine Core! Go see Pip in Engine Bay.

**Keep** · clear · useful · [arrival.js 52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L52)

The person and room make a useful next destination. No claim it is already installed. Keep the earned milestone.

### 40 · Arrival Dock · installed shield

> I saw your shield light up! It’ll stop rocks like the one that hit Shuttle 3.

**Keep** · clear · inviting · [arrival.js 53](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L53)

The fitted field is visible. Jo connects the repair to the purpose of the player’s own part. Retain the link to the earlier rescue.

### 41 · Arrival Dock · reserved shield

> Let’s see that new shield! Take it over to your ship.

**Revise** · unclear · useful · [arrival.js 54](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L54)

Excitement suits Jo. “Take it” can suggest searching the Bag when the choice is already waiting at the hull. Match the actual tap, as for the engine.

**Try**  
Let’s see that new shield! Tap your ship to add it.

### 42 · Arrival Dock · all shield marks, before a choice

> You earned your Shield Generator! See Coach Rae in Shield Bay.

**Keep** · clear · useful · [arrival.js 55](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L55)

A named instructor and a place turn the milestone into an achievable next action. Keep the destination.

### 43 · Arrival Dock · repair plus grid, or repair with grid still open

> You fixed Shuttle 3 and started the backup! Can you stop a whole shower of rocks? / Thanks for fixing Shuttle 3! Do you know how to keep a shield on during a repair?

**Keep** · clear · inviting · [arrival.js 56-57](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L56)

The next problem reflects what remains, even if the rocks were completed first. It asks why the shield matters. Keep the distinct invitations. Check the room clue is available if asked.

### 44 · Arrival Dock · grid first, with or without rocks, or rocks alone

> The backup is running! Can you help Shuttle 3? A rock hit its shield. / You stopped those rocks! Can you fix the damage on Shuttle 3?

**Keep** · clear · inviting · [arrival.js 58-59](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L58)

The repair is still needed. Both routes credit something the child really did and introduce a reason to investigate the ship. Keep these responses tied to the unfinished repair.

### 45 · Arrival Dock · moon card alongside training progress

> card.line + progress / Come back safe, Cadet. / Every pilot remembers their first ship.

**Redesign** · unclear · useful · [arrival.js 60-62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L60)

The single greetings work. Jo can ask where the moon card will go and immediately ask a different question about a shield. The choices then span several topics. Keep single greetings. Put the second subject on its own turn and keep all discovered topics available.

**Try**  
Where will you take our moon card first? / How’s my ship doing?

### 46 · Arrival Dock · Shuttle 3 repair, first visit, resume or finished

> Repair shield / Continue repair / Check shield / Shuttle 3 is safe. All five sections of its shield are full.

**Keep** · clear · useful · [arrival.js 66-69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L66)

Each verb matches the stage reached. Success identifies the protected ship and explains which five things are full. Keep repair progress separate from installed parts.

### 47 · Arrival Dock · why use the pad

> A rock hit another ship, Shuttle 3. Can you use this pad to fix its shield? One day you may need to fix yours.

**Keep** · clear · inviting · [arrival.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L68)

A real problem, another crew and a future use make this a strong first contact even after Skip. Preserve the distinction between ships and the invitation.

### 48 · Arrival Dock · optional sharing mat

> Practise sharing / Try it / Keep practising / Look back / Practise sharing energy across five sections of a shield.

**Revise** · unclear · useful · [arrival.js 69,72-74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L69)

The state labels are helpful. A player choosing between real repair and the mat has little reason to know which counts. Identify the mat as optional and preserve return to the actual repair.

**Try**  
Practise first / Try sharing energy on the practice mat. To earn a Shield mark, repair Shuttle 3.

### 49 · Arrival Dock · example on request

> Show an example / You have 35 tokens. Share them equally across the five parts. How many tokens go on each part? / Back

**Revise** · unclear · useful · [arrival.js 75-76](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L75)

This presents a question with no input here. “Parts” can also mean the five things needed to fly. The example supplies the repair quantity before the child finds it. Identify an example question and use sections. Consider a different total from the live repair.

**Try**  
See a practice question / Suppose you have 20 tokens to share equally among five shield sections. How many go on each section?

### 50 · Arrival Dock · hull actions

> Check Shuttle 3 / Help Shuttle 3 / Look under the wing

**Keep** · clear · useful · [arrival.js 79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L79)

The two stages of help are clear and the wing suggests an optional detour. The child can ignore either. Keep the compact choices and persistent wing access.

### 51 · Arrival Dock · after learning the greeting

> Knock twice / Tap, tap. Jo smiles and taps twice, too.

**Keep** · clear · inviting · [arrival.js 80-82](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L80)

A private exchange with Jo rewards remembering her story. It works without a part or launch. Keep the separate repeated greeting.

### 52 · Arrival Dock · hull with saved or fitted equipment

> Test my engine / Add Engine Core / Test my shield / Add Shield Generator / Add to my ship

**Keep** · clear · useful · [arrival.js 87-88,98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L87)

Each verb matches a distinct operation. When a single shield is offered the surrounding question names it. Keep individual actions if both parts are waiting.

### 53 · Arrival Dock · one or both parts awaiting installation

> Pip saved the {core} for {ship}. Add it here? / You have your shield. Add it to {ship}? / You brought the {shield} back to {ship}. Ready to add it?

**Keep** · clear · inviting · [arrival.js 89-90,100](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L89)

The child’s name for the ship, or “your ship”, gives the decision a personal stake. Asking before fitting respects a detour. Preserve deliberate installation and both choices when both are ready.

### 54 · Arrival Dock · engine already added and no reserved shield

> {ship} · {count} of 5 parts added. Try a test on the pad.

**Revise** · unclear · useful · [arrival.js 91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L91)

This is useful progress, but “your ship” can begin the line in lower case and a test can sound like another task. Keep the count and make the replay optional.

**Try**  
{ship} · {count} of 5 parts added. Want to try a test on the pad?

### 55 · Arrival Dock · more than four actions

> More / What else would you like to try?

**Revise** · unclear · useful · [arrival.js 93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L93)

The menu hides Shuttle 3, the wing and sometimes the knock. A child sent to choose Help Shuttle 3 may see only More. Name a likely destination in the overflow button. Check shield directions after reserving the engine and learning the knock.

**Try**  
Shuttle 3 and more

### 56 · Arrival Dock · shield fitted before engine choice

> {shieldReport} {count} of 5 parts added.

**Keep** · clear · useful · [arrival.js 99](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L99)

The message explains protection and shows the overall count independently of the three jobs. Keep both units visible.

### 57 · Arrival Dock · neither part reserved, before or after repair

> {name or Your ship} needs five parts to fly. / Shuttle 3 is calling for help. This pad can reach it. / {shieldReport}

**Keep** · clear · inviting · [arrival.js 102](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L102)

The call gives the first tap a purpose. After the repair, shield progress replaces a call for help that would now be false. Keep the call and the state change. Check that the earned report is still visible after a detour.

### 58 · Arrival Dock · shield installation

> You added the {name} to {ship}! / Test my shield / {count} of 5 parts added / A shield keeps rocks away from your ship.

**Keep** · clear · inviting · [arrival.js 114,116,129-130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L114)

The named part is really installed. A short explanation gives the child something to test. Keep the visible addition, total and choice to leave.

### 59 · Arrival Dock · shield test or repeat

> The {name} protects {ship}. / Test again / The rock bounced off. Your ship is safe!

**Keep** · clear · inviting · [arrival.js 114,116,129-130](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L114)

The result is observable and the message describes it. Repeating it makes no extra reward claim. Preserve the bounce and unchanged total.

### 60 · Arrival Dock · engine installation

> You added the {name} to {ship}! / Test my engine / Ready / {count} of 5 parts added / The core gives your engine the power to start.

**Keep** · clear · inviting · [arrival.js 142,144,155,159-160](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L142)

Ready is the right word before the optional start. The core now has a clear function on this ship. Keep this distinction in Jo’s dialogue too.

### 61 · Arrival Dock · engine test or repeat

> The engine starts! {ship} stays on the pad. / Test again / Running / Water flows through the pipes. Your engine stays cool!

**Revise** · clear · inviting · [arrival.js 142,144,155,159-160](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/arrival.js#L142)

The text reassures the child they will stay at school and brings back the cooling work. The unnamed fallback begins a new sentence in lower case. Preserve the link to the pipes. Capitalise the unnamed fallback at the start of a sentence.

**Try**  
The engine starts! Your ship stays on the pad.

### 62 · Story storage failure · paper version

> Story trial · This tab only

**Unused** · clear · useful · [story.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L9)

A useful warning in the paper study. The walking guest mounts only the interaction box, leaving this span off screen. Treat the actual tab guard separately.

### 63 · All rooms · ending an exchange

> Tap something you notice.

**Unused** · clear · useful · [story.js 21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L21)

This would encourage exploration, but present recognises it and closes the panel without displaying it. Treat as an internal close signal.

### 64 · All rooms · recurring exit

> Leave

**Keep** · clear · useful · [story.js 22](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L22)

The same word lets children leave a conversation or decline an item without leaving the room. It rarely needs a longer sentence. Preserve a visible way to stop and return.

### 65 · Paper scene · changing accessible labels

> Old photo / Steps / {symbol} mug / Light switch

**Unused** · clear · useful · [story.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L32)

Useful descriptions in the detached scene. They do not label the walking spots or make the live room accessible. Check the actual changing Actions names in connected/connect.js.

### 66 · Paper map · before or after chart

> You are in the {room}. / Gold stars mark rooms with things left to find. / Close / ★

**Unused** · clear · useful · [story.js 52,62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L52)

This would explain the stars. The walking guest assigns a different map handler, so this sentence cannot be relied on there. Explain the live stars when the desk reads the chart.

### 67 · Dock, Shield, Navigation and Old Store · return to emptied object

> There’s nothing else here.

**Revise** · clear · flat · [story.js 68](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L68)

The message is true for several emptied containers. It wastes a chance to remind a returning player what they found or where it went. Give a short object-specific reminder, especially for the magnet and key.

**Try**  
The locker is empty. You took the magnet. / You already picked up the steel key.

### 68 · Portable finds · choice and confirmation

> Take / {item} is in your bag.

**Revise** · unclear · useful · [story.js 69](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L69)

Take works alongside the pictured find. “Steel key is in your bag” and “Photo copy is in your bag” sound like inventory labels spoken aloud. Keep Take. Use a full sentence with the item name in lower case.

**Try**  
You put the {item} in your bag.

### 69 · Bag · magnet before and after joining

> Magnet on string / A small magnet. There’s a loop at the bottom.

**Revise** · conflicts · useful · [story.js 73-74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L73)

The label changes when tied but the Bag description and picture still show only the magnet. The loop is the useful clue before tying. Show the loop on the short card. Change the description and image once tied.

**Try**  
A small magnet has a loop at the bottom. / The blue string is tied to the magnet’s loop.

### 70 · Bag · badge

> A dusty badge from the chest.

**Keep** · clear · useful · [story.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L74)

The chest recalls the detour. It makes no promise of points or another prize. Preserve the place of discovery.

### 71 · Bag · old crew print

> A copy of the photo marked “Our first crew”.

**Revise** · unclear · useful · [story.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L74)

The title recalls the picture. The Bag image has empty alt text, so a child who needs an image description loses the mug and crew details on return. Reuse the descriptive evidence from the enlarged print without naming the photographer.

**Try**  
“Our first crew.” Three children are ready to fly. Four mugs show a star, a stripe, a moon and three dots.

### 72 · Bag · string alone

> A long piece of blue string.

**Keep** · clear · useful · [story.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L74)

Length matters at the well. Colour ties the find back to Kit’s lunch without explaining the solution. Keep both properties.

### 73 · Bag · key card

> The magnet held the steel clip. The card is plastic.

**Keep** · clear · useful · [story.js 74](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L74)

A useful reminder of the actual effect. A child can work out which material mattered. Preserve the material distinction.

### 74 · Bag · chart

> A star chart. It has a thin edge.

**Keep** · clear · useful · [story.js 75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L75)

This can suggest trying a slot, even if a child has not reached Launch yet. Keep its shape and star identity.

### 75 · Bag · key

> A little steel key. There’s a cup on it.

**Keep** · clear · useful · [story.js 75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L75)

Steel explains the magnet. The matching mark makes the key recognisable later. Retain the cup. Consider “trophy” consistently wherever the mark is named.

### 76 · Bag · mustard

> A yellow jar of mustard.

**Keep** · clear · useful · [story.js 75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L75)

A plain object is intriguing before lunch. It gives away neither the recipient nor a required trade. Let Kit give it a purpose.

### 77 · Bag · moon card front and back

> A moon on the front. Two chairs and a cooking pot on the back.

**Keep** · clear · inviting · [story.js 75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L75)

Repeating the drawing lets someone who took it immediately still recognise Jo’s story later. Keep both sides and let the owner remain a discovery until the return.

### 78 · Paper Bag · list and empty state

> What would you like to look at? / Your bag is empty. / Close

**Unused** · clear · useful · [story.js 81](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L81)

The walking guest replaces bag with invOpen. These concise lines do not explain its actual choices. Use the inherited inventory review for the list.

### 79 · Bag · using either magnet or string with both held

> Use / Untie / Join with… / What would you like to join it to? / Cancel / Back

**Keep** · clear · useful · [story.js 86,89-91,94,97](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L86)

A second decision is justified here. Joining in either order, declining and undoing all leave the objects usable. Keep Use available without tying. Keep the list open to experiments.

### 80 · Bag · original targeting instructions

> Tap a person or an object. / Where will you try it? / Cancel

**Unused** · clear · useful · [story.js 87,93](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L87)

The selected tool transfers directly to the live aim strip. These prompts are not the actual instruction seen there. Review targeting in connected/connect.js.

### 81 · Bag · try joining a different pair

> They won’t stay together. / Bag

**Revise** · unclear · useful · [story.js 92](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L92)

The child can recover, but the same answer to every pair can discourage experimenting. A failed knot need not erase the rest of the plan. Name the attempted pair and keep the exit to the Bag.

**Try**  
The {first item} and the {second item} won’t stay together. You still have both.

### 82 · Bag · joined or selected again

> The string is tied to the loop. / Use / Bag / The knot feels tight.

**Keep** · clear · inviting · [story.js 93,98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L93)

The player gets a physical result and a choice of trying it or moving on. The return confirms the knot lasted. Keep the immediate feedback and the way to undo it.

### 83 · Bag · inherited gift line in second choice panel

> Jo’s moon card. It’s yours now.

**Unused** · clear · useful · [story.js 98](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L98)

The second panel is for magnet and string only. The live gift description comes from heldRows, where this ownership change matters. Preserve the active copy in connected/connect.js.

### 84 · Arrival Dock · show Jo the lost card

> My moon card! Where did you find it? / Give it back / Not now

**Revise** · unclear · inviting · [story.js 101,104,117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L101)

Jo’s recognition rewards the search. Neither answer lets the child tell her where it was found. Let the child answer through the return action. Keep a refusal that leaves it in the Bag.

**Try**  
Jo looks at the card. “My moon card! I’ve been looking everywhere for it.” / Give it back / Not now

### 85 · Survey Room · use mustard on Kit or the lunch bag

> Share the mustard with Kit? / Share / Not now

**Keep** · clear · useful · [story.js 101,104,117](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L101)

Ownership changes only on confirmation. Both targets reach the same real choice even before the child knows Kit’s wish. Keep the no-pressure confirmation and later retry.

### 86 · Gift validation · normal play

> choice.error

**Unused** · clear · useful · [story.js 103](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L103)

The only gift routes require a held item with its accepting recipient present. A routine refusal returns to play without showing a validation error. Check generic errors separately if new gift routes are added.

### 87 · Survey Room · share after untying and hearing the lunch wish

> You remembered! Would you like half of my sandwich?

**Revise** · unclear · inviting · [story.js 108](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L108)

Recognition matters, but Kit asks a question the child cannot answer. Future visits assume a saved half. Remember the kindness without requesting a decision that has no button.

**Try**  
Kit grins. “You remembered! I’ll save half of my sandwich for you.”

### 88 · Survey Room · share after untying without hearing the wish

> How did you know I love mustard? I’ll save half of my sandwich for you.

**Keep** · clear · inviting · [story.js 108](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L108)

Kit’s surprise makes finding the jar independently feel worthwhile. Saving half suits the later line. Preserve this separate response and identify Kit when the bag was tapped.

### 89 · Survey Room · share before opening the bag

> Kit unties the bag. / Thanks for the mustard! Would you like the string? / Take / You put the string in your bag. / Leave / Kit leaves the string by the sandwich.

**Keep** · clear · inviting · [story.js 110-112](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L110)

The gift creates an offer. Saying no leaves the string within reach and the picture changes. Keep the visible gift and the chance to come back.

### 90 · Arrival Dock · give Jo her card

> It’s my favourite. Thank you for bringing it back. / Tell me about it / See you

**Keep** · clear · inviting · [story.js 114](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L114)

Jo values the find. The child can stop here without losing the later conversation. Retain the separate handover and invitation.

### 91 · Arrival Dock · Jo kept the card or the player deferred

> I still have my moon card. / Tell me about it

**Keep** · clear · inviting · [story.js 120](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L120)

The owner remembers keeping it. Another chance remains for a child who left early. Keep this line independent of the training greeting.

### 92 · Arrival Dock · after accepting Jo’s gift

> Where will you take our moon card first? / Voltara / Then look for the river from the sky.

**Revise** · unclear · inviting · [story.js 121](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L121)

A shared souvenir looks ahead to flight, but there is only one destination to choose and the question repeats every visit. Frame this as a hope about the planned trip or remember the answer after the first visit.

**Try**  
“I wonder what Voltara looks like from above.” / What should I look for? / “See if you can spot the river.”

### 93 · Arrival Dock · Jo offers the card back

> A pilot gave me this on my first flight. May I give it to you for yours? / Yes, please / It’s yours. Tell me where you take it. / Keep it, Jo / I’ll keep it safe.

**Keep** · clear · inviting · [story.js 124-129](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L124)

The keepsake has a history. Both outcomes are acknowledged and the Bag reflects who owns it. Preserve a real refusal and the chance to hear the story again.

### 94 · Arrival Dock · try to hand back Jo’s gift

> It’s yours now, pilot.

**Revise** · unclear · useful · [story.js 137](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L137)

Ownership is clear. Calling a first-day cadet a pilot may suggest permission to fly before training is complete. Keep the reassurance and point ahead to the child’s first flight.

**Try**  
“It’s yours now, Cadet. Take it on your first flight.”

### 95 · Survey Room · show Kit the moon card

> It’s not mine. Who wears a pot on their head?

**Keep** · clear · inviting · [story.js 138](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L138)

The drawing on the back supports Kit’s question. A joke gives the child a clue without naming the owner. Keep the question and leave the card with the child.

### 96 · Launch Bay · use star chart at flight desk

> The desk reads your chart and gives it back. Small stars appear on the map. / Map

**Revise** · unclear · useful · [story.js 141](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L141)

The map becomes useful, but the paper legend is absent. There may be no stars left if the visible finds have all been taken. Tell the child what a star means without revealing hidden rooms or promising stars will appear.

**Try**  
The desk gives your chart back. A star on the map means there’s still something to collect in that room.

### 97 · Shield Bay · use loose string at well

> The string touches the key. It slips off.

**Revise** · conflicts · useful · [story.js 154](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L154)

A good clue about reach while the key is below. It can still claim contact after the child raises the key, unties the string and even takes the key. Keep the early clue. Check the key’s location first and resolve what “it” means.

**Try**  
The string reaches the key but slips off. / The key is already on the edge. / You already have the key.

### 98 · Launch Bay · use key card at blue door

> There’s a keyhole here. No slot for a card.

**Revise** · conflicts · useful · [story.js 155](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L155)

The explanation usefully distinguishes two keys. After unlocking, it sends a player back to a solved obstacle. Preserve the early response and offer entry once open.

**Try**  
This door is already open. / Go in / Leave

### 99 · Survey or Dock · offer the wrong object to Kit or Jo

> No thanks. You keep it.

**Keep** · clear · useful · [story.js 156](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L156)

Polite refusal signals that no item was lost and the player can try elsewhere. Keep the speaker’s right to refuse.

### 100 · Any room · incompatible tool and target

> That didn’t work. You still have it.

**Keep** · clear · useful · [story.js 157](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L157)

Reassuring feedback protects low-risk experimenting. More specific responses are valuable for plausible pairs. Keep as the fallback after checking meaningful combinations.

### 101 · Shield Bay · magnet too short, then magnet on string

> The magnet stops here. The key is still below it. / Click! The steel key sticks to the magnet. / Look at the key / Leave

**Keep** · clear · inviting · [story.js 160](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L160)

The child can see why more reach matters before choosing how to get it. A click and changed picture reward the idea. Looking still precedes taking. Preserve this pattern for other discoveries. Keep the key available after Leave.

### 102 · Paper job previews

> The screen is off. / Read the instructions / (Preview only.)

**Unused** · clear · useful · [story.js 178-179](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L178)

The paper message would discourage trying the work. The walk dispatches to the active desks and replaces the cargo function. Judge the live tasks by their actual openers.

### 103 · Dining Hall · fridge after taking mustard

> There’s a bottle of milk on the top shelf and a few apples below.

**Keep** · clear · useful · [story.js 193](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L193)

The painted fridge agrees and the absent jar shows the choice persisted. Keep the food details.

### 104 · Dining Hall · fridge before taking, before or after hearing Kit

> You spot a jar of mustard in the fridge. Would you like to take it? / Yes, take it / You put the mustard in your bag. / No, leave it / You leave the mustard in the fridge.

**Keep** · clear · inviting · [story.js 194-196](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L194)

A found object can be interesting before it has a job. Both answers do exactly what they say. A child who already spoke to Kit supplies a reason. Preserve the independent discovery and the option to return.

### 105 · Dining Hall · four crew mugs

> Four mugs sit in a row. Each one has a different mark, so the crew can tell them apart. / Look underneath / Jo’s name is under the star, and Bea’s is under the three dots.

**Keep** · clear · inviting · [story.js 198](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L198)

The reason for the marks leads to an optional clue. The fifth mug sits separately and does not change whose mugs these four are. Keep both names behind a deliberate look. Check what a child recalls at the print.

### 106 · Dining Hall · island picture

> The photo is on its side. Kit wrote “Trees?” on the back. / Rotate the photo / From high above, the island looks like a bent finger. What could that green patch be?

**Keep** · clear · inviting · [story.js 218](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L218)

The label tells a child what the tap will do. Kit’s guess invites comparison with Sal’s evidence, even after Skip. Retain the question mark and avoid confirming a forest in the overhead view.

### 107 · Survey Room · Kit after finding the island photo

> Why did you write “Trees”? / That green patch looked like a forest to me. What do you think?

**Revise** · unclear · inviting · [story.js 221](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L221)

The child can ask without rotating. Kit asks for an opinion but only Leave is offered, even after the child has seen the shore. Let the child agree or stay unsure, or let Kit wonder aloud. Avoid claiming the child has already seen the shore.

**Try**  
“That patch looked like a forest to me. I wish I could see it from the shore.”

### 108 · Survey Room · Kit after sharing

> I saved half of my sandwich for you. It tastes much better with mustard! / What are you drawing?

**Keep** · clear · inviting · [story.js 222](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L222)

Kit remembers the real gift and still has time for a drawing. No obligation to keep providing mustard. Retain this distinct return and access to the sketch.

### 109 · Survey Room · Kit with closed lunch bag

> Kit adds a wing to the ship on the lunch bag. “I think I forgot something.” / What’s for lunch? / Can I see?

**Revise** · unclear · inviting · [story.js 223](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L223)

The forgotten detail invites a visit. “Can I see?” could mean the lunch or the sketch. Kit can repeat the uncertainty after adding the child’s idea. Name the drawing and acknowledge the extra seat if already suggested.

**Try**  
Can I see your drawing? / Kit points to the little seat you suggested. “I hope my lunch likes flying!”

### 110 · Survey Room · Kit after the knot, before sharing

> Kit has opened the lunch bag and is getting ready to eat a cheese sandwich. / What’s for lunch? / Can I see?

**Revise** · unclear · useful · [story.js 223](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L223)

The narration supplies the answer to the first question and gives no object for the second. The actual replies still offer a wish and a drawing. Give the lunch and drawing separate names. Keep the option to discover the mustard wish now.

**Try**  
Kit unpacks lunch and smooths out the drawing on the paper. / What’s for lunch? / Can I see the drawing?

### 111 · Survey Room · tap lunch after taking string

> Kit has saved the other half of the sandwich for you.

**Redesign** · conflicts · inviting · [story.js 226](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L226)

The knot route sets unwrapped and taken.string without sharing. The line invents a promise, even if the child never spoke about food. It fits a shared lunch. Use shared to decide which line appears. Keep the knot-only route independent.

**Try**  
Kit’s cheese sandwich is on the paper. / Kit saved half of the sandwich for you.

### 112 · Survey Room · unwrapped, string left behind

> Kit left the blue string beside the sandwich. You could take it with you.

**Keep** · clear · useful · [story.js 226](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L226)

The picture and the invitation agree after declining or leaving. It is still a choice. Keep the second opportunity.

### 113 · Survey Room · closed lunch

> A blue string holds Kit’s lunch bag shut. Someone drew a little ship on the paper. / What’s inside? / Ask about the knot

**Keep** · clear · inviting · [story.js 227](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L227)

The words point out the two real details on the lunch bag. Naming Kit prepares the player to hear a person answer. Retain both ordinary questions and Leave.

### 114 · Shield Bay · floor grate, before or after lifting

> Just under the bars, a steel clip holds a plastic card. / A key card with a steel clip rests on the bars.

**Keep** · clear · inviting · [story.js 229](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L229)

A reachable piece of steel on a plastic card supports an experiment. The change of position is a clear reward even before Take. Keep the two materials and separate pickup.

### 115 · Shield Bay · key at bottom or raised

> A little key shines at the bottom. Your hand can’t reach it. / Look closer / It’s a long way down. There’s a tiny cup on the key. / A steel key lies on the edge. A tiny cup is cut into it.

**Keep** · clear · inviting · [story.js 230](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L230)

The obstacle precedes any solution. A careful look connects the cup to a door in either order. The later position signals real progress. Preserve the optional look, matching engraving and ability to leave the raised key.

### 116 · Navigation Bay · drawer before and after card

> A thin slot runs across the drawer. / There’s a star chart inside.

**Keep** · clear · useful · [story.js 231](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L231)

The slot suggests a possible tool. The chart rewards trying it, with its purpose still open. Keep this step independent from the cup door.

### 117 · Launch Bay · flight desk before and after chart

> Someone painted a star above the slot beside the flight controls.

**Revise** · unclear · useful · [story.js 232](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L232)

The star could tie the desk to the chart. The unscanned drawing has no star, and the same line after scanning misses the meaning of the newly lit stars. Draw the mark on the desk. Distinguish a return after scanning.

**Try**  
A star marks the slot beside the flight controls. / The desk has read your chart. Check the map for stars.

### 118 · Launch Bay · blue door before key

> A small cup is carved above the keyhole.

**Keep** · clear · inviting · [story.js 233](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L233)

This clue is useful in either discovery order and suggests a key instead of a card. No hidden room name is needed. Preserve the matching shape on the key and door.

### 119 · Launch Bay · unlocked door and later return

> The door swings open. / Go in

**Revise** · unclear · useful · [story.js 233](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L233)

A satisfying first effect and a voluntary next step. The picture already shows an open door on return. Keep Go in. Use a state description when revisiting.

**Try**  
The door is open. / Go in

### 120 · Launch Bay · radio before and after Lou collects the boot

> Dock to Launch. I found a white boot with a red lace under a seat on the shuttle. Does anyone know who lost it? / Dock to Launch. Lou picked up that boot. Over!

**Keep** · clear · inviting · [story.js 235,237](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L235)

The caller gives the exact identifying detail without naming Lou too early. On return the report closes the loop. Keep the news available before meeting Lou and only report collection after the room change.

### 121 · Engine Bay · toolbox

> A wrench and an oil can sit together. A rusty wheel left a mark on the lid.

**Revise** · conflicts · useful · [story.js 238](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L238)

The child looking for a wrench is told one is here but cannot take it. Only the separate wing compartment supplies one. The pictured toolbox is closed. Leave the oil and rusty detail as colour. Avoid promising a second usable tool.

**Try**  
A rusty wheel left a mark on this toolbox. It smells of oil.

### 122 · Weapons Bay · paper model

> You fire one practice cannon. The little ship spins sideways.

**Unused** · clear · useful · [story.js 239](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L239)

The live model gives a choice before firing and uses the power saved from Target Practice. Review the active model in connected/target.js.

### 123 · Trophy Room · pencil holder

> One silver cup says “First flight”. Someone used it to hold pencils.

**Revise** · unclear · inviting · [story.js 240](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L240)

The repurposed trophy is an appealing detail. The painted cup is singular and has a blank plaque, so “says” invites a search for missing print. Match the plaque to the inscription or use the visible joke.

**Try**  
Someone filled a silver trophy with pencils. There’s even a pen in there!

### 124 · Trophy Room · muddy shore photo

> Someone left a muddy mark on this photo. Can you see where the waves meet the hill?

**Revise** · unclear · inviting · [story.js 241](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L241)

The mud links to Sal. The picture shows sand and trees between the water and hill, making the requested meeting point hard to find. Follow the visible evidence and leave the photographer a discovery.

**Try**  
There’s mud on this photo. What can you see between the waves and the hill?

### 125 · Trophy Room · back of shore photo

> Turn it over / My first landing. I packed two hats and no dry socks. — Sal

**Keep** · clear · inviting · [story.js 241](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L241)

A first landing becomes funny and human. The socks also appear in Sal’s tree story. Keep the signature and the connection.

### 126 · Trophy Room · framed girl and inscription

> A girl wears a cooking pot as a helmet and steers with a plate. Can you see the picture on her mug? / Turn it over / The Flying Pan. To the Moon and back before lunch.

**Keep** · clear · inviting · [story.js 242](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L242)

The star, helmet and ship name give different ways to recognise Jo. The inscription rewards a second look. Keep the girl unnamed here and preserve the imaginative caption.

### 127 · Trophy Room · moon card

> A moon card lies on the floor. / Turn it over / Someone drew two chairs and a cooking pot on the back. / Take / You put the moon card in your bag.

**Keep** · clear · inviting · [story.js 243](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L243)

The pictures support a real inference. A child may pocket the card directly or leave it, then inspect the same clues later. Keep both routes and ownership undecided until the child finds Jo.

### 128 · Arrival Dock · paper version of Jo

> The old photo / Every pilot remembers their first ship. / What was yours? / The Flying Pan. Two chairs and a pot for a helmet! / Why the star? / I put one on everything. Even my mug.

**Unused** · clear · useful · [story.js 245,248](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L245)

The walking guest uses meetJo. The attractive mug link cannot be credited to this conversation in the active guest. Use Bea and the mug inspection as the live sources of the star clue.

### 129 · Survey Room · ask Kit about lunch via person or bag

> Kit says, “This is my third cheese sandwich this week. I wish I had some mustard to put on it.” / Can I see your drawing?

**Keep** · clear · inviting · [story.js 252](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L252)

A named speaker and a small frustration explain why a jar might matter. The player may already have one or simply look at the drawing. Keep this as a model for motivating a discovery without turning it into a compulsory trade.

### 130 · Survey Room · knot without a gift

> I tied a knot I can open with one hand. All I have to do is pull this loop. / Can I have the string? / Kit pulls the loop and the bag opens. “Sure, you can keep the string.”

**Keep** · clear · inviting · [story.js 254-255](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L254)

An everyday trick gives the child an independent reason to ask. Kit consents before the child decides to take it. Preserve this route and the chance to leave it behind.

### 131 · Survey Room · change Kit’s drawing and return

> I gave my ship two wings and one seat. What else does it need? / A seat for your lunch! / Your idea! Now my sandwich has its own seat. I hope it likes flying.

**Keep** · clear · inviting · [story.js 259-260](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L259)

The silly choice changes a visible drawing and Kit remembers the child’s contribution. Leave still works. Keep the changed picture and acknowledgment on later visits.

### 132 · Navigation Bay · paper cargo setup

> Food / Air filters / Science kit / Water / Radio / ★ Parts / Wheels / ★ Cells / Suits / Charts / Extra food / t / of 7 aboard. / Take one off first. / The lift is clear. You can walk to Power Bay.

**Unused** · clear · useful · [story.js 263,265,267,270,272](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L263)

Recognisable supplies and a real destination, but assembly removes this whole trolley before the walk starts. Use the active scale and crate names for the audit.

### 133 · Navigation Bay · paper cargo check

> Tons / My total in tons / Weigh / Check the stars and the number of crates. / Add the weights again. / Too light. / Too heavy. / Leave

**Unused** · clear · useful · [story.js 276,278-279,281-282,284](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L276)

The older feedback includes generic retries. The paper input and result branches are replaced at assembly. Base revisions on the connected Cargo desk.

### 134 · Paper story reset

> Clear this story on this device? / Start fresh / Cancel

**Unused** · clear · useful · [story.js 286](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L286)

The confirmation is clear. Its button remains in the detached paper template. Do not treat this as a reset route in the walking guest.

### 135 · Dining Hall · return to a full mug

> Your {rocket, fish or sun} mug is full of water. Tiny drops run down the outside. / Drink the water / You take a long drink and set your empty mug back on the counter.

**Keep** · clear · inviting · [story.js 303-304](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L303)

The mark survives a detour. Cold drops and an empty cup make a small ordinary choice feel real. Keep the filled and empty pictures and optional drink.

### 136 · Dining Hall · refill empty mug

> I kept your {rocket, fish or sun} mug right here. Would you like some cold water? / Yes, please / Bea fills your mug with cold water and slides it across the counter.

**Keep** · clear · inviting · [story.js 308](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L308)

Bea remembers the child’s choice and follows through. Taking the drink remains a separate decision. Keep the offer and repeat visits.

### 137 · Dining Hall · first present via Bea or parcel

> On my first day, I used Jo’s mug by mistake. Which picture will help you spot your own mug? / Rocket / Fish / Sun / Not now / Bea paints a {symbol} on your mug and sets it beside the other four.

**Keep** · clear · inviting · [story.js 311-313](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L311)

The child knows why a mark matters before choosing. The short replies work because the mistake and the new fifth mug make them meaningful. Keep the mistake, the three real pictures and the option to wait. Ask a pupil why Bea paints the mugs.

### 138 · Dining Hall · Bea’s photo topic before and after timer

> The old photo

**Revise** · conflicts · useful · [story.js 316,337](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L316)

Before the timer the topic opens Bea’s memory. Once the new photo exists, that same button immediately shows the new photo. Match the button to the picture it opens. Keep a route to the old print.

**Try**  
The old photo / Our new photo

### 139 · Dining Hall · Bea after timer

> Bea grins. “I finally got to fly the ship, and you sat right beside me!”

**Keep** · clear · inviting · [story.js 317](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L317)

She recalls the child’s part in resolving her wish, even if they never chose a mug. Keep this as the first return greeting after the photo.

### 140 · Dining Hall · Bea after mug and before timer

> Bea waves as you come in. “I can always tell which mug is yours now!”

**Keep** · clear · inviting · [story.js 318](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L318)

A small remembered choice has a social effect. The child can still ask about other things. Preserve recognition on return.

### 141 · Dining Hall · Bea before mug

> I saved that present with the red bow for you. / The parcel / My mug

**Keep** · clear · inviting · [story.js 319-320](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L319)

The bow points to a real object. The changed label gives the child ownership after a choice. Keep both the direct tap and Bea’s route.

### 142 · Dining Hall · who owns the mugs

> Whose mugs? / Jo picked the star for her mug. See those three little dots on the last one? That’s mine.

**Revise** · unclear · useful · [story.js 320](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L320)

The clue is helpful, but the question asks about all four and Bea identifies two. A child may look for two missing answers. Ask about Bea’s own mug and keep the star link.

**Try**  
Which mug is yours? / “Jo picked the star. See the three little dots on the last mug? That one’s mine.”

### 143 · Old Store · copy from the original only

> Take a copy / The old photo stays here. You have a copy.

**Keep** · clear · useful · [story.js 325-326](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L325)

The print remains where it was found and the Bag gains one copy. No promise is made at Bea’s counter. Keep the choice only beside the original and before acquisition.

### 144 · Old Store or Bea · examine old print

> New photo / Someone wrote “Our first crew” on the back of this photo. The children look like they’re ready to fly.

**Keep** · clear · inviting · [story.js 328-329](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L328)

The caption encourages the player to inspect the children without giving away who is missing. The second picture can be compared once taken. Preserve the optional comparison and the visible four marks.

### 145 · Arrival Dock · ask Jo about old print or show Bag copy

> That’s me wearing the cooking pot! Pip and Nia got to the helmets before I did.

**Keep** · clear · inviting · [story.js 333](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L333)

Jo recognises her younger self. The child learns two names before deciding whether to ask about the camera. Keep the eyewitness account.

### 146 · Arrival Dock · ask photographer before or after timer

> Who took the picture? / Bea took that photo. She was always behind the camera, so we never got a picture of her.

**Revise** · conflicts · useful · [story.js 334](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L334)

A child can take the new photo before talking to Jo. The blanket “never” then jars with a scene Jo just joined. Limit Jo’s recollection to the earlier picture. Recognise the timer if already used.

**Try**  
“Bea did. She was behind the camera that day.” / “Bea took that one. I’m glad she’s in our new photo!”

### 147 · Dining Hall · Bea sees the old picture

> We built our first ship out of two chairs. I wanted a turn at the wheel, but I was holding the camera.

**Keep** · clear · inviting · [story.js 338](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L338)

A specific missed turn gives the child a reason to offer something. The story works without Jo explaining it first. Keep the two chairs and Bea’s own wish.

### 148 · Dining Hall · help Bea or wait

> Can I take your picture? / Then you’ll be missing from the photo! Let’s set the timer so we can both get in. / Set the timer / Maybe later

**Keep** · clear · inviting · [story.js 339-342](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L339)

Bea notices the same problem would happen to the cadet. Her solution includes them and the child still controls when it happens. Preserve separate offer and consent, including a later return.

### 149 · Dining Hall · first timer picture

> Bea sets the timer and grabs the plate. You slip into the other seat just as the camera clicks!

**Revise** · unclear · inviting · [story.js 347](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L347)

The click rewards the child’s idea. Jo, Pip and Nia also appear in the new picture without joining the scene, which matters if the child has yet to meet them. Add a brief arrival beat while keeping the decisive moment with Bea and the child.

**Try**  
Bea calls the old crew over. She sets the timer and grabs the plate. You slip into the other seat just as the camera clicks!

### 150 · Dining Hall or Old Store · new print revisited

> This time Bea is flying the ship, and you’re right beside her. / Old photo

**Keep** · clear · inviting · [story.js 347](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L347)

The repeated image shows the child beside Bea. Switching back lets the child notice what changed. Preserve the pair.

### 151 · Survey Room · shore after inspecting Dining photo

> It’s the same bent island! Look up the hill from the waves. / Back

**Keep** · clear · inviting · [story.js 352](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L352)

The returning shape rewards recognising the island. The new angle is a useful direction without naming the trees. Keep the pair visible and the link to the first picture.

### 152 · Survey Room · shore without Dining photo

> Sal took both photos of the same island. What can you see from the shore that you missed from above? / Back

**Revise** · unclear · useful · [story.js 352](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L352)

The first sentence works after Skip. “You missed” assumes an earlier look and an oversight, even if both pictures are new. Invite comparison in either order.

**Try**  
Sal took both photos of the same island. What can you see better from the shore?

### 153 · Survey Room · tilt jar and return

> Tiny green dots drift across the glass. The lid is shut tight. / Back

**Keep** · clear · inviting · [story.js 360](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L360)

A concrete observation gives the child something to report while leaving the contents uncertain. Keep the sealed jar and later note based on what was observed.

### 154 · Survey Room · note after tilt only

> I see green dots. / I’ll draw those dots for Earth. I wonder what they are. Could they be alive?

**Keep** · clear · inviting · [story.js 364,379](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L364)

An observed fact earns a real response. Sal’s speculation is a question, leaving room for the child’s own view. Keep the tilt prerequisite and Sal’s uncertainty.

### 155 · Survey Room · question about trees

> Are there trees? / Yes! I sat under one to dry my socks. Look up the hill in my photo.

**Keep** · clear · inviting · [story.js 365](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L365)

A direct witness can answer the question and connect it to the socks in the other photo. Asking works before or after Kit’s guess. Keep this question available without an inspection requirement.

### 156 · Survey Room · question about a second test

> Can we test another spot? / Yes! I’ll mark the far shore on my map. I wonder if the water is green there too.

**Revise** · conflicts · inviting · [story.js 366](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L366)

The jar looks blue. Green dots appear only after tilting. “Green there too” invents a result even if the jar was never tilted. A promised test has no playable follow-up. Welcome the suggestion as a plan. Avoid naming a colour or implying an immediate second sample.

**Try**  
“Good idea! I’ll mark the far shore for my next visit. I wonder what we’ll find there.”

### 157 · Survey Room · Ask Sal without a note

> Sal calls from Navigation Bay. / I brought that jar back from the island. I’m checking the map now.

**Keep** · clear · useful · [story.js 369-370](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L369)

Identifies the remote speaker, the jar’s origin and why Sal is elsewhere. The follow-up leads to evidence. Keep the location clear in every reply.

### 158 · Survey Room · ask about safety

> Is the water safe? / I only tested one spot by the shore. The water might be different on the other side of the island. / Back

**Revise** · unclear · useful · [story.js 371](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L371)

The answer explains variation without declaring the water safe. A younger reader may still infer it is safe where Sal stood. State uncertainty before giving the reason.

**Try**  
“I don’t know yet. I tested only one spot by the shore. The water might be different on the other side.”

### 159 · Survey Room · explore the sample

> See the shore / Tilt the jar / Ask Sal / Back

**Keep** · clear · useful · [story.js 372,381](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L372)

These labels tell the player how to compare two kinds of evidence and hear from the explorer. Neither investigation is compulsory. Keep both routes available after a note.

### 160 · Survey Room · first call after choosing hill or water

> You asked about the hill. What can you see on it from the shore? / You asked about the water. I brought some back in this jar. What happens when you tilt it?

**Keep** · clear · inviting · [story.js 376-377](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L376)

A question from the opening matters again in another room. The available actions let the child investigate either subject. Keep both remembered questions and the freedom to change course.

### 161 · Survey Room · no earlier question, including Skip

> Sal left this jar and two photos of an island.

**Keep** · clear · useful · [story.js 378](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L378)

A child arriving without the opening still has a name, objects and a place to investigate. Keep this independent introduction.

### 162 · Survey Room · send, read or change a note

> Your note to Sal says “{report}” / Leave a note / Change my note / Which note will you send to Sal?

**Keep** · clear · inviting · [story.js 380,382-383](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/story.js#L380)

The child sees their own observation or question again. A changed note brings a different reply and can be abandoned before sending. Keep the saved text and the option to revise after inspecting the jar.

### 163 · Dining Hall · Bea’s extra topic inserted at assembly

> Scout’s photo

**Revise** · unclear · useful · [KIS-Cadet.html 28504](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/archive/2026-12-21-first-paint/KIS-Cadet.html#L28504)

A child can reach Bea before Navigation. The unexplained name beside an old crew photo may sound like another person in that picture. Introduce a separate topic in the label. Let Bea explain what is missing and keep her later response.

**Try**  
Tell me about Scout / Any news from Scout?

### 164 · Shield, Dock, Engine, Weapons and Dining · approaching a person

> Coach Rae / Cadet Sam / Pip / Nia / Cadet Lou

**Keep** · clear · useful · [crew.js 4,5,8,13,20,63](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L4)

Consistent names let a child recognise a person mentioned elsewhere and find them through Actions. Sam and Lou are fellow cadets. Preserve names and roles across room labels and replies.

### 165 · Arrival Dock · meeting Sam

> I still feel like I’m flying! / Why? / My feet are on the floor. My tummy is still on the shuttle! / Your first day? / Yes! I was on your shuttle. I held on to my seat the whole way here!

**Keep** · clear · inviting · [crew.js 5-7](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L5)

A fellow passenger turns the trip into a funny shared experience. The greeting supplies context for both short questions, even after Skip. Keep this optional first-day encounter.

### 166 · Engine Bay · intended Pip opener

> My tin rolled away again. I could hear everything inside it rattling as it went!

**Unused** · clear · useful · [crew.js 8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L8)

A good reason to ask about the tin. visitPip supplies a different greeting and passes only the answer list, so the child never hears this setup here. Restore the setup as its own exchange if retaining the tin question.

### 167 · Engine Bay · ask Pip before, during or after training

> What was inside? / I keep my bolts in there. I can fix an engine, but I can’t make that tin stay put!

**Revise** · unclear · flat · [crew.js 9](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L9)

The live greeting mentions plugs, water, progress or the installed engine. The question assumes a container that has never been introduced. Even the answer names it only at the end. Give the child a stand-alone question about a mechanic’s work and keep Pip’s joke.

**Try**  
Where do you keep your bolts? / “In a tin. It rolled away again! I can fix an engine, but I can’t make that tin stay put.”

### 168 · Engine Bay · ask about test light before plugs fit

> What about the light? / The sockets need plugs. I count one shape at a time.

**Revise** · unclear · useful · [crew.js 10](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L10)

The answer is practical. The panel is optional and the live introduction may not mention any light. A child could think of another bay. Name the engine light and say what it shows.

**Try**  
What makes the engine light come on? / “Every socket needs a plug that fits. I count one shape at a time.”

### 169 · Engine Bay · light on, pipes still hot or already cool

> It’s on! Every plug fits. Now I can check the pipes. / It’s on! The plugs fit and the pipes are cool.

**Keep** · clear · useful · [crew.js 10](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L10)

Pip distinguishes finishing one job from finishing both. A child who did the cooling first is acknowledged. Keep both states.

### 170 · Engine Bay · cooling question before or after success

> What are the pipes for? / The engine gets hot. Water in the pipes cools it. / Feel that? The water cooled all four pipes. Thanks!

**Keep** · clear · inviting · [crew.js 11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L11)

The job has a physical purpose before the child starts and a tangible effect when finished. Keep Pip’s explanation and thanks.

### 171 · Engine Bay · old or new picture

> That’s me in a helmet. I fixed our ship with a spoon from Jo’s kitchen. / My old helmet still fits. Just! Bea caught me trying to get it off.

**Keep** · clear · inviting · [crew.js 12](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L12)

Pip sounds like the same mechanic in both stories. The joke about the tight helmet rewards coming back. Preserve separate recollections and access through Talk to Pip while an engine is waiting.

### 172 · Weapons Bay · meet Nia

> Ready to test the model ship? / Why a model? / We can try things here without hurting a real ship.

**Keep** · clear · inviting · [crew.js 13-14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L13)

An instructor has a good reason for a small ship. This gives permission to experiment. Keep the safety rationale.

### 173 · Weapons Bay · Nia before a visit to Launch

> The cannons in Launch Bay? / I need to test them. Can you open the lock on the practice cannons?

**Revise** · unclear · useful · [crew.js 15-17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L15)

The child’s question assumes unexplained knowledge of equipment in another room. Nia gives a reason to go there but none for the number rule. A visitor who starts at the lock misses even this invitation. Let Nia introduce the remote test. Put her purpose on the Launch stand too. Preserve choice of order.

**Try**  
What else needs testing? / “I need to see if both practice cannons can hit their targets. They’re locked in Launch Bay. Can you help?”

### 174 · Weapons Bay · after unlocking or testing in Launch

> You opened the lock! Want to test the cannons? / Two gold stars! You hit both targets. Thanks, Cadet!

**Revise** · unclear · inviting · [crew.js 15-16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L15)

The distinction is rewarding. Nia speaks as an eyewitness from another room and a player cannot start the test from her question here. Tie her knowledge to a report and say where the test happens. Keep both outcomes.

**Try**  
“The lock light is green! You can test the cannons in Launch Bay.” / “I got your results. Two gold stars! You hit both targets. Thanks, Cadet!”

### 175 · Weapons Bay · ask what to notice

> What should I watch? / Watch which way the ship turns when one cannon fires.

**Keep** · clear · inviting · [crew.js 18](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L18)

A child can observe the turn before working out why a second cannon matters. This is a stronger reason to care about pairs than an instruction about parity alone. Keep the visible experiment and the option to fire one first.

### 176 · Weapons Bay · old or new picture

> Pip and I got the helmets. Jo got the pot. Every time she nodded, it went CLANG! / Jo was laughing so hard that she shut her eyes. I’m glad Bea was flying the ship!

**Keep** · clear · inviting · [crew.js 19](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L19)

The sound gives Nia a distinctive memory and the new expression matches Jo in C3. Nia was there for both. Retain the joke and the updated reaction.

### 177 · Dining Hall · told Lou, still in room

> Lou grins. “I’ll check the dock. I hope that boot fits!”

**Keep** · clear · useful · [crew.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L23)

The future tense leaves time to go to the dock. A second conversation or reload here keeps the errand pending. Preserve the distinction between hearing the clue and collecting the boot.

### 178 · Dining Hall · after leaving and returning

> Lou stamps twice. “Two boots! Thanks to you, I can run all the way to class without slipping.” / Where was it? / It was under my seat on the shuttle. You’ll never guess what I found inside it. A piece of toast! / Leave

**Keep** · clear · inviting · [crew.js 24-25](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L24)

The new costume confirms the child helped. A question rewards curiosity with a breakfast joke and the right location. Keep the return and the toast surprise.

### 179 · Dining Hall · after hearing the radio

> They found a boot at the dock! / That sounds like my boot! I’ll run over to the dock. Well, maybe I’ll hop.

**Keep** · clear · inviting · [crew.js 26,28](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L26)

The report is available only after hearing it. Lou recognises a possibility and the sock makes hopping funny. Preserve the news even if the child heard the radio first. Keep the option to wait.

### 180 · Dining Hall · first talk with Lou

> Have you seen my other boot? I had two when I left home. / Where did you leave it? / I took it off on the shuttle to get a stone out. My right boot has a red lace. / What happened? / I was late for breakfast. I got here in one boot and one sock! / Leave

**Keep** · clear · inviting · [crew.js 30-33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L30)

An obvious missing boot, a memorable lace and a rushed breakfast give different children different leads. The radio is still a discovery. Keep the two details behind separate questions and Leave.

### 181 · Weapons and Engine · past discoveries and exit

> Our new photo / The old photo / Leave

**Keep** · clear · useful · [crew.js 89,91](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/crew.js#L89)

The topic follows what the child has seen. The label changes after the timer and opens a fitting memory. Keep the changing label. Apply the same rule at Bea’s counter.

### 182 · Navigation Bay · meet Sal before or after inspecting the jar

> Sal / I brought a little of the island home. / Where is it? / I left a sealed jar on the table in the Survey Room. You can tilt it to see inside.

**Revise** · unclear · inviting · [people.js 3-4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/paint/people.js#L3)

A little of an island is a good mystery and the location is useful on a first visit. After a call or a note, Sal forgets the whole exchange. The question can ask where a sample the child already tilted is. Keep the first lead. Reuse known observations and questions on return.

**Try**  
“Remember my jar in the Survey Room? I’m still checking the island map.” / Where did you collect the water?

### 183 · Navigation Bay · muddy boots

> Why are your boots muddy? / I walked up the hill to get a better look. I even got mud on a photo!

**Keep** · clear · inviting · [people.js 5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/paint/people.js#L5)

Sal can recall the walk and the marked photo. A later find can answer a question asked much earlier. Keep the mud clue without giving away the hidden room.

### 184 · Dining Hall · table and alternate words

> table / toast / tray / bench / breakfast

**Keep** · clear · useful · [breakfast.js 40-41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L40)

Different first observations can reach one breakfast scene. A reader need not know to ask about Lou. Keep these familiar alternatives.

### 185 · Dining Hall · generic table description

> A breakfast tray.

**Unused** · clear · useful · [breakfast.js 41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L41)

A serviceable label. The walk intercepts the table for the toast exchange before generic inspection. Use the live toast text for first contact.

### 186 · Dining Hall · try a Bag object on the table

> There’s a plate on the table.

**Revise** · unclear · useful · [breakfast.js 59](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L59)

This merely names the scenery. Targeting ends without saying what happened to the selected item. Confirm the failed use and that the item remains available.

**Try**  
That didn’t work on the plate. You still have it.

### 187 · Dining Hall · toast and look underneath before recovery

> Someone took one bite of toast and left the rest on the plate. / Look under the table / You spot a boot print in the crumbs. Right beside it is a tiny sock print! / Leave

**Keep** · clear · inviting · [breakfast.js 60-62](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L60)

An unfinished breakfast invites a closer look. Two different prints give the child a reason to notice Lou without requiring a conversation. Keep the indirect clue and the option to walk away.

### 188 · Dining Hall · inspect after Lou has both boots

> This time you see two boot prints in the crumbs under the table.

**Revise** · unclear · useful · [breakfast.js 61](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L61)

The new tracks reward a second look. “This time” assumes a previous inspection, but only Lou’s boot state is checked. Describe the evidence without assuming the child has seen the earlier print.

**Try**  
Two boot prints sit side by side in the crumbs under the table.

### 189 · Dining Hall · provisional mug symbols

> Star / Stripe / Moon / Dots

**Unused** · clear · useful · [breakfast.js 95](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/breakfast.js#L95)

These are drawing keys after the assembly cut. The live marks come from the painted counter and matching print. Review the spoken names in Bea’s exchange.

### 190 · Dining Hall and Survey Room · overhead image description

> From above, a bent green island with a dark patch on the hill.

**Keep** · clear · useful · [album.js 4,11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/album.js#L4)

The description makes the shape available to a listener and leaves the patch open to interpretation. Preserve this limited view. Check the description is read in both orientations.

### 191 · Survey and Trophy Room · shore image description

> From the shore, three trees above the waves.

**Keep** · clear · useful · [album.js 5,11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/album.js#L5)

The trees are evidence available in this closer picture. Describing them preserves the comparison for a listener. Keep this evidence with the shore photo. Check the muddy version can also be identified.

### 192 · Trophy Room · framed image description

> A girl in a pot helmet steers with a plate. A star marks her mug.

**Keep** · clear · inviting · [album.js 6,11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/album.js#L6)

The distinctive mug and helmet support the same inference as the picture. The girl stays unnamed. Keep the visible evidence without resolving the mystery.

### 193 · Old Store · crew image description

> Three children in a pot and two helmets. The mugs show a star, a stripe, a moon and three dots.

**Revise** · unclear · useful · [album.js 7,11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/album.js#L7)

“In a pot” can sound as if the children are inside a cooking pot. A listener needs the visual relation between people and headgear to use the clue. Describe what each child wears. Keep the marks and leave the photographer unnamed.

**Try**  
One child wears a cooking pot as a hat. Two others wear helmets. The mugs show a star, a stripe, a moon and three dots.

### 194 · Dining and Old Store · timer image description

> You sit beside Bea, who holds the plate. Jo, Pip and Nia stand behind you. The mugs show a star, a stripe, a moon and three dots.

**Keep** · clear · inviting · [album.js 8,11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/album.js#L8)

Personal inclusion is the payoff. The repeated marks let a listener compare the two pictures. Keep the named grouping. Check screen reader access when the cadet finishes loading.

### 195 · Dock and Bag · names

> Wrench / Dock star chip / small door / vent

**Keep** · clear · useful · [workshop.js 4-5](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L4)

These short names distinguish the source and finds. A child can return without remembering a long description. Keep the dock name on the chip and the short approach words.

### 196 · Dock · generic empty slot

> Empty.

**Unused** · clear · useful · [workshop.js 6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L6)

The walking guest replaces this with separate wing and vent responses, each more informative. Review the two live returns.

### 197 · Bag · wrench

> A wrench. The open end fits around a bolt.

**Revise** · unclear · useful · [workshop.js 12](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L12)

The second sentence explains what the tool can do, but the Bag summary takes only the first, repeating the heading. Lead with the useful physical clue.

**Try**  
The open end of this wrench fits around a bolt.

### 198 · Bag · star chip

> A little star chip from the vent in the Dock.

**Revise** · unclear · useful · [workshop.js 13](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L13)

It recalls the find. The name suggests a useful device but there is no specific successful use and the vent card was already earned separately. Treat this as a keepsake or give it a real use. Keep the discovery distinct from the card payment.

**Try**  
A little star to remember the vent you opened at the dock.

### 199 · Card book · robot and vent discovery reasons

> For repairing the robot’s arm. / For opening the vent with the wrench.

**Keep** · clear · useful · [workshop.js 20-21](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L20)

These identify separate actions. Opening the vent is enough, even if the player declines the chip. Keep both reasons tied to the action that earns the card.

### 200 · Dock · take or decline either find

> Take the {wrench or dock star chip} / You put the {name} in your bag. / Leave it here / You leave it here. You can come back for it.

**Keep** · clear · useful · [workshop.js 30,32,34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L30)

A named action and a promise of return make both choices safe. The find really remains until taken. Preserve both confirmation messages.

### 201 · Dock · wing before and after opening

> A small door is under the wing. / Open the small door / There’s a wrench inside. Do you want to take it?

**Keep** · clear · inviting · [workshop.js 39-40,44](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L39)

The child discovers a hiding place, then decides whether to take a tool. The robot need not be found first. Keep the two decisions separate.

### 202 · Dock · emptied wing or opened vent

> The little space under the wing is empty. / The vent is open. Cool air blows out.

**Keep** · clear · useful · [workshop.js 43,48](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L43)

State-specific observations confirm earlier searches. The cool air is a small sensory reward. Keep these distinct responses.

### 203 · Dock · newly opened vent or return before taking

> A star chip shines inside. Do you want to take it?

**Keep** · clear · inviting · [workshop.js 49](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L49)

The glint is explained and picking up the object remains optional. Keep the option to leave the chip, including after earning the card.

### 204 · Dock · vent before finding a tool

> Something shines behind the bars. / Try to open it / The bolt is tight. You can’t turn it with your fingers.

**Keep** · clear · inviting · [workshop.js 51-52](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L51)

Curiosity precedes a failed physical attempt. The child has a reason to search for something that turns a bolt. Keep as a model for the locker’s first contact.

### 205 · Shield Bay or later rooms · repaired companion

> Look! I can wave again! / How does it feel? / Much better! I can bend my arm now.

**Keep** · clear · inviting · [workshop.js 55-56](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L55)

The player can check on a companion, whose earlier wish is now possible. Keep the warm response on later visits.

### 206 · Shield Bay · robot before repair

> The robot beeps. “Hello! My arm won’t lift.” / Look at the arm / The arm hangs down. A bolt sticks out at the top. / Can you move? / I can roll. I can’t wave.

**Keep** · clear · inviting · [workshop.js 57-59](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L57)

The reason to help arrives before a clue. The player can ask about the problem or investigate what might fix it. Preserve the robot’s limited movement and the clue about the bolt.

### 207 · Shield Bay · ask how the arm broke

> Talk to the robot / I waved at every ship today. Then my arm went clunk!

**Revise** · unclear · useful · [workshop.js 60](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L60)

A funny noise gives the robot a voice. “Talk to the robot” is odd halfway through a conversation. Keep the response and ask the question it answers.

**Try**  
What happened to your arm?

### 208 · Shield Bay and return · successful or repeated wrench use

> You tighten the bolt. The robot lifts its arm. “Thanks! I’ll come with you.” / The bolt is tight. The robot waves.

**Keep** · clear · inviting · [workshop.js 72,79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/workshop.js#L72)

A new ability and companion reward the first repair. Trying again gets acknowledgment without another reward. Keep this distinction and the visible following behaviour.

### 209 · Arrival Dock · hull and test stage nameplate

> {chosen ship name} or no nameplate

**Verify** · clear · useful · [cradle.js 34-35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/cradle.js#L34)

A chosen name makes the old hull personal. The lettering is compressed for long names and may be hard to read at phone size. Check the longest offered name on a phone. Keep the same name in text outside the decorative image.

### 210 · Arrival Dock · nonverbal clue on paper and locked locker

> Matching yellow crescent marks

**Redesign** · unclear · flat · [scenery.js 102-104](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/connected/scenery.js#L102)

The symbols make a plausible connection from either direction. They are small and neither interaction repeats the mark in words or picture. A child can miss the entire link. Carry the same large moon into both interactions and describe it in the text. Keep the loose crate visibly separate.

**Try**  
A yellow moon marks this locker.

### 211 · Dock and Shield · stack and reach diagrams

> aria-hidden on generated pictures

**Verify** · unclear · useful · [art.js 10](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L10)

The stack description is available on request and the magnet text states the reach problem. Those words must carry the meaning for anyone who cannot see the diagram. Check nonvisual access to the description, code field and failed attempt in sequence.

### 212 · Dining and Bag · drawn mustard label

> M

**Unused** · clear · useful · [art.js 23](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L23)

The painted guest supplies a jar with a spoon emblem instead. A child cannot rely on this initial. Keep the word mustard in the interaction and Bag.

### 213 · Dock, Dining and Trophy Room · replacement pictures

> ★ / Star / Stripe / Moon / Dots

**Unused** · clear · useful · [art.js 38,40,42-43,55,96,113](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L38)

Drawing keys and glyphs in the paper version are superseded by the painted people, album, card, cup and mug paths. They do not provide readable labels. Use album descriptions and the live mug clues when assessing accessibility.

### 214 · Old Store · chest with badge before pickup

> ★

**Keep** · clear · useful · [art.js 65](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L65)

The symbol only appears while the badge remains. It rewards reopening a chest and the words name the find. Keep the confirming badge caption so a star need not imply training credit.

### 215 · Launch Bay · scanned flight desk

> ★ ★ ★

**Revise** · unclear · useful · [art.js 78](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L78)

Three fixed stars appear on the desk, even when the number of uncollected finds differs. Elsewhere three can mean completed tasks. Use one matching star as a map key and give the mark a meaning before scanning.

**Try**  
A star marks a room with something left to collect.

### 216 · Launch Bay · old practice lock

> V

**Unused** · clear · useful · [art.js 79](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L79)

The old lock drawing is replaced by rangePicture. Its green V and later test stars have separate meanings. Assess the live range art and wording together.

### 217 · Navigation Bay · trolley illustration

> ★ / ×

**Revise** · unclear · useful · [art.js 82](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/art.js#L82)

Two starred crates match the priority clue. Crosses on the other two can suggest forbidden crates, although ordinary crates are necessary. Leave the ordinary crates unmarked. Retain stars on priority cargo.

### 218 · Launch Bay · paper lock instructions and outcome

> The lock is open. The lights make a V. / Tap every odd number. Tap again to turn a light off. / {number}

**Unused** · clear · useful · [lock.js 29,34,40](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/lock.js#L29)

These lines describe a control without a reason for using it. The painted guest shares the number generator but opens mountRange instead. Audit the live first contact and optional test in weapons/lock/stand.js.

### 219 · Launch Bay · paper check and return

> Try the lock / {n} even number is or numbers are on. / {n} odd number is or numbers are off. / Back to Launch Bay

**Unused** · clear · useful · [lock.js 46,49-50,57](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/lock.js#L46)

Counts describe a mistake without revealing the tiles. The live stand separately formats its feedback, including an empty attempt. Judge the active feedback in the stand.

### 220 · Dock and central route · map and room headings

> Arrival Dock / Dining Hall / Survey Room / Launch Bay

**Keep** · clear · useful · [rooms.js 3](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L3)

Distinct destinations match the cast and signs. Survey is a less familiar word, supported by the sample and pictures. Keep the full room names in directions and test recognition of Survey after Skip.

### 221 · Training bays · map and room headings

> Engine Bay / Shield Bay / Weapons Bay / Navigation Bay / Power Bay

**Keep** · clear · useful · [rooms.js 4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L4)

The names match ship systems, a strong way to remember destinations. Some work is elsewhere, so directions still need the room. Keep these headings and use specific placement clues for remote tasks.

### 222 · Hidden places · after discovery

> Trophy Room / Crawl Tunnel / Old Store

**Keep** · clear · inviting · [rooms.js 4](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L4)

The first two describe the reward and route. Old Store may sound like a shop, but the chest and chairs suggest stored memories. Keep names hidden until visited. Ask a child what they expected in the Old Store.

### 223 · Shield · paper mat

> Shield Calibration / Shield mat / Can you protect all five sides? Share all the tokens equally. How many go on each side?

**Unused** · clear · useful · [rooms.js 6](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L6)

A compact prompt but it conflates the mat with the live Shuttle 3 job. Use the repair and optional sharing introductions.

### 224 · Shield · paper rock and grid previews

> Asteroid Field / Rock screen / Each rock needs one shield cell. How many cells will stop this wave? / Energy Grid / Shield sections / One section broke. Share the same cells between the working sections. How many in each now?

**Unused** · clear · useful · [rooms.js 7-8](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L7)

These short counting prompts omit the decisions actually offered at the connected desks. Review the playable field and backup grid.

### 225 · Engine · paper hardware previews

> Engine Core / Engine Plugs / Engine sockets / Each socket needs a plug of the same shape. / Heat Scan / Cooling pipes / Make a bar for each pipe. Which one needs the most water?

**Unused** · clear · useful · [rooms.js 9-10](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L9)

The broad goals are recognisable but omit the live tests and cooling decisions. Use the active engine panels.

### 226 · Survey · paper sky preview

> Star Map / Practice sky / How many drops of water will keep the engine cool? Fly three routes to finish one Engine task.

**Unused** · clear · useful · [rooms.js 11](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L11)

The unit distinction is useful. The line in this table is bypassed by inspectStars. Check the distinction in the flight desk itself.

### 227 · Launch · paper weapons preview

> Weapons Coding / Practice cannon lock / Light every odd number. What sign appears on the lock?

**Unused** · clear · useful · [rooms.js 12](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L12)

A command and a mystery sign alone offer little reason to test a cannon. This preview never opens. Use Nia’s actual test and compare the reason for making pairs.

### 228 · Weapons · paper supply and target previews

> Ammo Count / Supply racks / The cannons fire in pairs. Which racks need a spare? / Target Practice / Target wall / Add each hit to your score. Stop on an even number from 32 to 40. Both ends count.

**Unused** · clear · useful · [rooms.js 13-14](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L13)

The short rules omit the practical consequences of a single shot and shared power which appear elsewhere. Use the active rack, target and model conversations.

### 229 · Navigation · paper route and plotting previews

> Fuel Calculation / Fuel gauge / Try all five routes. Which one leaves the most fuel when you land? / Coordinate Plotting / Flight map / Follow the moves for each day. Mark where you stop. Where is the hidden star?

**Unused** · clear · useful · [rooms.js 15-16](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L15)

The old prompts reduce two different journeys to procedures. The live star belongs to Scout’s last message. Use the active simulator and Scout sequence.

### 230 · Navigation · paper lift preview

> Cargo Load / Cargo trolley / Pack 7 crates. Take both starred crates. The lift needs exactly 30 tons.

**Unused** · clear · useful · [rooms.js 17](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L17)

A specific constraint, but the table is not the source of the walking lift instruction. Review the live trolley and gate separately.

### 231 · Power · paper previews

> Circuit Connection / Wire board / Connect one wire for each place. / Power Allocation / Partner bench / You have 4,460 units. Work together. / Emergency Power / Spare cells / Send just what life support needs.

**Unused** · clear · useful · [rooms.js 18-20](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L18)

The old bench amount and generic directions belong to a different interaction. They cannot establish the reason for the connected robot and air jobs. Judge the live wire board, battery swap, radio crew and air panels.

### 232 · Arrival Dock · Actions target

> Locker

**Keep** · clear · useful · [rooms.js 24](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L24)

A short object label is enough to inspect, even without the note. Keep the object name. Give the interaction its own moon clue.

### 233 · Arrival Dock · original stack and crate names

> Crates / Loose crate

**Unused** · clear · useful · [rooms.js 24-25](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L24)

The walking layout supplies crates and crate independently. The paper labels cannot help the child distinguish the two in Actions. Review the walking names in connected/layout.js and use stack of boxes for the group.

### 234 · Arrival Dock · original object labels

> Scrap of paper / Ship and mat / Jo

**Unused** · clear · useful · [rooms.js 26-27](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L26)

The connected names are note, ship and jo. There is no separate visible mat to select here. Keep the short walking labels and capitalise Jo in the displayed name.

### 235 · Dining Hall · Actions targets

> Fridge / Bea / Mugs

**Revise** · clear · useful · [rooms.js 28-29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L28)

The objects are easy to match to the counter. The room list lowercases these names, including Bea. Preserve short labels. Keep personal names capitalised when displayed.

**Try**  
fridge / Bea / mugs

### 236 · Dining Hall · original parcel and photo labels

> Small parcel / Photo

**Unused** · clear · useful · [rooms.js 29](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L29)

The connected guest assigns parcel or my mug and photo independently. The first label changes with the choice. Keep the live name change.

### 237 · Survey Room · Actions target

> Kit

**Revise** · unclear · useful · [rooms.js 30](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L30)

The walking list lowercases this personal name into “kit”, which can sound like a set of tools beside the equipment. Keep the display name distinct from a lower-case command.

**Try**  
Kit

### 238 · Survey Room · original object labels

> Lunch / Sealed jar / Practice sky

**Unused** · clear · useful · [rooms.js 30-31](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L30)

The connected labels are lunch, jar and star map. The paper labels cannot explain the difference between a practice flight and a credited task. Use the actual Survey introduction and star map.

### 239 · Launch Bay · radio

> Radio

**Keep** · clear · useful · [rooms.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L32)

A familiar single word invites listening even if the boot is unknown. Keep this separate from the radio assembly in Power.

### 240 · Launch Bay · paper control names

> Flight desk / Practice cannon lock / Blue door

**Unused** · clear · useful · [rooms.js 32](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L32)

The shorter live names desk, lock and blue door come from the walking layout. They offer different amounts of context. Audit the live lock for a reason to test it.

### 241 · Navigation Bay · small object

> Drawer

**Keep** · clear · useful · [rooms.js 33](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L33)

This is sufficient for an optional hidden chart. Naming the contents would remove the discovery. Preserve the unassuming label.

### 242 · Navigation Bay · original job names

> Flight map / Fuel gauge / Trolley

**Unused** · clear · useful · [rooms.js 33-34](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L33)

The connected layout sets map, gauge and trolley. The old wording cannot resolve the live map ambiguity. Check whether the child distinguishes Scout’s map from the station map.

### 243 · Shield Bay · work targets

> Rock screen / Shield sections

**Keep** · clear · useful · [rooms.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L35)

Observable objects distinguish the rock activity from the grid. They remain useful after completing one job. Keep the nouns aligned with Jo and Rae’s directions.

### 244 · Shield Bay · paper poster name

> Poster

**Unused** · clear · useful · [rooms.js 35](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L35)

The live layout supplies poster, then changes the target to switch. The changed word helps the player remember a discovery. Keep the state-aware label.

### 245 · Shield Bay · optional floor finds

> Floor grate / Dark well

**Keep** · clear · inviting · [rooms.js 36](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L36)

Both identify ordinary objects. The well invites investigation without naming the key or the tool. Keep these separate from training.

### 246 · Engine Bay · Actions

> Engine sockets / Toolbox / Cooling pipes

**Keep** · clear · useful · [rooms.js 37](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L37)

Concrete labels point to two workstations and one ordinary object. The distinction matters for a child seeking the wrench. Keep the labels and align the toolbox description to what can be taken.

### 247 · Weapons Bay · supply target

> Supply counter

**Revise** · unclear · useful · [rooms.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L38)

The live lesson calls the groups racks. “Counter” can mean the individual pieces, a desk or a device that counts. Use the object name a child will hear during the activity.

**Try**  
Supply racks

### 248 · Weapons Bay · experiment and training targets

> Model ship / Target wall

**Keep** · clear · useful · [rooms.js 38](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L38)

The miniature ship and the wall are distinct approaches to the same problem. The brief words help a player find either. Keep these labels separate.

### 249 · Crawl Tunnel · objects

> Lamp / Hose

**Keep** · clear · useful · [rooms.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L39)

These match the two ordinary details encountered between discoveries. Keep the labels simple.

### 250 · Crawl Tunnel · paper trail name

> Footprints

**Unused** · clear · useful · [rooms.js 39](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L39)

The connected gate independently names the footprints. It withholds the destination until explored. Keep the discovery-based gate label.

### 251 · Old Store · Actions and print after pulling curtain

> Chest / Curtain / Cable / Small photograph

**Keep** · clear · useful · [rooms.js 40-41](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L40)

The photograph has a separate name and becomes available only after a deliberate look. The other names leave room for surprise. Keep the conditional print and check that the cable is distinguishable from a hose.

### 252 · Trophy Room · displayed cup

> Trophies

**Revise** · unclear · useful · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

The painted guest shows one trophy with pencils. Plural can send a child hunting for others. Use the visible object’s name.

**Try**  
Silver cup

### 253 · Trophy Room · two pictures

> Old photo / Trip photo

**Revise** · unclear · useful · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

“Old photo” also names the crew print in conversations, but this is Jo alone. The two labels do little to distinguish the scenes. Use a visible clue for each picture without identifying the people.

**Try**  
Pot helmet photo / Shore photo

### 254 · Trophy Room · paper floor find

> On the floor

**Unused** · clear · useful · [rooms.js 42](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L42)

The walking layout supplies card and hides it after pickup. The generic paper name is unnecessary. Keep the live object name.

### 255 · Power Bay · Actions

> Wire board / Partner bench / Spare cells

**Keep** · clear · useful · [rooms.js 43](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L43)

These names distinguish the stations without giving away a solution. A player following a robot clue may need a more concrete bench label. Check whether a child can match Partner bench to the robots.

### 256 · Bag and Join with list · portable items

> Magnet / Mustard / String / Key card / Star chart / Badge / Steel key / Moon card

**Keep** · clear · useful · [rooms.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

Compact, distinct names support deliberate trials. The card, steel key and moon souvenir stay distinguishable from one another. Preserve both key names and the changed tied-magnet title.

### 257 · Bag · crew print copy

> Photo copy

**Revise** · unclear · useful · [rooms.js 45](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L45)

A child can see several photographs in different rooms. This title gives no clue which one they kept. Name the group pictured inside.

**Try**  
Crew photo

### 258 · Paper interaction metadata

> Empty. / Jo / Kit / The door is locked.

**Unused** · clear · useful · [rooms.js 53,55-56,75](https://github.com/christopherfi-dev/galaxy_math_quest/blob/eed5c27947ee4ee97e53c8101b1ac62585c22997/checks/kis01/discoveries/rooms.js#L53)

The guest consumes the recipient rules, but the paper error and recipient names do not supply the live greetings or empty responses. Those are specific to each object. Use the active gift, item and cup-door decisions.
