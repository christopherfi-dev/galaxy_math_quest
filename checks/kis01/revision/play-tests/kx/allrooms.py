"""The game's own route check from many reachable spots in every room. allrooms.py PORT N [old]"""
import sys,random; sys.path.insert(0,sys.path[0]); from navkit import *
src=open('nr.py').read(); exec(src[src.index('FLOOD='):src.index('with sync_playwright')])
port,n,old=int(sys.argv[1]),int(sys.argv[2]),'old' in sys.argv
with sync_playwright() as pw:
    g=Play.__new__(Play); g.dev='land'; g.out='play'; g.errors=[]; g.b=pw.chromium.launch(executable_path='@CHROME@')
    g.p=g.b.new_page(viewport=dict(width=1180,height=745),is_mobile=True,has_touch=True)
    if old: g.p.route('**/Station.html',lambda r:r.fulfill(path='old/Station.html',content_type='text/html; charset=utf-8'))
    g.p.goto(f'http://127.0.0.1:{port}/Station.html',timeout=90000); g.w(1500); g.close(); random.seed(11); tot=0
    ALL=CHECK.replace("world.rooms.ks_nav","world.rooms[id]").replace("'ks_nav'","id").replace("ps=>{","([id,ps])=>{")
    for room in g.ev("Object.keys(rehearsal.world.rooms)"):
        o=g.ev(FLOOD.replace('rooms.ks_nav',f"rooms['{room}']")); s=random.sample(o,min(n,len(o))); r=[]
        for i in range(0,len(s),50): r+=g.ev(ALL,[room,[list(p) for p in s[i:i+50]]])
        tot+=len(r); print(room,len(o),'tried',len(s),'faults',len(r),[(p,w[:46]) for p,w in r[:2]],flush=True)
    print('TOTAL',tot,'old' if old else 'new')
