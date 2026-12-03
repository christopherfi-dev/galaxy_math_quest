# Handoff: the log-in fixes (first class log-in on Marc's server), 3 December 2026

**For:** a new builder thread.
**From:** the main thread (conductor) of 3 December, session `session_0175gYCWiETTR8dvt8EJ3WSL`, branch `claude/charming-darwin-bm6rjs`.
**Your branch:** `claude/server-login-fixes-2026-12-03`. Start it from `origin/claude/charming-darwin-bm6rjs`.

---

## 0. The line that starts you

> You are the log-in fixes builder for Galaxy Math Quest. Read CLAUDE.md, then HANDOFF_Server_Login_Fixes_2026-12-03.md, and do jobs 1 and 2. Job 3 waits on Marc's answer, which the main thread will send you.

## 1. What happened

On 3 December, Marc's class logged in on his server for the first time (`/gmq-test/play.html`, game **120.1**, server 0.4.1). He sent two photos and three faults.
His words: "It does not look right when it's in landscape mode. Is that how it is designed? Also did not save any their previous progress that was locally saved on their device... I thought that it would be done like that? Also... if they click the cadet's face before doing the information it starts progressing to the next screen."

The game file is now **124.1** (`prototypes/kis_station_sketch.html`). The code below is the same in 120.1 and 124.1. Build on 124.1 and send back **124.2**.

## 2. Job 1: log in first (a fault; build it now)

**Found (main thread, reproduced on the 120.1 server folder in Chromium):**
- On a server page, the game shows two things at once: the log-in on the desk ("Who is flying today?") and **"Pick your cadet."** with the eight cadet faces in the picture.
- How: at the start, the intro calls `tPick(true, introPanel)` (search `[v114] the cadet first`). Then `netStart` answers 401 and calls `netLogin`. `netLogin` replaces the desk, but leaves `#cadpick` in the picture.
- A tap on a face runs `done()`, which calls `closeToy()`. That **closes the log-in**, and `introPanel` starts the story ("Earth Needs Your Help! 1 of 7").
- The child then plays **without being logged in** (`NET.on` is false). Nothing is saved on the server until the page is opened again.

**Build:**
- On a page with a server, nothing in the picture can be tapped, and nothing starts, until the cadet is logged in. The cadet choice and the story come after the log-in.
- What the picture shows during the log-in is your call [Proposal]. A still, quiet picture is enough. It must not look like something to tap.
- The class link (no server) must not change at all.
- Check other ways round the log-in too: the Actions menu, the typing box, the map, a tap on the floor, Skip, the reading card. None may start the game while the log-in is open.

**Test:** add the case to `checks/server_wiring_test.js` (or a new `checks/server_login_first_test.js`): tap a face, tap the picture and type a command before logging in. The log-in must stay, and `NET.on` must still be false with no story started. Then log in, and the cadet choice must follow.

## 3. Job 2: the iPad held sideways (a fault; find the cause first)

**Marc's photo, sideways (Safari on the iPad, with its tab bar showing):**
- The picture is short, about 280 px, in a column of about 720 px on the left.
- The typing box, Actions, Bag and More sit **under** the picture.
- The right third of the screen is **empty**.
- It should look like the class link held sideways: the picture on the left, full height; the desk on the right. Marc's photo of version 97 held sideways (22 November) was right.
- Upright, it looks right.
- He most likely opened it upright and then turned it (both photos were taken in the same minute).

**Found in Chromium (the 120.1 server folder, logged in):**
- At 1180×700 and 1180×640 the layout is right (`body.sidecol`, the desk on the right). **I could not make the fault in Chromium.**
- When I made the game's code believe the screen was upright (I replaced `matchMedia` for the orientation test, then called `fit()`), at 1180×700 the picture shrank to 147 px. That is the upright branch of `fit()`: the desk is 350 px, and the picture gets what is left. So on the iPad the code took the upright branch while the screen was sideways. In the photo, the page's own styles did too, because the desk sits under the picture.

**Suspects, most likely first. Check each; any could be wrong:**
1. **Sizes read too early after a turn.** iOS updates `innerWidth`, `innerHeight` and `matchMedia` late after a turn. `fitSoon()` runs once, on the next frame, and nothing runs the layout again later. Look at `deskSet()`, `fit()`, `fitSoon()` and the `resize` and `orientationchange` listeners.
2. **The "Flying as …" bar.** It shows on server pages only. The sideways styles size the picture as `calc(100dvh - 34px)` and leave the bar out, so the page is about 50 px taller than the screen. Also check `deskSet()`'s `innerHeight > 560` test with Safari's tab bar and the bar together.
3. **Something only WebKit does** with the `.wrap` grid (`grid-template-columns: minmax(0, 1fr) clamp(340px, 31vw, 400px)`). `.wrap`'s children are `#netbar`, `#toold`, a `<noscript>`, `.console` and `#side`. If WebKit makes a box for any of them, the grid fills in a different order.

**Do:**
- **Try to see it in WebKit first.** Install Playwright's WebKit into a scratch folder (`PLAYWRIGHT_BROWSERS_PATH=<scratch> npx playwright install webkit`). Never reinstall Chromium, and never touch `/opt/pw-browsers`. If WebKit cannot run here, say so and go on.
- **Fix what you can prove.** If you can't prove the cause, make the layout hard to break:
  - run the layout again after a turn, and again once Safari has settled;
  - count the "Flying as" bar;
  - test sideways and upright after **turning**, not only after a fresh load.
- **Add a small readout for Marc,** in case it is still wrong: `?layout` on the address shows width, height, sideways or upright, and which layout the game chose, small, in a corner. Marc can then send one photo with the numbers.

**Test:** add a turning test (upright, log in, turn sideways, turn back) at 820×1180 ↔ 1180×700 (Safari with its tab bar), with the "Flying as" bar showing. Take pictures at each step.

## 4. Job 3: the games already on the children's iPads (Marc chose A, 3 December: build it in 124.2)

**Found:** the class link is on GitHub Pages, and Marc's server is a different website. Safari keeps each website's saves apart, so the server's page cannot see the game a child played on the class link.
- Marc's rule of 28 November ("the first log-in keeps the iPad's game", `netFirst`) works only for a game played on the **server's own page**.
- So every child who logged in on the server started new. Marc expected their game to come along.

**The choice the main thread is putting to Marc (pick A):**
- **A. The log-in moves onto the class link.** Children keep the link they know. On their first log-in there, the game already on that iPad goes to the server by itself.
  - Already built: the server's side (`allow_origin` and the `X-GMQ-Session` token, wiring note 1h, `checks/server_cross_site_test.js`).
  - Marc adds one line to his server's `config.php`. Never edit his `config.php`; give him the line.
  - Cost: his server's address is written into the class link page, which is public. Never write it there until Marc says yes.
- **B. A "Bring my game from the class link" button** on the server's page. It is one tap, and the address stays off the class link. Cost: more to build, one more step for each child, and two links in use for a while.

**Prepare now (it is needed either way):** a cadet who already logged in on the server has a nearly empty server game. Today, if that cadet logs in on an iPad that holds more, the iPad's game is kept only as a copy for the Desk (`netFirst`, the `else if` branch), and the child sees the empty game.
- [Proposal]: when the server's game has no cards and no tasks done, and the iPad's has some, keep the iPad's.
- Marc chose A. Wire it in 124.2.
- **Never write his server's address in any file.** Leave the `gmq-api` meta out of the game file. The main thread adds that one line to `docs/index.html` only when it pushes to the class link. Test with a local server on another port, as `server_cross_site_test.js` does.
- In your report, write the exact `config.php` line Marc must add (`allow_origin` for `https://christopherfi-dev.github.io`).
- **Check:** a cadet with an empty server game logs in on the class link, on an iPad that holds 5 tasks and 3 cards. They keep the 5 and the 3. A cadet whose server game has more keeps the server's, and the iPad's game is kept as a copy for the Desk, as today. With no answer from the server, the class link plays on the iPad, as today.

## 6. Next, after 124.2: the full picture with a menu button (Marc, 28 November; never built)

- On an iPad held sideways, outside a task, the picture fills the screen. A small ☰ button sits see-through in a top corner, with a Bag button beside it [Proposal]. ☰ opens the side panel as a see-through overlay on the right, and it closes again.
- During a task, nothing changes: the desk stays beside the task's picture.
- Why: on 124.1 at 1180×700, Tally's Docking Bay is only 748×421. Full width would make it about 1160×650.
- The story words need a home that shows the start of the sentence. Today the strip under the picture can start mid-sentence.
- **Pictures first:** Tally's Docking Bay, the KIS Arrival Dock and one task, at 1180×745, 820×1180 and iPhone 13. Send them to the main thread. Marc decides on the pictures before it is built.

## 5. How to send it back

- Version **124.2**: the version label, one line in `HANDOFF_2026-11-20.md` §1, and the checks in `checks/RUN_ALL.md`.
- **Run:** the Tally set and the server set (`server_wiring_test.js`, `server_wiring_cross_site_test.js`, `server_first_save_test.js`, `world_online_test.js`), plus `start_and_reset`, `one_screen` and `station_playthrough`. Say which ran, which did not, and why.
- **Pictures:** at 1180×745, 820×1180 and iPhone 13, before and after logging in, and after turning the iPad.
- Push to `claude/server-login-fixes-2026-12-03`, then tell the main thread (`session_0175gYCWiETTR8dvt8EJ3WSL`) with `send_message`: the head commit, what was found, and what you could not test.
- **Privacy:** made-up cadets only (Nova, Orbit, Lyra, Vega). Never open `config.php` on any real server, or student files. Never write Marc's server address into any repository file.
