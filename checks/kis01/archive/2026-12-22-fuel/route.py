"""Replay the verified Pages file at its intended URL. Offline, no HTTP availability claim."""
from pathlib import Path
import hashlib,shutil,subprocess
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
rev='68475c7259f0afef0d76ee9454b0045e6a13849f'
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/?v='+rev[:7]
content=subprocess.check_output(['git','show',rev+':docs/kis-dev/index.html'])
assert content==(here/'KIS-Cadet.html').read_bytes()
assert subprocess.check_output(['git','diff','--name-only',rev+'^',rev],text=True).strip()=='docs/kis-dev/index.html'
print('Pages revision',rev,'matches',hashlib.sha256(content).hexdigest())
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=browser.new_page(viewport={'width':390,'height':625},has_touch=True,is_mobile=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html') if r.request.url==url else r.abort())
 p.goto(url,timeout=90000)
 for button in ('Cadet 1','Skip','Later'):
  p.get_by_role('button',name=button,exact=True).tap()
  p.wait_for_timeout(480)
 assert p.evaluate("rehearsal.story.room==='dock'")
 print('PASS offline phone launch to Arrival Dock',url)
 browser.close()
