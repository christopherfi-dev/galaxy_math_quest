"""Post-rescue acceptance checks. Run with Python Playwright and a trusted local Tally build.
Use generated Build 06 local save fixtures. Network requests are all intercepted locally.
"""
from playwright.sync_api import sync_playwright
from pathlib import Path
import hashlib,json,sys,os,re
base=Path(__file__).resolve().parent
images=Path(os.environ.get('GMQ_IMAGES',base.parent/'ref'))
game=Path(sys.argv[1]).resolve()
data=game.read_bytes()
git=hashlib.sha1(f"blob {len(data)}\0".encode()+data).hexdigest()
fixture=lambda f:json.loads((base/f'{f}.json').read_text())
def boot(p,f='after',width=1024):
 global b,t,e,wait,tap,errors
 exe=os.environ.get('CHROMIUM')
 b=p.chromium.launch(executable_path=exe,args=['--no-sandbox','--disable-gpu','--disable-software-rasterizer'])
 t=b.new_page(viewport=dict(width=width,height=768),has_touch=True)
 errors=[]
 t.on('pageerror',lambda ex: errors.append(str(ex)))
 t.on('dialog',lambda d:d.accept())
 def route(r):
  a=images/r.request.url.partition('?')[0].split('/')[-1]
  if a.suffix=='.jpg' and not a.is_file():a=a.with_suffix('.webp')
  if r.request.resource_type=='document':r.fulfill(body=data,content_type='text/html')
  elif a.is_file():r.fulfill(path=str(a))
  else:r.abort()
 t.route('**/*',route)
 t.add_init_script("window.GMQ_NO_CARDPOP=true;if(!sessionStorage.__set07){sessionStorage.__set07=1;Object.assign(localStorage,"+json.dumps(fixture(f))+");sessionStorage.setItem('trail-demo-gmq-cards','off')}")
 t.set_default_timeout(7800);t.goto('http://localhost:8840/tally-demo/')
 e=t.evaluate;wait=t.wait_for_timeout;tap=lambda s:t.locator(s).first.tap()
 reload()
 print('loaded',git,f,e('[S.mode,TS().room,TJ().done.launch,batLeft(),S.cards.length]'))
def reload():
 t.reload();wait(600);e('READ.on=false;window.GMQ_NO_CARDPOP=true')
def cards():
 wait(180);return next(x for x in t.frames if x!=t.main_frame and x.evaluate('!!window.GMQB'))
def common():
 e("Object.assign(TS(),{room:'common',x:1000,y:800});TALLY.api.place('common',1000,800);tLight();save()")
 wait(270)
def opts():
 return e("""Array.from(document.querySelectorAll('button')).filter(x=>x.offsetHeight&&x.offsetWidth).map(x=>x.id+' '+x.innerText)""")
def seen():
 return e("document.body.innerText")
def room():
 return e("document.getElementById('toy').innerText + Array.from(document.querySelectorAll('[data-mate]')).filter(x=>x.getBoundingClientRect().width).map(x=>x.textContent).join(' ')")
def crew_start(f,seed):
 assert f.evaluate('!!GMQB.own.foe')
 f.evaluate("s=>GMQB.setSeed(s)",seed)
 f.locator('#ogo').tap();f.wait_for_function("!!GMQB.U.S")
 return verify_crew(f,seed)
def verify_crew(f,seed):
 result=f.evaluate("({name:GMQB.own.foe.name,seed:GMQB.U.S.start.seed,parts:GMQB.U.S.start.lvl2[0],deck:GMQB.U.S.start.decks[0],foe:GMQB.U.S.start.decks[1]})")
 assert 'Engine Core' in result['parts'],result
 assert result['seed']==seed,result
 assert all(c in result['deck'] for c in e("S.cards.filter(x=>x.id!=='U-EC').map(x=>x.id)")),result
 return result
def crew_back(f):
 f.locator('#bnew').tap()
 t.wait_for_function('!GMQBattleOwn.isOpen()');wait(150)
def crew_finish(f,close=True):
 ans=f.evaluate("""()=>{let {B,U}=GMQB;for(let n=0;n<300&&!U.S.over;n++)B.autoRound(U.S);
    if(!U.S.over)throw Error('No result');
    GMQB.endRound();return [U.S.log.length,U.S.over.winner]}""")
 wait(400);print("status",f.evaluate("[GMQB.U.S?.over,GMQB.U.S?.lv?.n, GMQB.U.S?.lv?.bad,GMQB.U.S?.log.length,GMQB.U.phase]"), errors)
 f.locator('#goback').wait_for(timeout=13000)
 if close:
  f.locator('#goback').tap();t.wait_for_function("!GMQBattleOwn.isOpen()");wait(150)
 print('result',ans,e('[batLeft(),BAT().used,TJ().cgPlayed]'))
 assert not errors,errors
 return ans
def net():
 e("""(()=>{
 window.trace07=[];
 const me={id:'me',cadet:'Cadet Mai',ship:'FlurryRocket',own:true},friend={id:'st',cadet:'Cadet Stacy',ship:'ZebraSail',own:true},
 blocked={id:'ll',cadet:'Cadet Lea',ship:'FalconCraft',own:false,busy:true};
 window.room07={live:true,me,here:[friend,blocked],left:4,invites:[],ok:true};
 window.game07={status:'on',ok:true,seat:0,seed:35,deck:'own',kind:'friendly',moves:[],names:[me,friend],own:[{pack:21,cards:S.cards.map(c=>c.id)},{pack:23,cards:S.cards.map(c=>c.id)}]};
 netPush=async()=>true;netCall=async m=>{
 trace07.push(m);
 switch(m.action){
 case 'room':return room07;
 case 'invite':room07.sent={id:'out',kind:m.kind,to:friend,ends_in:45};break;
 case 'invite_cancel':delete room07.sent;break;
 case 'invite_answer':room07.invites=[];if(m.yes)return {ok:true,battle:{id:'B1'}};break;
 case 'live':return game07;
 default:break
 }
 return {ok:true}
 };NET.on=true;NET.name=me.cadet;
 })()""")
def incoming():
 e("room07.invites=[{id:'in',kind:'friendly',from:room07.here[0],ends_in:25}];liveTick()");wait(100)
def names(s):
 if not ('Cadet Stacy' in s and not re.search('FlurryRocket|ZebraSail|FalconCraft|Cadet Cadet',s)):
  print('Name check failed',s[:490])
  return False
 return True
def match():
 # Generate valid timeout-only replay using cloned engine state, as if resuming after a connection loss.
 f=cards()
 ok=names(f.inner_text('body'))
 f.locator('#ogo').tap()
 f.wait_for_function('!!GMQB.U.S')
 moves=f.evaluate("""()=>{const {B,U}=GMQB,S=JSON.parse(JSON.stringify(U.S)),moves=[];
  for(let i=0;i<1200&&!S.over;i++){let {seat,round,n}=B.liveWait(S),m={n,round,seat,timeout:true};if(!B.liveApply(S,m).ok)throw Error();moves.push(m)}
  if(!S.over)throw Error('Replay generation failed');return moves;}""")
 return ok,moves
def simulate():
 net();e("tTableHome()");tap('#live07');wait(250)
 print('live options',opts(),room()[:230])
 checks=[names(room())]
 tap('[data-mate=st]');checks.append(names(room()));tap('#liveinvfr');wait(120);checks.append(names(room()))
 tap('#livecancel');wait(140);incoming();checks.append(names(room()))
 tap('#liveno');wait(100);incoming();tap('#liveyes');wait(440)
 ok,moves=match();checks.append(ok)
 print('names checks',checks,'errors',errors,'moves',len(moves))
 # Now simulate a reload and resume with a complete server replay.
 reload();net()
 e("""m=>{game07.moves=m;room07.battle={id:'B1'};liveResume()}""",moves);wait(160)
 print('resume',opts(),room()[:300])

 tap('#try');wait(450);f=cards();e("GMQBattleOwn.receive(game07)");wait(150);checks.append(names(f.inner_text('body')))
 print("buffer",f.evaluate("[GMQB.own.live.moves.length,Object.keys(GMQB.LV.buf).length]"))
 f.locator('#ogo').tap()
 wait(400);print("status",f.evaluate("[GMQB.U.S?.over,GMQB.U.S?.lv?.n, GMQB.U.S?.lv?.bad,GMQB.U.S?.log.length,GMQB.U.phase]"), errors)
 f.locator('#goback').wait_for(timeout=13000)
 print('result controls',f.locator('#goback').inner_text())
 assert f.evaluate("GMQB.U.S.over") and f.evaluate("!GMQB.U.S.lv.bad")
 wait(400);print("status",f.evaluate("[GMQB.U.S?.over,GMQB.U.S?.lv?.n, GMQB.U.S?.lv?.bad,GMQB.U.S?.log.length,GMQB.U.phase]"), errors)
 f.locator('#goback').tap();t.wait_for_function('!GMQBattleOwn.isOpen()');wait(250)
 print('live return',e("[TS().room,trace07.map(m=>m.action),document.getElementById('log').innerText.slice(-220)]"))
 assert e("TS().room==='common'&&trace07.filter(m=>m.action==='live_end').length===1")
 assert not errors,errors
 return checks

def spot(which):
 x,y=e("""id=>{const q=TALLY.api.roomEls.common.getBoundingClientRect(),p=TALLY.api.ROOMS.common.spots.find(s=>s.id===id).box;return[q.left+q.width*(p[0]+p[2])/4000,q.top+q.height*(p[1]+p[3])/2250]}""",which)
 t.touchscreen.tap(x,y);wait(1800)
