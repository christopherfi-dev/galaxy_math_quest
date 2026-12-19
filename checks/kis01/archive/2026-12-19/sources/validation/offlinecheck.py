from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
 problems=[]
 p.on('pageerror',lambda exc:problems.append(str(exc)[:240]))
 p.route('**/*',lambda r:r.fulfill(path=Path('/workspace/shared/downloads')/r.request.url.split('/')[-1]) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8955/KIS-Dining-Hall-walk.html')
 p.wait_for_timeout(1200)
 print('errors',problems)
 p.screenshot(path='offline.jpg',quality=88)
 print('missing',p.evaluate("[...document.querySelectorAll('.rm-stage img')].filter(i=>!i.naturalWidth).map(i=>i.src.slice(0,40))"))
 assert p.evaluate("document.querySelectorAll('.rm-stage img').length>8")
 p.touchscreen.tap(475,160)
 p.get_by_role('button',name='Fish',exact=True).tap(timeout=12000)
 p.reload()
 p.wait_for_timeout(900)
 assert p.evaluate("TS().mug==='Fish'")
 p.touchscreen.tap(510,567)
 p.wait_for_timeout(4600)
 print(p.evaluate("[TS().room,TS().x,TS().y]"))
 assert p.evaluate("TS().room==='arrival'")
 assert not problems,problems
 p=b.new_page(viewport={'width':390,'height':760},has_touch=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=Path('/workspace/shared/downloads')/r.request.url.split('/')[-1]) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8955/KIS-Between-flights-revised.html')
 for selector in ['[data-go="nav"]','[data-go="launch"]','#spot-drones']:
  p.tap(selector,timeout=4000)
 p.screenshot(path='lock.jpg',quality=91)
 assert p.locator('#numbers button').count()==36
 print('offline OK')
