# Server 0.4.5: built (the Desk stays logged in)

## 0.4.5.1 (10 December, evening): the zip never carries the live address

- `engines/gmq-world/build_test_folder.sh` takes the class link's server line (`<meta name="gmq-api" ...>`) out of its copy of the game, wherever it is, and stops if any file in the folder still holds one. Checked by pattern only; the line is never printed.
- The zip is rebuilt: game 124.21 (the class link, unchanged), server 0.4.5, sha256 `c3cbaa02b69cf7329c862efd04ef7df1f169a4614d67175ea1c54146a2de3602`.
- `checks/server_zip_test.js` also checks: no file in the zip holds a gmq-api line; the zip holds server 0.4.5. **PASS.**
- **Decided (the main thread):** the first cadet log-in's cookie stays as it is, a known case (rare; changing it costs every cookie-based test and tool).

## Finished (10 December, evening)

- Resumed on Marc's "Go. Begin all." Merged `origin/claude/laughing-meitner-hyofwx` first (clean).
- `login_wait_test.js` rerun: PASS. Its earlier failure was the run I stopped.
- **All 24 server tests PASS** on the merged branch: `server_session_hours_check.js`, `world_teacher_page_test.js`, `server_game_test.js`, `server_class_test.js`, `login_remember_test.js`, `login_wait_test.js`, `server_cross_site_test.js`, `near_test.js`, `server_class_link_login_test.js`, `server_desk_test.js`, `server_php_check.py`, `server_login_first_test.js`, `server_first_save_test.js`, `server_wiring_test.js`, `server_wiring_cross_site_test.js`, `world_server_test.js`, `server_review_test.js`, `near_crowd_test.js`, `friendly_live_server_test.js`, `battle_live_server_test.js`, `server_live_test.js`, `server_live_piece_test.js`, `server_cards_page_test.js`, `server_catalogue_test.js`.
- **Not run:** `server_zip_test.js` (the zip is the main thread's to build; see "Left" below), an iPad, WebKit, Marc's live server (never touched).

## Before the second pause

**From:** the help-after-a-miss builder, 10 December 2026. **Branch:** `claude/help-after-miss-2026-12-10`.
**Stopped** on the main thread's word: Marc's tokens are nearly used up for the week. The head is in the last commit on this branch.

## Done

- **The fix, in `engines/gmq-world/server/api/gmq-world-api.php`.** A call that carries the token header (`X-GMQ-Session`) uses no cookie: `ini_set('session.use_cookies', '0')` beside `session_id($hdr)`. `VERSION` is `0.4.5`.
- **The Desk** (`engines/gmq-world/server/teacher.html`) clears its "not the teacher password" line after a good log-in.
- **Checks, each run on 0.4.5 (PASS) and on 0.4.4 (FAIL, so they catch the fault):**
  - `checks/server_session_hours_check.js`: the game's call carries its token and the Desk's cookie (one browser). It sends no cookie back, and the Desk stays logged in. On 0.4.4 it reproduces Marc's "Teacher log in needed.".
  - `checks/world_teacher_page_test.js`: a good log-in clears the line; the game's calls in another tab of the same browser leave the Desk logged in, also after a reload.
- **The README** (`engines/gmq-world/server/README.md`): a 0.4.5 line.
- **Marc's steps, a draft:** `engines/gmq-world/steps_draft/Server_Update_Steps_0.4.5.md`. Two files, back up, download at a commit, fingerprints, put in place, check in the browser, and the way back. The sha256 of both files is in it. It names the commit `17fac485db794178b520d2192426756b9ac40118`; both download links were tried and give exactly those fingerprints.
- **Server tests run, all PASS:** `server_session_hours_check.js`, `world_teacher_page_test.js`, `server_game_test.js`, `server_class_test.js`, `login_remember_test.js`, `login_wait_test.js`, `server_cross_site_test.js`, `near_test.js`.

## Left

- **The zip is not rebuilt** (it is the main thread's, built when Marc asks). `server_zip_test.js` will say the zip lacks the newest server until then.
- **Found, for the main thread (not changed):** `build_test_folder.sh` copies `docs/index.html` as it is. That file's line 3 holds the class link's server line (`gmq-api`). The committed zip has no such line, so it was built from a copy without it. Built by the default command, the zip would carry the address, and `server_zip_test.js` fails (the game in the zip calls the live address and never finds the test server). Build from a copy without line 3, or make the script strip it.
- **One case still left [not tested; found by reading the code]:** the very first cadet log-in in a browser with no token yet still gets a cookie, and logs the Desk out once. Every call after it uses the token. **Option [Proposal]:** no cookie for `join` at all. Cost: every test or tool that logs a cadet in by cookie must change.
