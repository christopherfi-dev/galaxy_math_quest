"""Tap each picture on Shield Bay's board, the poster and the switch where they are drawn. board.py DEV PORT OUT"""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
dev,port,out=sys.argv[1],int(sys.argv[2]),sys.argv[3]; bad=0
import os; os.makedirs(out,exist_ok=True)
def go(g,more):
    g.ev("""more=>{const s=rehearsal.story;Object.assign(s,{room:'shield'},more);if(!s.seen.includes('shield'))s.seen.push('shield');kisTab.store('kis-fg-story-01',JSON.stringify(s));S.tally.room='ks_shield';S.tally.x=1000;S.tally.y=830;save()}""",more)
    g.p.reload(timeout=90000); g.w(1500); g.close()
with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port); go(g,{'light':True})
    b=g.ev("""()=>{const v=document.querySelector('.rm-wrap').parentElement.getBoundingClientRect();return [...document.querySelectorAll('[data-prop="shield-display"] svg svg')].map(e=>{const r=e.getBoundingClientRect(),a=Math.max(r.left,v.left);return [(a+r.right)/2,r.top+r.height/2,Math.round(r.right-a)]})}""")
    print(len(b),'pictures',b)
    for i,(x,y,seen) in enumerate(b):
        if seen<4: print('picture',i,'is off the edge at this size'); continue
        g.p.mouse.click(x,y); 
        try: g.p.wait_for_selector('#exhibit[open]',timeout=9000); print('ok picture',i,g.ev("document.querySelector('#exhibit h2').textContent"))
        except Exception: bad+=1; print('FAIL picture',i)
        if i==0: g.shot('exhibit')
        g.p.click('.ex-back') if g.ev("!!document.querySelector('#exhibit[open]')") else 0; g.w(300); g.settle()
    for light,turned in ((True,True),(False,False)):
        go(g,{'light':light,'turned':turned}); r=g.ev("""()=>{const r=document.querySelector('[data-prop="poster"]').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height*.6]}""")
        g.p.mouse.click(*r); g.w(2500); g.settle(); g.w(500); t=(g.text()+' '+g.pic()).strip(); ok=len(t)>5; bad+=not ok; print('ok' if ok else 'FAIL','switch' if light else 'poster',t[:120]); g.close()
    print(g.errors); bad+=len(g.errors)
print('FAILED' if bad else 'PASS'); sys.exit(bool(bad))
