from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path('/workspace/audit/checks/kis01/archive')
pub=Path('/workspace/published/docs')
def page_for(browser,name):
 p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
 def serve(r):
  if not r.request.url.startswith("https://station.test/"):return r.abort()
  path=pub/r.request.url.split('test/')[1].split('?')[0]
  if path.is_dir():path=path/'index.html'
  if path.is_file():r.fulfill(path=path)
  else:r.abort()
 p.route('**/*',serve)
 p.goto('https://station.test/tally-demo/',timeout=120000)
 p.wait_for_timeout(1500)
 return p
if sys.argv[1]=='tally':
 s=(root/'2026-12-23-discovery/tally.py').read_text().replace('from compare import page_for','').replace("    print('Map before'","    p.wait_for_timeout(900);p.screenshot(path='tally.jpg')\n    print('Map before'").replace("    print('Map after","    p.wait_for_timeout(700);p.screenshot(path='tally-end.jpg')\n    print('Map after")
else:
 s=(root/'2026-12-23-battle-entry/check.py').read_text().replace('bb59f3574b673799dc207798e59fab906b22fd36','973a4518a321164053a1dd65be8b3d02d05326f5').replace('cwd=here','cwd=pub').replace('p.goto(url)','p.goto(url,timeout=90000)').replace("    p.fill('#cmd', 'battle')","    p.wait_for_timeout(900);p.screenshot(path='class.jpg')\n    print('finds',p.evaluate('Object.keys(SEC_ROOM)'))\n    p.fill('#cmd', 'battle')")
exec(s)
