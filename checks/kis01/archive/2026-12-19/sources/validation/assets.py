from trial import *
from playwright.sync_api import sync_playwright
import shutil
html=page(Path('/workspace/tally.html'),play=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 p=b.new_page(viewport={'width':1024,'height':768})
 def handle(r):
  if r.request.resource_type=='document':r.fulfill(body=html,content_type='text/html',headers={'Content-Security-Policy':CSP})
  elif f:=asset(r.request.url,Path('/workspace/release/docs/rooms/img')):
   print(f.name)
   r.fulfill(path=f)
  else:r.abort()
 p.route('**/*',handle)
 p.goto('http://localhost:8955/demo/')
 p.wait_for_timeout(1300)
 print('drawn',p.evaluate("[...document.querySelectorAll('.rm-stage img')].map(x=>x.getAttribute('src')).filter(x=>x&&!x.startsWith('data:')).filter((x,i,a)=>a.indexOf(x)===i)"))
