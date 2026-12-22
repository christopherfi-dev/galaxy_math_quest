"""Use visible controls in the offline Cargo lift. Measure every layout."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def play(b,opts,width,height):
    p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(22000)
    p.route('**/*',lambda r:r.fulfill(path=opts.html.resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8937/cargo/#swap')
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
        if width in (390,1024) or name in ('total','change','guide','end') or (width,name) in fits:
            p.screenshot(path=opts.out/f'{width}-{name}.jpg',quality=90)
    def hit(label):p.get_by_role('button',name=label,exact=True).tap()
    def keys(n):
        for k in str(n):p.locator(f'[data-unit="{k}"]').tap()
    def change(*ids):
        for i in ids:p.locator(f'[data-crate="{i}"]').tap()
    def verify(n):
        keys(n);hit('Weigh')
    def message(s):assert s in p.locator('.sr-feedback').inner_text()
    def value(n):assert p.locator('#cl-total').inner_text()==str(n)
    def terms(s):assert s in p.locator('.cl-swap').inner_text()
    snap('total')
    verify(30);message('Check');snap('wrong')
    verify(27);message('Yes, 27 tons!');snap('right')
    change(2,1);value('?');terms('27 − 5 + 7');snap('change')
    hit('Weigh');message('Enter');hit('Help');snap('guide')
    keys(2);p.reload();value(2);terms('27 − 5 + 7');snap('resume')
    keys(9);hit('Weigh');message('Yes, 29 tons!')
    change(0,4);terms('29 − 3 + 4');value('?');snap('second')
    verify(30);assert p.locator('.cl').get_attribute('data-done')=='true';snap('end')
    p.reload();hit('Try again');value('?')
    if width in (390,1024):
        p.goto('http://localhost:8937/cargo/?fresh')
        hit('Weigh');message('Fill');snap('start')
        change(0,1,2,3,4,5,6);verify(30);message('both')
        change(3,6,7,9);value('?');verify(30)
        assert p.locator('.cl').get_attribute('data-done')=='true'
    print('PASS',width,height,'27, 29, 30, change of crates, hints, reload, empty and full')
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
        for w,h in [(390,844),(1024,768),(320,533),(320,568),(844,390),(375,667),(768,1024)]:
            play(browser,opts,w,h)
        browser.close()
    assert not fits,fits
    print('PASS visible controls at least 44 px, no scrolling or overflow')
