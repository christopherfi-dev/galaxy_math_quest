"""Use visible controls in the offline Energy Grid. Measure every layout."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def play(b,opts,width,height):
    p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(22000)
    p.route('**/*',lambda r:r.fulfill(path=opts.html.resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8937/grid/')
    def snap(name):
        assert not errors,errors
        size=p.evaluate("""()=>{
          const root=document.querySelector('#closeLook'),b=root.getBoundingClientRect();
          const controls=[...root.querySelectorAll('button')].filter(el=>el.offsetWidth);
          return [root.scrollWidth-root.clientWidth,root.scrollHeight-root.clientHeight,
            b.right-innerWidth,b.bottom-innerHeight,Math.min(...controls.map(el=>el.offsetWidth)),
            Math.min(...controls.map(el=>el.offsetHeight))];
        }""")
        if max(size[:4])>1 or min(size[4:])<44:
            print('BAD FIT',width,name,size)
            fits.append((width,name))
        if width in (390,1024) or name in ('total','tap','dial','number','end','cargo','cargo-tap','cargo-dial','cargo-done') or (width,name) in fits:
            p.screenshot(path=opts.out/f'{width}-{name}.jpg',quality=90)
    def hit(label):p.get_by_role('button',name=label,exact=True).tap()
    def keys(n):
        for k in str(n):p.locator(f'[data-unit="{k}"]').tap()
    def row(i):p.locator('button.eg-row').nth(i).tap()
    def step():return int(p.locator('.eg').get_attribute('data-stage'))
    def count():return p.locator('.eg-cell').count()
    def message(text):assert text in p.locator('.sr-feedback').inner_text()
    snap('total');assert step()==0 and count()==12
    if width in (390,1024):
        keys(3);hit('Check total');message('one row');snap('one-row')
        hit('Help');snap('help');hit('Back to grid')
    keys(12);hit('Check total');assert step()==1 and count()==12
    snap('choice')
    hit('Move cells');row(0);snap('tap');assert count()==12
    if width in (390,1024):
        hit('Check plan');message('gold');snap('incomplete')
        row(0);row(2);hit('Check plan');message('Undo');snap('uneven')
        hit('Undo');hit('Undo')
    hit('Enter a number');keys(1);hit('Check plan');message('extra cell')
    snap('number');assert count()==12
    if width in (390,1024):
        p.reload();assert p.locator('output').inner_text()=='1'
        hit('Move cells');assert p.locator('.eg-loose .eg-new').count()==2
        hit('Help');snap('move-help');hit('Back to grid')
        hit('Enter a number');assert p.locator('output').inner_text()=='1'
    if width in (390,768,320):
        hit('Move cells');row(1);row(2);snap('even')
        assert count()==12 and p.locator('.eg-add').count()==0
        assert 'Check your plan' in p.locator('.eg h3').inner_text()
    else:keys(4)
    hit('Check plan');assert step()==2
    snap('dial')
    assert p.evaluate("""new Set([...document.querySelectorAll('.eg-row')].map(r=>r.querySelector('.eg-cell').getBoundingClientRect().left)).size===1""")
    assert p.locator('.eg-plan .eg-new').count()==1
    hit('4');hit('Start backup');message('new total');snap('four');assert step()==2
    if width in (390,1024):
        hit('Help');snap('dial-help');hit('Back to grid')
        p.reload();assert p.locator('.eg-dial [aria-pressed=true]').inner_text()=='4'
    hit('1');snap('one');hit('Start backup')
    assert count()==12 and step()==3
    p.wait_for_timeout(600);snap('end')
    if width in (390,1024):p.reload();assert step()==3
    hit('Cargo ship practice');snap('cargo')
    assert count()==24 and step()==0
    assert p.locator('.eg').get_attribute('data-job')=='1'
    keys(12);hit('Check total');assert step()==0
    keys(24);hit('Check total');assert step()==1;snap('cargo-choice')
    hit('Move cells');row(0);row(2);snap('cargo-tap');assert count()==24
    if width in (390,1024,320):
        for _ in range(4):row(0)
        hit('Check plan');message('Undo');snap('cargo-uneven')
        assert count()==24
        assert p.evaluate('''()=>{
          const cells=[...document.querySelectorAll('.eg-row:not(.eg-loose) .eg-cell')];
          const widths=cells.map(x=>x.getBoundingClientRect().width);
          return Math.max(...widths)-Math.min(...widths)<1;
        }''')
        for _ in range(4):hit('Undo')
    hit('Enter a number');keys(4);hit('Check plan');assert step()==1
    snap('cargo-number')
    if width in (390,1024):
        p.reload();assert p.locator('output').inner_text()=='4'
    hit('Move cells');assert p.locator('.eg-loose .eg-new').count()==4
    if width in (390,768,320):
        for i in [1,1,2,0]:row(i)
        assert p.locator('.eg-add').count()==0
        assert 'Move its cells' not in p.locator('.sr-info').inner_text()
        snap('cargo-even')
    else:
        hit('Enter a number');keys(8)
    hit('Check plan');assert step()==2;snap('cargo-dial')
    assert p.locator('.eg-plan .eg-new').count()==0
    assert p.locator('.eg-before .eg-cell').count()==6 and p.locator('.eg-plan .eg-cell').count()==8
    assert p.evaluate('''()=>{
       const coords=sel=>[...document.querySelectorAll(sel+' .eg-cell')].map(el=>el.getBoundingClientRect().x);
       const after=coords('.eg-plan');
       return coords('.eg-before').every((x,i)=>Math.abs(x-after[i])<1);
    }''')
    hit('1');hit('Start backup');assert step()==2;message('too few')
    hit('Help');snap('cargo-help')
    assert p.locator('.eg-plan .eg-new').count()==2
    hit('Back to grid')
    assert p.locator('.eg-dial [aria-pressed=true]').inner_text()=='1'
    hit('2');hit('Start backup');assert step()==3 and count()==24
    snap('cargo-done')
    assert p.locator('.eg-new').count()==6
    if width in (390,1024):p.reload();assert step()==3 and count()==24
    hit('Try again');assert step()==0 and count()==12
    if width==390:
        p.goto('http://localhost:8937/grid/?review#cargo');assert count()==24 and step()==0
        keys(24);hit('Check total');hit('Enter a number');keys(8);hit('Check plan')
        hit('2');hit('Start backup');hit('Try again');assert step()==0 and count()==24
        p.goto('http://localhost:8937/grid/?full');assert count()==12 and step()==0
    print('PASS',width,height,'both ships, drafts, equal groups, dial, help and replay')
    p.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('html',type=Path)
    parser.add_argument('out',type=Path)
    opts=parser.parse_args()
    opts.out.mkdir(exist_ok=True,parents=True)
    fits=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for w,h in [(320,568),(844,390),(375,667),(390,844),(1024,768),(768,1024)]:
            play(browser,opts,w,h)
        browser.close()
    assert not fits,fits
    print('PASS visible controls at least 44 px, no scrolling or overflow')
