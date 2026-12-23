"""Check the offline student counterpart on an iPad-sized viewport."""
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
rev = 'aedfce97'
def read(name):
    return subprocess.check_output(['git','show',rev+':docs/'+name],cwd=here)
guest = read('try.html')
assert guest == b''.join(line for line in read('index.html').splitlines(True)
                        if not line.startswith(b'<meta name="gmq-api"'))
print('Student client matches try.html except for the class server setting.')
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(viewport={'width':768,'height':1024}, has_touch=True, offline=True)
    page.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html')
               if r.request.url=='https://k.test/' else r.abort())
    page.goto('https://k.test/')
    page.wait_for_timeout(900)
    for sel in ['#cadpick [data-cad="1"]','#skipintro','#cadpick [data-cad="1"]','#toy [data-ship="0"]']:
        if page.locator(sel).is_visible():
            page.locator(sel).tap()
            page.wait_for_timeout(650)
    print('Tracked station finds:',page.evaluate('Object.keys(SEC_ROOM)'))
    page.evaluate('readOk(true)')
    page.wait_for_timeout(500)
    page.screenshot(path=here/'before.jpg')
    for cmd in ['take crate','open crate','push crate','go gap']:
        page.fill('#cmd',cmd)
        page.press('#cmd','Enter')
        page.wait_for_function('READ.open',timeout=12000)
        page.wait_for_timeout(450)
        print(cmd,page.inner_text('#cardtext'),page.evaluate('[S.crate,S.gap]'))
        page.evaluate('readOk(true)')
        page.wait_for_timeout(750)
        page.screenshot(path=here/(cmd.split()[0]+'.jpg'))
    browser.close()
