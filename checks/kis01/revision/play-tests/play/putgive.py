"""Put, Give, Use and Drop, by touch, as Tally Station does them.
putgive.py PORT DEV OUT put|drop|give|cancel|reload|pairs1..7|hat|places1..4|noplace|edges|picker|typed|pip|safety [SEED]"""
import sys,json,random; sys.path.insert(0,sys.path[0]); from kit import *
port,dev,out,part=int(sys.argv[1]),*sys.argv[2:5]; seed=int(sys.argv[5]) if len(sys.argv)>5 else 1
bad=[]
def want(ok,name,got=''):
    print('ok  ' if ok else 'FAIL',name,'' if ok and got=='' else str(got)[:260 if ok else 900],flush=True)
    if not ok: bad.append(name)
ALL='bird cap ball pencil mustard copy wrench magnet keepsake oil spoon fuse bolt card chart badge string button ventchip platechip pippass key'.split()
def go(g,room,items=(),xy=(1000,840),**more):
    """A clean story with these things in the Bag, standing in this room."""
    g.fresh=getattr(g,'fresh',None) or g.ev("JSON.stringify(rehearsal.story)")
    g.ev("""([r,items,x,xy,fresh])=>{const s=JSON.parse(fresh);Object.assign(s,{room:r,light:true,placed:[],handed:[],pocket:items,taken:Object.fromEntries(items.map(k=>[k,true]))},x);
      if(!s.seen.includes(r))s.seen.push(r);kisTab.store('kis-fg-story-01',JSON.stringify(s));
      S.tally.room='ks_'+r;S.tally.x=xy[0];S.tally.y=xy[1];save()}""",[room,list(items),more,list(xy),g.fresh])
    again(g)
def again(g):
    g.p.reload(timeout=90000); g.w(1300); g.close()
    for _ in range(12):  # A thing already in the Bag can bring its battle card. Put the card away, then read the news.
        if g.ev("GMQCards.isOpen()"): g.p.get_by_role('button',name='Add to my cards').tap(); g.w(500); g.close()
        elif g.ev("!!GMQCards.unseen(S.cards).length"): g.w(300)
        else: break
    g.close()
aim=lambda g:g.ev("$('aim').hidden?'':$('aim').textContent")
tray=lambda g:g.ev("document.body.dataset.tray||''")
said=lambda g:g.text() or g.ev("document.getElementById('log').innerText.trim()")
def tell(g,ms=0):
    t=said(g); g.w(ms); g.close(); return t
picks=lambda g:g.ev("[...document.querySelectorAll('#toy button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim())")
NAME=dict(zip(ALL,"Paper bird|Woolly hat|Blue ball|Striped pencil|Mustard|Crew photo copy|Wrench|Magnet|Moon card|Oil can|Bent spoon|Spare fuse|Silver bolt|Key card|Star chart|Badge|String|Green button|Dock star chip|Power star chip|Pip’s key card|Steel key".split('|')))
name=lambda g,k:g.ev("k=>invAll().find(t=>t.id==='kis:'+k)?.name",k) or NAME[k]
bagged=lambda g:g.ev("invAll().map(t=>t.id.slice(4))")
left=lambda g:g.ev("rehearsal.story.placed.map(p=>({...p}))")
def verb(g,v):
    if tray(g)!='actions': g.p.locator('#acts').tap(); g.w(250)
    g.p.locator(f'#verbs [data-v="{v}"]').tap(); g.w(300)
def pick(g,k):
    b=g.p.locator('#toy').get_by_role('button',name=name(g,k),exact=True).first; b.scroll_into_view_if_needed(); b.tap(); g.w(300)
def choose(g,v,k): verb(g,v); pick(g,k)
def bag(g,k,how):
    """Open the Bag, find a thing and press one of its buttons."""
    g.p.locator('#packBtn').tap(); g.w(350); it=g.p.locator(f'[data-inv="kis:{k}"]')
    for _ in range(7):
        if it.count(): break
        g.p.locator('[data-ipg="1"]').tap(); g.w(150)
    it.first.tap(); g.w(250); b=g.p.locator(f'[data-iv="{how}"]')
    if not b.count(): g.p.locator('#leave').tap(); g.w(200); return False
    b.tap(); g.w(350); g.settle(); return True
def back(g,k):
    """Tap a thing that was left and pick it up."""
    taps(g,k); b=next((b for b in g.buttons() if b.startswith('Pick up')),'')
    if b: g.choose(b)
    else: want(False,f'a tap finds {k}',(told(g),g.buttons(),drawn(g).get(k)))
    g.close()
def box(g,id): return g.ev("id=>{const b=rehearsal.world.here(id).box;return [(b[0]+b[2])/2,(b[1]+b[3])/2]}",id)
def drawn(g):
    """Each thing left in this room, and where its picture is."""
    return g.ev("""()=>{const v=document.querySelector('.rm-stage').getBoundingClientRect(),r=rehearsal.engine.roomEls[rehearsal.world.state.room];
      return Object.fromEntries([...r.querySelectorAll('[data-left]')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.left,[(b.x+b.width/2-v.x)*2000/v.width,(b.y+b.height/2-v.y)*2000/v.width,+e.style.zIndex]]}))}""")
def taps(g,k):
    x,y,_=drawn(g)[k]; g.tapxy(x,y)
def person(g):
    """Tap whoever works in this room, on the body. They may stand in front of something."""
    x,y=g.xy(*g.ev("()=>{const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');return [m.x,m.y-m.h/2]}")); g.p.touchscreen.tap(x,y); g.w(400); g.settle()
def once(g,took=ALL):
    """Every thing is in exactly one place. The string goes with the magnet while they are tied."""
    r=g.ev("""()=>{const s=rehearsal.story,o={};for(const k of Object.keys(s.taken)){if(!s.taken[k])continue;
      o[k]=[...(s.pocket.includes(k)?['bag']:[]),...s.placed.filter(p=>p.thing===k).map(p=>p.how+':'+p.room),...(s.handed||[]).filter(h=>h===k||h.thing===k).map(()=>'given')]}return o}""")
    return {k:v for k,v in r.items() if len(v)!=1}

HINT={'put':'Tap a place','give':'Tap someone','use':'Tap a person or thing'}
NOPLACE='There’s no place to leave it there. You keep {} in your bag.'
def puts(g):
    go(g,'dock',['bird','copy','ball']); g.p.locator('#acts').tap(); g.w(300); g.shot('menu'); verb(g,'put')
    want([p for p in picks(g)]==[name(g,k) for k in bagged(g)]+['Cancel'],'Put asks which thing',picks(g)); g.shot('which'); pick(g,'bird')
    want(aim(g)=='Paper bird · Tap a place · Cancel ×' and tray(g)=='' and g.ev("$('acts').textContent")=='Actions ▾','the bird is chosen and the menu folds',aim(g)); g.shot('hint')
    # Bare floor: walk there, and the hint stays. A wall, the ship or a door: the bird stays in the Bag.
    g.tapxy(1000,700); want(aim(g).startswith('Paper bird') and not g.text(),'the floor is a walk, and the hint stays',(aim(g),g.text()))
    for id in ('calib','rescue_monitor','dock_mess'):
        g.spot(id); want(said(g)==NOPLACE.format('the paper bird') and not aim(g) and 'bird' in bagged(g) and g.ev("S.tally.room")=='ks_dock',f'{id}: no place there',said(g)); g.close()
        choose(g,'put','bird')
    want(aim(g).startswith('Paper bird'),'and Put can be tried again',aim(g))
    # The four front crates answer alike, so the one that hides the steps isn't given away.
    replies=[]
    for id in ('supply_g','supply_f','supply_e','dock_tunnel'):
        x,y=box(g,id); g.tapxy(x,y); replies.append(said(g)); g.close(); p=left(g); want(len(p)==1 and p[0]['thing']=='bird' and 'bird' in drawn(g),f'{id}: the bird is on it',drawn(g))
        if id=='dock_tunnel': break
        taps(g,'bird'); want('Pick up the paper bird' in g.buttons(),'  a tap offers it back',(g.text(),g.buttons())); g.choose('Pick up the paper bird'); want(said(g)=='You take the paper bird back. It goes in your bag.' and 'bird' in bagged(g) and not left(g),'  and it goes back',said(g)); g.close(); choose(g,'put','bird')
    want(set(replies)=={'You put the paper bird on the crate.'},'every front crate gives the same answer',replies); g.shot('crate')
    choose(g,'put','ball'); g.spot('dock_tunnel'); want(said(g)=='That place is already in use.' and 'ball' in bagged(g),'one thing to a crate',said(g)); g.close()
    # The crate slides away and the bird goes with it.
    x0=drawn(g)['bird'][0]; g.ev("()=>{const s=rehearsal.story;s.moved=true}"); g.ev("rehearsal.repaint()"); g.w(300); x1,y1,_=drawn(g)['bird']; want(130<x0-x1<150,'the bird rides on the pushed crate',(x0,x1)); g.shot('pushed')
    taps(g,'bird'); g.choose('Pick up the paper bird'); g.close(); want('bird' in bagged(g) and not once(g),'and comes back from there',once(g))

def drops(g):
    go(g,'mess',['bird','key','ball'],(1000,760)); want(bag(g,'bird','drop') and said(g)=='You put the paper bird down. Tap it to pick it up again.','Drop',said(g)); g.close(); g.shot('dropped')
    p=left(g)[0]; x,y=g.ev("[S.tally.x,S.tally.y]"); want(abs(p['x']-x)<150 and abs(p['y']-y)<150 and drawn(g)['bird'][2]==8000,'it is by the feet, on top',(p,x,y)); want('bird' not in bagged(g) and not once(g),'and out of the Bag')
    bag(g,'ball','drop'); g.close(); a,b=left(g); want(len(left(g))==2 and ((a['x']-b['x'])**2+(a['y']-b['y'])**2)**.5>=100,'two things keep apart',left(g)); g.shot('two')
    bag(g,'key','drop'); want(said(g)=='Keep that in your bag.' and 'key' in bagged(g),'the steel key stays',said(g)); g.close()
    g.tapxy(700,640); taps(g,'bird'); want(g.text()=='You left the paper bird here.' and g.buttons()==['Pick up the paper bird','Leave it here'],'a tap asks',(g.text(),g.buttons())); g.shot('ask'); g.choose('Leave it here'); g.close(); want(len(left(g))==2,'Leave it here leaves it')
    x,y=g.ev("[S.tally.x,S.tally.y]"); want(abs(x-p['x'])<60 and abs(y-p['y'])<60,'the cadet walked to it',(x,y))
    g.p.locator('#acts').tap(); g.w(300); g.shot('actions'); b=g.p.get_by_role('button',name='Pick up the blue ball',exact=True); want(b.count()==1 and g.p.get_by_role('button',name='Pick up the paper bird',exact=True).count()==1,'Actions lists both')
    b.scroll_into_view_if_needed(); b.tap(); g.w(400); g.settle(); want('ball' in bagged(g) and tray(g)=='','and picks one up',said(g)); g.close()
    taps(g,'bird'); g.choose('Pick up the paper bird'); g.close(); want(not left(g) and set(bagged(g))=={'bird','key','ball'} and not once(g),'all three are back',bagged(g))
    # The magnet on its string travels as one thing.
    go(g,'mess',['magnet','string'],(1000,760),tied=True); bag(g,'magnet','drop'); print('   ',said(g)); g.close(); want(bagged(g)==[] and 'magnet' in drawn(g),'the string goes with the magnet',bagged(g)); g.shot('tied'); again(g)
    taps(g,'magnet'); g.choose(g.buttons()[0]); g.close(); want(bagged(g)==['magnet'] and g.ev("rehearsal.story.tied"),'and comes back tied',bagged(g)); bag(g,'magnet','untie'); g.close(); want(sorted(bagged(g))==['magnet','string'],'and can be untied',bagged(g))
    # Beside a person and at a door, the person and the door still answer.
    go(g,'engine',['bird'],(1300,700)); bag(g,'bird','drop'); g.close(); person(g); want('Pip' in g.text(),'Pip still answers beside a dropped thing',g.text()[:60]); g.close()

THANKS='“No thanks. You keep it.”'; WHO='Choose someone to give it to. It stays in your bag.'
def gives(g):
    go(g,'engine',['bird','magnet'],(1000,840)); choose(g,'give','bird'); want(aim(g)=='Paper bird · Tap someone · Cancel ×','Give asks who',aim(g)); g.shot('give')
    person(g); want(said(g)==THANKS and 'bird' in bagged(g) and not aim(g),'Pip says no thanks',said(g)); g.shot('nothanks'); g.close()
    g.tapxy(1000,840); choose(g,'give','bird'); g.spot('core'); want(said(g)==WHO and not aim(g) and 'bird' in bagged(g),'a machine is not a person',said(g)); g.close()
    choose(g,'give','bird'); g.tapxy(700,840); want(aim(g).startswith('Paper bird') and not g.text(),'the floor is a walk',aim(g)); g.p.locator('#aim').tap(); g.w(200)
    want(bag(g,'bird','give') and said(g)==THANKS,'the Bag gives straight to the one person here',said(g)); g.close()
    for room in ('nav','weapons','shield','power'):
        go(g,room,['bird'],(1000,840)); 
        choose(g,'give','bird'); person(g); want(said(g)==THANKS and 'bird' in bagged(g),f'{room}: no thanks',said(g)); g.close()
    go(g,'store',['bird']); g.p.locator('#packBtn').tap(); g.w(300); g.p.locator('[data-inv="kis:bird"]').first.tap(); g.w(300); want(not g.p.locator('[data-iv="give"]').count() and g.p.locator('[data-iv="put"]').count()==1 and g.p.locator('[data-iv="drop"]').count()==1,'nobody in the Old Store, so no Give in the Bag'); g.shot('bagbuttons'); g.p.locator('#leave').tap(); g.w(200)
    choose(g,'give','bird'); g.spot('chest'); want(said(g)==WHO,'Give with nobody there',said(g)); g.close()
    go(g,'dock',['bird','copy'],(1000,840)); want(bag(g,'bird','give') and 'Tap someone' in aim(g),'two people in the Dock, so it asks',aim(g)); g.spot('jo'); want(said(g)==THANKS,'Jo says no thanks',said(g)); g.close()
    line=[]  # Sam has something to say about each lost thing, whichever word the child chose.
    for v in ('use','put','give'): choose(g,v,'bird'); person(g); line.append(said(g)); g.close()
    want(line[0]==line[1]==line[2]!='' and 'gravity' in line[0],'Sam and the paper bird',line); choose(g,'give','copy'); person(g); want(said(g)==THANKS,'Sam says no thanks to the photo',said(g)); g.close()
    choose(g,'put','copy'); person(g); want(said(g)=='Choose Give if you want Sam to have it. It stays in your bag.' and 'copy' in bagged(g),'Put on Sam',said(g)); g.close()
    want(not once(g),'nothing was lost',once(g))

def cancels(g):
    def off(why): want(not aim(g) and not g.ev("$('cmd').value") and sorted(bagged(g))==['ball','bird'],why,(aim(g),bagged(g)))
    def probe():  # The old thing must be let go: the next tap on the console is an ordinary look.
        g.spot('supply_c'); t=said(g); want('no place' not in t and 'doesn’t work' not in t and 'someone' not in t,'  and the next tap is an ordinary one',t[:60]); g.close()
    go(g,'dock',['bird','ball'])
    for v in ('put','give','use'):
        choose(g,v,'bird'); want(aim(g)==f'Paper bird · {HINT[v]} · Cancel ×',f'{v}: the hint',aim(g)); g.p.locator('#aim').tap(); g.w(250); off(f'{v}: × cancels'); probe()
        choose(g,v,'bird'); g.p.locator('#packBtn').tap(); g.w(350); off(f'{v}: the Bag cancels'); g.p.locator('#leave').tap(); g.w(200); probe()
        choose(g,v,'bird'); verb(g,'look under'); want('Tap a person or object' in aim(g) and 'Paper bird' not in aim(g),f'{v}: another action takes over',aim(g)); g.p.locator('#aim').tap(); g.w(200); off('  and × ends that one'); probe()
        verb(g,v); g.p.locator('#toy').get_by_role('button',name='Cancel',exact=True).tap(); g.w(300); off(f'{v}: Cancel in the list'); want(not picks(g),'  and the list closes',picks(g))
        choose(g,v,'bird'); again(g); off(f'{v}: opening the game again cancels'); 
    choose(g,'put','bird'); choose(g,'give','ball'); want(aim(g)=='Blue ball · Tap someone · Cancel ×','a new choice replaces the old one',aim(g)); g.p.locator('#aim').tap(); g.w(200)
    # A walk that was on its way to the crate stops when the child cancels.
    g.tapxy(1000,700); g.close(); choose(g,'put','bird'); a,b=g.xy(*box(g,'dock_tunnel')); g.p.touchscreen.tap(a,b); g.w(350); g.p.locator('#aim').tap(); g.settle(); want(not left(g) and 'bird' in bagged(g),'× on the way keeps the bird',left(g)); g.close()
    choose(g,'put','bird'); g.p.locator('#aim').tap(); g.w(200); g.spot('dock_mess'); g.w(600); g.settle(); off('through the door') if g.ev("S.tally.room")!='ks_dock' else want(False,'the door works after ×',g.ev("S.tally.room"))
    go(g,'mess',['bird','ball']); choose(g,'use','bird'); g.spot('mess_dock'); g.w(800); g.settle(); print('    after a door while using:',g.ev("S.tally.room"),said(g)[:60]); g.close(); off('Use ends at the door')
    # A chip in the Actions row: with Put waiting it takes the thing. With nothing waiting it opens the Bag.
    go(g,'dock',['bird','ball']); g.p.locator('#acts').tap(); g.w(250); g.ev("$('cmd').value='put '"); g.p.locator('#bag .item').first.tap(); g.w(400); want('Tap a place' in aim(g),'a waiting Put takes the thing from the row',aim(g)); g.p.locator('#aim').tap(); g.w(150)

def reloads(g):
    go(g,'dock',['bird','ball','cap','mustard'],(1200,760)); choose(g,'put','bird'); g.spot('supply_f'); g.close(); bag(g,'ball','drop'); g.close(); one=(left(g),drawn(g)); again(g)
    want((left(g),drawn(g))==one,'both stay where they were left',(one,left(g),drawn(g))); g.shot('again'); want(sorted(bagged(g))==['cap','mustard'],'the rest is in the Bag',bagged(g))
    g.spot('dock_mess'); g.w(900); g.settle(); g.close(); want(g.ev("S.tally.room")=='ks_mess' and not drawn(g),'nothing follows into the next room',drawn(g))
    choose(g,'put','cap'); g.tapxy(700,430); want('on the counter' in said(g),'the hat goes on the counter',said(g)); g.close(); again(g); want('cap' in drawn(g) and len(left(g))==3 and not once(g),'still three things out',left(g)); g.shot('mess-again')
    taps(g,'cap'); g.choose('Pick up the woolly hat'); g.close(); again(g); want('cap' in bagged(g) and 'cap' not in drawn(g),'picked up, and still picked up after opening again',bagged(g))
    # A save from before this change, and a thing left where there is now no floor.
    go(g,'club',['bird','ball'],(1000,820)); g.ev("()=>{const s=rehearsal.story;delete s.placed;delete s.handed;kisTab.store('kis-fg-story-01',JSON.stringify(s))}"); again(g); want(sorted(bagged(g))==['ball','bird'] and left(g)==[],'an older save opens with everything in the Bag',bagged(g))
    for x,y in ((40,500),(1000,60),(1960,470),(1000,430)):
        g.ev("([x,y])=>{const s=rehearsal.story;s.placed=[{thing:'bird',room:'club',at:null,how:'floor',x,y,...(y===430?{on:'a place that has gone',slot:0}:{})}];s.pocket=['ball'];kisTab.store('kis-fg-story-01',JSON.stringify(s))}",[x,y]); again(g)
        ok=g.ev("()=>{const p=rehearsal.story.placed[0],r=rehearsal.world.rooms.ks_club;const f=rehearsal.engine.findPath(r,[r.start.x,r.start.y],[p.x,p.y]);const e=f&&f.at(-1);return !!e&&Math.hypot(e[0]-p.x,e[1]-p.y)<2}"); want(ok and 'bird' in drawn(g),f'left at {x},{y}: it moves onto the floor',left(g))
    taps(g,'bird'); g.choose('Pick up the paper bird'); g.close(); want('bird' in bagged(g),'and can be picked up',bagged(g)); want(not once(g),'one place each',once(g))

PAIR=[('fuse','power','fusebox',{}),('oil','power','junk',{}),('card','launch','drawer',{}),('chart','survey','console',{}),('magnet','nav','bolt',{'chair':True}),('magnet','tunnel','grate',{}),('string','launch','well',{}),('mustard','launch','kit',{}),('mustard','survey','parcel',{}),
 ('keepsake','dock','jo',{}),('copy','dock','jo',{}),('copy','mess','bea',{}),('key','launch','launch_club',{}),('card','launch','launch_club',{}),('wrench','dock','dockvent',{}),('magnet','dock','dockvent',{}),('wrench','shield','robot',{}),('pippass','engine','tools',{'open':True}),('keepsake','launch','kit',{})]
def pair(g,list):
    where=lambda k,id:next((r for r in g.ev("Object.keys(rehearsal.world.rooms)") if g.ev("([r,id])=>rehearsal.world.rooms[r].spots.some(p=>p.id===id)",[r,id])),None)
    keep="JSON.stringify([rehearsal.story.pocket,rehearsal.story.placed,rehearsal.story.handed,rehearsal.story.fused,rehearsal.story.tied])"
    for k,room,id,more in list:
        got=[]; real=where(k,id); room=(real or 'ks_'+room)[3:]; xy=g.ev("([r,id])=>rehearsal.world.rooms['ks_'+r].spots.find(p=>p.id===id)?.stand",[room,id]) or (480,840)
        for v in ('use','put','give'):
            go(g,room,[k,'bird'],xy,**more); g.close()
            if id!='robot' and not g.ev("id=>!!rehearsal.world.here(id)",id): got.append('not here'); break
            choose(g,v,k); g.spot(id) if id!='robot' else g.tapxy(*g.ev("(()=>{const a=rehearsal.world.state;return [a.rx,a.ry-90]})()")); g.w(300); got.append([told(g),[b for b in g.buttons() if b not in OUT+['OK']],g.ev(keep)]); 
            if v=='put' and id in('drawer','robot','fusebox','tools'): g.shot('pair-'+k)
            g.close()
        want(len(got)==3 and got[0]==got[1]==got[2],f'{k} on {id} ({room}): Use, Put and Give agree',got if len(got)!=3 or got[0]!=got[1] or got[1]!=got[2] else got[0][0][:70])
def told(g): return g.text() or g.pic() or g.ev("document.getElementById('log').innerText.trim()")
def self_(g):
    seen=[]
    for v in ('use','put','give'):
        go(g,'mess',['cap'],(700,840)); choose(g,v,'cap'); x,y=g.ev("[S.tally.x,S.tally.y-90]"); g.tapxy(x,y); seen.append(told(g)); g.close()
    want(seen[0]==seen[1]==seen[2]!='','the woolly hat on the cadet',seen)

FLAT={'dock':[(764,330),(407,900),(547,900),(687,900),(827,900)],'mess':[(700,440),(900,440),(1448,770),(1545,770)],'survey':[(690,430)]*3,'launch':[(690,430)],'engine':[(945,440),(1055,440)],'shield':[(1250,460)],'club':[(905,440),(1095,440)]}
def inview(g,k):
    """The cadet stands beside what was just put down, never in front of it."""
    x,y,_=drawn(g).get(k,(0,0,0)); cx,cy,h=g.ev("[S.tally.x,S.tally.y,rehearsal.engine.depthH(rehearsal.world.rooms[rehearsal.world.state.room],S.tally.y)]")
    return k in drawn(g) and not (abs(x-cx)<h*.34 and cy-h<y<cy)
def edges(g):
    """A child taps any part of the furniture: the lower crate, the table leg."""
    for room,x,y,on in (('dock',660,410,'crate'),('dock',764,410,'crate'),('mess',1500,880,'table'),('mess',1390,760,'table')):
        go(g,room,['bird','cap'],(1000,700)); choose(g,'put','bird'); g.tapxy(x,y); t=said(g); g.close()
        want(t==f'You put the paper bird on the {on}.' and inview(g,'bird'),f'{room} at {x},{y}',t); back(g,'bird'); want('bird' in bagged(g) and not once(g),'  and it comes back',bagged(g))
    go(g,'dock',['pippass','bird'],(1000,700)); g.p.locator('#packBtn').tap(); g.w(350)
    for k,line in (('pippass','What will you do with Pip’s key card?'),('bird','What will you do with the paper bird?')):
        g.p.locator(f'[data-inv="kis:{k}"]').first.tap(); g.w(250); want(g.p.locator('#toy .note').first.inner_text()==line,line,g.p.locator('#toy .note').first.inner_text())
    g.shot('bag-line')
# How far each top reaches at the place where things stand, measured on the paintings.
TOP={'dock':[(714,814),(342,472),(482,612),(622,752),(762,892)],'mess':[(640,1350)]*2+[(1451,1539)]*2,'survey':[(672,1195)]*3,'launch':[(500,738)],'engine':[(929,1112)]*2,'shield':[(1190,1314)],'club':[(898,1102)]*2}
def inside(g,room):
    """Nothing hangs over an edge. The tip of a wing may, by a finger's width."""
    at=g.ev("""()=>{const v=document.querySelector('.rm-stage').getBoundingClientRect(),r=rehearsal.engine.roomEls[rehearsal.world.state.room],k=2000/v.width;
      return [...r.querySelectorAll('[data-left]')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.left,(b.x-v.x)*k,(b.x+b.width-v.x)*k]})}""")
    return [(k,round(a),round(b)) for k,a,b in at if not any(l-(4 if k in('spoon','pencil','fuse','bolt') else 8)<=a and b<=u+(4 if k in('spoon','pencil','fuse','bolt') else 8) for l,u in TOP[room])]
def places(g,rooms,none=()):
    for room,pts in ((r,FLAT[r]) for r in rooms):
        things=[k for k in ALL if k not in ('key','cap','copy','card','chart','wrench','magnet','pippass','keepsake','mustard')][:len(pts)+1]
        go(g,room,things,(1000,700)); names=[]
        for k,(x,y) in zip(things,pts):
            choose(g,'put',k); g.tapxy(x,y); names.append(said(g)); g.close()
            if not inview(g,k): want(False,f'  the cadet hides the {k}',drawn(g))
        d=drawn(g); want(len(d)==len(pts) and all(n.startswith('You put ') for n in names),f'{room}: {len(pts)} flat places',names if len(d)!=len(pts) else names[0])
        want(not inside(g,room),'  nothing hangs over an edge',inside(g,room))
        k=things[len(pts)]; choose(g,'put',k); g.tapxy(*pts[-1]); want(said(g)=='That place is already in use.' and k in bagged(g),'  then it is full',said(g)); g.close(); g.tapxy(1000,700); g.close(); g.shot('places-'+room)
        # With every place full, each door, task and person still answers its own tap.
        hid=g.ev("""()=>{const at=(x,y)=>rehearsal.leftAt(x,y);const out=[];for(const p of rehearsal.world.rooms[rehearsal.world.state.room].spots){if(p.when&&!p.when(rehearsal.world.state))continue;const [l,t,r,b]=p.box;let n=0,c=0;for(let i=0;i<9;i++)for(let j=0;j<9;j++){const x=l+(r-l)*(i+.5)/9,y=t+(b-t)*(j+.5)/9;n++;if(at(x,y))c++}if(c/n>.45)out.push([p.id,c/n])}return out}"""); want(not hid,'  nothing is covered',hid)
        for k in list(d):
            back(g,k)
        want(not left(g) and not once(g),'  and everything comes back',left(g))
    for room,id in none:
        go(g,room,['bird'],(1000,840)); ids=[id] if id else g.ev("rehearsal.world.rooms[rehearsal.world.state.room].spots.filter(p=>!p.exit&&(!p.when||p.when(rehearsal.world.state))).slice(0,3).map(p=>p.id)")
        for i in ids:
            choose(g,'put','bird'); g.spot(i); want(said(g)==NOPLACE.format('the paper bird') and 'bird' in bagged(g),f'{room} {i}: no place',said(g)); g.close()
        g.tapxy(1000,700); g.close(); bag(g,'bird','drop'); g.close(); want('bird' in drawn(g),f'{room}: Drop works',left(g)); g.shot('floor-'+room); back(g,'bird'); want('bird' in bagged(g) and not once(g),'  and the bird comes back',bagged(g))

def picker(g):
    view=dict(g.p.viewport_size)
    for v in ('put','give','use'):
        go(g,'nav',ALL); verb(g,v); names=picks(g); want(len(names)==23 and names[-1]=='Cancel' and len(set(names))==23,f'{v}: 22 things and Cancel',len(names)); g.shot('all-'+v)
        for n in (names[0],names[11],names[21],'Cancel') if v!='put' else names:
            if not picks(g): verb(g,v)
            b=g.p.locator('#toy').get_by_role('button',name=n,exact=True).first; b.scroll_into_view_if_needed(); g.w(60); r=b.bounding_box(); x,y=r['x']+r['width']/2,r['y']+r['height']/2
            if n!='Cancel' and y>g.ev("document.querySelector('#toy .quiet').getBoundingClientRect().top"):  # Under Cancel: scroll on, as a finger does.
                g.p.mouse.move(x,300); g.p.mouse.wheel(0,90); g.w(200); r=b.bounding_box(); y=r['y']+r['height']/2
            hit=g.ev("([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.textContent.trim()",[x,y])
            if not (hit==n and r['height']>=40 and 0<=r['x'] and r['x']+r['width']<=view['width']+1): want(False,f'  {n} can be reached',(hit,r)); continue
            g.p.touchscreen.tap(x,y); g.w(220)
            if n=='Cancel': want(not picks(g) and not aim(g),'  Cancel closes it')
            else:
                if aim(g)!=f'{n} · {HINT[v]} · Cancel ×': want(False,f'  {n} is chosen',aim(g))
                g.p.locator('#aim').tap(); g.w(120)
        want(True,f'  {v}: each one tapped can be chosen')
        g.close()
    g.shot('all-end')
    go(g,'nav',[])
    for v in ('put','give'):
        verb(g,v); want(said(g)=='Your bag is empty. Tap a thing to examine it.' and not aim(g),f'{v} with an empty bag',said(g)); g.close()

def typed(g):
    def say(t):
        if not g.p.locator('#cmd').is_visible():
            if not g.p.locator('#writeBtn').is_visible(): g.p.locator('#acts').tap(); g.w(250)
            g.p.locator('#writeBtn').tap(); g.w(300)
        g.p.fill('#cmd',t); g.p.press('#cmd','Enter'); g.w(500); g.settle(); t=told(g); g.close(); return t
    go(g,'mess',['bird','ball','card','pippass','key','cap'],(1000,800))
    for t,line in (('put the paper bird on the counter','You put the paper bird on the counter.'),('pick up the paper bird','You take the paper bird back. It goes in your bag.'),('put the wooly hat on the table','You put the woolly hat on the table.'),('take the wooly hat','You take the woolly hat back. It goes in your bag.'),('drop ball','You put the blue ball down. Tap it to pick it up again.'),('look at the blue ball','You left the blue ball here.'),('take the blue ball','You take the blue ball back. It goes in your bag.'),
        ('put bird on table','You put the paper bird on the table.'),('pick up bird','You take the paper bird back. It goes in your bag.'),('put the bird on the floor','You put the paper bird down. Tap it to pick it up again.'),('get bird','You take the paper bird back. It goes in your bag.'),('put down the woolly hat','You put the woolly hat down. Tap it to pick it up again.'),('pick up the hat','You take the woolly hat back. It goes in your bag.'),
        ('drop the steel key','Keep that in your bag.'),('give the paper bird to Lou',THANKS),('give Lou the blue ball',THANKS),('give bird to bea',THANKS),('drop the spoon','Check your bag. You don’t have that item.'),('put bird on the fridge',NOPLACE.format('the paper bird'))):
        r=say(t); want(r.endswith(line),t,r)
    say('drop key card'); 
    go(g,'dock',['bird'],(1000,800)); r=say('put the bird on the crate'); want(r.endswith('Which crate? Tap the one you mean.'),'which crate',r); g.spot('supply_g'); want('on the crate' in said(g),'  and a tap answers',said(g)); g.close()
    want(not once(g),'one place each',once(g))

def pips(g):
    """Pip's clue follows his key card."""
    go(g,'mess',['pippass','bird'],(1000,800),open=True,pipAsked=True); choose(g,'put','pippass'); g.tapxy(700,440); g.close(); want('pippass' not in bagged(g),'the card is on the counter')
    g.ev("()=>{S.tally.room='ks_engine';S.tally.x=1000;S.tally.y=840;rehearsal.story.room='engine';if(!rehearsal.story.seen.includes('engine'))rehearsal.story.seen.push('engine');kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}"); again(g)
    WHERE='Pip needs his key card to open the tool cupboard. You left it in the Dining Hall.'
    person(g); g.w(300); print('   ',g.text()[:80],g.buttons()); b=next((b for b in g.buttons() if 'key card' in b),''); g.choose(b) if b else None; t=told(g); g.shot('pipleft'); want(t==WHERE and any(b in OUT for b in g.buttons()),'Pip’s scene says where the card is',(t,g.buttons())); g.close()
    g.p.get_by_role('button',name='Hint',exact=True).first.tap(); g.w(500); t=told(g); g.shot('pipclue'); want(WHERE in t.replace('\n',' '),'and so does Hint',t[:300]); g.close()
    n=g.ev("S.cards.length"); g.ev("()=>{S.tally.room='ks_mess';rehearsal.story.room='mess';kisTab.store('kis-fg-story-01',JSON.stringify(rehearsal.story));save()}"); again(g); taps(g,'pippass'); g.choose('Pick up Pip’s key card'); g.close(); want('pippass' in bagged(g) and g.ev("S.cards.length")==n,'the card comes back and earns nothing by itself')

STEPS=15
def safety(g):
    """A long random session. After every step each thing is in exactly one place."""
    R=random.Random(seed); ks=[k for k in ALL]; go(g,'dock',ks,(1100,800),tied=False); full=set(ks); doors=0; done={}; lost=False; cards=None
    for n in range(STEPS):
        d=drawn(g); b=bagged(g); act=R.choice(['put','put','drop','drop','pick','pick','pick','give','door','reload','actions','use'])
        try:
            if act in('put','give','use') and b:
                k=R.choice(b); choose(g,act,k); g.tapxy(R.uniform(260,1740),R.uniform(300,900)); g.w(150)
                if g.ev("!!document.querySelector('dialog[open]')"): g.close()
            elif act=='drop' and b: bag(g,R.choice(b),'drop')
            elif act=='pick' and d:
                k=R.choice(list(d)); taps(g,k); o=[x for x in g.buttons() if x.startswith('Pick up')]
                if o: g.choose(o[0])
            elif act=='actions' and d:
                g.p.locator('#acts').tap(); g.w(200); o=g.p.locator('#side button').filter(has_text='Pick up ').first
                if o.count(): o.scroll_into_view_if_needed(); o.tap(); g.w(300); g.settle()
            elif act=='door':
                e=g.ev("rehearsal.world.rooms[rehearsal.world.state.room].spots.filter(p=>p.exit&&(!p.when||p.when(rehearsal.world.state))).map(p=>p.id)")
                if e: g.spot(R.choice(e)); g.w(500); g.settle(); doors+=1
            elif act=='reload': again(g)
        except Exception as e: print('    step',n,act,type(e).__name__,str(e)[:120])
        g.close()
        if g.ev("!!widget"): g.ev("closeWidget&&closeWidget()") if g.ev("typeof closeWidget==='function'") else None
        done[act]=done.get(act,0)+1; o=once(g)
        if o: want(False,f'step {n} {act}: one place each',o); lost=True; break
    s=g.ev("({t:Object.keys(rehearsal.story.taken).filter(k=>rehearsal.story.taken[k]),p:rehearsal.story.placed,h:rehearsal.story.handed})"); again(g)
    want(not lost and full<=set(s['t']) and not once(g),f'seed {seed}: {STEPS} steps, nothing lost or doubled',(done,len(s['p']),'left out',len(s['h'] or []),'given'))
    want(g.ev("JSON.stringify(rehearsal.story.placed.map(p=>p.thing).sort())")==json.dumps(sorted(p['thing'] for p in s['p']),separators=(',',':')),'and the same after opening again')

with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port); g.close()
    try: {'put':puts,'drop':drops,'give':gives,'cancel':cancels,'reload':reloads,**{f'pairs{n+1}':lambda g,n=n:pair(g,PAIR[n*3:n*3+3]) for n in range(7)},'hat':self_,
     'places1':lambda g:places(g,['dock']),'places2':lambda g:places(g,['mess','launch']),'places3':lambda g:places(g,['survey','engine']),'places4':lambda g:places(g,['shield','club']),
     'noplace':lambda g:places(g,[],(('weapons',None),('nav',None),('power',None),('store','chest'),('tunnel','pipe'))),'picker':picker,'typed':typed,'edges':edges,'pip':pips,'safety':safety}[part](g)
    except Exception: g.shot('stopped-'+part); print('    page errors:',g.errors); raise
    want(not g.errors,'no errors',g.errors)
print('FAILED '+', '.join(bad) if bad else 'PASS'); sys.exit(bool(bad))
