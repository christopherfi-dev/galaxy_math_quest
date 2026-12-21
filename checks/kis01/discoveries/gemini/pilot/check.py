"""Check packaged prompts and private preview, including offline phone layouts."""
from pathlib import Path
import sys, shutil, zipfile
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
out=here.parents[2]/'archive/2026-12-21-gemini'
files=sorted(here.glob('0[1-4]-*.txt'))
texts=[x.read_text().strip() for x in files]
assert len(files)==4
reply=(here/'Reply-to-Gemini.txt').read_text().strip()
with zipfile.ZipFile(out/'KIS-Gemini-First-Test.zip') as z:
    assert len(z.namelist())==9 and z.testzip() is None
    for name in z.namelist():
        base=Path(name).name
        original=(out/base if base.endswith('.png') else here.parents[2]/'story/ship.webp' if base=='Skipper.webp' else here/base)
        assert original.read_bytes()==z.read(name)
    print('PASS all nine ZIP files identical to source')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w,h in [(390,844),(1024,768),(768,1024),(320,568),(1366,768)]:
        ctx=b.new_context(viewport=dict(width=w,height=h),has_touch=True,is_mobile=w<1366,permissions=['clipboard-read','clipboard-write'])
        p=ctx.new_page()
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        url='http://localhost:3000/kis-art/'
        using_server='--server' in sys.argv
        if not using_server:
            ctx.set_offline(True)
            p.route('**/*',lambda r:r.fulfill(path=out/'KIS-Art-Desk.html',content_type='text/html'))
        resp=p.goto(url)
        assert resp.status==200 and resp.body()==(out/'KIS-Art-Desk.html').read_bytes()
        def fit():
            assert p.evaluate("document.body.scrollWidth<=innerWidth")
        for i,key in enumerate(['Skipper.webp','Dining-plan.png']):
            p.locator('nav button').nth(i).tap()
            p.evaluate('Promise.all([...document.images].map(i=>i.decode()))')
            assert p.locator('#pic').evaluate('(x)=>x.naturalWidth')==[960,2000][i]
            assert p.locator('textarea').input_value()==texts[i]
            p.locator('.copy').tap()
            p.wait_for_function("document.querySelector('#status').textContent.startsWith('Copied')",timeout=2500)
            assert p.evaluate('navigator.clipboard.readText()')==texts[i]
            fit()
            if w in (390,1024):
                p.wait_for_timeout(400)
                p.screenshot(path=out/f'{w}-{i+1}.jpg',quality=87,full_page=True)
            with p.expect_download() as d:
                p.locator('#save').tap()
            assert d.value.suggested_filename==key
            source=out/key if i else here.parents[2]/'story/ship.webp'
            assert Path(d.value.path()).read_bytes()==source.read_bytes()
        with p.expect_download() as d:
            p.locator('#tallySave').tap()
        assert d.value.suggested_filename=='Tally-Galley.webp'
        assert Path(d.value.path()).read_bytes()==(here/'Tally-Galley.webp').read_bytes()
        p.locator('#reply').tap()
        assert p.locator('#ref').is_hidden() and p.locator('#tallySave').is_visible()
        assert p.locator('textarea').input_value()==reply
        p.locator('.copy').tap()
        p.wait_for_function("document.querySelector('#status').textContent.startsWith('Copied')",timeout=2500)
        assert p.evaluate('navigator.clipboard.readText()')==reply
        fit()
        if w in (390,1024):
            p.screenshot(path=out/f'{w}-reply.jpg',quality=87,full_page=True)
        p.locator('#fresh').tap()
        assert p.locator('textarea').input_value()==texts[1] and p.locator('#ref').is_visible()
        p.goto(url+'#reply')
        p.wait_for_function("document.querySelector('#reply').getAttribute('aria-pressed')==='true'")
        assert p.locator('textarea').input_value()==reply
        p.goto(url+'#room')
        p.wait_for_function("document.querySelector('#fresh').getAttribute('aria-pressed')==='true'")
        assert p.locator('textarea').input_value()==texts[1]
        fit()
        p.locator('nav button').last.tap()
        for k in range(6):
            p.locator('select').select_option(index=k)
            value=p.locator('textarea').input_value()
            if k<5:
                name,pos=p.locator('select').input_value().split(' · ')
                assert value==texts[2].replace('POSITION',pos).replace('NAME',name)
            else: assert value==texts[3]
            fit()
        p.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
        p.locator('.copy').tap()
        assert p.locator('textarea').evaluate("t=>t.selectionEnd===t.value.length && t.selectionStart===0")
        fit()
        assert not errors,errors
        ctx.close()
        print('PASS',w,h,'prompt and reply, copy, fallback, 3 downloads, all 5 choices, map prompt, layout')
    b.close()
