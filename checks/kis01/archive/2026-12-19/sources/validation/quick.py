from playwright.sync_api import sync_playwright
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
 p.on('pageerror',lambda exc:print('error',str(exc)[:370]))
 p.goto('http://127.0.0.1:8342/demo/')
 def grab(name):
  p.screenshot(path=name+'.jpg',quality=87)
  print(name,p.evaluate("[TS().room,READ.open,document.querySelector('dialog[open]')?.innerText?.slice(0,110),TS().mug,TS().x,TS().y]"))
 p.wait_for_timeout(1000)
 grab('start')
 p.touchscreen.tap(475,160)
 p.wait_for_timeout(3800)
 grab('bea')
 p.get_by_role('button',name='Fish',exact=True).tap(timeout=5000)
 p.wait_for_timeout(2100)
 grab('fish')
 p.locator('#cardok').tap(timeout=5000)
 p.wait_for_timeout(670)
 p.tap('#acts')
 p.wait_for_timeout(240)
 grab('actions')
 b.close()
