"""Offline design checks. Run with Python Playwright, Chromium and the pinned KIS 07 guest."""
import ast
from collections import Counter
from hashlib import sha1
from itertools import combinations
from pathlib import Path
import re
import shutil
import subprocess
import sys
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
PIN = '048902c80877b107cdb98a1eea1c03495ba662db'
raw = (Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else
       subprocess.check_output(['git','show',PIN+':docs/kis-demo/index.html'],cwd=HERE))
assert sha1(b'blob %d\0' % len(raw)+raw).hexdigest() == '3e02d0579738851a03fb54b1d52c1561b3bbfcb8'
guest = raw.decode()
stock = ast.literal_eval(re.search(r'const CARGO = (\[.*?\]);',guest,re.S)[1])
need = ast.literal_eval(re.search(r'const CARGO_NEED = (\[.*?\]);',guest)[1])
loads = list(combinations(range(len(stock)),7))
tons = lambda a: sum(stock[i][1] for i in a)
starred = [a for a in loads if set(need)<=set(a)]
valid = [a for a in starred if tons(a)==30]
def swaps(a):
    return min(len(set(a)-set(b)) for b in valid)
assert len(loads)==330 and len(starred)==126 and len(valid)==11
assert sum(tons(a)==30 for a in loads)==33
assert Counter(map(swaps,starred))=={0:11,1:89,2:26}
assert set.intersection(*map(set,valid))=={1,5,7}
assert len({tuple(sorted(stock[i][1] for i in a)) for a in valid})==4
print('330 loads, 33 at 30 tons, 11 valid. Among 126 starred loads, 89 need one swap and 26 need two.')

html = (HERE/'scale.html').read_text()
def journey(browser,w,h):
    page = browser.new_page(viewport=dict(width=w,height=h), has_touch=True)
    errors=[]
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    url='http://localhost:8492/kis-scale/'
    page.goto(url+'?example')
    e=page.evaluate
    tap=page.tap
    def load(i):
        tap(f'[data-id="{i}"]')
    def weigh(total,expected):
        page.fill('#total',str(total))
        tap('#check')
        assert expected in page.inner_text('#message'),page.inner_text('#message')
    def shot(name):
        assert e('document.documentElement.scrollWidth<=innerWidth')
        assert e('!Array.from(document.querySelectorAll(".crate")).some(c=>c.scrollWidth>c.clientWidth+1)')
        assert e('document.querySelector("#message").getBoundingClientRect().bottom<=innerHeight')
        if w in (1024,390):
            page.mouse.move(0,0)
            page.screenshot(path=HERE/f'{name}-{w}.png')
    assert e('cargo')==stock and e('required')==need
    assert e('xs=>xs.map(complete)',loads)==[a in valid for a in loads]
    if w==1024:
        # Submit the actual total for every selection, then try 30 regardless of the load.
        for guess in (False,True):
            passed = e('''([loads,guess])=>{
                const before=state;
                const results=loads.map(on=>{
                    state={on,total:String(guess?30:weight(on)),done:false,away:false};
                    $('form').requestSubmit();
                    return state.done;
                });
                state=before; render(); return results;
            }''',[loads,guess])
            assert passed==[a in valid for a in loads]
    start=e('state.on')
    assert tons(start)==27 and swaps(start)==2
    load(1)
    assert e('state.on')==start
    weigh(30,'addition')
    weigh(27,'more than one')
    shot('change')
    tap('#leave')
    page.reload()
    assert page.is_visible('#resume')
    tap('#resume')
    assert e('state.on')==start and page.input_value('#total')=='27'
    load(2)
    assert page.input_value('#total')==''
    load(1)
    weigh(29,'more weight')
    load(0)
    load(4)
    weigh(30,'Power Bay')
    page.reload()
    assert e('state.done && document.querySelector("#route").classList.contains("clear")')
    assert e('document.querySelectorAll("#shelf .crate").length===4 && document.querySelectorAll("#hold .crate").length===7')
    shot('clear')
    page.goto(url)
    assert e('!state.done && state.on.length===0')
    if w==1024:
        page.screenshot(path=HERE/'start-1024.png')
    tap('#check')
    assert '7 places' in page.inner_text('#message')
    no_star=next(a for a in loads if tons(a)==30 and not set(need)<=set(a))
    for i in no_star:
        load(i)
    weigh(30,'Voltara')
    assert not e('state.done')
    page.goto(url+'?example')
    assert e('state.done')
    tap('#again')
    assert e('!state.done && !state.on.length')
    assert not errors,errors
    print(w,h,'passed')
    page.close()

with sync_playwright() as playwright:
    browser=playwright.chromium.launch(executable_path=shutil.which('chromium'))
    for size in [(1024,768),(768,1024),(390,760)]:
        journey(browser,*size)
    browser.close()
