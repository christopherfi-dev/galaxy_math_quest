"""Repeat KIS-05 from the original two-card synthetic guest."""
import json,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
saved=json.loads((here.parent/'2026-12-21-fresh-review/tools/before_grid.json').read_text())
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1180,'height':820},has_touch=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html') if r.request.resource_type=='document' else r.abort())
 p.add_init_script("if(!localStorage.length) for(const [k,v] of Object.entries("+json.dumps(saved)+"))localStorage.setItem(k,v)")
 p.goto('http://localhost:8964/flight/',timeout=120000)
 p.set_default_timeout(18000)
 p.locator('#trailBtn').tap()
 assert p.evaluate("MENU.open==='mission'")
 p.touchscreen.tap(600,405)
 p.wait_for_timeout(2500)
 assert p.evaluate('!MENU.open && !document.body.dataset.tray')
 def tap(name):
    p.get_by_role('button',name=name,exact=True).tap()
    p.wait_for_timeout(350)
 x,y=p.evaluate("""()=>{
   const [x,y,r,b]=rehearsal.world.here('grid').box;
   const rect=document.querySelector('.rm-stage').getBoundingClientRect();
   return [rect.left+rect.width*(x+r)/4000,rect.top+rect.height*(y+b)/2250];
 }""")
 p.touchscreen.tap(x,y)
 tap('Keep practising')
 tap('1')
 tap('Start backup')
 tap('Back to Shield Bay')
 p.wait_for_timeout(2400)
 print(p.evaluate('[MENU.open,widget?.kind,READ.open,S.done,S.kisShield,GMQCards.isOpen(),document.body.innerText.slice(-450)]'))
 p.locator('#cardok:enabled').wait_for(state='visible')
 print(p.locator('#cardtext').inner_text(),p.locator('#nextLead').inner_text())
 assert '3 of 3' in p.locator('#cardtext').inner_text()
 assert 'Shield 3 of 3' in p.locator('#nextLead').inner_text()
 p.locator('#cardok').tap()
 p.locator('#gmqc-add').wait_for(state='visible')
 p.screenshot(path=str(here/'reward.jpg'))
 p.locator('#gmqc-add').tap()
 p.wait_for_timeout(1000)
 cards=p.evaluate('S.cards.map(c=>c.id)')
 assert len(cards)==3 and p.evaluate('GMQCards.unseen(S.cards).length===0')
 p.reload(timeout=120000)
 assert cards==p.evaluate('S.cards.map(c=>c.id)')
 print('PASS third card visible before reload, identical three cards on return')
 b.close()
