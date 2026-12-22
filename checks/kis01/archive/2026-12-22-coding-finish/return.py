"""Regression with a synthetic returning pilot with 8 cards, 2 parts and both stars."""
from pathlib import Path
import shutil,sys
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
old='--old' in sys.argv
out=here/'return'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':1024,'height':768},is_mobile=True,has_touch=True,offline=True,reduced_motion='no-preference')
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 game=here.parent/'2026-12-22-target'/'KIS-Cadet.html' if old else here/'KIS-Cadet.html'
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
  if key=='nia':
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
 walk('dock_shield');walk('shield_weapons')
 def collect():
  p.wait_for_timeout(900)
  if e('READ.open'):p.tap('#cardok')
  p.locator('#gmqc-add').tap(timeout=30000)
  p.wait_for_timeout(1000)
 prior=e("""()=>{
   for(const task of ['calib','battle','grid','core','species','starmap','racks','target']){
     S.done[task]=true;
     const id=GMQCards.starterNext(rnd(2147483647),S.cards,GMQCards.starter().size-S.cards.length,11);
     const card=GMQCards.record(id,'Pilot test',{st:1,task});
     delete card.unseen; S.cards.push(card)
   }
   S.parts=['Shield','Engine Core'];S.pvN=2;
   S.pv={Shield:{i:2,n:1,how:'draw'},'Engine Core':{i:1,n:2,how:'safe'}};
   S.ship='Comet';save();
   const key='kis-cadet-story-01',story=rehearsal.story;
   story.cannon={open:true,tested:true};kisTab.store(key,JSON.stringify(story));
   return S.cards;
 }""")
 p.reload(timeout=90000);p.wait_for_timeout(1400)
 capture('return');collect()
 assert e("S.cards.length===9&&S.cards[8].task==='drones'") and prior==e('S.cards.slice(0,8)')
 walk('nia');tap('Choose my Weapons')
 assert p.locator('[data-coach=challenge]').count()==0
 tap('Lucky Draw');pick=e('S.kisWeapons.choice')
 capture('spin')
 assert p.locator('#coach #pvcard').is_hidden()
 p.locator('[data-coach=carry]').wait_for(timeout=32000)
 capture('result')
 tap('Watch again')
 p.set_viewport_size({'width':768,'height':1024});p.wait_for_timeout(500);capture('spin-portrait')
 assert p.locator('#coach #pvcard').is_hidden()
 p.locator('[data-coach=carry]').wait_for(timeout=32000)
 assert pick==e('S.kisWeapons.choice')
 tap('Back to the bay');walk('weapons_shield');walk('shield_dock');walk('calib')
 capture('ship');tap('Add Weapons');capture('mounted')
 assert '3 of 5' in p.locator('.kis-test').inner_text()
 tap('Test my Weapons');p.wait_for_timeout(500);capture('lights')
 tap('Leave')
 p.reload(timeout=90000);p.wait_for_timeout(1100)
 capture('three')
 assert prior==e('S.cards.slice(0,8)')
 assert e("S.cards.length===9&&S.pvN===3&&S.pv.Shield.i===2&&S.pv['Engine Core'].i===1&&S.pv.Weapons.i===S.kisWeapons.choice.i")
 assert p.locator('[data-prop=calib] .mounted-cannon').count()==2
 print('PASS 9 cards, 3 parts, 1 draw',pick)
 b.close()
