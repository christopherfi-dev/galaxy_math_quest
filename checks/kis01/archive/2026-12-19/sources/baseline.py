from pathlib import Path
import sys,shutil
from playwright.sync_api import sync_playwright
sys.path.insert(0,'/workspace/quest/checks/kis01/flight-checks')
from revisit import guest,setup
dest=Path('/workspace/station-proof')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
 p.on('pageerror',lambda exc:print('error',str(exc)[:150]))
 p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8492/kis-demo/')
 e=p.evaluate;e(setup)
 p.locator('#cadpick button').first.tap();p.tap('#skipintro');p.locator('#toy button').first.tap()
 p.wait_for_timeout(600)
 print(e('[S.mode,S.room,kisFeet(),!!widget]'))
 for wanted in ['nav','launch','nav']:
  print(wanted,e('to=>kisTravel([to])',wanted))
  for i in range(45):
   p.wait_for_timeout(90)
   if i%3==0:p.screenshot(path=dest/f'old-{wanted}-{i:02}.jpg',quality=81)
   if not e('P.route.length'):break
  print(e('[S.room,kisFeet(),!!widget]'))
  p.screenshot(path=dest/f'old-{wanted}.jpg',quality=86)
  assert e('S.room')==wanted
