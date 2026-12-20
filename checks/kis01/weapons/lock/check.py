"""Touch-only attempts against the portable preview. Read the visible digits."""
import argparse,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

def check(b,opts,width,height):
    p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,is_mobile=True,offline=True)
    p.set_default_timeout(14000)
    p.route('**/*',lambda r:r.fulfill(path=opts.html.resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda ex:errors.append(str(ex)))
    p.goto('http://localhost:8937/lock/')
    def snap(label):
        p.screenshot(path=opts.out/f'{width}-{label}.jpg',quality=91)
    def fits(label):
        assert not errors,errors
        size=p.evaluate("""()=>{
          const root=document.querySelector('#closeLook'),b=root.getBoundingClientRect();
          const targets=Array.from(root.querySelectorAll('button')).filter(el=>el.offsetWidth>0);
          return [root.scrollWidth-root.clientWidth,root.scrollHeight-root.clientHeight,
            b.right-innerWidth,b.bottom-innerHeight,Math.min(...targets.map(el=>el.offsetWidth)),
            Math.min(...targets.map(el=>el.offsetHeight))];
        }""")
        print(width,label,size)
        assert max(size[:4])<=1 and min(size[4:])>=44,(width,label,size)
        snap(label)
    def act(sel):p.locator(sel).tap()
    def values():return list(map(int,p.locator('#numbers button').all_text_contents()))
    def pressed():return p.locator('#numbers [aria-pressed=true]').all_text_contents()
    def pick(i):p.locator('#numbers button').nth(i).tap()
    def line():return p.locator('.rangeNotice').inner_text()
    grid=values()
    assert len(set(grid))==len(grid)==36 and min(grid)>=1 and max(grid)<=999
    fits('start')
    if width in (375,768,360):
        act('.rangeHelp');fits('help')
        p.close();return
    shape=[0,5,6,11,13,16,19,22,26,27,32,33]
    odd=[i for i,n in enumerate(grid) if n%2]
    even=next(i for i,n in enumerate(grid) if not n%2)
    extra=[i for i in odd if i not in shape]
    assert len(odd)==16 and len(extra)==4
    act('.rangeTry')
    assert 'Tap an odd' in line()
    pick(even);act('.rangeTry')
    assert '1 even number is on' in line() and '16 odd numbers are off' in line()
    fits('mistake')
    act('.rangeHelp');fits('help');act('.rangeTry')
    assert pressed()==[str(grid[even])]
    pick(even)
    for i in shape:pick(i)
    act('.rangeTry');fits('shape')
    assert line()=='4 odd numbers are off.'
    p.reload()
    assert grid==values() and pressed()==[str(grid[i]) for i in shape]
    for i in extra:pick(i)
    pick(even);act('.rangeTry')
    assert line()=='1 even number is on.'
    pick(even);act('.rangeTry')
    assert p.locator('#numbers .sign').count()==12 and len(pressed())==16
    assert p.locator('#numbers :disabled').count()==36
    assert p.locator('.rangeTry').inner_text()=='Test cannons' and not p.locator('.rangeStar').count()
    fits('unlocked')
    p.reload()
    assert p.locator('.rangeTry').inner_text()=='Test cannons'
    act('.rangeTry')
    assert p.locator('.rangeStar').count()==2
    p.wait_for_timeout(800);fits('hit')
    p.emulate_media(reduced_motion='reduce')
    act('.rangeTry')
    assert p.locator('.rangeBeam').first.evaluate("el=>getComputedStyle(el).animationName")=='none'
    p.reload()
    assert p.locator('.rangeStar').count()==2 and grid==values()
    act('.rangeExit')
    assert not pressed() and grid!=values()
    assert not errors,errors
    print('PASS',width)
    p.close()

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('html',type=Path)
    parser.add_argument('out',type=Path)
    parser.add_argument('--width',type=int)
    opts=parser.parse_args()
    opts.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for width,height in [(390,844),(1024,768),(768,1024),(375,667),(360,740),(320,568),(844,390)]:
            if not opts.width or opts.width==width:check(b,opts,width,height)
        b.close()
