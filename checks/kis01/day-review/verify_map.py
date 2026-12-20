"""Check the design comparison, including the door count and phone layout."""
import shutil
from pathlib import Path
from collections import deque
from playwright.sync_api import sync_playwright
import sys
folder=Path(__file__).parent.resolve()
out=Path(sys.argv[1])
out.mkdir(exist_ok=True,parents=True)
def check_path(edges, route, skip, west):
    targets=set('dock shield weapons engine survey launch nav power'.split())
    if west: targets.add('stores')
    neighbors={}
    for a,b in edges:
        neighbors.setdefault(a,set()).add(b)
        neighbors.setdefault(b,set()).add(a)
    assert route[0]=='dock' and route[-1]=='launch' and targets<=set(route)
    assert all(b in neighbors[a] for a,b in zip(route,route[1:]))
    assert not skip or 'mess' not in route
    assert neighbors['power']=={'nav'} and route.index('nav')<route.index('power')
    # Inspection only. The pilot can load the lift on the first Navigation visit.
    queue=deque([('dock',frozenset({'dock'}),0)])
    seen=set()
    while queue:
        here,done,n=queue.popleft()
        if (here,done) in seen:continue
        seen.add((here,done))
        if here=='launch' and targets<=done:
            assert n==len(route)-1
            return n
        for dest in neighbors[here]:
            if not (skip and dest=='mess'):
                queue.append((dest,done|{dest},n+1))
    raise AssertionError('No route')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(has_touch=True,offline=True)
    p.route('**/*', lambda r: r.fulfill(path=folder/'index.html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8964/compare/',timeout=90000)
    p.set_default_timeout(65000)
    for w,h in [(320,568),(390,844),(768,1024),(1024,768)]:
        p.set_viewport_size(dict(width=w,height=h))
        for west in [False,True]:
            p.tap('#eleven' if west else '#nine')
            assert p.locator('.room').count()==(11 if west else 9)
            if w in (390,1024) and west:p.screenshot(path=out/f'{w}-loop.jpg',full_page=True)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll(".room")].every(b=>[...b.children].every(c=>c.getBoundingClientRect().width<=b.clientWidth+1 && c.getBoundingClientRect().bottom<=b.getBoundingClientRect().bottom))')
            for skip in [True,False]:
                p.locator('#skip').set_checked(skip)
                edges,route=p.evaluate('[edges,route]')
                n=check_path(edges,route,skip,west)
                assert p.inner_text('#meter')==str(n)+' crossings'
                print(w,len(p.locator('.room').all()),'rooms, skip dining',skip,'shortest tour',n)
                if w==390:
                    p.evaluate('route.forEach(key=>{el("step").click();if(current!==key)throw Error(key)})')
            p.tap('#shield')
            assert 'Shield Bay' in p.inner_text('#place')
    browser.close()
