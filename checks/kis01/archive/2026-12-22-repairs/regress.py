"""KIS-07 and KIS-09. Offline touch checks with a synthetic returning pilot."""
import json,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
saved=json.loads((here.parent/'2026-12-21-fresh-review/tools/before_grid.json').read_text())
key=next(k for k in saved if k.startswith('gmq-'))
pilot=json.loads(saved[key])
pilot['tally'].update(room='ks_mess',x=1000,y=840)
pilot['done']['core']=True
pilot['cards'].append(dict(pilot['cards'][0],task='core',why='For matching every plug to a socket in Engine Bay.'))
pilot['kisLastPart']='Engine Core'
saved[key]=json.dumps(pilot)
saved['kis-cadet-story-01']=json.dumps(dict(json.loads(saved['kis-cadet-story-01']),room='mess'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1180,'height':820},has_touch=True,offline=True)
 p.route('**/*',lambda r:r.fulfill(path=here/'KIS-Cadet.html') if r.request.resource_type=='document' else r.abort())
 p.add_init_script("if(!localStorage.length) for(const [k,v] of Object.entries("+json.dumps(saved)+"))localStorage.setItem(k,v)")
 p.goto('http://localhost:8964/flight/',timeout=120000)
 p.set_default_timeout(20000)
 def arrival(room):
    for _ in range(160):
        if p.evaluate('room=>TS().room==="ks_"+room && !rehearsal.engine.busy && !rehearsal.engine.walking',room):return
        p.wait_for_timeout(100)
    raise AssertionError((room,p.locator('body').inner_text()[:300]))
 def check():
    arrival('mess')
    text=p.locator('#nextLead').inner_text()
    print(text)
    assert 'Shield 2 of 3' in text and 'Engine 1 of 3' in text
    print(p.evaluate('[rehearsal.story.shuttleRepair.phase,rehearsal.story.shieldPractice.grid.step,S.cards.map(c=>c.task)]'))
    assert p.evaluate("rehearsal.story.shuttleRepair.phase==='tested' && rehearsal.story.shieldPractice.grid.step===2 && S.cards.filter(c=>c.task==='calib'||c.task==='battle').length===2")
 check()
 p.reload(timeout=120000)
 check()
 p.locator('#trailBtn').tap()
 print(p.locator('#mission').inner_text())
 assert 'Shield 2 of 3' in p.locator('#mission').inner_text()
 p.touchscreen.tap(560,470)
 p.wait_for_timeout(1700)
 print(p.locator("body").inner_text()[:500])
 for x,y,room in [(75,320,'engine'),(1095,320,'survey'),(150,220,'engine'),(1030,220,'survey')]:
    p.touchscreen.tap(x,y)
    arrival(room)
    print('PASS',x,y,room)
    p.wait_for_timeout(2200)
    u,v=p.evaluate("""room=>{
      const [x,y,r,b]=rehearsal.world.here(room+'_mess').box;
      const rect=document.querySelector('.rm-stage').getBoundingClientRect();
      return [rect.left+rect.width*(x+r)/4000,rect.top+rect.height*(y+b)/2250];
    }""",room)
    print('return',u,v,p.locator('body').inner_text()[:250]);p.screenshot(path=str(here/(room+'.jpg')))
    p.touchscreen.tap(u,v)
    check()
    p.wait_for_timeout(1800)
 for x in [16,1984,500,1500]:
    assert not p.evaluate("x=>['mess_engine','mess_survey'].some(k=>rehearsal.world.here(k).hit(x,530))",x)
 print('PASS wall exclusions, return trips, both totals and old Shield draft')
 b.close()
