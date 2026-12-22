"""Use the exported phone page offline with normal reading delays."""
from pathlib import Path
import sys,shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
game=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else here/'Tess.html'
assert game.read_bytes()==(here/'Tess.html').read_bytes()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
 p.goto('https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/tess/?v=0bb7cefe',timeout=90000)
 p.wait_for_timeout(700)
 print('Separate guest',p.evaluate('[rehearsal.story.room,Object.keys(localStorage)]'))
 p.screenshot(path=here/'checked/phone.jpg')
 p.locator('.room.on .mate:visible').first.tap(force=True)
 for label in ['What went CLUNK?','Let’s knock again.','I miss you.','I’ll tell Lou.','Goodbye']:
  p.get_by_role('button',name=label,exact=True).tap()
  print(label)
  p.wait_for_timeout(300)
 p.wait_for_timeout(850)
 print(p.inner_text('#nextLead'))
 assert 'Lou' in p.inner_text('#nextLead')
 p.reload(timeout=90000)
 p.wait_for_timeout(900)
 p.screenshot(path=here/'checked/phone-return.jpg')
 assert 'Lou' in p.inner_text('#nextLead')
 assert p.evaluate("rehearsal.story.tess.code==='friend'")
 assert not errors,errors
 print('PASS phone-sized browser, normal reading delay, reload, no live network')
