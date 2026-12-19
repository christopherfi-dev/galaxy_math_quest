"""Reproduce a possible playthrough by fixing only the generator seed."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys,shutil
out=Path(sys.argv[1])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':1024,'height':768},has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=(out/'Quick-Targets.html').resolve(),content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.add_init_script('let init=699; Math.random=()=>((init=init*16807%2147483647)/2147483647);')
    p.set_default_timeout(2500)
    p.goto('http://localhost:8457/example/')
    def board():
        return sorted(int(x) for x in p.locator('.socket:enabled').all_text_contents())
    def shot(n):
        p.get_by_role('button',name='Hit '+str(n),exact=True).tap()
    def capture(name,targets):
        p.wait_for_timeout(430)
        print(name,p.locator('#history').inner_text(),board())
        assert board()==targets
        p.screenshot(path=out/(name+'.jpg'),quality=92)
    for last in [2,8,9]:
        p.tap('#start')
        for n in [4,8,8,8,2]:shot(n)
        capture('at-30',[2,5,8,9])
        shot(last)
        if last==9:
            capture('at-39',[2,4,7,8])
            p.wait_for_timeout(5700)
            capture('last-refresh',[1,2,4,8])
            assert 'No refresh' in p.locator('#stock').inner_text()
            shot(1)
        score=30+last+(last==9)
        p.tap('#stop')
        for n in [score,score//2]:
            p.fill('#answer',str(n));p.tap('form button')
        assert 'ready' in p.locator('#result').inner_text()
        print('Stopped at',score,'and allocated',score//2,'to each cannon.')
        p.screenshot(path=out/('end-'+str(score)+'.jpg'),quality=89)
        p.tap('#again')
        p.wait_for_selector('#start')
        p.reload()  # Each comparison starts with the same recorded seed.
    browser.close()
print('PASS')
