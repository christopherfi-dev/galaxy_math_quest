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

---

## 7. What the builder did (124.2, 3 December)

### Job 1: log in first. Done.
- **The gate** (`NETGATE`, beside `NET`). On a page that may have a server (the same test `netStart` uses), the game waits for the server's answer before anything starts.
  - What waits: the cadet's faces, the story, each world's opening, the Tally intro, the "Mission Control" line, the ending report. They are now in `gameBegin()`, run by `netWhenIn(gameBegin)`.
  - While it waits: a quiet dark veil (`#netveil`) lies over the picture and takes every tap. The desk's typing box, Actions, Bag and More are hidden (still taking their room, so a phone's layout does not move). `act()`, the picture's own tap and `tPick()` do nothing (a `tPick` call waits for the log-in).
  - While the server is slow: the desk says "Getting your game ready…". After 15 seconds: "This is taking a long time. Check the Wi-Fi, then try again." with a Try again button (it reloads). [Proposal]
  - The gate opens when the cadet is in (`netAdopt`, through a small wrapper so the server patch's own text stays as it was), or when no server answers (the game is played on the device, as before).
  - "Please log in again" in the middle of a game shuts the gate again.
- **The class link does not change.** There, `NETGATE.on` is false from the start, and `gameBegin()` runs at once, in the same order as before.

### Job 2: the iPad held sideways. A cause found; fixed, and made hard to break.
- **Found: the game has no viewport line.** Neither `prototypes/kis_station_sketch.html` nor `docs/index.html` has ever had `<meta name="viewport">`. Without it, Safari on an iPad lays the page out as a 980-px "desktop" page and shrinks it to fit.
  - Seen in WebKit's phone mode: upright, the page is 980 px wide at zoom 0.84 (not 820 at zoom 1).
  - So at every turn Safari must change both the page's width and its zoom. That is Safari's least predictable path, and it fits Marc's photo: if Safari kept the upright page (820 screen px wide, upright sizes) after the turn, the right third is empty, the sideways styles do not apply, and `fit()` takes its upright branch.
  - **I could not prove this on a real iPad.** Neither Chromium nor WebKit here reproduces Safari's own turning.
- **Fixed:**
  - The viewport line: `width=device-width, initial-scale=1, viewport-fit=cover`. The page is now as wide as the screen, upright and sideways, and a turn changes only the width.
  - **What this changes for children:** upright on an iPad, the game now looks as in every test picture at 820×1180: things are about a fifth bigger than Safari's shrunken page. Sideways, it looks the same as before. On a phone, the phone layout is used (before, a phone showed a tiny desktop page).
  - The "Flying as" bar is counted (`--netbar`, set in `fit()` from the real positions). Before, a sideways page with the bar was 50 px taller than the screen. Now it is exactly the screen's height.
  - After a turn, the layout runs at once, on the next frame, and again after 0.3 s and 0.9 s (`fitTurn`). It also listens to `screen.orientation`.
  - The picture and the desk are each pinned to their own column of the sideways grid.
  - Checked and ruled out: suspect 3 (the `<noscript>` makes no grid box in Chromium or WebKit).
- **The readout:** add `?layout` to the address (for example `.../play.html?layout`). A small box in the bottom right corner shows the sizes, upright or sideways, the screen's own orientation, the zoom, and which layout the game chose. Marc can send one photo with the numbers.

### Job 3: built (Marc chose A, 3 December).
- **The rule:** a cadet whose server game has no cards and no tasks done, logging in on an iPad whose game has some, keeps the iPad's game, and it goes to the server.
  - In the game: `netKeepIpad(r, g)` and a wrapper around `netFirst` (the server patch's own text stays as it was). Otherwise `netFirst` does exactly as before.
  - **On the server (0.4.2, a small change in the server thread's file, `engines/gmq-world/server/api/gmq-world-api.php`):**
    - The log-in answer carries `bring`: true when the server's game has no tasks and no cards, and the teacher never cleared it. Without this, a game the teacher cleared would come back from the iPad.
    - The "this iPad's game belongs to another cadet" check now also runs while `bring` is true, not only on a cadet's very first save. Without this, a child could bring in a classmate's game.
    - An older server (0.4.1) sends no `bring`, so the page keeps the server's game, as before. **Marc's server needs the 0.4.2 API file for the rule to work.**
- **The class link stays without a server address.** The game file has no `gmq-api` meta. The main thread adds that one line to `docs/index.html` when it pushes to the class link.
- **What Marc adds to his server's `config.php`** (inside the `return [ ... ]` list, next to `'data_dir'`):
  `'allow_origin' => 'https://christopherfi-dev.github.io',`
- **The line the main thread adds to `docs/index.html`,** just after `</title>` (with Marc's own address, written only there):
  `<meta name="gmq-api" content="https://MARC'S-SITE/gmq-test/api/gmq-world-api.php">`
- **With the meta, the class link also logs in first** (job 1's gate applies, because the page has a server). If the server does not answer, the class link plays on the device, as today.
- **Checked** (`checks/server_class_link_login_test.js`, the class link on another port, the server with `allow_origin`):
  - Nova (logged in once on the server's page, nearly empty) on an iPad with 5 tasks and 3 cards: keeps the 5 and 3; the server has them; a reload keeps them.
  - Orbit (server game 2 tasks, 1 card) on an iPad with 5 and 3: keeps the server's; the iPad's game is a copy for the Desk.
  - Lyra (game cleared by the teacher): stays cleared.
  - Vega on an iPad holding Nova's brought game: refused, "belongs to another cadet", starts from her own.
  - A new cadet: the first log-in keeps the iPad's game, as before.
  - No server: the class link plays on the device with the iPad's game.
  - On 124.2's first commit (without the rule), Nova starts empty: the test catches Marc's fault.

### Not done here
- `docs/index.html` (the class link) still has no viewport line and no gmq-api meta. Both are the main thread's to publish with 124.2.
- The test-folder zip is not rebuilt (`server_zip_test.js` says to run `sh engines/gmq-world/build_test_folder.sh`). The zip is the main thread's.
- The server README still says 0.4.0; the API file says 0.4.2.
- Not tested on a real iPad. Marc's next photo with `?layout` will say whether the turn is right.

### 124.3 (3 December, after the main thread's review of 124.2)
- **Fault fixed: the ship-name picker covered "Your Commander changed your game."** (`battle_way_test.js` step 7). In 124.2 the server's note was said while "Getting your game ready…" was still open, so no reading card opened, and `netAfter()` opened the picker at once. Now the note is said once the game has started: the reading card opens, and the picker waits for it.
- **Fault found and fixed: "Your Commander changed your game." for a brand-new cadet** (seen once by the main thread on an iPhone 13). Cause: two saves sent together with the same count (rev). After a log-in the game saves after 3 seconds; a tap on a face sends another save at once. On a slow network both left with rev 0, the server took the first and refused the second as "newer", and the page told the child the Commander had changed their game. The gate makes a tap right after the log-in more likely, so 124.2 made it likelier than before. Now each save waits for the one before it and carries the newest count (a wrapper around `netCall`). Reproduced on 124.2 with a 0.7 s delay on every call (`server_login_first_test.js` step 9: exactly "Your Commander changed your game. | Earth needs your help!"); passes on 124.3.
- **Checks run on the final build (124.3):**
  - PASS: `server_login_first_test.js` (now with step 9), `server_class_link_login_test.js`, `battle_way_test.js`, `battle_wired_test.js`, `battle_count_wired_test.js`, `practice_from_start_test.js`, `battle_live_server_test.js`, `friendly_live_server_test.js`, every other `server_*` check (wiring, wiring_cross_site, cross_site, first_save, game, class, desk, review, live, live_piece, cards, cards_page, catalogue, battle_check, battle_count_check, php_check, shipnames_check), `world_online_test.js`, `start_and_reset_test.js`, `one_screen_test.js`, `station_playthrough_test.js`, `class_update_test.js`, `tally_update_test.js`, `tally_test.js`.
  - FAIL, not from this work: `server_zip_test.js` (the zip is stale: the main thread rebuilds it).
  - Not run on 124.3: the other Tally checks (they passed on 124.2's first build; 124.3 changed only the log-in and save code, which the checks above cover), `server_grade_measure.js` (a measure; it fails without these changes too).

### 124.4 (3 December): a time limit on finding the server
- **Fault (found by the main thread):** a server that takes the call and never answers (a hung server, or a school filter that drops it silently) left the class link on "Getting your game ready…" for ever, and "Try again" reloaded into the same wait. Every child would be locked out.
- **Built:**
  - The first `load` call gives up after 8 seconds. The game then starts on the iPad, as with no server, with one quiet line: "The class server did not answer. Your game is kept on this iPad." [Proposal]
  - After 4 seconds the waiting box shows two buttons: **Play on this iPad** (the game starts at once) and **Try again** (reloads).
  - A later log-in, once the server answers, still brings the iPad's game in (`netFirst`, `netKeepIpad`).
  - Not timed out: the log-in itself (`join`) and saves. A slow save is tried again, as before.
- **Checked** (`server_class_link_login_test.js` step 7): the server refuses the page (another site), a closed port, and a server that never answers: each reaches the cadet's faces in under 10 s. "Play on this iPad" starts the game at once. On 124.3 the hang case stays on "Getting your game ready…" (the test catches it).

### 124.5 (3 December): the false endings, from `proposals/GMQ_False_Endings_v1_2026-12-03.md` (sections 2.1 to 2.4 and 4)
Each one was checked in the browser on 124.4 first (`checks/false_endings_test.js` finds 23 problems on 124.4; none on 124.5).
- **2.1 Voltara's river (a code fault).** `tapPlanet` kept only look, take, open, push, use, talk and eat. Now it also keeps give, feed and dig, and keeps "give the X to" and "use the X on" whole, as Chronosia's tap does. "give" and a tap on the Gumblefish, or "give" on the FlavorBurst and a tap on the fish, now feed it. Talking to it while holding one: "The Gumblefish sniffs the air near your Bag. Its eyes go wide." (the note's line).
- **2.2 Xylophora's first dig.**
  - After the card: "Under the stone, the sand is soft as flour." (the note's pick: it echoes the glassmaker's "soft").
  - The stone is a thing at the dig square: look, look under, look behind, take (it goes in the Bag as the "leaf-print stone"; "look print" answers there too), push.
  - "take sand" or "dig sand" on the first dig gives the print and the sand. A plain "dig" gives the print only; the second dig gives the sand, as before.
- **2.3 Chronosia.** With the broken lantern in the Bag, after the Keeper named the Nomads, the map hint says "The broken lantern is heavy in your Bag. Its maker's mark is Nomad work." (the note's line). While the gear door is shut, the last hint says "The jobs out in the open are done. The cave in the hills is still dark." instead of "Every job on Chronosia is done." [Proposal: my line]
- **2.4 Brindaro.** "use ruler", "measure with ruler" and "measure" alone go to the place's measuring job (the Measuronian's example, the rod, the bench, the Matrix, the Guardian). "look ruler" describes the ship's ruler; "look peg" answers.
- **4. Look under, behind, in (Marc's rule of 2 December), the Tally way, on the station, Voltara, the small worlds and Xylophora** (`lookPrep`, one place in `act()`):
  - Where something is hidden, looking finds it, as under Tally's beds: the bolt under the chair; the star chip under the plate (the plate is lifted, as "open plate" does); the shell box under a small world's hiding spot (its lock opens, as a touch does).
  - Where something is hidden but must still be moved [Proposal, my lines]: behind the crate, "a dark gap in the wall"; behind the stack, "the dark looks deeper"; behind the poster, "Something is fixed to the wall behind it"; behind Voltara's rock, "Something small and wooden peeks out"; under the tall tree, "Roots, and soft ground between them".
  - Any other thing: Tally's own quiet lines ("Nothing under it but dust."). "look in" a thing with no answer of its own keeps its old reply, so a toolbox or a locker answers as before. People and creatures keep their old replies.
  - Looking at a thing still never does the looking under (checked: the chair, the rock, the small world's hiding spot).
- **Not in 124.5** (they wait for Marc): the side lines of section 3 (Tally's birthday hunt, the small worlds' clue lines, the market question of section 5/6).

### Version 125 (3 December): the full picture with a menu button [Source: Marc, 28 November; 3 December, "I agree with your yes"; the pictures in `proposals/pictures_menu_2026-12-03/`]
- **Sideways, outside a task** (`body.full`, set in `fullSet()` from `fit()`):
  - The picture fills the screen. The side panel leaves.
  - **☰ Menu** and **🎒 Bag**, see-through, in the top right corner of the picture.
  - ☰ opens the real side panel (the typing box, Actions, the Bag, More, the More panels) as a see-through box on the right, only as tall as what it holds. ☰ again closes it.
  - 🎒 opens the same panel with the Bag row alone, only as wide as it needs. 🎒 again closes it. (The Bag row keeps Marc's fold of 21 November: things from this place first, then "+ N more". The mock-up picture showed the wrench directly; the real game folds it on Tally Station.)
  - **☰ starts open** at the start of the game, so a new child sees Actions. Once the child closes it, it stays closed, also after a reload (`S.menuShut`, kept with the child's game).
  - **The story box:** the words strip sits over the bottom of the picture, see-through, and shows the newest sentence whole from its first word (up to 45% of the picture, then it scrolls). It lets taps through to the floor. With ☰ open it stops left of the panel.
  - The station's map moves down, under the buttons.
- **During a task:** no change. The desk is beside the task's picture, as before.
- **Upright and on a phone:** today's layout. The strip now shows the newest sentence from its first word in every layout (`drawLog` scrolled to the end before, which is why the strip began mid-sentence: "month. Then make a picture graph...").
- **Turning** with ☰ open: upright gives today's upright layout; back sideways, ☰ as it was.
- **Teacher switch:** "Sideways, the full picture" in the Teacher box (`gmq-full`; off = the side panel beside the picture, as before).
- **Checked** (`checks/full_picture_test.js`): each of the above, with pictures. Not checked on a real iPad.
- **To check with children** (from the pictures README): do they find their Bag and their Cards without help?

### 124.6 (3 December, urgent, from Marc's class): the iPad keyboard sideways. Commit 40ae7ac (on 124.5, without 125); the same fixes are in 125.
- **Fault 1 (Marc: "I couldn't tap in my name in the box in landscape. Kept glitching."):** the iPad keyboard made the window about 400 px shorter. `deskSet()` saw a short screen (`innerHeight <= 560`), took the phone layout and moved the log-in box into the picture's column. Moving it blurred the name box, the keyboard closed, the layout came back: a loop.
  - Fixed: while a text box has focus, the layout uses the height the window had without the keyboard at that width (`layH()`, `kbUp()`); the sideways heights use it too (`--apph`). A box the child is typing in is never moved. The phone-landscape styles never apply to an iPad desk.
  - Checked (`checks/keyboard_layout_test.js`): the log-in's three boxes, the typing box, a number box in a task and a box in the picture, at 1180x820, 1180x745 and 820x1180, with the window 400 px shorter: the focus stays, the box is not moved, the layout and the picture's height stay; and again when the keyboard closes. On 124.4: 19 problems.
- **Fault 2 (after turning upright and back, the layout stayed upright-wide on the left):** not made here (Chromium turns right). Made harder to break: a turn first lets go of a focused box (the keyboard closes); the layout is checked again at 1.5 s and 3 s; if the iPad says sideways but the page is still upright-wide (or the other way round), the viewport line is set again so Safari measures the page anew (`turnCheck`). The test turns with the keyboard up and back; the sideways layout returns. **Not tested on a real iPad.** A photo with `?layout` after the fault would settle it.
- **Also in 124.6:**
  - the server's note "Your Commander changed your game." is said first, on its reading card, before the game's opening (`server_zip_test` 8.5), and said again if the cadet's faces cleared the strip (`server_wiring_test`);
  - the Gumblefish, talked to while the child holds a FlavorBurst: "Is that... a FlavorBurst? I am SO hungry! Give it to me, and I will call up the stepping stones." (the main thread's line);
  - after Xylophora's first dig, a small hole and the flat stone are drawn in the corner of the dig square, beside the cadet.

### 124.7 (3 December, urgent, from Marc's class): the first move of a live battle. Commit 2161eb5 (124.6 + this fix, without 125); merged into 125.
- **Fault (Marc: "The very first move. All of his cards were grayed out on the very first start. After that, it works."):** the battle page's live state started with `LV.sent = 0` and `LV.asked = 0`. Moves are numbered from 0, so on move 0 `liveTurn()` read "already sent, waiting" and never let the child who goes first choose. After 60 s the server's clock ran out and the computer chose that card. Every live battle (practice and friendly) began this way. (Found and reproduced by the main thread.)
- **Fixed:** `sent: -1, asked: -1` in `prototypes/card_battle.html` (only `liveTurn` and `liveSend` read them). Then `python3 checks/battle_piece_build.py` (the piece and `docs/battle/own.html`), `docs/battle/index.html` copied from the prototype (as `battle_cards_set_check.py` wants), and the game's GMQ BATTLE block copied from the piece (only the embedded page changed).
- **Checks:** `live_room_test.js` and `live_room_cross_site_test.js` now check that, after both tap Start, the child who goes first can choose within 2 s (hand not grey, "You go first"), and that at the end of a battle nobody left, the computer chose nothing (`S.lv.cpu` is [0,0] on both iPads). Both fail on 124.6 and pass on 124.7. Also PASS on 124.7: `battle_live_server`, `friendly_live_server`, `battle_wired`, `battle_own`, `battle_live`, `battle_page`, `battle_way`, `practice_from_start`, `friendly_room`, `server_cards_check`, `battle_piece_build.py --check`, `battle_cards_set_check.py`, `keyboard_layout`.

### 125 shelved; 124.8 (3 December)
- **Marc, after his students saw the full picture with ☰:** "The students don't like this at all. They say it looks like a huge block of text now. They're OK with the current way with the menu and buttons on the right side... Do not change to this new style." So **version 125 is shelved.** It stays in this branch's history only (commits 9f1ce9d to d89a929), not in the game, not behind a switch. `checks/full_picture_test.js` and the eight tests' `gmq-full` lines went with it.
- **124.8 (commit 31875c9) = 124.7 + the parts of 125 that are not its look:**
  - the turn guard: a turn lets go of a focused box only when the width changed since the box was tapped (`focusin` keeps `FIT.fw`); the "never move a box being typed in" rule holds only while the width is the same;
  - the words strip starts at the newest sentence's first word (`drawLog`). Checked by pictures against 124.7 at 1180x682, 820x1100 and an iPhone 13: the same strip (size, place, colours, words); only where it starts changed. A trade-off: a sentence longer than the strip now shows its start, and its end needs a scroll (before, the end showed and the start needed a scroll);
  - `keyboard_layout_test.js` at 1180x682 (Chrome on Marc's iPad) and 820x1100, and the upright case (820x1100 to 820x780 with an orientation event: the box keeps its focus).
  - Not in 124.8: the minimap move, the ☰ buttons, the story box, `gmq-full`.
- This branch's head is 124.8 again (the merge of 31875c9 takes the game and the checks from 124.8; the notes keep both).

