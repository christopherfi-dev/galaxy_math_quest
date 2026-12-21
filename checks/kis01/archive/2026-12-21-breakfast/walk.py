"""Additional checks with moving crew on the private preview."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
base=Path(__file__).resolve().parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
 errors=[]
 p.on('pageerror',lambda error:errors.append(str(error)))
 r=p.goto('http://localhost:3000/kis-breakfast/',timeout=90000)
 assert r.status==200 and p.request.get(r.url).body()==(base/'Breakfast.html').read_bytes()
 e=p.evaluate
 p.wait_for_timeout(1000)
 e('''()=>{
   window.walkErrors=[];
   window.louY=new Set();
   function test(){
    const a=rehearsal.engine,s=TS();
    if(s.room==='ks_mess'){
     const r=a.ROOMS[s.room],m=a.matesAt().find(m=>m.id==='worker');
     if(m){louY.add(m.y);if(!a.walkable(r,m.x,m.y))walkErrors.push(['Lou',m.x,m.y]);}
     if(!a.walkable(r,s.x,s.y))walkErrors.push(['player',s.x,s.y]);
    }
    requestAnimationFrame(test)
   }
   test()
 }''')
 def wait():
  p.wait_for_timeout(330)
  for _ in range(230):
   if e('!rehearsal.engine.walking && !rehearsal.engine.busy'):break
   p.wait_for_timeout(75)
  else:raise AssertionError('timed out')
  p.wait_for_timeout(350)
  assert not errors,errors
 def tap(x,y):
  a,c=e('''([x,y])=>{const b=document.querySelector('.rm-stage').getBoundingClientRect();
    return [b.x+x*b.width/2000,b.y+y*b.height/1125]}''',[x,y])
  assert 0<a<1024 and 0<c<768,(a,c)
  p.touchscreen.tap(a,c)
  wait()
 assert e("TS().room==='ks_mess' && TS().layout===3")
 print('Served bytes match. Clean guest opened in Dining Hall.')
 tap(750,1040)
 assert e("TS().room==='ks_mess'")
 tap(1660,752)
 assert e("TS().room==='ks_mess'")
 tap(261,555)
 assert e("TS().room==='ks_engine'")
 e("rehearsal.engine.tapSpot('engine_mess')")
 wait()
 assert e("TS().room==='ks_mess'")
 print('Bottom wall and near side floor stay in room. Centre of west passage works.')
 p.tap('.deck-zoom:not(#deckMap)')
 p.wait_for_timeout(900)
 tap(226,750)
 assert e("TS().room==='ks_engine'")
 print('Low west passage at zoom goes to Engine Bay.')
 e("rehearsal.engine.tapSpot('engine_mess')")
 wait()
 assert e("TS().room==='ks_mess'")
 print('Walking samples',e('louY.size'), 'distinct Lou heights. Bad feet',e('walkErrors.slice(0,2)'))
 assert e('walkErrors.length===0 && louY.size>=3')
 print('Local save keys',e("Object.keys(localStorage).filter(k=>k.includes('breakfast'))"))
 assert e("!Object.keys(localStorage).some(k=>k.includes('kis-connected')||k.includes('kis-cadet-')||k.includes('kis-arrival-'))")
 b.close()
