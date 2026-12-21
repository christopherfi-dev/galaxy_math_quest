"""Check the dependency graph, extract only the personal guide and try all clipboard actions."""
from pathlib import Path
import json,zipfile,shutil,sys,socket
from urllib.request import build_opener,ProxyHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
d=json.loads((root/'plan.json').read_text())
zpath=root/'KIS-Gemini-Batches.zip'
known=set(d['refs'])
assert len(d['batches'])==5
for b,count in zip(d['batches'],[7,6,5,1,1]):
    assert len(b['items'])==count
    assert set(b['need'])<=known
    assert len(set(b['need']))==len(b['need'])
    assert (root/'kit/Messages'/(b['code']+'.txt')).read_text().strip()==b['message']
    assert set(b['need'])=={r for j in b['items'] for r in j['needs']}
    for x in b['items']:
        assert x['id'] not in known and x['id'].startswith(b['code'])
        assert x['block'] in x['single'] and x['block'] in b['message']
    known.update(x['id'] for x in b['items'])
    print(b['code'],count,'results from',b['need'])
assert sum(x['slots'] for b in d['batches'][:3] for x in b['items'])==91
with zipfile.ZipFile(root.parent/'2026-12-21-painted-breakfast/kis-dining-hall-assets.zip') as master:
    for file in ('Bea-front.jpg','Mug.jpg'):
        assert (root/'kit/01-Attach'/file).read_bytes()==master.read(file)
for k,v in [('Dining.jpeg','dining-2.jpeg'),('Five-ships.jpeg','five-ships.jpeg')]:
    assert (root/'kit'/d['refs'][k]).read_bytes()==(root.parent/'2026-12-21-art-review'/v).read_bytes()
out=Path(sys.argv[1])/'kis-batches'
relative={str(p.relative_to(root/'kit')):p for p in (root/'kit').rglob('*') if p.is_file()}
with zipfile.ZipFile(zpath) as archive:
    assert not archive.testzip() and sorted(archive.namelist())==sorted('KIS-Gemini/'+p for p in relative)
    for rel,p in relative.items():
        payload=archive.read('KIS-Gemini/'+rel)
        assert payload==p.read_bytes()
        op=out/('index.html' if rel=='START.html' else rel)
        op.parent.mkdir(exist_ok=True,parents=True)
        op.write_bytes(payload)
print('Verified',len(relative),'ZIP members and staged extracted copy')
opener=build_opener(ProxyHandler({}))
url='http://localhost:3000/kis-batches/'
for rel,p in relative.items():
    with opener.open(url+('' if rel=='START.html' else rel)) as f:
        assert f.read()==p.read_bytes(),rel
with opener.open(url.replace('localhost',socket.gethostbyname(socket.gethostname()))) as f:
    assert f.read()==relative['START.html'].read_bytes()
print('Verified served bytes on port 3000')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(1280,875),(390,844)]:
        page=browser.new_page(viewport={'width':w,'height':h},permissions=['clipboard-read','clipboard-write'])
        page.set_default_timeout(3500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto(url)
        def width():
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        def copy(selector):
            selector.click()
            page.wait_for_timeout(45)
            return page.evaluate('navigator.clipboard.readText()')
        for idx,b in enumerate(d['batches']):
            page.locator('nav button').nth(idx).click()
            assert page.locator('#files>*').count()==len(b['need'])
            page.locator('img').evaluate_all('els=>Promise.all(els.map(el=>el.decode()))')
            assert page.locator('article').count()==len(b['items'])
            assert page.locator('#plain').get_attribute('href')=='Messages/'+b['code']+'.txt'
            width()
            if idx==0:page.screenshot(path=root/'tests'/f'{w}.jpg',quality=90)
            assert copy(page.locator('#copy'))==b['message']
            for k,x in enumerate(b['items']):
                assert copy(page.locator('article button').nth(k))==x['single']
            if idx<3:
                page.locator('input').first.check()
                rest=copy(page.locator('#rest'))
                assert b['items'][0]['block'] not in rest and all(x['block'] in rest for x in b['items'][1:])
                assert rest.startswith('Return '+str(len(b['items'])-1)+' SEPARATE')
                for k in range(1,len(b['items'])-1):page.locator('input').nth(k).check()
                assert copy(page.locator('#rest'))==b['items'][-1]['single']
                width()
        page.reload()
        assert page.locator('input:checked').count()==6
        page.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined});document.execCommand=()=>false")
        page.locator('#copy').click()
        assert page.locator('textarea').is_visible()
        assert page.locator('textarea').evaluate('el=>el.selectionEnd-el.selectionStart===el.value.length')
        assert not errors,errors
        print(w,'5 messages, 20 single prompts, unfinished prompts, persistence and manual selection checked')
        page.close()
    browser.close()
