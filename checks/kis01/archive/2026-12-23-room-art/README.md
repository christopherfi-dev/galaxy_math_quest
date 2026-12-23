# KIS rooms and discoveries · Gemini 05

23 December 2026 · [Download the complete Mac kit](KIS-Gemini-Rooms.zip) · [Instructions](kit/00-READ-ME.txt) · [Existing artwork and layering](Reuse.txt) · [Earlier kit](../2026-12-21-gemini-batches/README.md) · [Returned sheets](../2026-12-21-gemini-returns/README.md)

Marc requested the prompts and ZIP. These are proposals for art only. Use one conversation and attach each batch’s entire image folder with its message. Start with F. All required references are supplied, including the existing Dining Hall. A–E were used by the earlier kit. I is skipped to avoid confusion with 1.

| Paste | New backgrounds | Six-object sheets |
| --- | --- | --- |
| [F](kit/Messages/F.txt) | Arrival Dock | Dock fittings, open crate, vent and ordinary things |
| [G](kit/Messages/G.txt) | Shield Bay, Crawl Tunnel, Old Store | Poster and drains, tunnel, Store |
| [H](kit/Messages/H.txt) | Survey, Launch, Trophy Room | Instruments, frames, trophy door and Shield displays |
| [J](kit/Messages/J.txt) | Engine, Weapons | Workshop and practice equipment |
| [K](kit/Messages/K.txt) | Navigation, Power | Cargo Load and emergency equipment |

The 11 [floor diagrams](plans) follow the room plane, floor edges, door boxes and routes in the [locker guest](../2026-12-23-locker/Locker.html) at 0413552a. Keep the front wall intact at the Dock and the right wall empty in Launch. Overlay the blue door there. Keep the Survey shortcut covered. Tint the tunnel for darkness and reveal the gap only after the push. These are layout references for proposed paintings. Check the actual sills, walking and reach on returned art before any integration. The 72 slots include alternate states. No new game rules, crate changes, character production or deployment.

## Verification

The Drive copy in the existing art kit folder matches the [ZIP digest](files.sha256) and 23,260,895 bytes. The offline Chromium [test](tests.log) extracts the ZIP, checks attachments, references and copy text, retries and tick persistence. Local file navigation was blocked by the environment, so requests were fulfilled directly from extracted files in an offline browser. Clipboard writes were simulated and manual selection checked. [Desktop](tests/1280.jpg) · [Tablet](tests/768.jpg) · [Phone](tests/390.jpg). No Gemini request, physical device or pupil test ran.

Run from here with the preceding batch and return folders present. The PNG guides and HTML template are included. To redraw them run `python3 -B plans.py` and `python3 -B prepare.py` first. Rebuild and verify with the following commands.

```sh
python3 -B build.py
sha256sum -c files.sha256
python3 -B check.py
```
