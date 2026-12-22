# Fresh Conductor transfer · Evidence at 21 December 2026

[New thread message](../../NEW_THREAD.md) · [Detailed brief](../../archive/2026-12-22-repairs/NEXT_CONDUCTOR.md) · [Live development](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · [Earlier game release record](../2026-12-21-rewrite/README.md)

This is a **read-only game review and documentation handoff**. The guest code, deployments, Tally, KIS 07, classroom configuration and real saves were left as found. The work below used synthetic state in an isolated browser. No claim about real hardware, independent play or pupil comprehension follows from these checks.

## Where the actual game lives

| What | Observed revision or location |
|---|---|
| Repository and working branch | [christopherfi-dev/galaxy_math_quest · codex/tally-build-07](https://github.com/christopherfi-dev/galaxy_math_quest/tree/codex/tally-build-07) |
| Last branch head before the transfer | [9c7ac2b](https://github.com/christopherfi-dev/galaxy_math_quest/tree/9c7ac2b300cc9446172d310138acb5b0680835c2). Clean local checkout and the same remote branch head. |
| Last guest source change | [d8fd798](https://github.com/christopherfi-dev/galaxy_math_quest/tree/d8fd79843e7c405df8968775a0d93d783c18aeab/checks/kis01/connected) · [exact export](../2026-12-21-rewrite/KIS-Cadet.html). The first writing draft and second layout trial beside it preceded the release. |
| Published route at transfer | [4312f81 on claude/trusting-edison-vl78nc](https://github.com/christopherfi-dev/galaxy_math_quest/commit/4312f81463b690b3b12f9ada8d3a97e5325c3f1a) · only `docs/kis-dev/index.html` changed in that deployment. At transfer this was also GitHub’s default branch. Source work belongs on the working branch above. |
| Development guest | [KIS development](https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/) · 17,448,813 bytes · Git blob `29bd79988fd0db2a912eada0a397958abb53a981`. |
| Older playable comparison | [KIS 07](https://christopherfi-dev.github.io/galaxy_math_quest/kis-demo/) · blob `3e02d0579738851a03fb54b1d52c1561b3bbfcb8`. This URL cannot supply the missing original integration history. |
| Play and mechanics reference | [Tally](https://christopherfi-dev.github.io/galaxy_math_quest/tally-demo/) · blob `0b16759d4865b391c77d661964870f64a24a0b96`. |

Use the revision of this file for the complete transfer. Recheck both remote heads on resumption. A later release can be valid even when it differs from this snapshot. [Public page checks](verification.log) compare the response bytes to the recorded Git blobs. [Previous live browser check](../2026-12-21-rewrite/public.log) covered Skip, naming and My Ship.

## Rebuild without the old workspace

The prior [rebuild](../2026-12-21-rewrite/rebuild.py) asks Git for [a specific historical Tally client](https://github.com/christopherfi-dev/galaxy_math_quest/blob/048902c80877b107cdb98a1eea1c03495ba662db/docs/tally-demo/index.html). A new shallow checkout may lack that object. The development branch’s own `docs/tally-demo/index.html` at 9c7ac2b has a different blob, `3e6f397aaa7d4186dfdb63589adc9229dc8d9f5a`. Substituting it would change the input. [Archived Tally input](tally-client.html) is the exact published historical file already in Git. Its role here is to reproduce the build.

On a clean checkout of the transfer revision, from the repository root run

```bash
python3 -B checks/kis01/archive/2026-12-21-conductor/verify.py
```

Add `--pages` to check all three public links as well. The optional check requires curl and network access. [Verifier](verify.py) needs Python 3 and the files in this checkout. It uses [the existing packer](../../connected/pack.py) with `--fresh --painted`, the archived Tally input, cadets and robot from the [earlier flight build](../2026-12-21-flight/KIS-Cadet.html), the [second Dining Hall painting](../2026-12-21-art-review/dining-2.jpeg) and the current activity, shared mechanics and art sources. It builds into a temporary directory, checks the SHA-256 and compares the bytes with the archived rewrite. It never writes a release. Run the historical check at the transfer revision if source has since changed.

For the [recorded check](verification.log), I copied only the indexed build files to an empty directory with no Git history, no existing game files and no workspace asset dependencies. The rebuilt file was identical to the archived guest and the live development file. This establishes recoverability of **this guest**. The [KIS 07 integration bundle gap](../README.md#recover-the-files-without-this-conversation) remains separate.

## A new counterexample on the shipped guest

[Script](first-return.py) · [record](first-return.log). With Python Playwright and Chromium installed, repeat in a new output folder with `python3 -B checks/kis01/archive/2026-12-21-conductor/first-return.py /tmp/kis-first-return`. The local browser receives the unmodified archived release. No progress was injected. The log contains body text, including what can be behind a dialogue. Use the images for what a player actually saw.

1. At 390 × 844 select Cadet 4, Skip and [Later](screens/naming.jpg). The naming screen explains the five parts, two earnable today and three tasks each. The [dock](screens/later.jpg) explains where to name the ship. [More → Mission](screens/mission.jpg) repeats the same two training routes already visible in the status strip. In this path it gives no additional reason for leaving Earth. [Reload](screens/return.jpg) restores the training strip without Jo’s earlier explanation. Check whether a child can recover the purpose of the trip elsewhere. This observation alone does not establish confusion or absence of other routes.
2. Open [More → My Ship in portrait](screens/ship.jpg). Resize to [844 × 390 with the menu still open](screens/wide-ship.jpg). The top tabs are partly hidden. The centre of My Ship is obstructed. Two scroll containers retain different offsets. [Scroll up](screens/scroll-up.jpg) and the centre becomes reachable. [Scroll down](screens/scroll-down.jpg) to see the lower material. The recovery used a wheel event in Chromium. A pupil’s touch scroll and physical iOS rotation still need observation. The earlier [landscape name-choice fix](../2026-12-21-rewrite/final/layout/naming-844.jpg) concerned a different screen.
3. Test opening in landscape, rotation in both directions, the Bag, Mission and My Cards before changing shared layout. Compare Tally first. Check whether a viewport change should preserve the reader’s position, keep a navigation row visible, or do both. Preserve reading size, thumb targets, saved state and the ability to leave. No game fix is implied by this transfer.
