"""Only the old-floor sum from lnsave.py, in seconds."""
import sys; sys.path.insert(0,sys.path[0]); from ln import *
import json,collections
OLD=open('@WORK@/prelaunch.html','rb').read()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='@CHROME@'); use={'old':True}
    def page():
        p=b.new_page(viewport=dict(width=1180,height=745)); p.route('**/Station.html',lambda r:r.fulfill(body=OLD,content_type='text/html; charset=utf-8') if use['old'] else r.continue_())
        p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); p.wait_for_timeout(2500); return p
    p=page(); old=p.evaluate("()=>{const r=rehearsal.world.rooms.ks_launch,a=[];for(let y=440;y<1125;y+=3)for(let x=0;x<2000;x+=4)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}"); p.close(); use['old']=False; p=page()
    r=p.evaluate("""old=>{const r=rehearsal.world.rooms.ks_launch,w=rehearsal.engine.walkable;let moved=0,far=0,bad=[];
      for(const [x,y] of old){const f=r.formerFloor.find(({from,box:[l,t,a,b]})=>from===8&&x>=l&&x<=a&&y>=t&&y<=b);
        const q=f?f.feet:[x,y];if(f){moved++;far=Math.max(far,Math.hypot(q[0]-x,q[1]-y))}if(!w(r,...q))bad.push([x,y,...q])}
      return [old.length,moved,Math.round(far),bad]}""",old)
    print('old floor points',r[0],'moved',r[1],'furthest',r[2],'left off the floor',len(r[3]))
    c=collections.defaultdict(list); [c[(q[2],q[3])].append(q[:2]) for q in r[3]]
    for k,v in list(c.items())[:20]: print(k,len(v),min(a for a,_ in v),max(a for a,_ in v),min(b for _,b in v),max(b for _,b in v))
    sys.exit(bool(r[3]))
