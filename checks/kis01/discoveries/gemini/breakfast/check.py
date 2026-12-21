"""Check art kit downloads and every copy button, including offline fallback."""
from playwright.sync_api import sync_playwright
from build import page,files,prompts
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 for w,h in [(390,844),(1366,768)]:
  p=b.new_page(viewport=dict(width=w,height=h),is_mobile=w<600,has_touch=True,offline=True,permissions=['clipboard-read','clipboard-write'])
  errors=[]
  p.on('pageerror',lambda err:errors.append(str(err)))
  p.route('**/*',lambda r:r.fulfill(path=page,content_type='text/html'))
  p.goto('http://localhost:3000/kis-breakfast-art/')
  p.evaluate("Promise.all([...document.images].map(i=>i.decode()))")
  p.screenshot(path=page.parent/'tests'/f'art-{w}.jpg',quality=90,full_page=True)
  for el,name in [('room','Room.jpeg'),('actor','Cadet.webp')]:
   with p.expect_download() as download:
    p.tap('#'+el+'Save')
   assert download.value.suggested_filename==name and download.value.path().read_bytes()==files[name].read_bytes()
  for i,f in enumerate(prompts):
   if i<3:p.locator('nav button').nth(i).tap()
   else:
    if i==3:p.tap('#later summary')
    p.select_option('select',index=i-2)
   assert p.locator('#actor').is_visible()==(i==0)
   assert p.locator('#room').is_visible()==(i<3 or i==6)
   p.tap('#copy')
   p.locator('#status').filter(has_text='Copied').wait_for(timeout=3500)
   assert p.evaluate("navigator.clipboard.readText()")==f.read_text().strip()
   assert p.evaluate('document.body.scrollWidth<=innerWidth')
  p.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
  p.tap('#copy')
  assert p.locator('textarea').evaluate('el=>el.selectionStart===0&&el.selectionEnd===el.value.length')
  assert not errors,errors
  p.close()
  print('PASS',w,h,'eight requests, both downloads, clipboard, selection fallback, layout')
 b.close()
