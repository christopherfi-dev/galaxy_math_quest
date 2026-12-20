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
 info.wait_for()
 p.wait_for_timeout(100)
 buttons=info.locator('[data-tb]:visible')
 boxes=buttons.evaluate_all("""els=>els.map(e=>{let r=e.getBoundingClientRect();return [e.innerText, Math.floor(r.left),Math.floor(r.top),Math.ceil(r.right),Math.ceil(r.bottom),e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]})""")
 print(name,info.inner_text().replace('\n',' | '), boxes)
 if name:p.screenshot(path=name+'.png')
 assert all(x>=0 and y>=0 and r<=320 and h<=568 and hit for _,x,y,r,h,hit in boxes)
 return [a[0] for a in boxes]
def visit(id,name='',fixture=''):
 print('Visit',id,fixture)
 ev("""([id,synthetic])=>{let {story:s,engine:e,world:w}=rehearsal;let room=Object.keys(w.rooms).find(r=>w.rooms[r].spots.some(m=>m.id===id));let m=w.rooms[room].spots.find(m=>m.id===id);s.room=room.slice(3);w.state.room=room;eval(synthetic);e.place(room,...m.stand,m.face);e.tapSpot(id)}""",[id,fixture])
 return screen(name)
def hit(text,name=''):
 print('Tap',text)
 info.get_by_text(text,exact=True).tap()
 if text in ['Leave','Maybe later','OK']:
  info.wait_for(state='hidden')
  return
 return screen(name)
def path(*items):
 for i in items:hit(i)
card="s.taken.keepsake=true;s.handed.push({room:'dock',at:'jo',thing:'keepsake'})"
taps="s.radioCrew.reply='taps'"
voice="s.radioCrew.reply='voice'"
visit('jo','01-start')
path('Your first ship?','Who flew with you?','Back','Leave')
visit('bea','02-before')
path('Scout’s photo','Back','Leave')
visit('jo','03-radio',voice)
path('Earth answered!','Back','Leave')
visit('print','04-old','s.curtain=true')
hit('Leave')
visit('jo','05-two')
path('The old photo','Who took the picture?','OK')
visit('bea','06-invite')
path('The old photo','Can I take your picture?','Maybe later')
visit('jo','07-three',card)
path('Tell me about it','Keep it, Jo','OK')
visit('jo')
path('Earth answered!','Back','Tell me about it','Yes, please','OK')
visit('jo','08-gift')
path('More questions','Why two taps?','Back','Voltara','OK')
visit('bea')
hit('The old photo')
hit('Can I take your picture?','09-timer')
hit('Take a photo','10-pair')
path('Old photo','New photo','Leave')
visit('jo','11-return')
path('The old photo','Who took the picture?','OK')
print('Errors',errors)
b.close()
pw.stop()
server.shutdown()
