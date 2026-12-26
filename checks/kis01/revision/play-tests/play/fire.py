"""Weapons Bay with everything done, then fire one cannon, then both. Then oil the drone and watch it fly. fire.py PORT OUT STORY"""
import sys,json,time,re; sys.path.insert(0,sys.path[0]); from kit import *
port,out,story=int(sys.argv[1]),sys.argv[2],json.load(open(sys.argv[3])); story=dict(story,junk=False,taken={'oil':True})
with sync_playwright() as pw:
    g=Play(pw,'land',out,port=port)
    g.ev("([r,x])=>{const s=rehearsal.story;s.room=r;if(!s.seen.includes(r))s.seen.push(r);Object.assign(s,x);kisTab.store('kis-fg-story-01',JSON.stringify(s));S.tally.room='ks_'+r;S.tally.x=1000;S.tally.y=840;save()}",['weapons',story])
    g.p.reload(timeout=90000); g.w(1500); t=time.time(); q=t
    while time.time()-q<6 and time.time()-t<70:
        b=g.p.locator('button:visible').filter(has_text=re.compile(r'^\s*(Add to my cards|OK)\s*$'))
        if b.count():
            q=time.time()
            try: b.first.click(timeout=5000)
            except Exception: pass
        g.w(250)
    g.close(); g.spot('model'); print(g.text()[:80],g.buttons())
    for name in ('Fire one','Fire both'):
        if name=='Fire both': g.close(); g.spot('model'); g.w(400)
        g.p.get_by_role('button',name=name,exact=True).first.click(); 
        for i in range(4): g.w(120); g.p.screenshot(path=f'{out}/{name[5:]}{i}.jpg',type='jpeg',quality=80,clip=dict(x=600,y=120,width=320,height=260))
        g.w(1500); print(name,'|',g.text()[:80],g.buttons())
    print(g.errors)
