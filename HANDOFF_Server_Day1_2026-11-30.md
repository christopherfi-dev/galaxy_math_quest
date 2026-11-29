# Handoff: the server thread for class day 1, night of 29 to 30 November 2026

**For:** a new server thread. **From:** the main thread (session `session_0175gYCUrZTcMigDxvEriusR`). Report to it with `send_message` (the claude-code-remote tool), session id above.

## 0. Why tonight

Marc, 29 November, evening: "Can I get my students onto the server tomorrow? To battle? How do I do?"
- His server has the **test folder** installed (server 0.3.4, game 110). He made a class (it shows on his Desk).
- Server **0.4.0** is built (names, earning battles, live battles; all server checks pass); the test folder zip holds 0.4.0 with game 110. Upgrading is his choice.
- A new builder thread is building game **112** tonight, with the live battle room (`HANDOFF_Battles_Build_2026-11-30.md`).
- Your job: make Marc's morning simple and safe. He should be able to follow your steps alone, before class.

## 1. Read first (search the big files; do not read them whole)

1. `CLAUDE.md`.
2. `HANDOFF_Main_Thread_2026-11-29.md`, sections 3, 4b-2 and 9 (how Marc works at PowerShell: one command at a time; single quotes; never double quotes inside; `curl.exe`; look first, then change; never touch or print his engine's `config.php`; never open student files).
3. `proposals/GMQ_Server_Names_Battles_v1_2026-11-29.md`.
4. The server folder `engines/gmq-world/server/` and the test folder's install note (inside `engines/gmq-world/GMQ_Server_Test_Folder.zip`, `READ_ME_FIRST.md`).
5. `INFO_FROM_MARC.md`: search "server test folder", "nginx", "0.4.0".

## 2. The work, in this order

1. **Check what the children will meet, on 0.4.0, with game 111 now and with the builder's 112 when it lands:**
   - log-in (class code, first name, 4-digit secret number), saving and coming back;
   - **ship names**: what happens when a child types a kind name that is not on the list? What does the Desk's "Ship names" setting do on 0.4.0? Tell the builder at once if it blocks children;
   - **a child's progress saved in the iPad's browser from the class link:** kept, brought over, or lost when they log in on the server? Say plainly what each child will see;
   - **two cadets with the same first name**, and a first name that already exists. Marc logged in during his tests with a first name a real child in his class may have, so the real child could meet "wrong number". Find what the Desk offers to clear test cadets.
2. **Write `proposals/GMQ_Class_Day1_Server_2026-11-30.md` for Marc.** Plain English, short sentences, every PowerShell line as he must type it.
   - (a) **Upgrade 0.3.4 to 0.4.0, with the new game:** download the zip, check its sha256, unpack over the old folder; the data folder and `config.php` stay. One command at a time; look first.
   - (b) **The Desk before class:** clear the test cadets; check "New cadets may join"; the class code on the board.
   - (c) **What to tell the children:** how to log in, how to choose a 4-digit secret number and keep it (Marc's choice where they write it down: give options, and mark it his call).
   - (d) **A 5-minute check with two iPads before class:** log in two made-up cadets, start a live battle, finish it, then clear them.
   - (e) **If something fails:** what to try, and the fallback (computer battles; the class link still works).
   - (f) **The garbled symbols** (⌫ shown as "âŒ«"): game 111 and later fix it. Give the optional nginx line (`charset utf-8;`) only as a choice, with its undo.
3. **Rebuild the test folder zip** when the main thread tells you which game commit is final. Run the zip's checks; give the commit and the sha256. As a fallback tonight, build one with game 111 too, and name both clearly.
4. Push notes and the zip to `claude/trusting-edison-vl78nc` (merge first; shared files get lines added at the end only). Report to the main thread.

## 3. Timing

- Bangkok is UTC+7. Marc's class meets in the morning.
- Send a first report (the findings from step 1) as soon as you have them.
- Have the note (step 2) ready by **21:00 UTC**.

## 4. Never

- **Never put Marc's server address, his class code or the real-life task codes into the repository** (it is public).
- Never ask Marc to paste keys or passwords into a chat. Never open student data.
- Never decide what is his call; list it, with your pick.
