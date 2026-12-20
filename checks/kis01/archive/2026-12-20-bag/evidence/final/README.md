# Can the cadet leave the chip, collect the card and still visit Bea?

[Final Station](../../KIS-Bag.html) · [Walk driver](walk/verify.py) · [Log](walk/verify.log) · [At the door](walk/4-dining.jpg) · [Invitation](walk/5-timer.jpg)

This is a Conductor regression check using a simulated 1024 × 768 touch screen. The driver supplies the tools and memory of the photograph. It uses the single Use control, opens the vent, leaves the chip, acknowledges the message, collects the card, walks through the dock door and touches Bea. The earlier [specialist check](../use/README.md) covers additional tools. A real child could discover the picture much later or miss it altogether.

Run the [walk script](walk/verify.py) with Python Playwright and Chromium from an empty temporary directory. Pass the absolute path of KIS-Bag.html as its first argument. It prints the file hash and saves images and any failure in the current directory. The card face varies.

## What went wrong in the earlier attempts?

1. [Injected position](earlier/verify.log). The first driver completed the Bag cases and jumped directly to Bea while the chip message was open. It obtained the two expected choices but the queued vent card interrupted its next forced interaction. The driver had bypassed the player's conversation.
2. [Missed OK](missed-ok/verify.log). Waiting for Add to my cards without closing “You leave it here. You can come back for it.” timed out. [Screen](missed-ok/failed.jpg). The game waits while a reading panel is open. The card was already counted. This explains why merely waiting failed.
3. [Ordinary door](walk/verify.log). Follow the player controls, including OK before the card and Add to my cards before moving. The walk uses the door instead of setting the cadet’s location. No change to reward timing, the client or the game was needed to run this test.

The first two drivers remain for diagnosis. Their failures do not establish that a player can overlap a reward with a conversation during ordinary play. Check rapid movement separately on a device.

**Result.** The ordinary-door replay passed, including deferral, a second invitation and [the new photograph](walk/6-photo.jpg). In [the invitation frame](walk/5-timer.jpg) the cadet stands directly in front of Bea, overlapping her apron. The photo text jumps to the old chairs while Dining Hall remains behind the illustration. Check speaker spacing and whether that change of place is clear before final painting. The five faces are placeholders.
