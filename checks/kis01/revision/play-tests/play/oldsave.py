"""Real save made in the private build before Survey, opened in the new build. Then every old floor point."""
import sys; sys.path.insert(0,sys.path[0]); from kit import *
from pathlib import Path
out=sys.argv[1]; K=Path('@REPO@/checks/kis01')
OLD=Path('@WORK@/nosurvey/Station.html').read_bytes()
with sync_playwright() as pw:
    g=Play(pw,'land',out); use={'old':True}
    def serve(r):
        if use['old'] and r.request.url.endswith('/Station.html'): return r.fulfill(body=OLD,content_type='text/html; charset=utf-8')
        r.continue_()
    c=g.b.new_context(viewport=dict(width=1180,height=745),is_mobile=True,has_touch=True,service_workers='block'); g.p=c.new_page(); g.p.on('pageerror',lambda e:g.errors.append(str(e))); g.p.route('**/*',lambda r:serve(r) if r.request.url.startswith('http://127.0.0.1:3000/') else r.abort()); g.p.goto('http://127.0.0.1:3000/Station.html',timeout=90000); g.w(1500)
    print('old layout',g.ev("S.tally.layout"))
    old=g.ev("""()=>{const r=rehearsal.world.rooms.ks_survey,a=[];for(let y=440;y<1125;y+=9)for(let x=0;x<2000;x+=11)if(rehearsal.engine.walkable(r,x,y))a.push([x,y]);return a}""")
    g.spot('dock_mess'); g.close()
    g.spot('fridge'); g.choose('Yes, take it'); g.close()
    g.spot('mess_survey'); g.close(); g.spot('parcel'); g.choose('Ask about the knot'); g.choose('Can I have the string?'); g.p.locator('dialog[open]').get_by_role('button',name='Take',exact=True).tap(); g.w(400); g.close()
    corners=[min(old,key=lambda p:p[0]),max(old,key=lambda p:p[0]),min(old,key=lambda p:p[1]*9+p[0]),max(old,key=lambda p:p[1]*9+p[0])]
    def snap(): return g.ev("[S.tally.room,Math.round(S.tally.x),Math.round(S.tally.y),S.tally.layout,rehearsal.story.pocket,rehearsal.story.unwrapped,S.cards.length,S.tally.placed]")
    base=g.ev("JSON.stringify(S.tally)")
    for i,(x,y) in list(enumerate(corners)):
        use['old']=True; g.p.reload(timeout=90000); g.w(1000)
        g.ev("([x,y])=>{S.tally.x=x;S.tally.y=y;save()}",[x,y]); before=snap()
        use['old']=False; g.p.reload(timeout=90000); g.w(1200); after=snap(); ok=g.ev("rehearsal.engine.walkable(rehearsal.world.rooms.ks_survey,S.tally.x,S.tally.y)")
        g.close(); g.shot(f'corner{i}'); print(before,'->',after,'on floor',ok)
        g.tapxy(1000,800); print('  walks to',g.ev("[Math.round(S.tally.x),Math.round(S.tally.y)]")); g.p.evaluate("t=>{S.tally=JSON.parse(t);save()}",base)
    bad=g.ev("""old=>{const r=rehearsal.world.rooms.ks_survey,w=rehearsal.engine.walkable;let moved=0,far=0,bad=[];
      for(const [x,y] of old){const f=r.formerFloor.find(({from,box:[l,t,a,b]})=>from===6&&x>=l&&x<=a&&y>=t&&y<=b);
        const p=f?f.feet:[x,y];if(f){moved++;far=Math.max(far,Math.hypot(p[0]-x,p[1]-y))}if(!w(r,...p))bad.push([x,y])}
      return [old.length,moved,Math.round(far),bad.length,bad.slice(0,8)]}""",old)
    print('points, moved, furthest, still off floor:',bad); print('errors',g.errors)
