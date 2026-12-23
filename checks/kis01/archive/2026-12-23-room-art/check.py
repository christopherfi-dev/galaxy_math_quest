"""Test the exact downloaded kit offline. Copy is intercepted in the test browser."""
from pathlib import Path
import zipfile, tempfile,shutil
from playwright.sync_api import sync_playwright
from requests_kis import jobs,waves,routes
root=Path(__file__).resolve().parent
out=root/'tests'
out.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as temp,zipfile.ZipFile(root/'KIS-Gemini-Rooms.zip') as z,sync_playwright() as pw:
    assert z.testzip() is None
    assert len(z.namelist())==len(set(z.namelist()))
    assert all(p.startswith('KIS-Gemini-Rooms/') and '..' not in p for p in z.namelist())
    z.extractall(temp)
    kit=Path(temp)/'KIS-Gemini-Rooms'
    for f in kit.rglob('*'):
        if f.is_file():
            assert (root/'kit'/f.relative_to(kit)).read_bytes()==f.read_bytes()
            if f.suffix in ('.txt','.html'):assert 'drive.google.com' not in f.read_text()
    print('PASS ZIP integrity and file comparison',len(z.namelist()),'files')
    assert len(jobs)==len(set(j[0] for j in jobs))==23
    assert set(routes)==set(j[0] for j in jobs if '-floor.png' in j[2][0])
    for id,title,refs,prompt,check in jobs:
        if id not in routes:
            assert '#FF00FF' in prompt
            for n in range(1,7):assert '\n'+str(n)+'. ' in prompt
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for width,height in [(1280,900),(768,1024),(390,800)]:
        errors=[]
        page=browser.new_page(viewport=dict(width=width,height=height),offline=True)
        page.set_default_timeout(12000)
        page.on('pageerror',lambda e:errors.append(str(e)))
        if width==390:page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:null});document.execCommand=()=>false")
        else:page.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async txt=>window.testClip=txt}})")
        from urllib.parse import urlparse
        def serve(r):
            p=kit/urlparse(r.request.url).path.lstrip("/")
            if p.is_file() and p.resolve().is_relative_to(kit):r.fulfill(path=p)
            else:r.abort()
        page.route("**/*",serve)
        page.goto("https://kit.test/START.html")
        def copied():
            if width==390:return page.locator('textarea').evaluate('t=>t.value.slice(t.selectionStart,t.selectionEnd)')
            return page.evaluate('window.testClip')
        assert page.locator('nav button').count()==5,errors
        for i,code in enumerate(waves):
            page.locator('nav button').nth(i).click()
            page.evaluate("Promise.all(Array.from(document.images,img=>img.decode()))")
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            assert page.locator('#files a').count()==len(list((kit/(code+'-Attach')).iterdir()))
            assert page.locator('#plain').get_attribute('href')=='Messages/'+code+'.txt'
            assert page.evaluate("Array.from(document.images).every(x=>x.naturalWidth>0 && (!x.src.includes('floor') || (x.naturalWidth===2000 && x.naturalHeight===1125)))")
            if i==0:
                page.evaluate('window.scrollTo(0,0)')
                page.screenshot(path=out/f'{width}.jpg',quality=88)
            page.click('#copy')
            msg=(kit/'Messages'/(code+'.txt')).read_text().strip()
            assert copied()==msg,(code,width)
            rows=page.locator('article')
            count=rows.count()
            assert msg.startswith(f'Return {count} SEPARATE')
            for j in range(count):
                id=code+str(j+1)
                rows.nth(j).locator('button').click()
                assert copied()==(kit/'Retry'/(id+'.txt')).read_text().strip()
                assert copied().split('\n\n',2)[-1] in msg
                assert all((kit/(code+'-Attach')/n).exists() for n in next(k[2] for k in jobs if k[0]==id))
            page.check('#'+code+'1')
            page.click('#rest')
            assert copied().startswith(f'Return {count-1} SEPARATE') and code+'1 —' not in copied()
            for j in range(2,count):page.check('#'+code+str(j))
            page.click('#rest')
            assert copied()==(kit/'Retry'/(code+str(count)+'.txt')).read_text().strip()
            page.check('#'+code+str(count))
            assert not page.is_visible('#rest')
            page.click('#next')
            assert page.locator('#tag').inner_text().lower().startswith('message '+list(waves)[(i+1)%5].lower())
        page.reload()
        assert page.is_checked('#F1') and not errors,errors
        print('PASS',width,height,'all attachments, tabs, copy, 23 retries, unfinished, persistence, width', 'manual selection' if width==390 else 'clipboard shim')
        page.close()
    browser.close()
