import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out,src=sys.argv[1:4]; new=open(src,'rb').read()
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev=dev; g.out=out; g.errors=[]; w,h=SIZES[dev]; b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=new,content_type='text/html; charset=utf-8')); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1200); g.close()
    tag=lambda:g.ev("[...document.querySelectorAll('.fixture.rm-mate')].map(e=>[e.textContent,e.style.visibility,e.getBoundingClientRect().height|0,getComputedStyle(e.parentNode).display])")
    g.shot('dock'); print(tag()); g.spot('dock_mess'); g.close(); g.shot('mess'); print(tag())
    g.tapxy(731,140); print('Bea:',g.text()[:50]); assert 'Bea' in g.text(); g.close(); g.shot('mess-near')
    g.spot('mess_survey'); g.close(); g.shot('obs'); 
    for part in (.15,.5,.85):   # near the top, the middle and the bottom of his name, where it is drawn
        x,y=g.ev("k=>{const b=document.querySelector('.room[data-room=ks_survey] [data-prop=leo-name]').getBoundingClientRect();return [b.x+b.width/2,b.y+b.height*k]}",part)
        g.p.touchscreen.tap(x,y); g.settle(); g.w(300); print('Leo:',part,g.text()[:50]); assert 'Leo' in g.text(); g.close()
    g.shot('obs-near'); print(tag()); assert not g.errors; print('PASS')
