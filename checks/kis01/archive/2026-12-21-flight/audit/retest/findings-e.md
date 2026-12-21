# KIS-01–03 · independent guest retest · 21 December 2026

**Flight E passed the two tab checks.** SHA-256 49ab8938c528c68a1f6056c9c5e1e19e9d4cbf3e91adfd968da3e3ef71256a90. Same isolated Chromium setup as Flight C. No changes made to the guest file or repo.

1. Cadet 1 → Skip → Later. Loading the second tab changed only the pilot timestamp. The first tab stayed active. The previous false pause no longer reproduced. Changing the opening question through the guest’s callback altered only the story and paused the other tab. The stale tab could not overwrite the new question, and Open latest save restored it. See dock-e.log.
2. At Rae both views reached the choice. The first drew a Standard Shield. The other view paused. Trying its old Take Standard button, changing the question and saving the stale pilot left both records unchanged. The saved method stayed draw, distinct from safe, even though the drawn tier happened to be Standard. Same-page Later and a return via Open latest save both restored the 30 HP, 5 AP reveal, Audit Owl, directions to the dock, the water question and the three starter cards A21, D03 and D13. No part was installed. See compare-e.log.

Reproduce with python -B dock.py /path/to/guest.html and python -B compare.py /path/to/guest.html. The latter uses synthetic earlier marks, suppresses automatic starter popups and exercises the guest’s real selection. Outcomes vary. The earlier Flight C test drew Nova and confirmed the same protection. defaults.log is an in-memory diagnosis on Flight C only. The Jo conversation check in jo.log is from Flight C.

The tests cover ordered actions in one browser with working storage. Simultaneous writes, multiple signed-in devices, pupils and physical iPads remain open.
