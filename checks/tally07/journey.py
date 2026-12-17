"""Local end-to-end job check on trusted Tally code. Use a fresh Chromium profile.
Bypasses walks, dialogue selection and card popups. Reads generated answers from the game.
No win function or completion flag is invoked by this script.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,os
integrated=os.environ.get('GMQ_INTEGRATED')=='1'
game=Path(sys.argv[1]);seed=int(sys.argv[2]) if len(sys.argv)>2 else 1
images=Path(os.environ.get('GMQ_IMAGES','ref'));errors=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-gpu','--disable-software-rasterizer'])
 t=b.new_page(viewport={'width':1180,'height':745},has_touch=True)
 t.on('pageerror',lambda error:errors.append(str(error)))
 def route(r):
  a=(images/'tally' if '/tally/' in r.request.url else images)/r.request.url.split('?')[0].split('/')[-1]
  if not a.is_file() and a.suffix=='.jpg':a=a.with_suffix('.webp')
  if r.request.resource_type=='document':r.fulfill(path=game,content_type='text/html')
  elif a.is_file():r.fulfill(path=a)
  else:r.abort()
 t.route('**/*',route)
 t.set_default_timeout(7500)
 t.goto('http://localhost:8492/next/' if integrated else 'http://localhost:8492/tally-demo/',timeout=15000)
 e=t.evaluate
 def tap(x):t.locator(x).first.tap()
 def num(x,n):t.locator(x).fill(str(n))
 def job(r,fn):
  e("()=>{if(widget)tjClose();TS().room='"+r+"';"+fn+";}")
 def img(f):
  if os.environ.get('PROOF'):
   t.wait_for_timeout(160);t.screenshot(path=f+'.png')
 def pos(sel,y,x=None):
  a=e("""([s,x,y])=>{let a=document.querySelector(s),m=a.getScreenCTM(),u=a.getBBox();let p=new DOMPoint(x??u.x+u.width/2,y).matrixTransform(m);return [p.x,p.y]}""",[sel,x,y]);t.touchscreen.tap(*a)
 def done(n):
  d=e("TJ().done");print(n,d,errors,flush=True)
  assert d.get(n),(n,e("document.body.innerText.slice(-550)"),errors)
 def dt(x):tap('[data-t="'+str(x)+'"]')
 def nextjob():tap('#tjdone')
 try:
  e('READ.on=false;window.GMQ_NO_CARDPOP=true')
  if integrated:
   e('skipIntro();S.storyTold=true;goStardust()')
  else:
   tap('#cadpick button')
  t.wait_for_timeout(420)
  e('TS().seed='+str(seed))
  def start_power():
   if seed==66:
    job('power', "Object.assign(TS(),{x:900,y:520});tShow();tArrive('power','control');tCues()")
    t.locator('#toy [data-tb]').filter(has_text='Keep exploring').first.tap()
    # This label is a drawing over the board. Tap the underlying room with its screen coordinates.
    t.wait_for_timeout(400)
    box=t.locator('.powerTarget').first.bounding_box()
    assert box and box['width']>40
    t.touchscreen.tap(box['x']+box['width']/2,box['y']+box['height']*.2)
   else:
    job('power',"caseTap('board')")
   tap('#reportNow')
   t.locator('#toy [data-tb]').filter(has_text='glowing red').first.tap()
   assert e("tjJ4Asked()&&tActiveLead().job==='j4'")
  if seed==66:
   assert e("!tjJ4Asked() && tLeadChoices().some(x=>x.job==='j4')")
   start_power()
   assert not t.locator('.powerTarget').count()
   job('control',"caseTap('thermo')")
   assert t.locator('#tjn').is_visible() and not e("TJ().done.j2||TJ().done.j3")
  job('docking','tBook()');tap('#tjleave')
  e('tReport07()')
  assert 'The pilot felt a pull' not in t.locator('#toy').inner_text()
  job('docking','tjJ2Start()')
  v=e('tjNums()')
  pilots=e('tjPilots()')
  for i,pilot in enumerate(pilots['entries']):
   if i and i%6==0:dt('tjnext')
   dt('read'+str(i+1))
   dt('ta'+str(pilot))
  img('landings');nextjob()
  for i,n in enumerate(pilots['visits']):
   for _ in range(n//2):dt('sa'+str(i))
  nextjob();img('callpilots')
  chosen=pilots['leader'];tap('#pilot'+str(chosen))
  num('#tjn',pilots['visits'][chosen]);tap('#callPilot');done('j2')
  assert e('TJ().j2.call.name===T_PILOTS[tjPilots().leader]')
  job('hangar','tjJ3Start()');k=v['pull'];tap('#tjd'+str(k));num('#logFuel',v['fuel'][k]);num('#logKm',v['dist'][k]);img('log6')
  tap('#sendLog');done('j3')
  e("tReport07()")
  t.locator('#toy [data-tb]').filter(has_text='The pilot felt a pull').first.tap()
  assert e("TJ().report07==='pilot'")
  if seed!=66:start_power()
  rooms=e('TJROOMS');w=e('tjWarm()')
  for i,(_,r,_) in enumerate(rooms):
   job(r,'tjTherm("'+r+'")');num('#tjn',w['temp'][i]);tap('#tjok');tap('#tjleave')
  job('control','tjChart()')
  for i,x in enumerate(w['temp']):pos('[data-t="b'+str(i)+'"]',280-250*x/36)
  nextjob()
  assert e('TJ().j4.chartOk')
  i=w['bad'];r=rooms[i][1];job(r,'tjTherm("'+r+'")')
  for _ in range(w['off']):tap('#tjdown' if e('tjWarmOf(tjWarm().bad).hot') else '#tjup')
  tap('#tjset');job('power','tjLever()');done('j4')
  job('power','tjJ5Start()');power=e('tjNums2().power')
  for i in sorted(range(5), key=lambda x:-power[x])[:2]:pos('[data-t="p'+str(i)+'"]',306)
  nextjob();num('#tjn',sum(sorted(power)[-2:])-60);tap('#tjok');done('j5')
  e('window._clock=window.setInterval;window.setInterval=(fn,n)=>window._clock(fn,[2200,3000].includes(n)?10:n)')
  job('listening','tjJ6Start()')
  tap('#tjplay');t.wait_for_timeout(610)
  for i,n in enumerate(e('tjNums2().stars')):
   for _ in range(n):dt('ta'+str(i))
  nextjob()
  for i,n in enumerate(e('tjNums2().stars')):
   for _ in range(n//2):dt('da'+str(i))
  nextjob();done('j6')
  def radio():
   job('listening','tjJ13Start()')
   for x,y in e('tjNums5().dots.slice(-2)'):pos('[data-t="grid"]',470-44*y,50+44*x)
   done('j13');tap('#tjleave')
  if seed==1:radio()
  job('sickbay',"tGive('firstaid')")
  job('observatory','tChief()');job('observatory','tNokKit()');job('food','tChief()')
  job('food','tjJ7Start()')
  for categories in [e('tjNums3().packs.map(p=>TFOOD[p][1])'),e('tjNums3().months.map(m=>m>3?1:0)')]:
   for j,g in enumerate(categories):dt('p'+str(j));dt('b'+str(g))
   nextjob()
  done('j7')
  def galley():
   job('galley','tjJ8Start()')
   tap('#tjk'+str(e('TJ8A.indexOf(tjWarm().fell)')));num('#tjn',w['by']);tap('#tjok');done('j8')
  if seed!=1:galley()
  job('food','tjJ9Start()');img('fresh6');num('#tjn',e('tjCheckFresh(tjNums3()).limit'));tap('#tjok')
  rate,packed=e("(()=>{const v=tjNums3(),a=tjCheckFresh(v);return [a.rate,a.limit]})()")
  num('#tjn',rate*5*3);tap('#tjok')
  num('#tjn',rate*5*3-packed);tap('#tjok')
  assert e("TJ().j9.step==='pack'&&document.querySelector('.tGoal').innerText.includes('5 people')")
  plan=e("""()=>{const v=tjNums3();return v.packs.map((p,j)=>{const g=TFOOD[p][1],n=v.need[g],a=v.packs.findIndex(id=>TFOOD[id][1]===g&&!TFOOD[id][2]),f=2*n-v.stock[a];return TFOOD[p][2]?[f,0]:[n-f,n]})}""")
  for c in range(2):
   if c:dt('c1')
   for j,pair in enumerate(plan):num('#tjq'+str(j),pair[c])
  nextjob()
  for c in range(2):
   for g,n in enumerate(e('tjNums3().need')):num('#tjt'+str(c)+str(g),n)
  nextjob();tap('#tjwin');done('j9')
  job('hangar','tjGauges()')
  for j,g in enumerate(w['tanks']):
   cap=[200,50,20][j]
   num('#tjn',cap*g['k']//g['b']);tap('#tjok')
   num('#tjn',g['need']);tap('#tjok')
  tap('#tjleave');job('fuel','tjPump()')
  for j,g in enumerate(w['tanks']):
   num('#tjp'+str(j),g['need']);tap('#tjgo')
  done('j12')
  if seed==1:galley()
  else:radio()
  assert e('tjLaunchReady()')
  job('hangar','tjLaunch()');tap('#cPull');img('course6');tap('#plot2')
  for k in range(7):
   if k==3:
    img('welcome6')
    if seed!=1:
     t.reload();t.wait_for_timeout(460);e('window.GMQ_NO_CARDPOP=true;READ.on=false;tjLaunch()');assert e('TJ().flight.step===3')
   if k==5:img('home6')
   tap('#tjgo')
  done('launch')
  # Test the real embedded game and its parent return path with computer choices.
  before=e("batLeft()")
  job('common','tjChiefGame()')
  t.wait_for_timeout(500)
  f=next(x for x in t.frames if x!=t.main_frame and x.evaluate("!!window.GMQB"))
  assert f.evaluate('GMQB.own.foe.name')=='Chief Nok'
  f.locator('#ogo').tap()
  f.wait_for_function('!!GMQB.U.S')
  state=f.evaluate('''()=>{let {B,U}=GMQB;for(let n=0;n<300&&!U.S.over;n++)B.autoRound(U.S);
    if(!U.S.over)throw Error('Did not finish');
    GMQB.endRound();return [U.S.log.length,U.S.over.winner,U.S.start.lvl2]}''')
  f.locator('#goback').tap(timeout=12000)
  t.wait_for_function("TJ().cgPlayed===1 && !GMQBattleOwn.isOpen()")
  print('Nok game',state,'before',before,'after',e("batLeft()"))
  assert e("batLeft()")==before
  assert e("S.cards.filter(c=>c.id==='U-EC').length===1 && TJ().done.launch && !GMQBattleOwn.isOpen() && S.log.some(x=>x.what==='A game of cards with Chief Nok')") and not errors
  assert e("S.cards.filter(c=>c.id==='U-EC').length===1") and not errors
  print('PASS',seed)
 except:
  print(errors,e('document.body.innerText.slice(-510)'),flush=True);t.screenshot(path='problem'+str(seed)+'.png');raise
 finally:b.close()
