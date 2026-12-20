"""Visible-only touch walkthrough from a clean guest start. No game-state access.

Run interactively or pipe a recorded route into stdin. A route is field notes,
not an answer key. For a changed scene or a new random puzzle, inspect it again.
"""
import argparse,re,shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parents[3]/'mechanics'))
from preview import source,asset

args=argparse.ArgumentParser()
args.add_argument('station',type=Path)
args.add_argument('tally',type=Path)
args.add_argument('images',type=Path)
args.add_argument('out',type=Path)
opts=args.parse_args()
opts.out.mkdir(exist_ok=True,parents=True)
def serve(route):
    url=route.request.url
    if url==root+'kis/':return route.fulfill(path=opts.station,content_type='text/html')
    if url==root+'tally-demo/':return route.fulfill(body=source(opts.tally),content_type='text/html')
    picture=asset(url,opts.images)
    if picture:return route.fulfill(path=picture)
    route.abort()
root='http://localhost:8931/'
with sync_playwright() as pw, (opts.out/'taps.txt').open('a',buffering=1) as log:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    pages={}
    p=None
    def do(cmd):
        global p
        if cmd in ['kis','tally']:
            if cmd not in pages:
                p=pages[cmd]=browser.new_page(viewport=dict(width=1024,height=768),has_touch=True,offline=True)
                p.route('**/*',serve)
                p.on('pageerror',lambda e: print('Page error',e,file=log))
                p.set_default_timeout(5200)
                p.goto(root+('kis/' if cmd=='kis' else 'tally-demo/'),timeout=90000)
            p=pages[cmd];p.bring_to_front()
        elif cmd=='reload':p.reload(timeout=90000)
        elif cmd.startswith('size '):
            w,h=map(int,cmd.split()[1:]);p.set_viewport_size(dict(width=w,height=h))
        elif cmd.startswith('wait '):p.wait_for_timeout(int(cmd.split()[1]))
        elif cmd.startswith('text '):p.keyboard.insert_text(cmd[5:])
        elif cmd.startswith('key '):p.keyboard.press(cmd[4:])
        elif cmd.startswith('go '):p.get_by_role('button',name=cmd[3:],exact=True).filter(visible=True).first.tap()
        elif re.fullmatch(r'[0-9]+ [0-9]+',cmd):p.touchscreen.tap(*map(int,cmd.split()))
        elif re.fullmatch(r'@[a-z0-9-]+',cmd):
            p.wait_for_timeout(300)
            file=opts.out/(cmd[1:]+'.jpg')
            p.screenshot(path=file,quality=90,timeout=20000)
            print('PHOTO',file.name)
        else:raise ValueError('Unknown action '+cmd)
    print('READY')
    for line in sys.stdin:
        if line.strip()=='end':break
        if line.lstrip().startswith('#'):continue
        for item in line.strip().split('|'):
            item=item.strip()
            if not item:continue
            try:
                do(item)
                print(item,file=log)
            except Exception as ex:
                print('STOP',str(ex)[:280]);print('# missed '+item,file=log);break
        print('READY')
    browser.close()
