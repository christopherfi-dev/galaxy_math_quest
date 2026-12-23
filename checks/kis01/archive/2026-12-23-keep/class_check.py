"""Check the offline student counterpart on an iPad-sized viewport."""
from pathlib import Path
import subprocess
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
rev = 'bb59f3574b673799dc207798e59fab906b22fd36'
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
    def command(text,condition,photo):
        page.evaluate('readOk(true)')
        page.fill('#cmd',text)
        page.press('#cmd','Enter')
        page.wait_for_function(condition,timeout=30000)
        page.wait_for_timeout(850)
        print(text,page.evaluate('[S.room,S.secrets,S.cards.length]'))
        if photo=='original-cargo':
            page.evaluate('readOk(true)')
            page.wait_for_timeout(600)
        page.screenshot(path=here/(photo+'.jpg'))
    command('go navigation','S.room==="nav"','original-cargo')
    command('push chair','S.chair','original-chair')
    command('take bolt','S.bolt && S.cards.length===1','original-bolt')
    browser.close()
