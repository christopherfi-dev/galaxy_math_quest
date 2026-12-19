from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import HTTPServer,BaseHTTPRequestHandler
import re
root=Path('/workspace/validation/cold')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium')
 p=b.new_page(viewport={'width':1024,'height':768},has_touch=True)
 p.goto('http://127.0.0.1:8342/demo/')
 class Screen(BaseHTTPRequestHandler):
  def do_GET(self):
   q=self.path[1:]
   if q=='see':pass
   elif q=='reload':p.reload()
   elif re.fullmatch('[0-9]+,[0-9]+',q):p.touchscreen.tap(*map(int,q.split(',')))
   else:return self.send_error(404)
   p.wait_for_timeout(1650)
   shot=root/f'{len(list(root.glob("*.jpg"))):03}.jpg'
   p.screenshot(path=shot,quality=83)
   with (root/'taps.txt').open('a') as f:f.write(shot.name+' '+q+'\n')
   self.send_response(200);self.end_headers();self.wfile.write(shot.read_bytes())
  def log_message(self,*args):pass
 HTTPServer(('127.0.0.1',9842),Screen).serve_forever()
