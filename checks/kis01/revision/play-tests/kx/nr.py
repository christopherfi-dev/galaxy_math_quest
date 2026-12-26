"""Every reachable old spot -> its new spot -> the game's own route check. nr.py PORT before|loaded"""
import sys,random,collections; sys.path.insert(0,sys.path[0]); from navkit import *
port=int(sys.argv[1]); loaded=sys.argv[2]=='loaded'; bad=0
FLOOD="""()=>{const r=rehearsal.world.rooms.ks_nav,w=rehearsal.engine.walkable,seen=new Set(),q=[[1000,700]];
 for(const s of r.spots)if(s.stand)q.push([Math.round(s.stand[0]/5)*5,Math.round(s.stand[1]/5)*5]);
 const out=[];while(q.length){const [x,y]=q.pop(),k=x*9999+y;if(seen.has(k)||!w(r,x,y))continue;seen.add(k);out.push([x,y]);q.push([x+5,y],[x-5,y],[x,y+5],[x,y-5])}return out}"""
CHECK="""ps=>{const world=rehearsal.world,e=rehearsal.engine,r=world.rooms.ks_nav,t=[[r.start.x,r.start.y],...r.spots.map(s=>s.stand)];
 for(const o of Object.values(world.rooms))for(const {exit:x} of o.spots)if(x?.to==='ks_nav')t.push(x.enter,x.walkIn);
 const bad=[];for(const p of ps){let why='';if(!e.walkable(r,...p))why='blocked';else for(const q of t)for(const [a,b] of [[p,q],[q,p]]){if(why||(a[0]===b[0]&&a[1]===b[1]))continue;
  const path=e.findPath(r,a,b),end=path?.at(-1);if(!end||Math.hypot(end[0]-b[0],end[1]-b[1])>=1){why='unreachable '+a+' to '+b;continue}
  let [x,y]=a;for(const [u,v] of path){const n=Math.ceil(Math.hypot(u-x,v-y)/.75);for(let i=1;i<=n;i++)if(!e.walkable(r,x+(u-x)*i/n,y+(v-y)*i/n)){why='crosses '+a+' to '+b;break}x=u;y=v}}
  if(why)bad.push([p,why])}return bad}"""
with sync_playwright() as pw:
    use={'old':True}; g=Play.__new__(Play); g.dev='land'; g.out='play'; g.errors=[]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=1180,height=745),is_mobile=True,has_touch=True); g.p.on('pageerror',lambda e:g.errors.append(str(e)))
    g.p.route('**/Station.html',lambda r:r.fulfill(path='old/Station.html',content_type='text/html; charset=utf-8') if use['old'] else r.continue_())
    g.p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); g.w(1500); g.close(); go(g,'dock_nav')
    g.ev("v=>{rehearsal.story.loaded=v;if(v)rehearsal.story.load=[0,5,7,1,2,3,10];kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}",loaded); load(g); cards(g); g.close()
    old=g.ev(FLOOD); use['old']=False; load(g); cards(g); g.close()
    fixes=g.ev("rehearsal.world.rooms.ks_nav.formerFloor.filter(f=>f.from===9)")
    where=collections.defaultdict(list); stay=[]
    for x,y in old:
        f=next((f for f in fixes if f['box'][0]<=x<=f['box'][2] and f['box'][1]<=y<=f['box'][3]),None)
        if f: where[tuple(f['feet'])].append((x,y))
        else: stay.append((x,y))
    print('old spots',len(old),'moved',sum(map(len,where.values())),'to',len(where),'places; stay',len(stay),flush=True)
    r=g.ev(CHECK,[list(k) for k in where]); print('landing places with a fault',len(r)); [print('  ',p,w,'from',where[tuple(p)][:2]) for p,w in r[:12]]; bad+=len(r)
    blocked=g.ev("ps=>ps.filter(p=>!rehearsal.engine.walkable(rehearsal.world.rooms.ks_nav,...p))",[list(p) for p in stay]); print('unmoved spots now blocked',len(blocked),blocked[:5]); bad+=len(blocked)
    random.seed(3); edge=random.sample(stay,min(260,len(stay)))
    r=g.ev(CHECK,[list(p) for p in edge]); print('unmoved sample',len(edge),'with a fault',len(r)); [print('  ',p,w) for p,w in r[:12]]; bad+=len(r)
    print('errors',g.errors[:2]); print('PASS' if not bad and not g.errors else 'FAILED'); sys.exit(bool(bad or g.errors))
