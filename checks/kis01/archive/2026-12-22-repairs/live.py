"""Check the public KIS development route with an isolated phone-sized guest."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import hashlib,time,subprocess
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/'
here=Path(__file__).resolve().parent
wanted=(here/'KIS-Cadet.html').read_bytes()
with sync_playwright() as w:
 b=w.chromium.launch(executable_path='/usr/bin/chromium')
 for i in range(18):
    p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
    u=url+('?v=f097503' if i%2==0 else '')
    body=subprocess.check_output(['curl','-fsSL','--retry','2',u])
    if body==wanted:
        p.goto(u,wait_until='domcontentloaded',timeout=90000)
        break
    print('pending',i,len(body),flush=True)
    p.close()
    time.sleep(10)
 else:raise AssertionError('Pages still pending')
 print('MATCH',u,len(wanted),hashlib.sha256(wanted).hexdigest(),flush=True)
 def tap(s):p.get_by_role('button',name=s,exact=True).tap(timeout=18000)
 tap('Cadet 1');tap('Skip');tap('Later')
 assert 'Shuttle 3' in p.locator('#nextLead').inner_text()
 p.wait_for_timeout(800)
 p.screenshot(path=here/'live-dock.jpg')
 r=p.locator('.rm-stage').bounding_box()
 p.touchscreen.tap(r['x']+r['width']*.696,r['y']+r['height']*.67)
 tap('Help Shuttle 3');tap('Repair shield')
 p.locator('.sr-dial').wait_for()
 print('PASS 390 x 844, ship tap to Help Shuttle 3 and Repair shield',p.locator('.sr').inner_text()[:220])
 p.screenshot(path=here/'live-shuttle.jpg')
 b.close()
