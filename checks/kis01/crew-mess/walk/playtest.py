"""Tablet journeys with the guest reading guard and real screen taps enabled."""
import argparse, shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
from trial import page, asset, CSP, IMAGES

def run(browser, html, args):
    w=args.width
    tag=str(w)+('-zoom' if args.zoom else '-fit')
    p=browser.new_page(viewport=dict(width=w,height=1792-w),has_touch=True)
    p.set_default_timeout(9000)
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    def route(r):
        if r.request.resource_type=='document':
            r.fulfill(body=html,content_type='text/html',headers={'Content-Security-Policy':CSP})
        elif path:=asset(r.request.url,args.images):r.fulfill(path=path)
        else:r.abort()
    p.route('**/*',route)
    e=p.evaluate
    def check(expr):
        assert e(expr), (tag,expr,errors,e('[TS().room,TS().x,TS().y,READ.open,document.body.innerText.slice(-330)]'))
    def settle():
        p.wait_for_timeout(250)
        for _ in range(200):
            assert not errors,errors
            if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
            p.wait_for_timeout(70)
        else:raise AssertionError('walk did not finish')
        p.wait_for_timeout(280)
    def photo(name):
        if args.out:
            args.out.mkdir(parents=True,exist_ok=True)
            p.screenshot(path=args.out/(tag+'-'+name+'.jpg'),quality=86)
    def zoom():
        if args.zoom and not e('document.querySelector(".deck-zoom:not(#deckMap)").ariaPressed==="true"'):
            p.tap('.deck-zoom:not(#deckMap)')
            p.wait_for_timeout(400)
    def point(x,y):
        return e('''([x,y])=>{
          const r=document.querySelector('.rm-stage').getBoundingClientRect();
          return [Math.round(r.x+r.width*x/2000),Math.round(r.y+r.height*y/1125)];
        }''',[x,y])
    def hit(x,y):
        zoom()
        u,v=point(x,y)
        if not 5<u<w-5:
            _,fy=point(1000,745)
            p.touchscreen.tap(75 if u<5 else w-75,fy)
            settle()
            u,v=point(x,y)
        assert 0<u<w and 0<v<1792-w,(x,y,u,v)
        p.touchscreen.tap(u,v)
        settle()
    def answer(label='OK'):
        control=p.get_by_role('button',name=label,exact=True)
        control.wait_for(state="visible")
        assert control.is_visible(),(label,e("document.body.innerText.slice(-240)"))
        assert control.evaluate('''b=>{
          const r=b.getBoundingClientRect(),d=document.elementFromPoint(r.left+r.width/2,r.bottom-3);
          return r.bottom<=innerHeight && r.right<=innerWidth && r.left>=0 && r.top>=0 &&
                 r.height>=44 && b.contains(d);
        }'''),(tag,label,control.bounding_box())
        control.tap()
        p.wait_for_timeout(500)
    def cross(x,y,room):
        hit(x,y)
        check('TS().room==="'+room+'"&&!READ.open')
        print(tag,'arrived',room)
    p.goto('http://localhost:8955/demo/')
    settle()
    check('READ.on&&!READ.open')
    zoom()
    photo('room')
    # Taps on either side of the bottom opening must not leave this room.
    if not args.zoom:
        for x in [630,1380]:
            hit(x,1058)
            check('TS().room==="breakfast"&&!READ.open')
    if w==1024 and not args.zoom:
        p.touchscreen.tap(510,567)
        settle()
        check('TS().room==="arrival"')
    else:
        # The zoomed camera clips the very bottom of the image. Test the
        # lowest visible part of the opening without tapping the dock.
        visible=e('''()=>{
          const stage=document.querySelector('.rm-stage').getBoundingClientRect();
          for(let y=1058;y>=925;y-=4) {
            const target=document.elementFromPoint(innerWidth/2,Math.round(stage.top+y*stage.height/1125));
            if(target?.closest('.room')) return y;
          }
        }''')
        print(tag,'last visible test point',visible)
        cross(1000,visible,'arrival')
    cross(1000,300,'breakfast')
    print(tag,'low door and return')
    if args.zoom:
        cross(260,440,'motor')
        cross(1720,464,'breakfast')
        cross(1750,433,'research')
        cross(255,450,'breakfast')
    hit(920,310)
    check('READ.open && !widget && $("cardtext").innerText.includes("mug")')
    check('document.querySelectorAll("#cardrow [data-tb]").length===4')
    photo('question')
    p.keyboard.press('Enter')
    check('READ.open&&!TS().mug')
    answer('Not now')
    check('!TS().mug')
    answer()
    hit(1090,320)
    answer('Fish')
    check('TS().mug==="Fish" && READ.open')
    photo('fish')
    answer()
    hit(920,310)
    answer('Yes, please')
    check('TS().full&&!!document.querySelector("[data-water]")')
    photo('water')
    answer()
    p.tap('#acts')
    p.wait_for_timeout(300)
    check('!!document.querySelector("[data-w=\'my mug\']")&&!document.querySelector("[data-w=parcel]")')
    p.tap('[data-v="look under"]')
    p.wait_for_timeout(350)
    photo('actions')
    check('document.body.dataset.tray==="actions"')
    p.tap('[data-w="mugs"]')
    settle()
    check('READ.open && $("cardtext").innerText.includes("Jo") && !document.body.dataset.tray')
    answer()
    print(tag,'Bea, defer, fish and Actions')
    hit(700,250)
    photo('jar')
    answer('No, leave it')
    check('!TS().taken.mustard')
    answer()
    hit(700,250)
    check('READ.open')
    p.reload()
    settle()
    check('!TS().taken.mustard&&TS().mug==="Fish"')
    hit(700,250)
    answer('Yes, take it')
    check('TS().pocket.filter(k=>k==="mustard").length===1')
    answer()
    p.reload()
    settle()
    check('TS().pocket.filter(k=>k==="mustard").length===1&&TS().mug==="Fish"')
    check('TS().full && !!document.querySelector("[data-water]")')
    hit(1090,320)
    answer('Drink the water')
    check('!TS().full&&!document.querySelector("[data-water]")')
    answer()
    p.tap('#packBtn')
    p.locator('[data-inv="tp:mustard"]').wait_for(state='visible')
    p.wait_for_timeout(480)
    check('document.querySelector("[data-inv] .invimg").naturalWidth>0')
    photo('bag')
    assert not errors,errors
    p.close()
    print(tag,'PASS')

if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('--client',type=Path)
    opt.add_argument('--images',type=Path,default=IMAGES)
    opt.add_argument('--out',type=Path)
    opt.add_argument('--width',type=int,choices=(1024,768),required=True)
    opt.add_argument('--zoom',action='store_true')
    args=opt.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        run(b,page(args.client,play=True),args)
        b.close()
