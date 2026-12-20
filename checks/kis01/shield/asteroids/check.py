"""Use visible controls in the offline Asteroid Field. Measure every layout."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def play(b,opts,width,height):
    p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(22000)
    p.route('**/*',lambda r:r.fulfill(path=opts.html.resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8937/rocks/')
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
        if width in (390,1024) or name in ('total','fit','ready','end') or (width,name) in fits:
            p.screenshot(path=opts.out/f'{width}-{name}.jpg',quality=90)
    def hit(label):p.get_by_role('button',name=label,exact=True).tap()
    def keys(n):
        for k in str(n):p.locator(f'[data-unit="{k}"]').tap()
    def check(step,n):
        assert not errors,errors
        assert p.locator('.af').get_attribute('data-wave')==step
        assert p.locator('.af-rock').count()==n
    def answer():return p.locator('#shieldAnswer').inner_text()
    def message(word):assert word in p.locator('.sr-feedback').inner_text()
    def slots(n,covered):
        assert p.locator('.af-slot').count()==n
        assert p.locator('.af-hit').count()==covered
    def change(label,times):
        for _ in range(times):hit(label)
    check('count',12);snap('total')
    keys(3);hit('Charge');message('one row');snap('one-row')
    hit('Help');snap('help');assert answer()=='3'
    keys(12);hit('Charge');check('held',12);slots(12,12);snap('held')
    hit('Next wave');check('count',6);keys(6);hit('Charge');hit('Next wave')
    check('count',30);snap('six')
    keys(30);hit('Charge');slots(30,30);snap('charged')
    hit('Next wave');check('fit',30);slots(30,15);snap('fit')
    p.keyboard.type('30');hit('Test shield');check('fit',30);message('outside');snap('miss')
    hit('Help');snap('guide');slots(30,15)
    hit('Help')
    change('Increase cells in each row',5);slots(60,30)
    hit('Test shield');check('fit',30);message('empty');snap('too-many')
    change('Decrease rows',2);slots(40,30)
    p.reload();check('fit',30);slots(40,30);snap('resumed')
    hit('Decrease rows');slots(30,30);snap('ready')
    hit('Test shield');check('safe',30);snap('end')
    p.reload();check('safe',30);hit('Try again');check('count',12)
    if width in (390,1024):
        keys(1)
        p.goto('http://localhost:8937/rocks/#last')
        p.wait_for_selector('.af[data-wave="fit"]')
        slots(30,15)
        change('Decrease rows',3);change('Increase cells in each row',5)
        hit('Test shield');check('safe',30);hit('Try again');check('fit',30)
        p.goto('http://localhost:8937/rocks/?full')
        check('count',12);assert answer()=='1'
    print('PASS',width,height,'four waves, hints, same power, different shapes, partial and completed saves')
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
        for w,h in [(390,844),(1024,768),(320,568),(844,390),(375,667),(768,1024)]:
            play(browser,opts,w,h)
        browser.close()
    assert not fits,fits
    print('PASS visible controls at least 44 px, no scrolling or overflow')
