"""Private single-device rehearsal. Exercise all three assignments of the scarce blocks."""
import sys,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1])
def practice(b,w,h,swap):
    p=b.new_page(viewport={'width':w,'height':h},is_mobile=True,offline=True,has_touch=True)
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.route('**/*',lambda r:r.fulfill(path=out/'Power.html',content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.set_default_timeout(5000)
    p.goto('http://localhost:8921/power/')
    def snap(name):
        p.screenshot(path=out/f'{h}-{name}.jpg',quality=91,full_page=True)
        assert not errors,errors
        dims=p.evaluate('[document.documentElement.scrollWidth,document.documentElement.scrollHeight]')
        assert dims[0]<=w+1 and dims[1]<=h+1,(name,w,h,dims)
    def tap(key):
        p.locator(f'[data-pb="{key}"]').tap()
    def qty(n):p.locator('#pbQty').select_option(str(n))
    def reload():
        before=p.evaluate('model')
        p.reload()
        assert before==p.evaluate('model')
    snap('open')
    tap('row0');tap('pile0');snap('first')
    tap('send');snap('feedback');tap('send')
    tap('example');snap('gems')
    for i in range(5):tap('gem100')
    for i in range(4):tap('gem10')
    snap('packed');tap('back')
    assert p.evaluate('model.trays[0][0]===1')
    tap('help');tap('real');snap('real');tap('back')
    tap('crew');tap('pass');tap('bin0-0');tap('undo')
    tap('crew');tap('clear');tap('back');reload()
    assert p.evaluate('model.trays[0][0]===1&&model.pilot===2')
    tap('crew');tap('clear');tap('confirm')
    assert p.evaluate('!model.moves.length')
    tap('row3');tap('pile0');tap('send');snap('over')
    assert 'Too much' in p.locator('[data-pb=row3]').inner_text()
    assert 'Too much power for Weapons' in p.locator('.pbGuide').inner_text()
    tap('bin3-0')
    assert p.evaluate('model.trays[3][0]===0')
    for i,row in enumerate([[1,2,3,7],[1,1,9,3],[1,0,9,7],[0,9,3,3]]):
        if i==swap:row[0]=0;row[1]+=10
        tap('row'+str(i))
        for k,n in enumerate(row):
            if n:qty(n);tap('pile'+str(k))
        if i==1:
            tap('crew');tap('pass');reload();snap('half')
    snap('ready');tap('send');snap('done');reload()
    assert p.evaluate('model.done') and ['Engine','Navigation','Shield'][swap] in p.locator('.pbSuccess').inner_text()
    tap('crew');snap('moves');tap('back')
    p.tap('#again')
    assert p.evaluate('!model.done && !model.moves.length')
    print('PASS',w,h,'ten hundreds for',swap,'gem example, physical option, both pilots, undo, leave and resume, send, replay')
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for dims in [(390,614,0),(1024,768,2),(768,1024,1),(390,844,2)]:
        practice(b,*dims)
    b.close()
