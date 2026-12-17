"""Synthetic class on an isolated, in-memory copy of the PHP API. Never contacts a school server."""
import json,subprocess,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
game=Path(sys.argv[1]).read_text()
key='gmq-station-sketch-v6' if os.environ.get('GMQ_INTEGRATED')=='1' else 'trail-demo-gmq-station-sketch-v6'
src=Path(sys.argv[2])
art=Path(os.environ.get("GMQ_IMAGES","ref"))
base=json.loads(json.loads(Path(sys.argv[3]).read_text())['trail-demo-gmq-station-sketch-v6'])
base['tally'].update(room='common',x=970,y=830)
base['done'].update(dict.fromkeys('battle grid calib core species starmap drones racks target fuel hop cargo board alloc blocks'.split(),True))
base['tally']['jobs'].pop('cardSeat',None)
bridge=subprocess.Popen(['node',str(Path(__file__).with_name('php-test')/'test.mjs'),str(src),'--bridge'],stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
def call(token,body):
 bridge.stdin.write(json.dumps(dict(token=token,body=body))+'\n');bridge.stdin.flush()
 reply=bridge.stdout.readline()
 assert reply,body['action']
 r=json.loads(reply)
 if not r.get('ok'):print('API',body['action'],r.get('error'),flush=True)
 return r
sessions=[]
steps=[]
errors=[]
def route(r):
 req=r.request
 if req.url.endswith('/test.php'):
  body=req.post_data_json;steps.append(body['action']);reply=call(req.headers.get('x-gmq-session',''),body)
  r.fulfill(json=reply,status=200 if reply.get('ok') else 409);return
 name=req.url.partition('?')[0].split('/')[-1];a=(art/'tally'/name) if '/tally/' in req.url else art/name
 if req.resource_type=='document':r.fulfill(body=game,content_type='text/html')
 elif a.is_file():r.fulfill(path=a)
 else:r.abort()
def boot(b,name):
 base["packSeed"]=4524+len(sessions)
 t=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
 t.set_default_timeout(8500)
 t.route('**/*',route)
 t.on('pageerror',lambda e:errors.append(str(e)))
 t.add_init_script("window.GMQ_NO_CARDPOP=true;localStorage.setItem('"+key+"',"+json.dumps(json.dumps(base))+")")
 t.goto('http://localhost:8053/tally/');t.wait_for_timeout(460)
 session=t.evaluate("""async name=>{READ.on=false;NET.api='/test.php';const a=await netCall({action:'join',class:'blue',name,pin:'2345'});if(!a.ok)throw Error(a.error);NET.on=true;NET.name=name;netRevSet(name,a.rev);tTableHome(true);return a.session}""",name)
 sessions.append(session)
 return t
def tap(t,k):t.locator(k).first.tap()
def pair():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
  a=boot(b,'Stacy');d=boot(b,'Mai')
  for t in (a,d):
   assert t.evaluate("""()=>{const m={cadet:'Cadet Stacy',ship:'Vega99'};const look=nearPlaceLook('at',m);NET.tallyNames=false;const hidden=nearPlaceLook('at',m);NET.tallyNames=true;return look.includes('Cadet Stacy')&&!look.includes('Vega99')&&!hidden.includes('Stacy')&&!hidden.includes('Vega99')&&nearPName({ship:'Vega99'})==='A classmate'}""")
  a.screenshot(path='invitation07.png')
  for t in [d,a]:tap(t,'#live07');t.wait_for_timeout(350)
  a.locator('[data-mate]').first.wait_for();a.screenshot(path='lobby07.png')
  tap(a,'[data-mate]');tap(a,'#liveinvfr');tap(d,'#liveyes')
  for t in [a,d]:t.wait_for_function('GMQBattleOwn.isOpen()')
  a.wait_for_timeout(450)
  frames=[next(f for f in t.frames if f!=t.main_frame and f.evaluate("!!window.GMQB")) for t in [a,d]]
  for f,name in zip(frames,['Mai','Stacy']):
   assert 'Cadet '+name in f.inner_text('body')
   assert f.evaluate("GMQB.own.live.own.every(x=>x.cards.includes('U-EC'))")
   f.locator('#ogo').tap()
  for t in [a,d]:t.evaluate("clearInterval(LIVE.poll)")
  bid=a.evaluate('LIVE.bid');assert d.evaluate('LIVE.bid')==bid
  moves,winner=frames[0].evaluate("""()=>{const {B,U}=GMQB,S=structuredClone(U.S),list=[];for(let i=0;i<600&&!S.over;i++){
   const {seat,n,kind,round,req,side}=B.liveWait(S),cp=structuredClone(S),value=kind==='card'?B.cpuPick(cp,side,null):B.cpuChoose(cp,req);
   const m={n,round,kind,seat,value};if(!B.liveApply(S,m).ok||S.lv.bad)throw Error('invalid move');list.push(m)}
   if(!S.over)throw Error('no ending');return [list,S.over.winner]}""")
  for move in moves:
   assert call(sessions[move['seat']],dict(action='live_move',battle=bid,move=move))['ok']
  print('Two accounts, accepted friendly using two earned cores, server accepted',len(moves),'engine moves',flush=True)
  # Both seated players reopen the match to replay the server's numbered moves.
  for t in (a,d):t.evaluate("GMQBattleOwn.close({why:'reload'});widget=null")
  for t in (a,d):t.evaluate('bid=>liveOpen(bid)',bid)
  a.wait_for_timeout(530)
  for t in (a,d):
   f=next(f for f in t.frames if f!=t.main_frame and f.evaluate('!!window.GMQB'));f.locator('#ogo').tap()
  for t in (a,d):
   f=next(f for f in t.frames if f!=t.main_frame and f.evaluate('!!window.GMQB'))
   f.locator('#goback').wait_for(timeout=12000)
   assert 'Common Room' in f.locator('#goback').inner_text()
   assert f.evaluate('GMQB.U.S.over && !GMQB.U.S.lv.bad')
   f.locator('#goback').tap()
  for t in (a,d):
   t.wait_for_function("!GMQBattleOwn.isOpen()")
   t.evaluate('tStandings()')
   t.locator('#sort07').wait_for();rows=t.locator('.board07 tbody tr').all_inner_texts();print(rows)
   assert 'Stacy' in str(rows) and 'Mai' in str(rows) and len(rows)==2
  a.screenshot(path='standings07.png')
  assert steps.count('live_end')==2 and not errors,(steps,errors)
  rows=call(sessions[0],{'action':'tally_scores'})['rows']
  assert winner in [-1,0,1]
  assert sum(r['live'] for r in rows)==int(winner>=0)
  if winner>=0:assert [r['cadet'] for r in rows if r['live']]==[['Cadet Stacy','Cadet Mai'][winner]]
  print('PASS two client replay, return, leaderboard',flush=True)
  b.close()
try:pair()
finally:
 print('errors',errors,steps[-12:])
 bridge.terminate()

