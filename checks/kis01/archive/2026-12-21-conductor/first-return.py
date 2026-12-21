"""Conductor's scripted checks of a new local profile. No simulated progress or accounts.
Run on an empty output folder. Uses only an archived page in offline Chromium.
"""
from pathlib import Path
import sys,shutil
from playwright.sync_api import sync_playwright
here = Path(__file__).resolve().parent
out = Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
guest = here.parent/'2026-12-21-rewrite'/'KIS-Cadet.html'
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    p = b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(18000)
    p.route('**/*',lambda r:r.fulfill(path=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8315/kis-dev/',timeout=90000)
    def tap(label):
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(400)
    def note(name):
        p.wait_for_timeout(650)
        print(name,' | '.join(p.locator('body').inner_text().splitlines()),flush=True)
        p.screenshot(path=out/(name+'.jpg'),quality=88)
    def dismiss():
        for _ in range(6):
            if not p.locator('#cardok').is_visible():return
            p.tap('#cardok')
            p.wait_for_timeout(400)
    tap('Cadet 4')
    tap('Skip')
    note('naming')
    tap('Later')
    dismiss()
    note('later')
    p.tap('#moreBtn')
    p.tap('#m_mission')
    note('mission')
    p.reload(timeout=90000)
    dismiss()
    note('return')
    p.tap('#moreBtn')
    p.tap('#m_ship')
    note('ship')
    p.set_viewport_size(dict(width=844,height=390))
    note('wide-ship')
    def visible_ship_tab():
        print('My Ship tab visibility at centre and panel scroll ancestors',p.locator('#m_ship').evaluate("""el=>{
          const r=el.getBoundingClientRect(),c=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
          const parents=[];
          for(let a=el.parentElement;a;a=a.parentElement){
            if(a.scrollHeight>a.clientHeight+1)parents.push([a.id||a.className,a.scrollTop,a.scrollHeight-a.clientHeight]);
          }
          return {top:r.top,bottom:r.bottom,center:!!c&&el.contains(c),parents}
        }"""))
    visible_ship_tab()
    p.mouse.move(410,242)
    p.mouse.wheel(0,-500)
    note('scroll-up')
    visible_ship_tab()
    p.mouse.wheel(0,500)
    note('scroll-down')
    visible_ship_tab()
    if errors:raise RuntimeError(errors)
    b.close()
