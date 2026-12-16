from probe import *
import probe as j
with sync_playwright() as p:
 boot(p);common()
 checks=simulate();print(checks);assert all(checks)
