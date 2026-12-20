from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
import sys, hashlib, json
from playwright.sync_api import sync_playwright
source=Path(sys.argv[1] if len(sys.argv)>1 else '/workspace/quest/checks/kis01/archive/2026-12-20-day/KIS-Connections.html')
data=source.read_bytes()
digest=hashlib.sha256(data).hexdigest()
assert digest=='a98a141aab3977b7da936de1a7e484f420988b67ad9ed0722232cf733664348f'
class Serve(BaseHTTPRequestHandler):
 def log_message(self,*args): pass
 def do_GET(self):
  if self.path!='/KIS-Connections.html': return self.send_error(404)
  self.send_response(200)
  self.send_header('Content-Type','text/html; charset=utf-8')
  self.end_headers()
  self.wfile.write(data)
server=ThreadingHTTPServer(('127.0.0.1',0),Serve)
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/KIS-Connections.html'
pw=sync_playwright().start()
b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--disable-background-networking','--disable-sync','--disable-accelerated-2d-canvas'])
print(digest,b.version)
errors=[]
def start(w,h):
 c=b.new_context(viewport=dict(width=w,height=h),has_touch=True,is_mobile=w<500,service_workers='block')
 c.route('**/*',lambda r:r.continue_() if r.request.url==url else r.abort())
 p=c.new_page()
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(url,timeout=150000)
 c.set_offline(True)
 return p
p=start(320,568)
ev=p.evaluate
p.set_default_timeout(90000)
p.touchscreen.tap(96,254)
p.get_by_text('Skip',exact=True).tap()
p.get_by_text('Later',exact=True).tap()
p.wait_for_timeout(250)
info=p.locator('#roomReading')
def screen(name=''):
 global centres
 p.wait_for_function('!!document.querySelector("dialog[open]")')
 message,boxes=ev("""()=>{let d=document.querySelector('dialog[open]');return [d.innerText,[...d.querySelectorAll('button')].filter(e=>e.offsetWidth).map(e=>{let r=e.getBoundingClientRect();return [e.innerText, r.x,r.y,r.right,r.bottom,e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]})]}""")
 print(name,message.replace('\n',' | '),boxes)
 if name:p.screenshot(path=name+'.png')
 centres={t:((x+r)/2,(y+h)/2) for t,x,y,r,h,hit in boxes if hit and x>=0 and y>=0 and r<=320 and h<=568}
def hit(text,name=''):
 print('Tap',text)
 p.locator("dialog[open]").get_by_text(text,exact=True).tap()
 if text not in ['Leave','OK','Maybe later']:screen(name)
def path(*items):
 for i in items:hit(i)
def visit(id,name='',fixture=''):
 print('Visit',id,fixture)
 ev("""([id,synthetic])=>{let {story:s,engine:e,world:w}=rehearsal;let room=id==='bea'?'ks_mess':'ks_dock';let m=w.rooms[room].spots.find(m=>m.id===id);s.room=room.slice(3);w.state.room=room;eval(synthetic);e.place(room,...m.stand,m.face);e.tapSpot(id)}""",[id,fixture])
 screen(name)
card="s.taken.keepsake=true;s.handed.push({room:'dock',at:'jo',thing:'keepsake'})"
if len(sys.argv)>2 and sys.argv[2]=='voice':
 visit('jo','a-both',"s.radioCrew.reply='voice';s.seenPhoto=true")
 hit('Leave')
 visit('jo','b-card',card)
 path('Tell me about it','Keep it, Jo','OK')
 visit('jo','c-kept')
 path('Earth answered!','Back','Tell me about it','Yes, please','OK')
 visit('jo','d-gift')
 path('More questions','Why two taps?','Back','Leave')
 ev("()=>{let s=rehearsal.story;s.gift=false;s.taken.keepsake=false;s.handed.splice(0);s.radioCrew.reply='';s.seenPhoto=false;s.knowsKnock=false}")
visit('bea','before-photo')
hit('Leave')
visit('bea','Bea-found','s.seenPhoto=true')
hit('The old photo','Bea-ask')
hit('Can I take your picture?','Bea-reading')
p.wait_for_timeout(2000)
screen('Bea-ready')
hit('Maybe later')
visit('bea','Bea-return')
path('The old photo','Can I take your picture?')
hit('Take a photo','Bea-photo')
hit('Leave')
visit('jo','after-Bea',card)
hit('Leave')
rules="\n".join(data.decode().splitlines()[25130:25333])
ev("()=>{"+rules+"""
 const {powerSwap:d,radioCrew:r}=rehearsal.story;
 const submit=(act,state,n)=>{for(const x of String(n))act(state,x);act(state,'send')};
 for(let i=0;i<3;i++){
   submit(GMQSwap.act,d,GMQSwap.current(d).answer);
   if(i<2)GMQSwap.act(d,'next');
 }
 const key=x=>GMQRadio.act(r,x);
 key('mission');
 for(let i of [4,1,3,2,0]){
   key('bot'+i);
   let target=GMQRadio.task(r).answer;
   submit(GMQRadio.act,r,target);
   let extra=r.bots[i].split;
   if(extra)submit(GMQRadio.act,r,target-extra.light);
   key('crew')
 }
 key('taps');
 if(!d.done||r.reply!=='taps')throw Error('fixture');
}""")
visit('jo','16-late')
path('Earth answered!','Back','More questions','Why two taps?','Back','Leave')
state="""()=>{let s=rehearsal.story;return [s.gift,s.seenPhoto,s.taken.copy,s.radioCrew.reply,s.knowsKnock,s.newPhoto||false]}"""
before=ev(state)
print('Before reload',before)
p.context.set_offline(False)
p.reload(timeout=180000)
p.context.set_offline(True)
print('After reload',ev(state))
assert before==ev(state)
visit('jo','17-reload')
path('Earth answered!','Back','More questions','How do I fly mine?','What do the lights do?','Back','Leave')
print('Errors',errors)
b.close()
pw.stop()
server.shutdown()
