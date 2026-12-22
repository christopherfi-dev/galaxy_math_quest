"""Offline, screenshot-only play observation. Start with serve HTML DIRECTORY.
From another terminal send DIRECTORY "tap 123 456;wait 900" and view view.jpg.
The participant sees rendered pixels only through this interface. It is not
an OS sandbox. Use fresh synthetic profiles and never supply pupil data.
"""
import argparse
from pathlib import Path
import re,shutil,time

def serve(html,root):
    from playwright.sync_api import sync_playwright
    root.mkdir(parents=True,exist_ok=False)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        p=b.new_page(viewport={'width':1024,'height':768},has_touch=True,is_mobile=True,offline=True)
        p.route('**/*',lambda r:r.fulfill(path=html.resolve()) if r.request.resource_type=='document' else r.abort())
        p.on('pageerror',lambda e:print('error',str(e)[:140]))
        p.goto('http://localhost:8964/flight/',timeout=90000)
        p.wait_for_timeout(800)
        from fixture import pilot
        pilot(p)
        def capture(i):
            path=root/f'{i:03}.jpg'
            p.screenshot(path=path,quality=88)
            shutil.copy(path,root/'new.jpg')
            (root/'new.jpg').replace(root/'view.jpg')
        capture(0)
        print('Ready')
        for i in range(1,151):
            deadline=time.monotonic()+600
            while not (root/'input').exists():
                if time.monotonic()>deadline:return
                time.sleep(.08)
            command=(root/'input').read_text()
            with (root/'taps.tsv').open('a') as log:print(f'{i:03}',command,sep='\t',file=log)
            if command=='finish':
                (root/'input').unlink()
                break
            for part in command.split(';'):
                s=part.strip()
                if re.fullmatch(r'tap [0-9]{1,4} [0-9]{1,3}',s):
                    x,y=map(int,s.split()[1:])
                    if x<1024 and y<768:p.touchscreen.tap(x,y)
                elif re.fullmatch(r'type [0-9]{1,4}',s):p.keyboard.type(s.split()[1])
                elif s=='erase':p.keyboard.press('Backspace')
                elif s=='escape':p.keyboard.press('Escape')
                elif s=='reload':p.reload(timeout=90000)
                elif re.fullmatch('wait [0-9]{1,4}',s):p.wait_for_timeout(int(s.split()[1]))
                p.wait_for_timeout(220)
            p.wait_for_timeout(350)
            capture(i)
            (root/'input').unlink()
        b.close()

def send(root,command):
    assert (root/'view.jpg').exists() and not (root/'input').exists()
    assert len(command)<240 and '\n' not in command
    (root/'next').write_text(command)
    (root/'next').rename(root/'input')
    deadline=time.monotonic()+45
    while (root/'input').exists():
        if time.monotonic()>deadline:raise TimeoutError('No new frame')
        time.sleep(.08)
    print('Done')
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('mode',choices=['serve','send'])
    p.add_argument('first',type=Path)
    p.add_argument('second')
    args=p.parse_args()
    if args.mode=='serve':serve(args.first,Path(args.second))
    else:send(args.first,args.second)
