import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,out,src=sys.argv[1:4]; new=open(src,'rb').read()
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev=dev; g.out=out; g.errors=[]; w,h=SIZES[dev]; b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(body=new,content_type='text/html; charset=utf-8')); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1200); g.close()
    g.spot('dock_mess'); g.close(); g.spot('mess_survey'); g.close()
    for x,y in ((700,120),(900,160),(1000,190),(1200,120),(1340,150)): g.tapxy(x,y); t=g.text(); print((x,y),t[:40]); assert 'Observatory' in t; g.close()
    for k,wd in (('kit','Leo'),('parcel','lunch'),('sample',''),('starmap','Leo says')): g.spot(k); t=g.text() or g.pic(); print(k,'|',t[:50].replace('\n',' ')); assert wd.lower() in t.lower() and 'watching the sky' not in t; g.close()
    g.tapxy(1000,160); g.shot('ask'); g.choose('Look closer'); g.w(600); g.shot('closer'); print(g.pic() or g.text()); print(g.buttons()); g.close(); g.shot('after'); assert not g.errors; print('PASS')
