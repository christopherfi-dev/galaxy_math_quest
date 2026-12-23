from pathlib import Path
s=Path('check.py').read_text()
exec(s[:s.index("        save('arrival')")].replace('mode = sys.argv[1]',"mode = 'sight'")+"""
        mode='turn'
        def resize(w,h):
            p.set_viewport_size(dict(width=w,height=h));delay(800)
        for y in [336,380,400,423]:
            p.touchscreen.tap(421,y);wait();save('sam'+str(y));print("sam",y,line());choose("Leave") if p.get_by_role("button",name="Leave",exact=True).is_visible() else read()
        resize(390,844)
        p.tap('#trailBtn');delay(700);save('mission')
        p.touchscreen.tap(204,190);wait()
        reload();delay(800);p.tap('#moreBtn');p.tap('#m_ship');delay(800)
        for w,h in [(390,844),(844,390),(390,844),(768,1024),(1024,768),(768,1024)]:
            resize(w,h);save('ship'+str(w))
            print(w,h,e('''()=>{let a=document.getElementById("m_ship"),r=a.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [r.x,r.y,r.height,hit?.id,a.contains(hit),[...document.querySelectorAll('*')].filter(n=>n.scrollTop>0).map(n=>[n.id,n.className,n.scrollTop]).slice(-5)]}'''))
        print('Done',errors)
    finally:browser.close()
""")
