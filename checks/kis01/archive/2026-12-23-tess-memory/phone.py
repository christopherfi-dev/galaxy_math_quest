"""Normal wait on the final Tess trial. Offline bytes only, no live-site claim."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,subprocess,sys
here=Path(__file__).resolve().parent
html=here/'Tess.html'
rev=sys.argv[1]
page='docs/kis-dev/tess/index.html'
assert subprocess.check_output(['git','show',rev+':'+page])==html.read_bytes()
assert subprocess.check_output(['git','diff','--name-only',rev+'^',rev],text=True).strip()==page
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/tess/?v='+rev[:8]
print('Verified',page,rev)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'))
 p=b.new_page(viewport={'width':390,'height':614},is_mobile=True,has_touch=True,offline=True)
 errors=[]
 p.on('pageerror',lambda err:errors.append(str(err)))
 p.route('**/*',lambda r:r.fulfill(path=html) if r.request.url==url else r.abort())
 p.goto(url,timeout=90000)
 p.wait_for_timeout(800)
 def meet():
  p.locator('.room.on .mate:visible').first.tap(force=True)
  p.wait_for_selector('[data-tb]:visible')
 def tap(label):
  p.get_by_role('button',name=label,exact=True).last.tap()
  p.wait_for_timeout(270)
  print(label)
 meet()
 tap('Why do you always stop at two?')
 tap('Goodbye')
 p.reload(timeout=90000)
 p.wait_for_timeout(900)
 meet()
 p.screenshot(path=here/'checked/phone-return.jpg')
 tap('So what happens at one?')
 assert 'at home on Earth' in p.inner_text('#card')
 tap('Goodbye')
 assert not errors,errors
 print('PASS phone, normal delays and saved question',url)
 b.close()
