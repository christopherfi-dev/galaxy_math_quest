"""Public guest check in a disposable touch browser. Does not load a pupil profile."""
from pathlib import Path
import hashlib, shutil, subprocess
from playwright.sync_api import sync_playwright
folder=Path(__file__).resolve().parent
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/'
with sync_playwright() as browser:
    chrome=browser.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    p=chrome.new_page(viewport={'width':390,'height':844},has_touch=True)
    p.set_default_timeout(45000)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    res=p.goto(url,timeout=100000)
    assert res.status==200 and res.url==url
    # The 17 MB page exceeds Chromium's response inspector cache. Check the
    # public bytes separately and confirm the running artwork in the tab.
    body=subprocess.check_output(['curl','--max-time','55','-fsSL',url])
    print(url,res.status,len(body),hashlib.sha256(body).hexdigest())
    assert body==(folder/'KIS-Cadet.html').read_bytes()
    assert p.evaluate('Object.keys(roomArt.sizes).length===99 && !!roomArt.C2_8')
    p.get_by_role('button',name='Cadet 1',exact=True).tap()
    p.get_by_role('button',name='Skip',exact=True).tap()
    p.locator('[data-ship]').first.tap()
    p.wait_for_timeout(900)
    for _ in range(5):
        if not p.locator('#cardok').is_visible():break
        p.locator('#cardok').tap()
        p.wait_for_timeout(450)
    p.screenshot(path=folder/'pages-dock.jpg',quality=88)
    print('Arrival Dock')
    p.tap('#moreBtn');p.tap('#m_ship')
    p.locator('.kis-course').wait_for()
    s=p.locator('.kis-course').inner_text()
    print(s)
    assert s.count('0 of 3 tasks complete')==2 and 'Engine Core' in s and 'Shield Generator' in s
    assert not errors,errors
    p.screenshot(path=folder/'pages-ship.jpg',quality=90)
    print('PASS Pages, cadet, skip, ship name, dock, My Ship')
    chrome.close()
