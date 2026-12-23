"""Reuse the guest touch driver against the exact guest build. Capture the clues in order."""
import sys, tempfile, subprocess
from pathlib import Path
from types import SimpleNamespace
from playwright.sync_api import sync_playwright
root = Path(__file__).resolve().parent
source = root.parents[1] / 'connected'
sys.path.insert(0, str(source))
rev = 'bb59f3574b673799dc207798e59fab906b22fd36'
# Add one focused route to the test harness in memory. Never alter the game.
driver = (source / 'check.py').read_text()
start = driver.index("        if opts.journey=='exhibits':")
end = driver.index("        check('!badFeet.length')\n        print('PASS',opts.journey)",start)
driver = driver[:start]+"""
        def record(name):
            photo(name)
            print(name, e('document.body.innerText.slice(-330)'))
        photo('before')
        if opts.width==1024:
            touch('dock_tunnel');record('crate')
            btn('Push the crate');record('steps')
            btn('Go down');wait();room('dock');record('dark')
            go('shield');touch('poster');record('corner')
            btn('Look behind it');record('switch');btn('Press');record('lit')
            go('dock');touch('dock_tunnel');btn('Go down');wait();room('tunnel')
            touch('tunnel_store');btn('Follow the tracks');wait();room('store')
            touch('chest');record('chest')
            def count():
                return e('[S.cards.length,S.secrets,gmqBattleCount(S,0).finds,gmqBattleCount(S,0).left]')
            print('Opening chest [cards, secrets, credited finds, calculated battles]', count())
            btn('Take')
            check('rehearsal.story.taken.badge')
            print('Taking badge', count())
            p.reload(timeout=120000);reset();room('store')
            print('After reload [steps, light, badge]', e('[rehearsal.story.moved,rehearsal.story.light,rehearsal.story.taken.badge]'),count())
        else:
            go('nav');record('cargo-room')
            touch('cargo');record('load')
""" + driver[end:]
driver = driver.replace("print('PASS',opts.journey)", "print('Route complete at width',opts.width)")
scope = {'__name__':'room_driver'}
exec(compile(driver,'room_driver','exec'),scope)
with tempfile.TemporaryDirectory() as work, sync_playwright() as pw:
    path = Path(work)/'index.html'
    path.write_bytes(subprocess.check_output(['git','show',rev+':docs/kis-dev/index.html'],cwd=root))
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    for w in (768,1024):
        opts = SimpleNamespace(journey='photos',html=path,previous=None,width=w,out=root/'guest',prior=False)
        page = browser.new_page(viewport={'width': w, 'height':1792-w},has_touch=True,offline=True)
        scope['play'](page, opts)
        page.close()
    browser.close()
