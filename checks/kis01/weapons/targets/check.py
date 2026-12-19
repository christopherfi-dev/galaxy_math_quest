"""Browser check of the standalone wall, synthetic local data only."""
import sys,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
out=Path(sys.argv[1])
def inspect(browser,size):
    width,height=size
    p=browser.new_page(viewport={'width':width,'height':height},is_mobile=True,has_touch=True,offline=True)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(path=(out/'Quick-Targets.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.add_init_script('''let init=442; Math.random=()=>((init=init*16807%2147483647)/2147483647);''')
    p.goto('http://localhost:8457/target/')
    def snap(name):
        assert not errors,errors
        p.screenshot(path=out/f'{width}-{name}.jpg',quality=89)
    def tap(selector):
        p.locator(selector).tap(timeout=3000)
    def view():
        return p.evaluate('''Array.from(document.querySelectorAll(".socket"),b=>b.disabled?0:Number(b.textContent))''')
    def shoot(i):
        p.locator('.socket').nth(i).tap(timeout=3000)
    def fits():
        return p.evaluate('''[document.documentElement.scrollWidth,document.documentElement.scrollHeight]''')
    def answer(n):
        p.locator('#answer').fill(str(n));tap('form button')
    snap('open')
    tap('#start')
    print(width,'live',fits())
    snap('start')
    assert view().count(0)==5
    assert fits()[0]<=width and fits()[1]<=height
    score=0
    while score<32:
        board=view()
        ends=[n for n in board if n and 32<=score+n<=40 and (score+n)%2==0]
        n=max(ends or board)
        shoot(board.index(n))
        score+=n
        if score==n and width==1024:
            same=view()
            p.reload()
            snap('resume');tap('#resume')
            assert view()==same
    snap('choice')
    tap('#stop');snap('stop')
    assert p.locator('#grid .hit').count()==1
    assert score%2==0 and score<=40
    answer(score-1)
    assert 'again' in p.locator('#feedback').inner_text()
    answer(score);snap('share')
    answer(score//2);snap('end')
    assert 'ready' in p.locator('#result').inner_text()
    print(width,'finished',p.locator('#history').inner_text(),'=',score)
    tap('#again');p.wait_for_selector('#slow');tap('#slow')
    prior=view();p.wait_for_timeout(200)
    assert prior==view() and p.locator('#clock').inner_text()=='No timer'
    if width==1024:
        shoot(prior.index(max(prior)));tap('#stop');tap('#again')
        p.wait_for_selector('#start');tap('#start')
        first=view()
        p.wait_for_timeout(6200);snap('refresh')
        assert first!=view() and p.locator('#stock').inner_text()=='No refresh left'
        shoot(view().index(max(view())))
        p.wait_for_timeout(6200);snap('timeout')
        assert 'Time' in p.locator('#result').inner_text()
        assert p.locator('#grid .hit').count()==1
        assert p.locator('#stop').is_hidden()
        print('Real clock: refreshed once, hit once, then ended')
    assert not errors,errors
    p.close()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(390,844),(768,1024),(1024,768)]:inspect(b,size)
    b.close()
print('PASS')
