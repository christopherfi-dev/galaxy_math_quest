from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':390,'height':760},has_touch=True,offline=True)
 problems=[]
 p.on('pageerror',lambda exc:problems.append(str(exc)[:240]))
 p.route('**/*',lambda r:r.fulfill(path=Path('/workspace/shared/downloads')/r.request.url.split('/')[-1]) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8955/KIS-Dining-Hall-walk.html')
 p.wait_for_timeout(1200)
 print('errors',problems)
 p.screenshot(path='mobile.jpg',quality=88)
 print('missing',p.evaluate("[...document.querySelectorAll('.rm-stage img')].filter(i=>!i.naturalWidth).map(i=>i.outerHTML.slice(0,125))"))
 assert p.evaluate("document.querySelectorAll('.rm-stage img').length>8")
 u,v=p.evaluate("""()=>{const r=document.querySelector('.rm-stage').getBoundingClientRect();return [r.left+r.width*0.46,r.top+r.height*0.265]}""")
 p.touchscreen.tap(u,v)
 p.get_by_role('button',name='Fish',exact=True).wait_for(timeout=9000)
 p.wait_for_timeout(2600)
 p.screenshot(path='mobile-choice.jpg',quality=86)
 print('buttons',p.evaluate("[...document.querySelectorAll('[data-tb]')].map(b=>[b.innerText,b.disabled,b.offsetHeight])"))
