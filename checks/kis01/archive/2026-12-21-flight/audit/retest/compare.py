"""Isolated offline KIS test. Three earlier marks supplied. No live account."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,sys,re,shutil,hashlib
html=Path(sys.argv[1] if len(sys.argv)>1 else '../../KIS-Cadet.html').resolve()
data=html.read_bytes()
story=re.search(b"const storyKey='([^']+)'",data)[1].decode()
print(hashlib.sha256(data).hexdigest(),story,flush=True)
def snap(p):
 return p.evaluate("""k=>[JSON.parse(localStorage.getItem(KEY)),JSON.parse(localStorage.getItem(k))]""",story)
def changes(p,before):
 for i,name in enumerate(['pilot','story']):
  a,b=before[i],snap(p)[i]
  print('Changed '+name,{k:[str(a.get(k))[:220],str(b.get(k))[:220]] for k in a.keys()|b.keys() if a.get(k)!=b.get(k)})
def status(p,when):
 print(when,p.evaluate("""k=>({room:rehearsal.story.room,stage:document.querySelector('#coach[open]')?.dataset.stage, paused:!!document.querySelector('#kisPaused[open]'), local:S.kisShield?.choice,stored:JSON.parse(localStorage.getItem(KEY)).kisShield?.choice, added:S.pv?.Shield, clock:JSON.parse(localStorage.getItem(KEY)).t,book:S.cards.map(c=>[c.id,c.task]),story:rehearsal.story.kisQuestion, storedStory:JSON.parse(localStorage.getItem(k)).kisQuestion})""",story),flush=True)
def start(c):
 p=c.new_page()
 p.set_default_timeout(50000)
 p.set_default_navigation_timeout(120000)
 p.on('pageerror',lambda err:print('ERROR',str(err)))
 p.add_init_script('window.GMQ_NO_CARDPOP=true;')
 p.goto('http://localhost:8565/offline/')
 p.wait_for_timeout(1050)
 return p
def tap(p,label):
 p.get_by_role('button',name=label,exact=True).tap()
 p.wait_for_timeout(160)
def paused(p):return p.locator('#kisPaused[open]').count()!=0
def rae(p,stage):
 p.evaluate("act('coach rae')")
 p.locator('#coach[data-stage="'+stage+'"][open]').wait_for()
def resume(p):
 with p.expect_navigation(wait_until='domcontentloaded'):tap(p,'Open latest save')
 p.wait_for_timeout(1200)
def recheck(c):
 a=start(c)
 tap(a,'Cadet 1');tap(a,'Skip');tap(a,'Later')
 a.evaluate("""()=>{rehearsal.askSal('water');Object.assign(S.tally,{room:'ks_shield',x:932,y:640,face:'left'}); S.done={calib:true,battle:true,grid:true};S.ship='Audit Owl'; S.packSeed=81064;save()}""")
 a.reload();a.wait_for_timeout(1400)
 a.evaluate("""()=>{for(const card of S.cards)delete card.unseen;save()}""")
 rae(a,'choose')
 status(a,'A at Rae')
 pre=snap(a)
 b=start(c)
 changes(a,pre)
 status(a,'A after B loaded')
 status(b,'B only loaded')
 if paused(a):
  print('UNEXPECTED PAUSE, resuming')
  resume(a)
  status(a,'A resumed')
  status(b,'B after A resumed')
  rae(a,'choose')
 if not paused(b):
  b.evaluate("act('coach rae')")
  b.locator('#coach[open],#kisPaused[open]').first.wait_for()
  status(a,'A after B approached Rae')
  status(b,'B after approach')
 if paused(a):
  a,b=b,a
  print('Other tab acquired active checkpoint, roles swapped')
 if not paused(b): print('B is at the same choice before A draws.')
 a.locator('[data-coach=draw]').tap()
 a.locator('#pvcard:not([hidden])').wait_for()
 status(a,'A saved')
 status(b,'Other tab')
 print('Reveal',a.locator('#pvcard').inner_text())
 one=snap(a)
 assert paused(b) and one[0]['kisShield']['choice']['how']=='draw'
 b.evaluate("""()=>{document.querySelector('[data-coach="safe"]')?.click();rehearsal.askSal('hill');save()}""")
 assert one==snap(a)
 print('Stale scripted click, story update and pilot write blocked.')
 tap(a,'Later');rae(a,'reveal')
 a.locator('#pvcard:not([hidden])').wait_for()
 print('Same page Rae',a.locator('#pvcard').inner_text())
 assert a.locator('#coach [data-coach=add]').count()==0
 assert snap(a)[0]['kisShield']==one[0]['kisShield']
 resume(b)
 changes(a,one)
 status(a,'A after B resumed')
 status(b,'B resumed via Open latest save')
 assert not paused(b)
 assert b.evaluate('[S.kisShield.choice,rehearsal.story.kisQuestion]')==[one[0]['kisShield']['choice'],'water']
 rae(b,'reveal')
 b.locator('#pvcard:not([hidden])').wait_for()
 status(b,'B visited Rae')
 print('Reopened page Rae',b.locator('#pvcard').inner_text())
 print('PASS same part after interruption, no installation')
def check(fn):
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=shutil.which('chromium'))
  c=br.new_context(offline=True,has_touch=True,viewport={'width':1024,'height':768},reduced_motion='reduce')
  c.route('**/*',lambda r:r.fulfill(body=data,content_type='text/html') if r.request.resource_type=='document' else r.abort())
  fn(c)
  br.close()
if __name__=='__main__':check(recheck)
