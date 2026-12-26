"""Every room name fits inside its square on the station map, at many window sizes. mapfit.py PORT"""
import sys; sys.path.insert(0,sys.path[0]); port=int(sys.argv[1]); from kit import *
with sync_playwright() as pw:
    g=Play(pw,'land','@WORK@/l8',port=port,scale=2); g.close(); g.p.locator('#deckMap').tap(); g.w(500); bad=0
    for w,h in ((308,483),(320,454),(320,568),(360,520),(375,553),(390,500),(390,760),(430,540),(480,540),(667,375),(820,1180),(1180,745)):
        g.p.set_viewport_size(dict(width=w,height=h)); g.w(250)
        for here in (0,1):
            r=g.ev("""here=>[...document.querySelectorAll('#stationMap .dm-cell')].flatMap(c=>{const was=c.className;if(here)c.classList.add('dm-here');const f=c.querySelector('.dm-face').getBoundingClientRect(),a=document.createRange();a.selectNodeContents(c.querySelector('span'));const t=a.getBoundingClientRect(),s=c.querySelector('svg').getBoundingClientRect(),o=-1+Math.min(t.left-f.left,f.right-t.right,t.top-f.top,f.bottom-t.bottom,s.width?s.left-f.left:9,s.width?s.top-f.top:9);const n=c.innerText.trim().replace('\\n',' ');c.className=was;return o<0?[n+' '+o.toFixed(1)]:[]})""",here); bad+=len(r); print((w,h),'here' if here else '','cut' if r else 'fits',r[:4])
        if (w,h) in ((308,483),(390,500)): g.shot('map%d'%w)
    print('PASS' if not bad and not g.errors else 'FAILED'); sys.exit(bool(bad))
