from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which('chromium'),headless=True,args=['--no-sandbox'])
    page=b.new_page(viewport={'width':390,'height':615},is_mobile=True,has_touch=True,offline=True)
    page.route('**/*',lambda r:r.fulfill(path=Path('/workspace/orbit/new/Coach-Rae.html')) if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8964/practice/')
    while True:
        page.wait_for_timeout(450)
        page.screenshot(path='latest.png')
        print("ready",flush=True)
        command=input()
        if command=='quit':break
        if command.startswith('keep '):
            shutil.copy('latest.png',command[5:]+'.png')
        elif command:
            for tap in command.split(','):
                page.touchscreen.tap(*map(int,tap.split()))
                page.wait_for_timeout(160)
    b.close()
