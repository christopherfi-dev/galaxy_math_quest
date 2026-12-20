"""Recreate a small legal KIS 07 emergency and see what a child can actually tap."""
from pathlib import Path
import sys
src=Path(sys.argv[1])
out=Path(sys.argv[2])
sys.argv=sys.argv[:2]
from revisit import guest,setup,shutil,sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8492/kis-demo/',timeout=65000)
    p.evaluate(setup)
    p.locator('#cadpick button').first.tap()
    p.tap('#skipintro');p.locator('#toy button').first.tap();p.wait_for_timeout(500)
    p.evaluate("""()=>{S.emp={r:1,step:'read',start:{h:2,t:3,o:2},store:{h:2,t:3,o:2},bin:{h:0,t:0,o:0},need:115};startBlocks()}""")
    def snap(key):
        p.wait_for_timeout(450)
        p.screenshot(path=out/(key+'.jpg'),quality=88)
    snap('read')
    p.evaluate('answer(232)')
    snap('send')
    p.tap('#brk')
    p.locator('[data-s=t]').first.tap()
    snap('open')
    assert p.evaluate('S.emp.store.o===12 && empVal(S.emp.store)===232')
    p.set_viewport_size({'width':390,'height':614})
    snap('short')
    for kind in ['h','t','o']:
        print(kind,p.locator('[data-s='+kind+']').first.bounding_box())
    print('PASS original 232 after one exchange, cell targets measured in CSS pixels')
    b.close()
