"""Exercise the last Navigation task with eleven synthetic marks. --old finishes on the previous guest."""
from itertools import combinations
import re
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/('upgrade' if old and '--retest' in sys.argv else 'checked' if '--retest' in sys.argv else 'saved' if old else 'final' if '--final' in sys.argv else 'release')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':820,'height':1180},is_mobile=True,has_touch=True,offline=True,reduced_motion='reduce' if old else 'no-preference')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-scout'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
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
   for(const task of ['calib','battle','grid','core','species','starmap','racks','target','drones','fuel','hop']){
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
 p.reload(timeout=90000);p.wait_for_timeout(1200)
 assert e('S.cards.length===11')
 walk('dock_nav');capture('nav')
 if not old:
  walk('sal');capture('sal');tap('Cargo lift');capture('stars');tap('Leave')
 walk('cargo')
 if not old:
  capture('brief');tap('Load the lift')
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
 view('lift')
 weights=[int(re.search('[0-9]+',t)[0]) for t in p.locator('.cl-rack button b').all_inner_texts()]
 print('weights',weights)
 loads=[set(c) for c in combinations(range(11),7) if sum(weights[i] for i in c)==30]
 def select(c):
  current=set(e('rehearsal.story.load||[]'))
  for i in list(current-c)+list(c-current):p.locator(f'[data-crate="{i}"]').tap()
 def total(value):
  for k in str(value):p.locator(f'[data-unit="{k}"]').tap()
  tap('Weigh')
 if not old:
  tap('Help');view('help')
  for stars in (set(),{5},{7}):
   select(next(c for c in loads if c&{5,7}==stars));total(30)
   assert e('!S.done.cargo&&!rehearsal.story.loaded&&S.cards.length===11')
   capture('missing'+str(sum(stars)))
 select(next(c for c in loads if {5,7}<=c))
 if not old:
  total(29);view('wrong')
 total(30)
 assert e('rehearsal.story.loaded')
 if old:
  capture('previous')
  game=here/'KIS-Cadet.html'
  p.reload(timeout=90000);p.wait_for_timeout(1400);capture('recovered')
 else:
  view('loaded');tap('Collect my battle card')
 collect();capture('card')
 assert e("S.cards.length===12&&S.cards[11].task==='cargo'&&S.done.cargo&&S.log.filter(l=>l.task==='cargo').length===1")
 assert before[0]==e('S.cards.slice(0,11)')
 assert '30 t' in p.locator('[data-prop=cargo]').first.text_content()
 walk('cargo');capture('revisit');tap('Leave')
 walk('sal');capture('offer');tap('Choose my Navigator');capture('choice')
 assert p.locator('[data-coach=challenge]').count()==0
 assert p.locator('#coach [data-shield]').count()==4
 for i in range(4):
  part=p.locator(f'#coach [data-shield="{i}"]')
  part.tap()
  assert part.get_attribute('aria-pressed')=='true'
  print(i,p.locator('#coach .rae-read').inner_text())
 capture('compare')
 tap('Take Standard' if old else 'Lucky Draw');pick=e('S.kisNavigation.choice')
 if not old:
  capture('spin')
  assert p.locator('#coach #pvcard').is_hidden()
  p.locator('[data-coach=carry]').wait_for(timeout=32000)
  capture('result');tap('Watch again')
  p.set_viewport_size({'width':768,'height':1024});p.wait_for_timeout(500);capture('spin-portrait')
  assert p.locator('#coach #pvcard').is_hidden()
 p.locator('[data-coach=carry]').wait_for(timeout=32000)
 assert pick==e('S.kisNavigation.choice')
 tap('Back to the bay');walk('nav_dock');walk('calib')
 capture('ship');tap('Add Navigator');capture('mounted')
 assert '4 of 5' in p.locator('.kis-test').inner_text()
 tap('Check my route');capture('route');tap('Leave')
 p.reload(timeout=90000);p.wait_for_timeout(1100);capture('four')
 assert before[0]==e('S.cards.slice(0,11)')
 assert e("S.cards.length===12&&S.pvN===4&&S.pv.Shield.i===2&&S.pv['Engine Core'].i===1&&S.pv.Weapons.i===3&&S.pv.Navigation.i===S.kisNavigation.choice.i")
 assert p.locator('[data-prop=calib] .mounted-navigator').count()==1
 assert not issues,issues
 print('PASS 12 cards, 4 parts, Navigator',pick)
 b.close()
