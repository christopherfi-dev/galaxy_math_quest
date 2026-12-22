"""Exercise Scout with an existing Fuel mark. --old returns from a finished pre-card chart."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('checked' if '--retest' in sys.argv else 'saved' if old else 'final' if '--final' in sys.argv else 'release')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-fuel-log'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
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
  while e('READ.open'):p.tap('#cardok');p.wait_for_timeout(300)
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)
 before=e("""()=>{
   for(const task of ['calib','battle','grid','core','species','starmap','racks','target','drones','fuel']){
     S.done[task]=true;
     const id=GMQCards.starterNext(rnd(2147483647),S.cards,GMQCards.starter().size-S.cards.length,11);
     const card=GMQCards.record(id,'Pilot test',{st:1,task});
     delete card.unseen; S.cards.push(card);
   }
   S.parts=['Engine Core','Shield','Weapons'];S.pvN=3;
   S.pv={Shield:{i:2,n:1,how:'draw'},'Engine Core':{i:1,n:2,how:'safe'},Weapons:{i:3,n:3,how:'draw'}};
   S.ship='Comet';save();
   return [S.cards,S.pv,S.parts];
 }""")
 walk('dock_nav');capture('nav')
 if not old:
  walk('sal');tap('What about Scout?');capture('clue');tap('Leave')
 walk('hop');tap('Look closer')
 issues=[]
 def view(label):
  if old:return
  for w,h in [(320,533),(390,625),(768,1024),(820,1180),(1024,704),(1180,820)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(150)
   d=p.locator('#closeLook').evaluate('d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,d.scrollTop]')
   print(label,w,h,d)
   if w in (320,390,768,1024) or max(d)>1:p.screenshot(path=out/f'{label}-{w}.jpg',quality=86)
   if max(d)>1:issues.append((label,w,h,d))
   assert not errors,errors
 def hit(k):p.locator('[data-sig="'+k+'"]').tap()
 def point(x,y):p.locator(f'.sigGrid [data-point="{x},{y}"]').tap()
 view('brief');hit('open')
 plan=e('rehearsal.story.signalLog.signals')
 for i,(x,y) in enumerate(plan):
  if not i:
   point(9,8);view('wrong');hit('help');point(x,0);view('column')
   tap('Back to the room');walk('hop');tap('Keep tracing')
   assert e('rehearsal.story.signalLog.across')
  assert not e('S.done.hop')
  if i==2:view('third')
  point(x,y)
  if i<len(plan)-1:hit('next')
 view('star');capture('end')
 saved=e('rehearsal.story.signalLog')
 if old:
  tap('Back to the room');capture('before')
  assert not e('S.done.hop')
  game=here/'KIS-Cadet.html'
  p.reload(timeout=90000);p.wait_for_timeout(1400)
 else:
  assert '2 of 3' in p.locator('.sigCredit').inner_text()
  hit('collect');p.wait_for_timeout(350)
 capture('news')
 assert e('S.done.hop && S.cards.length===11')
 news=e('READ.q.flat().join(" ")')
 if old:assert 'Patternox' in news and 'bring Scout home' in news
 else:assert 'battle card' in news and 'bring Scout home' not in news
 collect();capture('room')
 assert 'Where did Scout' not in p.locator('#log').inner_text()
 assert before==e('[S.cards.slice(0,10),S.pv,S.parts]')
 assert e('S.log.filter(l=>l.task==="hop"&&l.help&&l.misses===1).length===1')
 assert saved==e('rehearsal.story.signalLog')
 print('PASS Navigation 2 of 3, saved map and card 11, previous cards and parts intact')
 p.reload(timeout=90000);p.wait_for_timeout(1250)
 walk('hop');tap('Look back');view('return')
 assert not p.locator('[data-sig=collect]').count()
 assert 'bring Scout home' in p.locator('.sigEnding').inner_text()
 hit('log');view('trail');hit('log')
 tap('Back to the room');capture('again')
 assert saved==e('rehearsal.story.signalLog') and e('S.cards.length===11')
 assert 'Where did Scout' not in p.locator('#log').inner_text()
 assert not errors,errors
 print('Scroll measurements over one pixel',issues)
 assert not issues,issues
 print('PASS upgrade' if old else 'PASS final')
 b.close()
