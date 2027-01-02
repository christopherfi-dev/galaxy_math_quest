# The first night on Voltara, and the sharing fix

**State, 1 January 2027**

- **The first night** is only in Marc's private copy. "Keep the first night private until I've played it." Nothing more is built before that.
- **The sharing fix** is on the children's play link by itself, since 1 January 2027, 22:35 UTC. "Yes, coordinate with the Conductor to release the sharing fix independently on the children's link." He said yes to its three new lines in the KIS thread. The code is `checks/kis01/revision/voltarashare.py`. The students' class game doesn't have it. [What the children have now](../../../checks/kis01/CONDUCTOR.md).

Marc passed on Codex's review on 1 January 2027 and asked for two things:

> "I agree with A. Let's make the first Switch on something genuinely special. I want children to recognise the actual places they chose coming alive. Include movement and little signs of life. Keep the mysterious light underneath the hill, without explaining it."

> "Codex independently confirmed that choosing to share 240 with the Nomads leaves them unselected in the next plan. Fix that first. Their choice should carry through automatically, with the ability to deliberately change it. Count the energy once. Then build only the first night view in the private copy. Stop and let me play it."

The older note in [the brief](../README.md), "This job builds nothing", was for the job before this one.

## What a child sees

1. At the plan table the child chooses places and taps **Switch on**, as before.
2. The very first time, Lumi takes them up the power tower. The whole city is dark. They pull the switch.
3. Power runs along each street. Only the places on their plan wake, one by one, each with its name and its own life: hospital windows and a doctor, the big wheel with riders, a zebra, a bus, swings, a cook. People come out of the doors, about one for every ten that the plan makes happy. Places they didn't choose stay dark, and some families wait outside.
4. They see the whole city. Tapping a place shows it up close with the sentence the game already had for it.
5. A few seconds later a small light comes on under the hill. It isn't on anyone's plan. **Nothing in the game may name it, point to it or explain it.** If a child taps it, it goes out, and comes back later.
6. **Go back down** returns to the Council Hall, the same numbers as before, and the card.

It lasts about 20 seconds with 13 places. A tap wakes the next place at once. It follows the iPad's "reduce motion" setting. A game closed up on the tower opens there again.

## The sharing fix

- Choosing **Share** now puts Nomad Hollow on the plan, switched on. The child can still switch it off at the plan table, and then it stays off.
- The 240 counts once, as Nomad Hollow's place on the plan. Nothing else is taken that night.
- If today's plan has no room for 240, the Council says so and the child chooses what to switch off.
- A game where the child shared before this fix gets Nomad Hollow ticked once, at the next visit to the plan table.
- **Keep it all for the city** works as before.

It is in the normal build: [voltarashare.py](../../../checks/kis01/revision/voltarashare.py).

## Codex's review

Marc passed it on, on 1 January 2027:

> "Codex independently played both starts. Keep the first night. The sharing repair works. I particularly like the people, the individual buildings and the unexplained light under the hill. Preserve those."

Codex also switched Nomad Hollow off and on again. The plan went from 1,410 to 1,170, and then back up by exactly 240.

## Words, old and new

The first four rows belong to the night view and are drafts for Marc. The last three belong to the sharing fix, which he approved for release.

| Where | Old | New |
|---|---|---|
| Top of the tower | – | Lumi takes you up the power tower. It's night, and the whole city is dark. / Lumi: "Everyone is waiting. Pull the switch, Cadet!" |
| The city is lit | – | Lumi: "Look, Cadet! Every light down there is yours." / Tap a place to see it up close. / Buttons: Whole city, Go back down |
| Back in the Hall, first time only | The tower hums. Lights come on in 13 places. 640 people are happy. 90 are unhappy. Walk the streets and see what you chose. Night will fall. In the morning, read the tower log. Lumi grins and hands you a card: "For our first lights." | Lights are on in 13 places. 640 people are happy. 90 are unhappy. Walk the streets and see what you chose. In the morning, read the tower log. Lumi grins and hands you a card: "For our first lights." |
| Lumi, first evening | The lights are on! Thank you. Now night will fall. In the morning, read the tower log: it tells us how the city did. | The lights are on! Thank you. In the morning, read the tower log: it tells us how the city did. |
| Choosing Share | Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is on the plan table now. What you do next decides how you leave Voltara. | Lumi bows. "We will share, Cadet." She hands you an EPIC card. Nomad Hollow is switched on in the plan now. You can still change it at the plan table. What you do next decides how you leave Voltara. |
| Choosing Share, no room today | the same | … Nomad Hollow is switched on in the plan now. But that is more energy than the tower holds today. Go to the plan table and choose what to switch off. What you do next … |
| Plan table, after sharing | The places float over the table. Nomad Hollow is among them now. | The places float over the table. Nomad Hollow is switched on, as you promised. |

The 21 sentences about the places are the game's own, unchanged.

## Files

| File | What it is |
|---|---|
| `add.py` | Puts the night view into a built copy. Each change must match the game exactly once, or it stops. |
| `places.js` | The 21 places and the people, drawn in code. Each place has a dark and a lit look. |
| `night.js`, `night.css` | The night view. |
| `private.py`, `private/` | Makes Marc's private copy: only Voltara, three starting points, its own saves, no class log-in. Since 2 January 2027 it also has [KIS's steps, menu and Bag](../LIKE_KIS.md). |

```
python3 -B checks/kis01/revision/build.py --next voltarakis --out BUILD
python3 -B design/voltara/night/add.py BUILD
python3 -B design/voltara/night/private.py BUILD OUT
```

## What was checked

Claude played it on a computer, by touch, at iPad and phone sizes. No AI testers and no full test run.

- **Night view:** both ways up on iPad and phone sizes, 1, 4, 12, 13 and 17 places, hurrying, closing the game at three moments, turning the iPad, reduced motion, sound on, the card at the end, no second night view.
- **Sharing:** before today's plan, after it with room, after it without room, before any plan, "Keep it", switching the Nomads off again, and two kinds of older game. The morning report no longer says that the Nomads sat in the dark.
- **Private copy:** both starts from its first page, starting again, flying away. On 2 January 2027, again, with the third start and KIS's controls.

Not checked: a real iPad, and real children.

## Limits of the night view

- Only a child's very first plan shows it. A game that already has a plan never will.
- Afterwards the streets look as they did before: a sunset, and no people.
- Everything is drawn in code. It could be painted later.

## Repaired since: the morning report

Codex found this on 1 January 2027. The plan table says, "The tower is full at 2,000." But the morning report asked how much energy the tower should hold, and the answer it wanted could be more than 2,000. A child who answered 2,000 was told it was too low.

The Conductor changed three lines, after Marc said yes in the KIS thread. They are in `checks/kis01/revision/voltarawords.py` on `codex/tally-build-07`, and on the children's play link since 1 January 2027. The students' class game still has the old lines. Marc's private copy has the new ones since 2 January 2027.

## Seen, not fixed

- "The people are not happy" when 650 people are happy and 80 are not. Codex: name the Council target that was missed. Needs old and new words for Marc first.
- After the trade, the game says the tower "will not grow weaker now", but 240 still goes missing each night until the Council's choice.
- After the trade it also says "our city needs a plan for its lights", to a child who already has one.

## Kept for later (Marc: "Keep those recommendations recorded")

**Use this city again.** From the message Marc sent on 1 January 2027: "My longer-term direction is to reuse this city for subsequent nights, the four endings and possibly the actual energy planning. Don't build those yet. Let me play this version first."

- **Visit the city whenever they want.** "For later, I want children to be able to revisit their city voluntarily. Skipping a repeated animation doesn't necessarily mean they dislike the city." So the thing to watch is whether children come back by themselves to see what their decisions changed.
- **Later nights:** children can visit the city after every plan. After the first night they can skip the animation.
- **The four endings** happen in this city.
- **Perhaps the planning too:** children touch the buildings to give them energy, in place of the long list.

Other recommendations:

- Keep the four endings. Some of ending B's personal consequences go into A later.
- Bring place value back. Keep the automatic totals while children experiment.
- Completing a world gives the ship something that stays. Codex: "Absolutely. Completing a world should permanently reward the child."
- Finish the mystery that is there before adding more.

## What the KIS cargo should repair

The trade already mends the tower. "Supplies for Voltara" costs 500 gems at the trade beacon, and then the game says "The tower is mended" and "It will not grow weaker now." So the energy cells and spare parts from KIS can't mend the same thing.

**Idea, not built:** the KIS parts mend the big switch at the top of the tower. Then the cargo is why the child can pull it, and the trade supplies still do their own job. From the same message on 1 January 2027: "I also like the idea of the KIS cargo repairing the big switch."
