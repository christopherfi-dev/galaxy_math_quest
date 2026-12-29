# How to design a Galaxy Math Quest world

**Where the story starts.** Choose a cadet at KIS, meet the ship and decide when to name it. Train for the flight to Voltara. The Tally demo allows a direct start at a later mystery. Use Tally to judge the feel of play. Preserve the [KIS opening and identity decisions](checks/kis01/connected/CADET_DAY.md) across worlds.

[Resume KIS as Conductor](checks/kis01/CONDUCTOR.md) · [Shared mechanics and tests](WORLD_MECHANICS.md) · [Permanent review register](checks/tally07/REVIEW_LOG.md) · [Play Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · [Play KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/)

A child who has played Tally should already know how to walk, talk, open the Bag and go through a door. Give them something new to figure out once they get there. The best evidence is what they try on their own, what they can explain and what they remember on a second visit.

## Start a fresh thread

Open `christopherfi-dev/galaxy_math_quest` on `codex/tally-build-07`. Use the current branch head and record its commit. This is the review branch. The published game, a local study and the editable release source can all differ. Identify which one you are looking at before drawing conclusions.

1. Read [AGENTS.md](AGENTS.md), the [register](checks/tally07/REVIEW_LOG.md), [role guide](checks/tally07/roles/README.md), [current state](checks/tally07/roles/STATE.md) and the assigned role. The [Conductor](checks/tally07/roles/conductor.md) coordinates decisions and evidence.
2. Read the world's current handoff. Find the last verified work, the unresolved findings and the next question. Distinguish **owner decision**, **proposal**, **observed behaviour** and **unknown**. Check original decisions when records conflict. A working experiment confers no release approval.
3. Name the choice the child should still have. Try that action in Tally and the candidate. Record what was visible before the tap, where the cadet stood, the response, what could be declined and what changed on return. Try a reasonable action the designer did not expect. Use the [comparison checklist](checks/kis01/TALLY_PARITY.md).
4. For a new world, write a short playable day in words first. Why are we here? What goes on while we are elsewhere? Draw the public routes, secret routes and job locations separately. Try more than one route. Prove the [two-room example](WORLD_MECHANICS.md) and a connected walk with temporary scenery before committing to artwork. A returning team can reuse existing evidence for unchanged parts.

Preserve Tally's walking, camera, doors, menus, reading time, help, Bag and recovery. Check refusal, interruption, reload, setbacks and return where applicable. Record missing shared behaviour explicitly. Keep room-specific stories, gates and clues in the world without forking the walker. The [KIS walk](checks/kis01/connected/README.md) shows how to assemble and test a study.

### When a conversation is shortened

Recover the last owner decision and a concrete example of what failed. Look at the actual player screen before opening the answer key. In one sentence each, describe what the child wants to discover, what they can see that suggests a first action and what changes because of their mathematics. Check a reasonable wrong action, then check what they can still do when help fades. Record any new assumptions as proposals.

In [Scout’s case](checks/kis01/navigation/signal/README.md), a child could correctly plot and enter the same numbers and still be told to try again. The test already knew to reverse a flight plan. The player saw a point with no reason to move. Preserve examples like this alongside the passing tests. They explain why the next version exists.

## Repeat these five stages

Work on one small interaction at a time. If a later check fails, return to the earliest decision that caused it. Keep the evidence of why it failed.

### 1. Give each room a life

Start with an ordinary day. What is someone busy doing? What can a child notice before reading? Offer short, optional questions and a way to leave. Show change on a second visit. Let the child walk past people, inspect ordinary things, take or decline an object and discover its use before or after meeting its owner. Keep exits legible and puzzle solutions off permanent labels.

**Write for a Grade 3 reader.** Marc found a stream of three to five word questions too thin to carry a story. Give the speaker a reason to talk and the child something worth answering. Use familiar words, complete thoughts and a detail the child can see or remember. A brief reply or a button such as “Fish” can work when the exchange around it makes the choice meaningful. Read the whole exchange aloud. Check that the question and the choices fit together on the device. If there are two decisions, give the second its own turn. Ask a pupil what they understood and why they chose that response. [Bea’s mug and Kit’s lunch](checks/kis01/connected/FIRST_DAY.md#writing-for-grade-3) show the intended balance.

Draw the route a curious child takes and the route a hurried child takes. Keep optional secrets out of the starting map. Pupils enjoyed the Tally vent because they found a faster way to the observatory. In KIS, moving paper hints at a ladder. Another world might reward curiosity with a different route, a story or a changed conversation. Test whether the main journey still works when the secret is missed.

**Save** a room record using the template below, a marked floor plan for the team and a spoiler-free student view. Walk it with temporary objects and a second cadet. Record both what the child can do now and what remains in the script.

### 2. Make the maths do a job

For each activity, identify the skill, the quantity or relationship visible in the room, the action the child chooses and the consequence in the world. Separate the room containing the task from the system that earns credit. Keep physical alternatives, the choice of order, help, retries and saved partial work where the design calls for them.

For example, in Navigation the child packs seven crates, includes both starred crates and makes 30 tons. The lift can then move. Ask how they knew the load would work. Someone might open the lift by guessing. Try a changed example and listen for the strategy. If the task can be completed while ignoring the maths, record the shortcut and revise the interaction.

**Connect learning to the next battle.** Marc reports that pupils love battling classmates and want to keep trying because of the card game. When a job earns equipment, let the child see what it does in the world and what it contributes to the ship in battle. Keep the familiar [four-card Lucky Draw](checks/kis01/archive/2026-12-21-card-draw/README.md). The one-off Shield challenge is a specific opportunity to learn about chance. Other systems keep their own decisions. Check what children actually noticed before treating a visible explanation as teaching.

**Save** a job list with stable IDs, room, credit, prompt, student action, incorrect attempt, retry, resume state and observable reasoning. Identify previews separately from playable tasks. See [KIS foundations](checks/kis01/FOUNDATIONS.md) and [placement decisions](checks/kis01/discoveries/ROOMS.md).

### Check the words the player can actually reach

Use the assembled game and list the exact words a pupil encounters in each room. Include actions, optional people, secrets, wrong attempts, help, speech, narrow screens, rewards and returns. Trace any wording supplied by older games or replaced at build time. A second reader can split the work by room. Record where the line appears, what the pupil can know then, what they might care about, what their answer changes and whether to keep or revise it. Short labels can do their job in a word. A question needs a reason to ask it.

Try any two linked clues in both orders, as the first tap available. Give the player no destination. Listen for what they expect to happen before seeing the result. Try leaving, declining, returning after success and making a valid choice the author did not predict. Check the log below the picture after each change. A correct lock number proves the lock works. Record separately whether the note gave the child a reason to try it. [KIS review example](checks/kis01/archive/2026-12-21-text-review/README.md).

### 3. Watch a fresh player

Use a fresh save. Give the player the ordinary starting screen. Withhold code, solutions, the teacher map and the author's expected route. If using an independent reviewer, describe their actual access. Give them time before asking, “What caught your eye?” or “Can you show me another way back?” Log the first tap, hesitation, misread words, guesses, help, choices and return visit. Keep observations anonymous.

Compare that journey with the planned one. Repeat with different discovery orders, an ignored clue, a refusal, a wrong answer, a reload and two cadets with different progress. Repair a specific failure and repeat the failed action. Keep automated checks, AI observations, physical tablet observations and pupil evidence separate. A passing tap at the centre of a box leaves the visible edge untested.

**Save** the exact revision, device or viewport, steps, observed result, open questions and retest under the same finding ID. Record who tested which version. Keep unobserved pupil outcomes open.

### 4. Prepare Gemini artwork

Start with one room whose layout survived the walk. Supply the story purpose, palette, reference scale, camera, door openings, standing points, clear floor, occlusion order and required object states. Separate the empty background from movable objects, people and text. List filenames, dimensions, transparency, ground contact and the change between states. Include the opening scenes when continuity requires it.

Review one character in the room at game size before requesting the other directions, walking frames and work poses. Check one changed prop against both views. Record which prompt and result were accepted before expanding the batch. See the [draft KIS art plan](checks/kis01/discoveries/ART.md).

**Save** the brief, asset list, reference images, prompts and review status. Identify draft, selected and integrated art separately.

### 5. Integrate and compare again

Repeat the same routes against Tally with the final paintings. Watch the full crossing both ways. Check feet, shadows, door frames, crate bases, consistent character scale, nearby wall taps, zoom, portrait and landscape. Compare reading, Bag use, return visits and recovery. A valid path can still look like walking through a wall.

Play from arrival to departure, including a detour, a skipped conversation and a resumed activity. Check story continuity, earned credit and voluntary decisions. Revisit altered scenes on an iPad with a pupil when available. Preserve the previous playable build and keep publication separate until authorised.

**Save** comparison frames, reproducible checks, remaining defects, the tested commit and the links to the actual playable versions.

## Copy this record for each room

| Field | What the next thread needs |
|---|---|
| Room, revision and status | Purpose, evidence links, decisions, proposals and unresolved conflicts |
| Arrival | What a child sees, first possible taps, what happens if they walk straight out |
| People | Current work, optional questions, leaving, later conversation and another cadet |
| Objects | Look, take or leave, use, wrong target, changes, Bag order and return state |
| Routes | Visible doors, approach and return points, optional clue, route without the secret |
| Maths | Task ID, credit, reasoning, wrong attempt, help, retry, interruption and resume |
| Words and art | Short child-facing wording, optional detail, visual change, assets still needed |
| Evidence | Tally comparison, unexpected action, failed attempt, fix, retest, who observed it |
| Handoff | Next smallest question, what would change the decision, existing IDs and links |

## Leave a usable handoff

Append findings to the [register](checks/tally07/REVIEW_LOG.md). Update the world's current handoff and [shared state](checks/tally07/roles/STATE.md). Link the working files, commands, tested revision and limitations. Keep the old findings and mark superseded next steps as history. Record what was actually pushed and where. Preserve relevant decisions and reasons without copying a whole private chat.

**A fresh thread should be able to answer four questions from the repository.** What can I play? What has the owner decided? What remains uncertain? What is the next small comparison I can run without changing the release?

## Preserve every milestone in GitHub

Marc requires a repository copy of every project deliverable. Keep the editable source, prompts and references, exports, diagrams, conclusions, useful failures, test evidence and rebuild instructions with the work. Add a dated entry to the [history](checks/kis01/archive/README.md) or the new world's equivalent. Record the starting revision, alternatives, what changed and why, unresolved evidence and the location of the exact files. Use the register for observations and the handoff for the next decision.

Save before switching threads. Put new snapshots in their own directory, preserve filenames, and index any exact matches already tracked. Verify the archive from the committed files, push to the authorised development branch, confirm the remote SHA and provide GitHub links alongside any convenience downloads. If access or size prevents this, record the precise gap and report it. Local paths and Library links alone cannot satisfy the owner's instruction. Keep secrets and individual student information out of the record. Saving on GitHub and deploying to pupils are separate actions.
