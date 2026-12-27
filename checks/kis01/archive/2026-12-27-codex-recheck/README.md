# KIS rooms · 27 December 2026 · Partial recheck

**Keep the repairs. Two Bag cases need another look.** We found no lost or doubled items.

We played [12738fc1](https://github.com/christopherfi-dev/galaxy_math_quest/commit/12738fc1e89bf032d647d9f5cc0ee9a6d8c04604) by simulated touch before the pause. [The update](https://github.com/christopherfi-dev/galaxy_math_quest/compare/836d1981208574d6ce98353834f2011ff05d37d1...202e19e68c1266f46a0934a8997646a50905f922) changed only Use wording in the game. **We tested the update outside the browser.** Pictures are from Claude’s [repair record](../2026-12-27-repairs/README.md).

## 1. Firefly · Fixed · 1180×745, 820×1180, 390×760

Type **20** to see **65 + 20 = ?**. Tap **Get energy** to see **85**. The goal stays 95. Help and Read to me kept the answer hidden. Sharing 30 equally earned the card.

![Right column shows the question while typing and 85 after submission.](../2026-12-27-repairs/pictures/firefly.jpg)

## 2. Giving and using · Partly fixed · 1180×745, 820×1180, 390×760

Try **Bag → hat → Give**, enter the Dining Hall and tap the table. Give kept waiting. Bea declined and the bar confirmed I kept the hat. On the phone, **Magnet → Join with → String → reload → Untie** restored both items.

In 56 simulated mismatches, Use said **“You can’t use that here.”** once and stopped. The keypad kept its special reply.

![The usual Give sequence, including a wrong tap on the table.](../2026-12-27-repairs/pictures/give-steps.jpg)

## 3. Crawl Tunnel shelf · Fixed in tested views · 1180×745, 820×1180

Go down behind the Dock crate. Tap the upper right, both sides and the front. Boots stayed clear. The shelf and hose look in scale. All 2,052 simulated paths cleared the shelf.

![The smaller shelf on the right leaves both boots clear.](../2026-12-27-repairs/pictures/shelf.jpg)

## Other findings, worst first

1. **Give ends early.** At 1180×745, **Bag → woolly hat → Give → your own cadet** tries it on. A child has to choose Give again. Keep Give waiting and save the joke for Use.
2. **Missing confirmation.** After taking the string in [Survey](https://github.com/christopherfi-dev/galaxy_math_quest/blob/202e19e68c1266f46a0934a8997646a50905f922/checks/kis01/revision/bagflow.js#L30-L47), **Mustard → Give → lunch → Share** gave it to Leo once but left the bar blank in our simulation. Choosing Leo directly named him. Replay both by touch.

## Limits and retries

The Cloud computer failed to reconnect (502). No fresh touch run of [aaf98146](https://github.com/christopherfi-dev/galaxy_math_quest/commit/aaf9814609154e07559c5cf4c4a32b044e3b29ea), phone shelf verdict, audible speech, physical devices or pupils. We left the live site, class game and real saves alone.

<details>
<summary>How we checked</summary>

[Branch 202e19e6](https://github.com/christopherfi-dev/galaxy_math_quest/commit/202e19e68c1266f46a0934a8997646a50905f922) contains the expected game commit. Flight’s checksum matched. GitHub couldn’t return one oversized line for Station’s full checksum. Repeated connection attempts from both testers failed.

We used disposable guests. Firefly first drew 50 to 85. We set the guest puzzle to 65 to 95, tried one and three digits, delete and Clear, then reloaded before and after submitting. The third digit still starts over. We checked speech requests. We repeated blocked taps after OK, tried Actions, Cancel and Bag, and used an eight-item guest. On upright iPad all eight fitted on one page, so we repeated the phone’s page-two step on page one. We reloaded during Pip’s reward. For the tunnel we retried after a reading delay and an early crate tap, then waited for the room change. We corrected a missing brace and a page-size helper in our test setup. We ran the new functions with simulated inputs and timers, including 100 join and untie cycles and a repeated Share.

</details>
