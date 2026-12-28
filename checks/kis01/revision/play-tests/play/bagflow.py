"""Giving, using and joining things from the Bag, by touch.
bagflow.py PORT DEV OUT steps|bag|stays|words|people1..3|friends|use|share|doors|cancel|menu|join|old|typed|hat|pairs1..7|every1..4|ways1..6|safety [SEED]"""
import sys,json,random,re; sys.path.insert(0,sys.path[0]); from kit import *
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
aim=lambda g:g.ev("$('aim').hidden||!/×/.test($('aim').textContent)?'':$('aim').textContent")  # A choice is waiting.
def after(g):
    """What the yellow bar says once it is finished: who has the thing now."""
    for _ in range(25):
        t=g.ev("$('aim').hidden?'':$('aim').textContent")
        if t: return t
        g.w(80)
    return ''
def clear(g):
    """Nothing covers the yellow bar, it is on the screen, and every word fits inside it."""
    return g.ev("""()=>{const a=$('aim'),r=a.getBoundingClientRect();if(r.left<0||r.right>innerWidth||r.bottom>innerHeight||a.scrollWidth>a.clientWidth+1||a.scrollHeight>a.clientHeight+1)return false;
      for(let i=1;i<20;i++)for(const y of [.2,.5,.8])if(document.elementFromPoint(r.left+r.width*i/20,r.top+r.height*y)?.closest('#aim')!==a)return false;return true}""")
def still(k): return THE(k)[0].upper()+THE(k)[1:]+' is still in your bag.'
tray=lambda g:g.ev("document.body.dataset.tray||''")
said=lambda g:g.text() or g.ev("document.getElementById('log').innerText.trim()")
def tell(g,ms=0):
    t=said(g); g.w(ms); g.close(); return t
picks=lambda g:g.ev("[...document.querySelectorAll('#toy button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim())")
NAME=dict(zip(ALL,"Paper bird|Woolly hat|Blue ball|Striped pencil|Mustard|Crew photo copy|Wrench|Magnet|Moon card|Oil can|Bent spoon|Spare fuse|Silver bolt|Key card|Star chart|Badge|String|Green button|Dock star chip|Power star chip|Pip’s key card|Steel key".split('|')))
name=lambda g,k:g.ev("k=>invAll().find(t=>t.id==='kis:'+k)?.name",k) or NAME[k]
bagged=lambda g:g.ev("invAll().map(t=>t.id.slice(4))")
def verb(g,v):
    if tray(g)!='actions': g.p.locator('#acts').tap(); g.w(250)
    g.p.locator(f'#verbs [data-v="{v}"]').tap(); g.w(300)
def card(g,k):
    """Find a thing in the open Bag. It may be on another page."""
    it=g.p.locator(f'[data-inv="kis:{k}"]')
    for _ in range(7):
        if it.count(): break
        g.p.locator('[data-ipg="1"]').tap(); g.w(150)
    it.first.scroll_into_view_if_needed(); it.first.tap(); g.w(250)
def bag(g,k,how):
    """The way Marc chose: open the Bag, touch a thing, then a button."""
    g.p.locator('#packBtn').tap(); g.w(350); card(g,k); g.p.locator(f'[data-iv="{how}"]').tap(); g.w(300)
def choose(g,v,k): verb(g,v); card(g,k)  # The other way: Actions, Give or Use, then the thing.
def cancel(g): g.p.locator('#aim').tap(); g.w(200)
def box(g,id): return g.ev("id=>{const b=rehearsal.world.here(id).box;return [(b[0]+b[2])/2,(b[1]+b[3])/2]}",id)
def person(g):
    """Tap whoever works in this room, on the body. They may stand in front of something."""
    x,y=g.xy(*g.ev("()=>{const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');return [m.x,m.y-m.h/2]}")); g.p.touchscreen.tap(x,y); g.w(400); g.settle()
def once(g,took=ALL):
    """Every thing is in exactly one place. The string goes with the magnet while they are tied."""
    r=g.ev("""()=>{const s=rehearsal.story,o={};for(const k of Object.keys(s.taken)){if(!s.taken[k])continue;
      o[k]=[...(s.pocket.includes(k)?['bag']:[]),...s.placed.filter(p=>p.thing===k).map(p=>p.how+':'+p.room),...(s.handed||[]).filter(h=>h===k||h.thing===k).map(()=>'given')]}return o}""")
    return {k:v for k,v in r.items() if len(v)!=1}

THE=lambda k:NAME[k] if '’s ' in NAME[k] else 'the '+NAME[k].lower()
END=' Cancel\u00a0×'
def hint(v,k,who='Tap a person'): return f"{v.title()} {THE(k)} · {who if v=='give' else 'Tap a person or thing'}{END}"
THANKS='“No thanks. You keep it.”'; WHO='Tap the person you want to give it to.'; NOONE='There’s no one here. Find someone to give it to.'
def told(g): return g.text() or g.pic() or g.ev("document.getElementById('log').innerText.trim()")

def steps(g):
    go(g,'mess',['copy','ball','bird'],(1000,760)); g.p.locator('#packBtn').tap(); g.w(350); g.shot('bag'); card(g,'copy'); g.shot('touched')
    want(picks(g)==['Give','Use','Join with…','Close'],'touch a thing: Give, Use, Join with, Close',picks(g)); want(g.p.locator('.invdet h4').inner_text()=='Crew photo copy' and 'Three children' in g.p.locator('.invdet p').inner_text(),'its picture and words show')
    for k,line in (('bird','What will you do with the paper bird?'),): card(g,k); want(g.p.locator('#toy .note').first.inner_text()==line,line)
    card(g,'copy'); g.p.locator('[data-iv="give"]').tap(); g.w(350); want(aim(g)==hint('give','copy') and not g.ev("!!widget") and clear(g),'Give: the Bag closes and asks who',(aim(g),clear(g))); g.shot('give')
    for name,at in (('the table',box(g,'breakfast')),('the fridge',box(g,'fridge')),('the mugs',box(g,'mugs'))):
        g.tapxy(*at); want(said(g)==WHO and aim(g)==hint('give','copy'),f'{name}: a wrong tap says what to do and keeps waiting',(said(g),aim(g))); g.shot('wrong') if name=='the table' else None; g.close(); want(aim(g)==hint('give','copy'),'  still waiting when the words close',aim(g))
    g.tapxy(700,860); want(aim(g)==hint('give','copy') and not g.text(),'the floor is a walk, and it keeps waiting',(aim(g),g.text()))
    g.p.get_by_role('button',name='Hint',exact=True).first.tap(); g.w(400); g.close(); want(aim(g)==hint('give','copy'),'reading a Hint keeps it too',aim(g))
    g.tapxy(*box(g,'bea')); want('two chairs' in g.text() and not aim(g) and 'copy' in bagged(g),'Bea answers, and it is finished',(g.text()[:70],aim(g))); g.shot('answer'); g.close(); want(not aim(g),'  and nothing waits after that',aim(g)); want(after(g)==still('copy') and clear(g),'  and the bar says who has it, with nothing on top of it',(after(g),clear(g))); g.shot('after'); g.w(6300); want(g.ev("$('aim').hidden"),'  for a few seconds')
    bag(g,'ball','give'); g.tapxy(*box(g,'bea')); want(said(g)==THANKS and not aim(g) and 'ball' in bagged(g),'Bea doesn’t want the ball. It stays in the Bag',said(g)); g.close()
    want(not g.ev("[...document.querySelectorAll('#verbs [data-v]')].some(b=>['put','drop'].includes(b.dataset.v))"),'Actions has no Put and no Drop')
    go(g,'dock',['pippass','magnet','string'],(1000,700)); g.p.locator('#packBtn').tap(); g.w(350); card(g,'pippass'); want(g.p.locator('#toy .note').first.inner_text()=='What will you do with Pip’s key card?' and 'Quest things' in g.ev("document.querySelector('.invpic').innerText"),'Pip’s key card',g.p.locator('#toy .note').first.inner_text()); g.p.locator('[data-iv="give"]').tap(); g.w(300); want(aim(g)==hint('give','pippass'),'  and its hint',aim(g))

def bagview(g):
    """Every card on every page can be seen in full when the Bag opens."""
    J="""()=>{const v=document.querySelector('#stageview').getBoundingClientRect();return [...document.querySelectorAll('.invcard,.invdet:not(.invgap)')].map(e=>{const r=e.getBoundingClientRect(),b=[[r.left+9,r.top+9],[r.right-9,r.bottom-9]].every(([x,y])=>document.elementFromPoint(x,y)?.closest('.invcard,.invdet')===e);
      return [e.dataset.inv||'the open one',b&&r.bottom<=Math.min(v.bottom,innerHeight)&&r.right<=innerWidth]})}"""
    TOPS="[...document.querySelectorAll('.invcard')].map(e=>[e.dataset.inv,Math.round(e.getBoundingClientRect().top)])"
    per={'phone':4,'port':12,'land':9}[dev]
    for n in (3,4,9,22):
        go(g,'nav',ALL[:n]); g.p.locator('#packBtn').tap(); g.w(350); seen=[]; page=0
        while True:
            c=g.ev(J); page+=1; seen+=c; want(len(c)<=per and all(x[1] for x in c),f'{n} things, page {page}: all of it shows',[x[0] for x in c if not x[1]])
            if n==22 and page==1: g.shot('full')
            nxt=g.p.locator('[data-ipg="1"]')
            if not nxt.count(): break
            want(nxt.inner_text().startswith(f'Page {page+1}'),f'  the button says page {page+1}',nxt.inner_text()); spot=nxt.bounding_box(); nxt.tap(); g.w(200); two=g.p.locator('[data-ipg="1"]'); want(not two.count() or abs(two.bounding_box()['x']-spot['x'])<6 and abs(two.bounding_box()['y']-spot['y'])<2,'  and it stays under the finger',(spot,two.count() and two.bounding_box()))
        want(len(seen)==n and page==-(-n//per),f'{n} things on {page} pages',len(seen))
        if page>1: b=g.p.locator('[data-ipg="-1"]'); want(b.inner_text().endswith(f'Page {page-1}'),'  and one goes back',b.inner_text()); b.tap(); g.w(200)
    # Codex, 27 December: on a phone the open thing pushed the string off the screen. A 768 by 1024 iPad lost a whole row.
    sizes={'land':[(1180,745),(1024,690),(1024,768)],'port':[(820,1180),(768,1024),(744,1133)],'phone':[(390,760),(390,844),(375,667)]}[dev]
    for n in (8,22):
        go(g,'nav',ALL[:n])
        for w,h in sizes[::-1]:
            g.p.set_viewport_size(dict(width=w,height=h)); g.w(250); g.p.locator('#packBtn').tap(); g.w(300); bad=[]; moved=[]; tried=0
            for _ in range(2):
                rest=g.ev(TOPS)
                for k in g.ev("[...document.querySelectorAll('.invcard')].map(e=>e.dataset.inv)"):
                    e=g.p.locator(f'.invcard[data-inv="{k}"]')
                    if e.count(): e.tap(); g.w(90)
                    c=[x[0] for x in g.ev(J) if not x[1]]; tried+=1
                    if c: bad.append((k,c))
                    if dev!='phone' and g.ev(TOPS)!=rest: moved.append(k)
                nxt=g.p.locator('[data-ipg="1"]')
                if not nxt.count(): break
                nxt.tap(); g.w(150)
            want(not bad and tried>=min(n,2*(3 if h<720 and w<600 else 4 if w<600 else 12 if h>900 and w<h else 9)),f'{w}x{h}, {n} things: with any one open the others still show',bad[:2] or tried); want(not moved,'  and the list doesn’t move under the next touch',moved[:3]) if dev!='phone' else None; g.p.locator('#leave').tap(); g.w(150)
    g.p.locator('#packBtn').tap(); g.w(300); g.p.locator('[data-inv]').first.tap(); g.w(250); g.shot('open'); want(g.ev("document.documentElement.scrollHeight<=innerHeight+1"),'the page fits the screen',g.ev("[document.documentElement.scrollHeight,innerHeight]"))
    hit=g.ev("[...document.querySelectorAll('#toy button')].filter(b=>{const r=b.getBoundingClientRect();return r.bottom>innerHeight||r.height<40||document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('button')!==b}).map(b=>b.textContent)"); want(not hit,'every button can be touched',hit)
def stays(g):
    """No button moves when the yellow bar comes, changes or goes. On a phone the Bag button dropped 29 pixels and touches missed it."""
    was=dict(g.p.viewport_size); Q="()=>['#packBtn','#calls','#acts','#m_ship','#m_cards'].map(q=>{const e=document.querySelector(q),b=e?.offsetParent&&e.getBoundingClientRect();return b?[Math.round(b.left),Math.round(b.top)]:null})"
    for w,h in {'land':((1180,745),(1024,768)),'port':((820,1180),(768,1024)),'phone':((390,760),(360,640),(844,390))}[dev]:
        g.p.set_viewport_size({'width':w,'height':h}); g.w(400); go(g,'survey',['magnet','string','copy','mustard'],(1000,760),tied=True); rest=g.ev(Q); seen=[]
        def look(n):
            now=g.ev(Q); seen.append((n,now)); want(clear(g),f'{w}x{h} {n}: every word of the bar shows')
        for k in ('magnet','copy'):
            for v in ('use','give'): bag(g,k,v); look(f'{v} {k}'); cancel(g); seen.append(('cancel',g.ev(Q)))
        bag(g,'magnet','use'); g.spot('survey_grille'); g.w(900); g.close(); t=after(g); look('still in the bag'); g.shot(f'bar-{w}')
        bag(g,'mustard','give'); g.spot('kit'); g.choose('Share'); g.w(300); g.close(); u=after(g); look('Leo has it')
        # While choosing on a sideways iPad, My ship and My cards make room for the bar. They come back to the same place.
        off=[(n,a,b) for n,now in seen for a,b in zip(rest,now) if a!=b and b is not None]
        want(rest[0] and not off and all(now[0] for _,now in seen) and t.startswith('The magnet and string') and u.startswith('Leo has'),f'{w}x{h}: no button moves for the yellow bar',(off[:3],t,u))
    g.p.set_viewport_size(was); g.w(300)
def words(g):
    """Old words go when something new starts. A tap past the words counts."""
    log=lambda:g.ev("document.getElementById('log').textContent.trim()")
    go(g,'mess',['ball','bird'],(1000,760)); bag(g,'ball','give'); g.spot('bea'); want(said(g)==THANKS,'no thanks',said(g)); g.close(); want(after(g)==still('ball'),'  the bar says so',after(g))
    bag(g,'bird','give'); want(not log(),'the old answer is gone when a new Give starts',log()); cancel(g); want(not log() and g.ev("$('aim').hidden"),'  and after Cancel',log())
    bag(g,'ball','give'); g.spot('bea'); g.close(); g.p.locator('#packBtn').tap(); g.w(300); want(not log(),'opening the Bag clears it too',log()); g.p.locator('#leave').tap(); g.w(250)
    # The words are up. A tap on Bea, on the floor or on Cancel works at once. A tap on the card is only a tap on the card.
    def up(): bag(g,'bird','give'); g.tapxy(*box(g,'fridge')); want(g.text()==WHO,'the words ask who',g.text())
    up(); g.tapxy(*box(g,'bea')); want(g.text()==THANKS and not aim(g),'a tap on Bea goes straight to Bea',(g.text(),aim(g))); g.close()
    up(); a=g.ev("S.tally.x"); g.tapxy(700,860); want(not g.text() and aim(g)==hint('give','bird') and g.ev("S.tally.x")!=a,'a tap on the floor walks',(g.text(),aim(g)))
    g.tapxy(*box(g,'fridge')); g.tapxy(*box(g,'fridge')); want(g.text()==WHO,'the fridge again says it again',g.text())
    r=g.p.locator('#cardbox').bounding_box(); g.p.touchscreen.tap(r['x']+20,r['y']+12); g.w(250); want(g.text()==WHO,'a tap on the card leaves it open',g.text()); g.close(); cancel(g)
    r=(up(),g.p.locator('#packBtn').bounding_box())[1]; x,y=r['x']+r['width']/2,r['y']+r['height']/2
    if g.ev("([x,y])=>!document.elementFromPoint(x,y)?.closest('#cardbox')",[x,y]): g.p.touchscreen.tap(x,y); g.w(500); want(note(g).startswith('Tap an item'),'the Bag opens past the words',note(g)); g.p.locator('#leave').tap(); g.w(250)
    else: g.close(); cancel(g)
    if dev=='port': up(); r=g.p.locator('#aim .aimx').bounding_box(); g.p.touchscreen.tap(r['x']+r['width']/2,r['y']+r['height']/2); g.w(300); want(not g.text() and not aim(g),'Cancel works past the words',(g.text(),aim(g)))
    r=(bag(g,'bird','give'),g.p.locator('#aim .aimx').bounding_box())[1]; want(r['height']>=24 and r['x']+r['width']<=g.p.viewport_size['width'],'Cancel looks like a button',r); cancel(g)
    # Ordinary words are not changed: a tap past them does nothing.
    g.spot('fridge'); t=g.text() or told(g); g.tapxy(*box(g,'bea')); want((g.text() or told(g))==t,'other words stay until they are read',(t[:50],g.text()[:50])); g.close()

def people(g,who):
    for room,who in who:
        got=[]
        for v in ('give','use'):
            go(g,room,['spoon'],(1000,840)); bag(g,'spoon',v); person(g); got.append((said(g),aim(g),'spoon' in bagged(g))); g.close(); want(after(g)==still('spoon'),f'  {v}: the bar says who has it',after(g))
        want(got[0]==got[1] and not got[0][1] and got[0][2] and (room=='dock' or got[0][0]==THANKS),f'{room}: Use on {who} counts as giving',got)
def friends(g):
    for room,id in (('dock','jo'),('mess','bea'),('club','kit'),('launch','kit'),('survey','kit')):
        go(g,room,['spoon'],(1000,840))
        if not g.ev("id=>!!rehearsal.world.here(id)",id): continue
        for v in ('give','use'): bag(g,'spoon',v); g.spot(id); want(said(g)==THANKS and not aim(g) and 'spoon' in bagged(g),f'{room} {id}: {v}',said(g)); g.close()
    # One person in the room: the Bag still asks who.
    go(g,'engine',['bird'],(1000,840)); bag(g,'bird','give'); want(aim(g)==hint('give','bird') and not g.text(),'with one person here it still asks who',(aim(g),g.text()))
    want(not once(g),'nothing was lost',once(g))

NEVER=WRENCH='That didn’t work here.'
def shares(g):
    """The bar says who has it, however the child gave it: to the person, or to the person's own thing."""
    home=g.ev("Object.keys(rehearsal.world.rooms).find(r=>rehearsal.world.rooms[r].spots.some(p=>p.id==='parcel'))")[3:]
    for id in ('kit','parcel'):
        for v in ('give','use'):
            go(g,home,['mustard'],(1000,840)); bag(g,'mustard',v); g.spot(id); want('Share' in g.buttons(),f'{v} the mustard, tap {id}',(told(g)[:60],g.buttons())); g.choose('Share'); g.w(300); g.close(); want('mustard' not in bagged(g) and after(g)=='Leo has the mustard now.' and clear(g),'  the bar says Leo has it',after(g)); g.shot(f'leo-{id}-{v}')
    go(g,home,['mustard'],(1000,840)); bag(g,'mustard','give'); g.spot('parcel'); g.choose('Not now'); g.w(300); g.close(); want('mustard' in bagged(g) and after(g)==still('mustard'),'Not now: the bar says it is still in the Bag',after(g))
    # Leo gives his string in return. It is safe from the moment it is taken.
    go(g,home,['bird','magnet','mustard'],(1000,840)); bag(g,'mustard','give'); g.spot('parcel'); g.choose('Share'); g.w(300); g.choose('Take'); g.w(300); want(told(g)=='You put the string in your bag.','Leo’s string',told(g)); again(g); want(sorted(bagged(g))==['bird','magnet','string'] and not once(g),'  it is in the Bag, even if the game closes before OK',bagged(g))
    for v in ('give','use'):
        go(g,'engine',['pippass'],open=True); bag(g,'pippass',v); g.spot('tools'); g.choose('Give Pip the key card'); g.w(500); g.close()
        # His battle card comes once. Read it slowly, as a child would, and the bar is still there afterwards.
        if v=='give':
            for _ in range(80):
                if g.ev("GMQCards.isOpen()"): break
                g.w(100)
            want(g.ev("GMQCards.isOpen()"),'Pip’s battle card comes'); g.w(7500); g.p.get_by_role('button',name='Add to my cards').tap(); g.w(300); g.close()
        want('pippass' not in bagged(g) and after(g)=='Pip has the key card now.',f'{v} the key card, tap the cupboard: the bar says Pip has it',after(g))
def uses(g):
    go(g,'dock',['wrench','bird'],(1000,760)); bag(g,'wrench','use'); want(aim(g)==hint('use','wrench'),'Use asks where',aim(g)); g.shot('use')
    for id in ('calib','supply_g','rescue_monitor'):
        if not aim(g): bag(g,'wrench','use')
        g.spot(id); t=told(g); g.close(); want(t==WRENCH and not aim(g) and after(g)==still('wrench'),f'{id}: an answer about the wrench, and it is finished',(t[:80],after(g)))
    crates=[]
    for id in ('dock_tunnel','supply_c','supply_g'):
        for v in ('use','give'): bag(g,'bird',v); g.spot(id); crates.append((v,told(g),aim(g))); g.close(); cancel(g) if aim(g) else None
    want(crates[:2]==crates[2:4]==crates[4:]==[('use',NEVER,''),('give',WHO,hint('give','bird'))],'the crate that hides the stairs answers like the others',crates[:2])
    bag(g,'wrench','use')
    g.spot('dockvent'); t=told(g); g.shot('vent'); g.close(); want(not aim(g) and 'wrench' in bagged(g) and t,'the vent takes the wrench, and it is finished',(t[:90],aim(g)))
    go(g,'mess',['bird'],(1000,760)); bag(g,'bird','use'); g.spot('breakfast'); want(said(g)==NEVER and not aim(g),'the breakfast table',said(g)); g.close()
    go(g,'shield',['oil'],(900,840)); at=lambda:g.tapxy(*g.ev("(()=>{const a=rehearsal.world.state;return [a.rx,a.ry-90]})()"))
    bag(g,'oil','use'); at(); t=said(g); g.close(); want(t==NEVER and not aim(g) and after(g)==still('oil'),'the robot and the oil can',(t,aim(g))); bag(g,'oil','give'); at(); want(said(g)==THANKS and not aim(g),'  and Give',said(g)); g.close()

def doors(g):
    go(g,'mess',['bird','mustard'],(1000,760))
    for v in ('give','use'):
        bag(g,'bird',v); g.spot('mess_dock'); g.w(900); g.settle(); want(g.ev("S.tally.room")=='ks_dock' and aim(g)==hint(v,'bird') and not g.text(),f'{v}: it goes through the door with the child',(g.ev("S.tally.room"),aim(g),g.text())); g.shot('door-'+v)
        person(g); want('gravity' in said(g) and not aim(g),'  and Sam answers in the next room',said(g)); g.close(); g.spot('dock_mess'); g.w(900); g.settle(); g.close(); want(g.ev("S.tally.room")=='ks_mess' and not aim(g),'  then nothing follows back',aim(g))
    # A room with nobody in it.
    go(g,'store',['bird']); bag(g,'bird','give'); want(aim(g)==hint('give','bird','Find a person'),'Old Store: find a person',aim(g)); g.spot('chest'); want(said(g)==NOONE,'  and a tap says so',said(g)); g.close(); want(aim(g)==hint('give','bird','Find a person'),'  and it keeps waiting',aim(g)); g.shot('noone')
    # A shut door says what it always says.
    go(g,'launch',['bird'],(1000,840)); cancel(g) if aim(g) else None; g.spot('launch_club'); plain=told(g); g.close()
    for v in ('give','use'): bag(g,'bird',v); g.spot('launch_club'); t=told(g); g.close(); want(t==(plain if v=='give' else NEVER) and g.ev("S.tally.room")=='ks_launch' and aim(g)==(hint(v,'bird','Find a person') if v=='give' else ''),f'{v} at the blue door',(t[:80],aim(g))); cancel(g) if aim(g) else None
    # Hatches ask first. The choice is still there on the other side.
    for v in ('give','use'):
      go(g,'store',['bird'],(480,840),passage=True); bag(g,'bird',v); g.spot('store_grille'); b=next((b for b in g.buttons() if 'Climb' in b),None); want(bool(b),'the hatch asks as usual',(told(g)[:60],g.buttons()))
      if b: g.choose(b); g.w(900); g.settle(); g.close(); want(g.ev("S.tally.room")!='ks_store' and v.title()+' the paper bird' in aim(g),'  and the choice climbs too',(g.ev("S.tally.room"),aim(g)))

def cancels(g):
    def off(why): want(not aim(g) and sorted(bagged(g))==['ball','bird'],why,(aim(g),bagged(g)))
    def probe(): g.spot('supply_c'); t=said(g); want('work here' not in t and 'person you' not in t,'  and the next tap is an ordinary one',t[:60]); g.close()
    go(g,'dock',['bird','ball'])
    for v in ('give','use'):
        bag(g,'bird',v); cancel(g); off(f'{v}: × cancels'); probe()
        bag(g,'bird',v); g.p.locator('#packBtn').tap(); g.w(350); off(f'{v}: opening the Bag lets go'); g.p.locator('#leave').tap(); g.w(200); probe()
        bag(g,'bird',v); verb(g,'look under'); want('Tap a person or object' in aim(g) and 'bird' not in aim(g),f'{v}: another action takes over',aim(g)); cancel(g); off('  and × ends that one'); probe()
        verb(g,v); want(g.p.locator('#toy .note').first.inner_text()==f'Tap the thing you want to {v}.','Actions opens the Bag',g.p.locator('#toy .note').first.inner_text()); g.p.locator('#leave').tap(); g.w(300); off('  Close goes back'); probe()
        g.p.locator('#packBtn').tap(); g.w(300); card(g,'ball'); want('Give' in picks(g),'  and the Bag opens in the ordinary way next time',picks(g)); g.p.locator('#leave').tap(); g.w(200)
        bag(g,'bird',v); again(g); off(f'{v}: opening the game again lets go')
    bag(g,'bird','use'); g.p.locator('#packBtn').tap(); g.w(300); card(g,'ball'); g.p.locator('[data-iv="give"]').tap(); g.w(300); want(aim(g)==hint('give','ball'),'a new choice replaces the old one',aim(g)); cancel(g)
    g.tapxy(1700,860); g.close(); bag(g,'bird','give'); a,b=g.xy(*box(g,'jo')); g.p.touchscreen.tap(a,b); g.w(250); cancel(g); g.settle(); t=said(g); g.close(); off('× on the way to Jo'); print('   ',t[:70])

def menu(g):
    """Actions, Give or Use, with everything in the Bag. Each thing can be found and touched."""
    go(g,'nav',ALL); view=dict(g.p.viewport_size); seen=set()
    for v in ('give','use'):
        for k in (ALL if v=='give' else ALL[::7]):
            verb(g,v); g.shot('all-'+v) if k==ALL[0] else None; b=g.p.locator(f'[data-inv="kis:{k}"]')
            for _ in range(7):
                if b.count(): break
                g.p.locator('[data-ipg="1"]').tap(); g.w(100)
            b.first.scroll_into_view_if_needed(); g.w(60); r=b.first.bounding_box(); x,y=r['x']+r['width']/2,r['y']+r['height']/2; hit=g.ev("([x,y])=>document.elementFromPoint(x,y)?.closest('button')?.dataset.inv",[x,y])
            if not(hit=='kis:'+k and r['height']>=40 and r['x']>=0 and r['x']+r['width']<=view['width']+1): want(False,f'{k} can be touched',(hit,r))
            g.p.touchscreen.tap(x,y); g.w(200)
            if aim(g)!=hint(v,k): want(False,f'{v} {k}',aim(g))
            else: seen.add((v,k))
            cancel(g)
    want(len(seen)==len(ALL)+len(ALL[::7]),'one touch chooses each of the 22 things',len(seen))
    go(g,'nav',[])
    for v in ('give','use'): verb(g,v); want(said(g)=='Your bag is empty. Tap a thing to examine it.' and not aim(g),f'{v} with an empty Bag',said(g)); g.close()

note=lambda g:g.p.locator('#toy .note').first.inner_text()
cards=lambda g:g.ev("[...document.querySelectorAll('.invcard')].map(e=>e.dataset.inv.slice(4))")
def sits(g):
    """Sit on something that is not a chair: it says what happened."""
    go(g,'mess',['bird']); verb(g,'sit'); g.tapxy(*box(g,'fridge')); g.w(1200); t=told(g); want(t==NEVER,'Sit on the fridge says what happened, and never “You can’t”',t); g.close()

def joins(g):
    # Codex, 28 December: picked up in this order, the String was on the page before the Magnet, and Join with… didn't show it.
    # Now everything else is on one screen, however much the child carries. None of it is cut off, and each is big enough to touch.
    order='cap mustard string pencil spoon wrench button magnet'.split()
    ALLIN="""()=>{const v=document.querySelector('.invpic').getBoundingClientRect();return [...document.querySelectorAll('.invcard')].map(e=>{const r=e.getBoundingClientRect(),n=e.querySelector('.invn');
      return [e.dataset.inv.slice(4),r.top>=v.top-1&&r.bottom<=v.bottom+1&&r.left>=v.left-1&&r.right<=v.right+1&&r.width>=44&&r.height>=44&&n.scrollWidth<=n.clientWidth+1&&document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2)?.closest('.invcard')===e]})}"""
    for n,things in ((8,order),(14,order+'bird ball copy oil bolt badge'.split()),(22,ALL)):
        go(g,'nav',things); g.p.locator('#packBtn').tap(); g.w(300); card(g,'magnet'); g.p.locator('[data-iv="join"]').tap(); g.w(300); got=g.ev(ALLIN); g.shot(f'join-{n}')
        want(sorted(x[0] for x in got)==sorted(set(things)-{'magnet'}) and all(x[1] for x in got) and picks(g)==['Back'],f'Join with, {n} things: all the others are there, with no page to turn',[x for x in got if not x[1]] or picks(g))
        g.p.locator('#leave').tap(); g.w(250); want(note(g)=='What will you do with the magnet?','  and Back returns to the magnet',note(g))
        if n==8: g.p.locator('[data-iv="join"]').tap(); g.w(250); g.p.locator('[data-inv="kis:string"]').tap(); g.w(300); want('You tie the string' in told(g),'  one touch on String joins them',told(g)); g.close()
        elif g.ev("!!widget"): g.p.locator('#leave').tap(); g.w(150)
    for v in ('give','use'):
        verb(g,v); got=g.ev(ALLIN); want(len(got)==22 and all(x[1] for x in got),f'Actions, {v}: all 22 things on one screen',[x for x in got if not x[1]] or len(got)); g.p.locator('#leave').tap(); g.w(150)
    go(g,'nav',['bird','ball','cap','pencil','spoon','copy','magnet','string'])
    for other,words in (('copy','You still have both'),('string','You tie the string')):
        bag(g,'magnet','join'); card(g,other); want(words in told(g),f'magnet with {other}',told(g)); g.p.locator('#cardrow [data-tb]').filter(has_text='Bag').tap(); g.w(400); want(g.p.locator('.invdet h4').all_text_contents()==[name(g,'magnet')] and 'Give' in picks(g),'  Bag goes back to the thing they were joining',(g.p.locator('.invdet h4').all_text_contents(),picks(g))); g.p.locator('#leave').tap(); g.w(150)
    home=g.ev("Object.keys(rehearsal.world.rooms).find(r=>rehearsal.world.rooms[r].spots.some(p=>p.id==='well'))")[3:]; go(g,home,['magnet','string','bird'],(1000,840)); bag(g,'bird','join'); g.w(300); want(note(g)=='What would you like to join to the paper bird?' and cards(g)==['magnet','string'] and picks(g)==['Back'],'Join with: the Bag asks for the other thing',(note(g),cards(g),picks(g))); g.shot('join'); g.p.locator('#leave').tap(); g.w(250); want(note(g)=='What will you do with the paper bird?' and picks(g)==['Give','Use','Join with…','Close'],'  Back goes to the thing it came from',(note(g),picks(g))); g.p.locator('[data-iv="join"]').tap(); g.w(250); card(g,'magnet'); t=told(g); g.close(); want(t and sorted(bagged(g))==['bird','magnet','string'],'two things that don’t join stay as they were',t)
    bag(g,'magnet','join'); card(g,'string'); want('tie the string' in told(g) and g.buttons()[:2]==['Bag','Use'],'the string ties to the magnet, and Bag is the first button, as after any other pair',(told(g),g.buttons())); g.shot('joined'); g.choose('Use'); g.w(300); want(aim(g)=='Use the magnet and string · Tap a person or thing'+END,'  then Use',aim(g)); g.spot('well'); t=told(g); want('steel key' in t,'  and it lifts the key',t[:80]); g.close(); want(after(g)=='The magnet and string are still in your bag.','  and the bar',after(g))
    g.p.locator('#packBtn').tap(); g.w(300); card(g,'bird'); want('Join with…' not in picks(g) and 'string' not in cards(g),'nothing else joins while they are tied',(picks(g),cards(g))); g.p.locator('#leave').tap(); g.w(250)
    want(bagged(g)==['magnet','bird'] or sorted(bagged(g))==['bird','magnet'],'they travel as one thing',bagged(g)); g.p.locator('#packBtn').tap(); g.w(300); card(g,'magnet'); want('Untie' in picks(g),'and can be untied',picks(g)); g.p.locator('[data-iv="untie"]').tap(); g.w(300); want(told(g)=='You untie the string from the magnet. You have both.' and g.buttons()[0]=='Bag','Untie says the child has both',(told(g),g.buttons())); g.p.locator('#cardrow [data-tb]').filter(has_text='Bag').tap(); g.w(400); want(note(g)=='What will you do with the magnet?','  and Bag opens on the magnet',note(g)); g.p.locator('#leave').tap(); g.w(200); want('string' in bagged(g),'  and are two again',bagged(g)); want(not once(g),'one place each',once(g))

def olds(g):
    """Saves from the builds of 27 December could have things lying in rooms. They come back to the Bag."""
    put="""placed=>{const s=rehearsal.story;s.placed=placed;s.pocket=s.pocket.filter(k=>!placed.some(p=>p.thing===k));kisTab.store('kis-fg-story-01',JSON.stringify(s))}"""
    go(g,'club',['bird','ball','pippass','cap'],(1000,820)); g.ev(put,[dict(thing='bird',room='club',at=None,how='floor',x=900,y=800),dict(thing='pippass',room='mess',at=None,how='floor',x=843,y=357,on='counter',slot=0),dict(thing='cap',room='dock',at=None,how='floor',x=660,y=285,on='supply_a',slot=0)]); again(g)
    want(sorted(bagged(g))==['ball','bird','cap','pippass'] and not once(g) and g.ev("rehearsal.story.placed.length")==0,'three things left in three rooms are back in the Bag',bagged(g)); again(g); want(len(bagged(g))==4 and not once(g),'  and still there after opening again',bagged(g)); bag(g,'cap','give'); want('Give the woolly hat' in aim(g),'  and can be given',aim(g))
    go(g,'club',['bird','ball'],(1000,820)); g.ev("()=>{const s=rehearsal.story;delete s.placed;delete s.handed;kisTab.store('kis-fg-story-01',JSON.stringify(s))}"); again(g); want(sorted(bagged(g))==['ball','bird'] and not once(g),'a save from before that opens as it was',bagged(g))

def typed(g):
    def say(t):
        if not g.p.locator('#cmd').is_visible():
            if not g.p.locator('#writeBtn').is_visible(): g.p.locator('#acts').tap(); g.w(250)
            g.p.locator('#writeBtn').tap(); g.w(300)
        g.p.fill('#cmd',t); g.p.press('#cmd','Enter'); g.w(500); g.settle(); t=told(g); g.close(); return t
    KEEP='Keep that in your bag.'
    go(g,'mess',['bird','ball','card','key','cap','copy'],(1000,800))
    for t,line in (('give the paper bird to Lou',THANKS),('give Lou the blue ball',THANKS),('give bird to bea',THANKS),('use the ball on bea',THANKS),('drop ball',KEEP),('put the wooly hat on the table',KEEP),('put down the hat',KEEP),('put the paper bird down',KEEP),('leave the ball here',KEEP),('drop the steel key',KEEP),('give the spoon to bea','Check your bag. You don’t have that item.')):
        r=say(t); want(r.endswith(line) and not once(g),t,r)
    r=say('give the photo copy to bea') if False else say('give the crew photo copy to Bea'); want('two chairs' in r,'give the crew photo copy to Bea',r[:70])
    say('give the wooly hat'); want(aim(g)==hint('give','cap'),'give the wooly hat: then it asks who',aim(g)); cancel(g)
    r=say('give the ball to the fridge'); want(r.endswith(WHO) and aim(g)==hint('give','ball'),'give the ball to the fridge',(r,aim(g))); cancel(g)
    say('use the ball on the fridge'); want(not aim(g) and after(g)==still('ball'),'use the ball on the fridge: it stays in the Bag',(aim(g),after(g)))
    want(sorted(bagged(g))==['ball','bird','cap','card','copy','key'],'everything is still in the Bag',bagged(g))
    go(g,'power',['fuse'],(1000,820)); say('put the spare fuse in the fuse box'); want(g.ev("!rehearsal.story.pocket.includes('fuse')||!!rehearsal.story.fused"),'putting the fuse where it belongs uses it',(bagged(g),g.ev("rehearsal.story.fused"))); g.shot('fuse')

PAIR=[('fuse','power','fusebox',{}),('oil','power','junk',{}),('card','launch','drawer',{}),('chart','survey','console',{}),('magnet','nav','bolt',{'chair':True}),('magnet','tunnel','grate',{}),('string','launch','well',{}),('mustard','launch','kit',{}),('mustard','survey','parcel',{}),
 ('keepsake','dock','jo',{}),('copy','dock','jo',{}),('copy','mess','bea',{}),('key','launch','launch_club',{}),('card','launch','launch_club',{}),('wrench','dock','dockvent',{}),('magnet','dock','dockvent',{}),('wrench','shield','robot',{}),('pippass','engine','tools',{'open':True}),('keepsake','launch','kit',{})]
def pair(g,list):
    where=lambda k,id:next((r for r in g.ev("Object.keys(rehearsal.world.rooms)") if g.ev("([r,id])=>rehearsal.world.rooms[r].spots.some(p=>p.id===id)",[r,id])),None)
    keep="JSON.stringify([rehearsal.story.pocket,rehearsal.story.placed,rehearsal.story.handed,rehearsal.story.fused,rehearsal.story.tied])"
    for k,room,id,more in list:
        got=[]; real=where(k,id); room=(real or 'ks_'+room)[3:]; xy=g.ev("([r,id])=>rehearsal.world.rooms['ks_'+r].spots.find(p=>p.id===id)?.stand",[room,id]) or (480,840)
        for v in ('use','give'):
            go(g,room,[k,'bird'],xy,**more); g.close()
            if id!='robot' and not g.ev("id=>!!rehearsal.world.here(id)",id): got.append('not here'); break
            bag(g,k,v); g.spot(id) if id!='robot' else g.tapxy(*g.ev("(()=>{const a=rehearsal.world.state;return [a.rx,a.ry-90]})()")); g.w(300); got.append([told(g),[b for b in g.buttons() if b not in OUT+['OK']],g.ev(keep)]); g.close(); want(not aim(g),f'  {v}: finished',aim(g))
        want(len(got)==2 and got[0]==got[1],f'{k} on {id} ({room}): Use and Give agree',got if len(got)!=2 or got[0]!=got[1] else got[0][0][:70])
def hat(g):
    """Use is for trying things on. Give is for someone else, so it keeps waiting for them."""
    me=lambda:g.tapxy(*g.ev("[S.tally.x,S.tally.y-90]"))
    go(g,'mess',['cap','bird'],(700,840)); bag(g,'cap','use'); me(); want('stuck on top of your helmet' in told(g),'Use the woolly hat on your cadet: the joke',told(g)); g.close(); want(not aim(g) and after(g)==still('cap'),'  finished',(aim(g),after(g)))
    for k in ('cap','bird'):
        bag(g,k,'give'); me(); want(told(g)==WHO and aim(g)==hint('give',k),f'Give the {k} to your cadet: it asks who',(told(g),aim(g))); g.shot('self-'+k); g.close(); want(aim(g)==hint('give',k),'  and keeps waiting',aim(g))
        g.tapxy(*box(g,'bea')); want(told(g)==THANKS and not aim(g) and k in bagged(g),'  until someone answers',told(g)); g.close()

# Every way out of every room. A thing used there goes through with the child, or gets one answer and is finished.
SHUT=dict(launch_club='unlocked',dock_tunnel='moved',nav_power='loaded',store_grille='passage',survey_grille='passage')
WAYS=[['dock'],['mess','survey','club'],['launch','engine'],['shield','weapons'],['nav','power'],['store','tunnel']]
def ways(g,rooms):
    n=0
    for room in rooms:
        go(g,room,['bird']); ids=g.ev("rehearsal.world.rooms[rehearsal.world.state.room].spots.filter(p=>p.exit&&(!p.when||p.when(rehearsal.world.state))).map(p=>p.id)")
        for id,opened in [(i,o) for i in ids for o in ((False,True) if i in SHUT else (True,))]:
            if id in SHUT: go(g,room,['bird'],**{SHUT[id]:opened})
            for v in ('use','give'):
                cancel(g) if aim(g) else None; g.ev("r=>rehearsal.engine.place('ks_'+r,1000,840,'down')",room); g.w(150); bag(g,'bird',v); g.spot(id); g.w(700); g.settle(); n+=1; moved=g.ev("S.tally.room")!='ks_'+room; t=told(g); name=f"{room} {id}{'' if id not in SHUT else ' open' if opened else ' shut'}: {v}"
                if moved: g.close(); want(opened and aim(g).startswith(v.title()+' the paper bird'),name+' goes through too',aim(g)); go(g,room,['bird']); continue  # come back properly, not by a jump the story hasn't heard about
                if not opened: want(t==(NEVER if v=='use' else WHO if id=='dock_tunnel' else t),name+' gets its answer',t[:70])
                if opened and v=='use': want(len(g.buttons())>1 and any(re.match('Go|Climb|Crawl|Follow|Walk|Ride|Open',b) for b in g.buttons()),name+' offers the way through, or belongs in SHUT',(t[:60],g.buttons()))
                g.close(); want(bool(t) and (aim(g).startswith('Give the paper bird') if v=='give' else not aim(g) and after(g)==still('bird')),name+(' keeps waiting' if v=='give' else ' is finished after Leave'),(t[:50],aim(g))); g.w(300); want(aim(g).startswith('Give')==(v=='give'),'  and it stays that way',aim(g))
    want(n>0 and not once(g),f'{n} tries at ways out',once(g))

FINDS=['chair','bolt','valve','toolbox','junk','ammo','fusebox','plate','loose','dockvent','wing','trainer','locker']
ROOMS=[['dock'],['mess','survey','store'],['launch','engine','shield','club'],['nav','weapons','power','tunnel']]
def every(g,rooms,things=('bird','wrench','chart')):
    """Use on every spot in every room: always an answer about the thing, always still in the Bag, and finished."""
    uses=json.loads(json.dumps(dict((p[0],[]) for p in PAIR)))
    for k,_,id,_ in PAIR: uses[k].append(id)
    n=0
    for room in rooms:
        go(g,room,things); ids=g.ev("rehearsal.world.rooms[rehearsal.world.state.room].spots.filter(p=>!p.exit&&(!p.when||p.when(rehearsal.world.state))).map(p=>p.id)")
        for id in ids:
            for k in things:
                if id in uses.get(k,[]) or not g.ev("id=>!!rehearsal.world.here(id)",id): continue
                g.ev("([id,k])=>{const w=rehearsal.world,p=w.here(id),a=w.state;rehearsal.engine.place(a.room,p.stand[0],p.stand[1],p.face);invAll().find(t=>t.id==='kis:'+k).use();document.getElementById('log').textContent=''}",[id,k]); g.w(30); g.ev("id=>rehearsal.engine.tapSpot(id)",id)
                for _ in range(40):
                    g.w(40)
                    if g.ev("READ.open||!!document.querySelector('dialog[open]')||!!document.getElementById('log').textContent.trim()"): break
                t=told(g); g.close(); a=aim(g); person_=id in('jo','bea','kit'); ok=k in bagged(g) and not a and (t==THANKS if person_ else t==(WRENCH if k=='wrench' else NEVER) or id in FINDS and bool(t) and (id not in ('toolbox','ammo') or t.startswith(NEVER))); n+=1
                if not ok: want(False,f'{room} {id}: {k}',(t[:90],a,bagged(g)))
                if a: cancel(g)
        want(not once(g),f'{room}: {len(ids)} spots',once(g))
    want(n>0,'uses tried',n)

STEPS=16
def safety(g):
    """A long random session. After every step each thing is in exactly one place, and nothing is ever left in a room."""
    R=random.Random(seed); go(g,'dock',ALL,(1100,800),tied=False); full=set(ALL); done={}; lost=False
    for n in range(STEPS):
        b=bagged(g); act=R.choice(['give','give','give','use','use','use','menu','door','door','reload','bag'])
        try:
            if act in('give','use','menu') and b:
                k=R.choice(b); v=act if act!='menu' else R.choice(['give','use']); (choose if act=='menu' else lambda g,v,k:bag(g,k,v))(g,v,k)
                for _ in range(R.choice([1,1,2,3])):
                    if not aim(g): break
                    g.tapxy(R.uniform(200,1800),R.uniform(280,930)); g.w(150); g.close()
            elif act=='door':
                e=g.ev("rehearsal.world.rooms[rehearsal.world.state.room].spots.filter(p=>p.exit&&(!p.when||p.when(rehearsal.world.state))).map(p=>p.id)")
                if e: g.spot(R.choice(e)); g.w(500); g.settle()
            elif act=='reload': again(g)
            elif act=='bag': g.p.locator('#packBtn').tap(); g.w(300); card(g,R.choice(b)); g.p.locator('#leave').tap(); g.w(200)
        except Exception as e: print('    step',n,act,type(e).__name__,str(e)[:160])
        g.close(); done[act]=done.get(act,0)+1; o=once(g); l=g.ev("rehearsal.story.placed.filter(p=>p.how==='floor').length")
        if o or l: want(False,f'step {n} {act}: one place each',(o,l)); lost=True; break
    s=g.ev("Object.keys(rehearsal.story.taken).filter(k=>rehearsal.story.taken[k])"); h=g.ev("JSON.stringify([rehearsal.story.pocket,rehearsal.story.handed])"); again(g)
    want(not lost and full<=set(s) and not once(g),f'seed {seed}: {STEPS} steps, nothing lost or doubled',done); want(g.ev("JSON.stringify([rehearsal.story.pocket,rehearsal.story.handed])")==h,'and the same after opening again')

with sync_playwright() as pw:
    g=Play(pw,dev,out,port=port); g.close()
    try: {'steps':steps,'bag':bagview,'stays':stays,'words':words,'people1':lambda g:people(g,(('engine','Pip'),('nav','Sal'))),'people2':lambda g:people(g,(('weapons','Nia'),('shield','Rae'))),'people3':lambda g:people(g,(('power','the lamp keeper'),('mess','Lou'),('dock','Sam'))),'friends':friends,'use':uses,'share':shares,'doors':doors,'cancel':cancels,'menu':lambda g:(menu(g),sits(g)),'join':joins,'old':olds,'typed':typed,'hat':hat,**{f'pairs{n+1}':lambda g,n=n:pair(g,PAIR[n*3:n*3+3]) for n in range(7)},
     **{f'every{n+1}':lambda g,n=n:every(g,ROOMS[n]) for n in range(4)},**{f'ways{n+1}':lambda g,n=n:ways(g,WAYS[n]) for n in range(6)},'safety':safety}[part](g)
    except Exception: g.shot('stopped-'+part); print('    page errors:',g.errors); raise
    want(not g.errors,'no errors',g.errors)
print('FAILED '+', '.join(bad) if bad else 'PASS'); sys.exit(bool(bad))
