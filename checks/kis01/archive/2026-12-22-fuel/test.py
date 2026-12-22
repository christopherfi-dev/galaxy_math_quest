"""Fuel on a touch screen. --old upgrades a flight plan from before Navigation awards."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('saved' if old else 'final' if '--final' in sys.argv else 'release')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-coding-finish'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
 p.route('**/*',lambda r:r.fulfill(path=game) if r.request.resource_type=='document' else r.abort())
 p.goto('http://localhost:8964/galaxy_math_quest/kis-dev/',timeout=90000)
 p.set_default_timeout(25000)
 e=p.evaluate
 def capture(name):
  p.screenshot(path=out/(name+'.jpg'),quality=88)
  print(name,p.locator('body').inner_text()[-480:])
  assert not errors,errors
 def tap(name):
  p.get_by_role('button',name=name,exact=True).tap()
  p.wait_for_timeout(300)
 def walk(key):
  if key=='sal':
   p.touchscreen.tap(*e("""()=>{
    const m=rehearsal.engine.matesAt().find(m=>m.id==='worker'),b=document.querySelector('.rm-stage').getBoundingClientRect();
    return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125];
   }"""))
  else:e('id=>rehearsal.engine.tapSpot(id)',key)
  p.wait_for_timeout(400)
  for _ in range(180):
   if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
   p.wait_for_timeout(100)
  p.wait_for_timeout(430)
 tap('Cadet 1');tap('Skip');tap('Later')
 while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(350)
 def collect():
  p.wait_for_timeout(900)
  if e('READ.open'):p.tap('#cardok')
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)
 walk('dock_nav');walk('fuel');capture('brief');tap('Test routes')
 desk=p.locator('.fuelDesk')
 bad=[]
 def view(label):
  if old:return
  for w,h in [(390,625),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(160)
   d=p.locator('#closeLook').evaluate('d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop]')
   print(label,w,h,d)
   if w in (390,768,1024) or max(d)>1:p.screenshot(path=out/f'{label}-{w}.jpg',quality=86)
   if max(d)>1:bad.append((label,w,h,d))
   assert not errors,errors
 def hit(action):desk.locator('[data-fuel="'+action+'"]').tap()
 def num(n):
  for k in str(n):hit('digit'+k)
  hit('check')
 view('routes')
 routes=e('rehearsal.story.fuelPlan.routes')
 land=[]
 for i,r in enumerate(routes):
  hit('route'+str(i));tank=100
  if i==0:
   hit('decidefalse');view('retry')
  for j,c in enumerate(r['cost']):
   if tank<c:
    hit('decidefalse');num(c-tank)
    hit('decidetrue')
    hit('decidefalse')
    break
   hit('decidetrue')
   if i==0 and j==0:
    num(999);view('wrong')
    for _ in range(3):hit('erase')
    hit('help');view('help')
   tank-=c;num(tank)
   if j==1:
    if not land:view('pump')
    tank+=r['add'];num(tank)
  else:
   land.append((tank,i))
   hit('decidetrue')
  assert not e('S.done.fuel')
  if i==0:view('filed')
 assert len(land)==2
 view('compare');hit('route'+str(min(land)[1]));view('smaller')
 assert not e('S.done.fuel')
 hit('route'+str(max(land)[1]));capture('done')
 if old:
  assert not e('S.done.fuel')
  game=here/'KIS-Cadet.html'
 else:
  view('won')
  assert e('S.done.fuel&&S.cards.length===1')
 p.reload(timeout=90000);p.wait_for_timeout(1250);capture('return')
 collect()
 assert e('S.cards.length===1&&S.cards[0].task==="fuel"&&S.done.fuel&&S.parts.length===0')
 assert e('S.log.filter(l=>l.task==="fuel"&&l.help&&l.misses>=4).length===1')
 first=e('[S.cards,S.log,rehearsal.story.fuelPlan]')
 walk('fuel');tap('Look back');view('again')
 assert not desk.locator('.fuelClaim').count()
 tap('Back to the room')
 walk('fuel');tap('Try a new map');hit('route0');hit('decidetrue');hit('digit2')
 tap('Back to the room');p.reload(timeout=90000);p.wait_for_timeout(950)
 walk('fuel');tap('Resume practice')
 assert desk.locator('output').inner_text()=='2'
 assert e('[S.cards,S.log,rehearsal.story.fuelPlan]')==first
 print('Saved card, plan and practice. Scroll issues:',bad)
 assert not bad,bad
 print('PASS upgrade' if old else 'PASS final')
 b.close()
