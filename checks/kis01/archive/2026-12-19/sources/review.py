from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
p=sync_playwright().start()
b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
def start(name):
 global t,e
 t=b.new_page(viewport=dict(width=1024,height=768),has_touch=True)
 t.on('pageerror',lambda err:print(err))
 def route(r):
  a=Path('release/docs/rooms/img')/r.request.url.split('?')[0].split('/')[-1]
  if r.request.resource_type=='document':r.fulfill(path=name+'.html',content_type='text/html')
  elif a.is_file():r.fulfill(path=a)
  else:
   pass
   r.abort()
 t.route('**/*',route)
 t.clock.install()
 t.goto('http://localhost:8492/'+name+'-demo/')
 e=t.evaluate
 t.set_default_timeout(3500)
 e('READ.on=false;window.GMQ_NO_CARDPOP=true')
 t.locator('#cadpick button').first.tap()
 if name=='kis':
  t.locator('#skipintro').tap()
  t.locator('#toy button').first.tap()
 t.wait_for_timeout(600)
 print(e('document.body.innerText.slice(-460)'))
def shot(name):t.screenshot(path=name+'.jpg',quality=92)
if __name__=='__main__':
 for name in ['kis','tally']:
  start(name)
  shot(name)
  if name=='kis':print(e('[S.room,kisFrame(),cv.getBoundingClientRect()]'))
  t.close()
