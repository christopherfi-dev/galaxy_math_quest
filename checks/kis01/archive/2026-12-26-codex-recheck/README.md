# KIS rooms · Independent recheck · 26 December 2026

**Four fixed. One partly fixed.** Keep the repairs. Change the sum children see while typing.

Touch tests in Chromium covered **1180×745**, **820×1180** and **390×760**. Headings give the screenshot size.

## 1. Firefly · Partly fixed · 390×760

In Shield power (65 to 95), type **20**. All three screens show **65 + 20 = 95**. Tap **Get energy** and the result correctly changes to **85**. Keep 95 as the goal and show **65 + 20 = ?** until submission.

Trying 40 gave 105. Clear reset the sum. Help suggested counting without revealing 30. Returning and reloading preserved the result.

![The same entry before and after Get energy. The goal stays at 95.](pictures/firefly.jpg)

## 2. Actions and Bag · Fixed · 1180×745

In the Old Store, take the paper bird and copy the photo. Compare **Actions** with **Bag**. Both matched at 0, 1, 2, 5 and 6 items, after reload and after giving Pip his card. At six, tap **+ 2 more**.

![Both lists include the paper bird and crew photo copy.](pictures/bag.jpg)

## 3. Actions menu · Fixed · 1180×745

In Navigation Bay try **Actions → Sit → chair**. As in Tally, the menu folds. **×** cancels. Reopening Actions and choosing **chair** also works. I tried every word. **Go** keeps directions visible in both games.

![KIS and Tally both keep Sit ready. Tapping the chair gets the spin message.](pictures/sit.jpg)

## 4. Walls · Fixed · 1180×745

Tap **(220, 65)** above the Shield Bay poster. Walk along the walls, behind the Dock crates and beside the ship. Boots stayed on the floor. No one got stuck. All 14 routes worked both ways at every size.

![Shield Bay, Arrival Dock, Crawl Tunnel and Old Store. Look at the right shelf leg in the tunnel.](pictures/floors.jpg)

## 5. Pip’s card · Fixed · 1180×745

Try **Bag → key card → Use → red cupboard** before and after Pip asks for help. He requests his card both times. Goodbye, Engine training, walking away and reloading kept the card safe. Only **Give Pip the key card** opened the cupboard.

![Pip asks for his card in both story orders. The cupboard is still closed.](pictures/pip.jpg)

## Other findings, worst first

1. **Put and Give forget the choice.** At 1180×745 try **Actions → Put → Paper bird**. KIS offers Look, Use and Join. Tally asks where to put the handbook. This predates the repairs. I couldn’t drop the bird or pick it back up.
2. **The walls look right.** The back-right shelf leg in the Crawl Tunnel appears between the boots in picture 4. It didn’t block walking.

![KIS asks what to do again. Tally asks for a place.](pictures/put.jpg)

## Versions and limits

[Branch at 3aef017b](https://github.com/christopherfi-dev/galaxy_math_quest/commit/3aef017b7899d132e424cd971090b556326de958) · [Game ccb604cb](https://github.com/christopherfi-dev/galaxy_math_quest/commit/ccb604cbf3b733447409a7cf55502f3fa15a1c74) · [Original audit](../2026-12-26-codex-audit/README.md)

The live link failed twice. We played [Pages 70144916](https://github.com/christopherfi-dev/galaxy_math_quest/commit/7014491675717b20a2325dbf868b220b05a57e15) locally. All three checksums matched the [brief](../../CODEX_CHECK.md). No physical devices, pupils or class accounts.

<details>
<summary>How we played and what we retried</summary>

Two AI testers played Firefly and Pip without seeing the code or repair notes. We used fresh guests, then prepared saves for repeat checks.

- Firefly started at 60, then 55, then 65. The submitted sums were correct.
- At 1180×745 I retapped the poster and bird after missing them. I repeated the menu check after closing Bag, dismissed Go’s prompt before cancelling, and repeated Tally with the handbook after its reading prompt and item picker.
- The first door test stopped at the ladder on each size because the browser blocked the way our test waited for the walk to finish. Repeating with a different wait passed. A prepared save marked the Trophy door open without its key. Retesting with the key worked both ways on all three sizes.
- At 390×760 the test expected “See you later!” Pip offered “Bye for now!” Retrying with the visible button passed.

</details>
